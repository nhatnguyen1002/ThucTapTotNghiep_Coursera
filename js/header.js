const audienceBar = document.querySelector(".audience-bar");

if (audienceBar && !document.querySelector(".brand-banner")) {
    const banner = document.createElement("div");
    banner.className = "brand-banner";
    banner.innerHTML = '<img src="assets/brand/vanlang-banner.png" alt="Van Lang University">';
    audienceBar.before(banner);
}

document.querySelectorAll(".audience-links a").forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = link.getAttribute("href");
        if (!target || target === "#") event.preventDefault();
    });
});

document.querySelectorAll("[aria-controls='explore-menu'], .business-nav-item button, .mobile-menu, .menu-button").forEach((button) => {
    button.addEventListener("click", (event) => {
        event.stopPropagation();

        if (button.classList.contains("menu-button")) {
            const menu = document.querySelector(".mobile-navigation");
            if (!menu) return;
            const isOpen = menu.classList.toggle("open");
            button.setAttribute("aria-expanded", String(isOpen));
            return;
        }

        if (button.classList.contains("mobile-menu")) {
            const menu = document.querySelector(".business-menu");
            if (!menu) return;
            const isOpen = menu.classList.toggle("mobile-open");
            button.setAttribute("aria-expanded", String(isOpen));
            return;
        }

        if (button.classList.contains("explore-button")) {
            const dropdown = document.querySelector(".explore-dropdown");
            if (!dropdown) return;
            const isOpen = dropdown.classList.toggle("open");
            button.setAttribute("aria-expanded", String(isOpen));
            document.querySelectorAll(".business-nav-item button").forEach((item) => item.setAttribute("aria-expanded", "false"));
            document.querySelectorAll(".business-dropdown").forEach((item) => item.classList.remove("open"));
            return;
        }

        const dropdown = button.nextElementSibling;
        const wasOpen = dropdown?.classList.contains("open");
        document.querySelectorAll(".business-nav-item button").forEach((item) => item.setAttribute("aria-expanded", "false"));
        document.querySelectorAll(".business-dropdown").forEach((item) => item.classList.remove("open"));
        if (dropdown && !wasOpen) {
            dropdown.classList.add("open");
            button.setAttribute("aria-expanded", "true");
        }
    });
});

const campusMenuButton = document.querySelector(".campus-mobile-menu");
const campusMenu = document.querySelector(".campus-menu");
campusMenuButton?.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!campusMenu) return;
    const isOpen = campusMenu.classList.toggle("mobile-open");
    campusMenuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".campus-nav-item > button").forEach((button) => {
    button.addEventListener("click", (event) => {
        event.stopPropagation();
        const dropdown = button.nextElementSibling;
        const wasOpen = dropdown?.classList.contains("open");
        document.querySelectorAll(".campus-dropdown").forEach((item) => item.classList.remove("open"));
        document.querySelectorAll(".campus-nav-item > button").forEach((item) => item.setAttribute("aria-expanded", "false"));
        if (dropdown && !wasOpen) {
            dropdown.classList.add("open");
            button.setAttribute("aria-expanded", "true");
        }
    });
});

const governmentMenuButton = document.querySelector(".government-mobile-menu");
const governmentMenu = document.querySelector(".government-menu");
governmentMenuButton?.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!governmentMenu) return;
    const isOpen = governmentMenu.classList.toggle("mobile-open");
    governmentMenuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".government-nav-item > button").forEach((button) => {
    button.addEventListener("click", (event) => {
        event.stopPropagation();
        const dropdown = button.nextElementSibling;
        const wasOpen = dropdown?.classList.contains("open");
        document.querySelectorAll(".government-dropdown").forEach((item) => item.classList.remove("open"));
        document.querySelectorAll(".government-nav-item > button").forEach((item) => item.setAttribute("aria-expanded", "false"));
        if (dropdown && !wasOpen) {
            dropdown.classList.add("open");
            button.setAttribute("aria-expanded", "true");
        }
    });
});

function closeMenus() {
    document.querySelector(".explore-dropdown")?.classList.remove("open");
    document.querySelector(".explore-button")?.setAttribute("aria-expanded", "false");
    document.querySelectorAll(".business-dropdown, .campus-dropdown, .government-dropdown").forEach((item) => item.classList.remove("open"));
    document.querySelectorAll(".business-nav-item button, .campus-nav-item > button, .government-nav-item > button").forEach((item) => {
        item.setAttribute("aria-expanded", "false");
    });
    document.querySelectorAll(".mobile-navigation, .business-menu, .campus-menu, .government-menu").forEach((menu) => {
        menu.classList.remove("open", "mobile-open");
    });
    document.querySelectorAll(".menu-button, .mobile-menu, .campus-mobile-menu, .government-mobile-menu").forEach((button) => {
        button.setAttribute("aria-expanded", "false");
    });
}

document.addEventListener("click", closeMenus);
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenus();
});
