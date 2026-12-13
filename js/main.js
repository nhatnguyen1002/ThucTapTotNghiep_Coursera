const categoryTabs = document.querySelectorAll(".category-tab");

categoryTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        categoryTabs.forEach((item) => {
            item.classList.remove("active");
            item.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
    });
});

const carouselDots = document.querySelectorAll(".carousel-dots button");
const heroTrack = document.querySelector(".hero-track");
const heroSlides = heroTrack?.querySelectorAll(".hero-card") ?? [];

carouselDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        carouselDots.forEach((item) => item.classList.remove("active"));
        dot.classList.add("active");

        if (heroTrack && window.innerWidth > 760 && heroSlides.length > 0) {
            const slideIndex = Math.min(index, heroSlides.length - 1);
            heroTrack.style.transform = `translateX(-${heroSlides[slideIndex].offsetLeft}px)`;
        }
    });
});

const searchForms = [...document.querySelectorAll(".search-form, .mobile-search")];
const searchInputs = searchForms.map((form) => form.querySelector('input[type="search"]')).filter(Boolean);
const searchEntries = searchForms.map((form) => ({
    form,
    input: form.querySelector('input[type="search"]'),
    suggestions: form.querySelector(".course-search-suggestions"),
    status: form.querySelector(".course-search-suggestion-status"),
    list: form.querySelector(".course-search-suggestion-list")
})).filter((entry) => entry.input && entry.suggestions && entry.status && entry.list);
let activeSearchController;
let searchTimer;

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function courseSuggestion(course) {
    const id = encodeURIComponent(course.id);
    return `
        <a class="course-search-suggestion" href="course.html?id=${id}" role="listitem">
            <span class="course-search-suggestion-mark" aria-hidden="true">${escapeHtml(course.mark)}</span>
            <span class="course-search-suggestion-copy">
                <strong>${escapeHtml(course.title)}</strong>
                <span>${escapeHtml(course.provider)} · ${escapeHtml(course.kind)}</span>
            </span>
            <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </a>`;
}

function hideSuggestions(entry) {
    entry.suggestions.hidden = true;
    entry.input.setAttribute("aria-expanded", "false");
}

function updateSearchAddress(query) {
    const url = new URL(window.location.href);
    if (query) {
        url.searchParams.set("q", query);
    } else {
        url.searchParams.delete("q");
    }
    window.history.replaceState(null, "", url);
}

function showCourseSuggestions(entry, query, delay = 180) {
    const normalizedQuery = query.trim();
    searchInputs.forEach((input) => {
        if (input.value !== query) input.value = query;
    });

    if (activeSearchController) activeSearchController.abort();
    window.clearTimeout(searchTimer);

    if (!normalizedQuery) {
        searchEntries.forEach(hideSuggestions);
        entry.list.innerHTML = "";
        entry.status.textContent = "";
        updateSearchAddress("");
        return;
    }

    searchEntries.filter((candidate) => candidate !== entry).forEach(hideSuggestions);
    entry.suggestions.hidden = false;
    entry.input.setAttribute("aria-expanded", "true");
    entry.status.textContent = "Đang tìm khóa học...";
    entry.list.innerHTML = "";
    updateSearchAddress(normalizedQuery);

    searchTimer = window.setTimeout(async () => {
        const controller = new AbortController();
        activeSearchController = controller;
        try {
            const response = await fetch(window.apiUrl(`/api/courses?q=${encodeURIComponent(normalizedQuery)}`), {
                headers: { Accept: "application/json" },
                signal: controller.signal
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error || "Không thể tìm khóa học.");
            entry.list.innerHTML = result.courses.map(courseSuggestion).join("");
            entry.status.textContent = result.courses.length
                ? `Gợi ý khóa học cho “${normalizedQuery}”`
                : `Không tìm thấy khóa học có tên phù hợp với “${normalizedQuery}”.`;
        } catch (error) {
            if (error.name === "AbortError") return;
            entry.list.innerHTML = "";
            entry.status.textContent = "Không thể tìm gợi ý khóa học lúc này. Vui lòng thử lại.";
            console.error("Course search failed:", error);
        }
    }, delay);
}

searchEntries.forEach((entry) => {
    entry.input.addEventListener("input", () => showCourseSuggestions(entry, entry.input.value));
    entry.input.addEventListener("focus", () => {
        if (entry.input.value.trim() && entry.suggestions.hidden) {
            showCourseSuggestions(entry, entry.input.value);
        }
    });
    entry.input.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" && !entry.suggestions.hidden) {
            const firstSuggestion = entry.list.querySelector("a");
            if (firstSuggestion) {
                event.preventDefault();
                firstSuggestion.focus();
            }
        } else if (event.key === "Escape") {
            hideSuggestions(entry);
        }
    });
    entry.form.addEventListener("submit", (event) => {
        event.preventDefault();
        showCourseSuggestions(entry, entry.input.value, 0);
    });
});

const headerSearchButton = document.querySelector(".header-search-button");
headerSearchButton?.addEventListener("click", (event) => {
    event.preventDefault();
    const entry = searchEntries.find((candidate) => candidate.form === headerSearchButton.form);
    if (entry) {
        showCourseSuggestions(entry, entry.input.value, 0);
    }
});

const initialSearchQuery = new URLSearchParams(window.location.search).get("q");
if (initialSearchQuery && searchEntries[0]) {
    searchInputs.forEach((input) => {
        input.value = initialSearchQuery;
    });
    showCourseSuggestions(searchEntries[0], initialSearchQuery);
} else {
    const restoredQuery = searchInputs.find((input) => input.value.trim())?.value;
    if (restoredQuery && searchEntries[0]) {
        showCourseSuggestions(searchEntries[0], restoredQuery);
    }
}

const searchBox = document.querySelector(".search-box");
searchBox?.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = searchBox.querySelector("input");
    if (input.value.trim()) {
        const destination = new URL("index.html", window.location.href);
        destination.searchParams.set("q", input.value.trim());
        destination.hash = "courses";
        window.location.assign(destination);
    }
});
