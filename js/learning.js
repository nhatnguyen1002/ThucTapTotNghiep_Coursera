const moduleList = document.querySelector("#module-list");
const lessonTitle = document.querySelector("#lesson-title");
const lessonDuration = document.querySelector("#lesson-duration");
const lessonContent = document.querySelector("#lesson-content");
const quizSection = document.querySelector("#lesson-quiz");
const lessonStatus = document.querySelector("#lesson-status");
const completeButton = document.querySelector("#complete-button");
const previousButton = document.querySelector("#previous-lesson");
const nextButton = document.querySelector("#next-lesson");
const sidebar = document.querySelector("#learning-sidebar");
const sidebarScrim = document.querySelector("#sidebar-scrim");
const courseLearning = window.courseLearning;
if (!courseLearning || !Array.isArray(courseLearning.modules) || courseLearning.modules.length === 0) {
    throw new Error("Không tìm thấy nội dung khóa học để tải.");
}
const progressKey = `coursera-${courseLearning.id}-progress-v1`;
const allLessons = courseLearning.modules.flatMap((module) => module.lessons.map((lesson) => ({ module, lesson })));
const params = new URLSearchParams(location.search);
const savedLessonId = params.get("lesson");
let currentIndex = Math.max(0, allLessons.findIndex(({ lesson }) => lesson.id === savedLessonId));
let progress = loadProgress();

function loadProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(progressKey) || "{}");
        return {
            completed: Array.isArray(saved.completed)
                ? saved.completed.filter((id) => allLessons.some(({ lesson }) => lesson.id === id))
                : [],
            lastLesson: allLessons.some(({ lesson }) => lesson.id === saved.lastLesson) ? saved.lastLesson : allLessons[0].lesson.id
        };
    } catch (error) {
        document.querySelector("#lesson-status").textContent = "Không thể đọc tiến độ đã lưu trong trình duyệt.";
        return { completed: [], lastLesson: allLessons[0].lesson.id };
    }
}

function saveProgress() {
    try {
        localStorage.setItem(progressKey, JSON.stringify(progress));
        return true;
    } catch (error) {
        lessonStatus.textContent = "Không thể lưu tiến độ. Hãy kiểm tra dung lượng hoặc quyền lưu trữ của trình duyệt.";
        return false;
    }
}

function updateProgress() {
    const total = allLessons.length;
    const completed = progress.completed.length;
    const percentage = Math.round((completed / total) * 100);
    document.querySelector("#top-progress-label").textContent = `${percentage}% hoàn thành`;
    document.querySelector("#sidebar-progress-label").textContent = `${percentage}%`;
    document.querySelector("#mobile-progress-label").textContent = `${percentage}%`;
    document.querySelector("#sidebar-lesson-count").textContent = `${completed} / ${total} bài học hoàn thành`;
    document.querySelector("#top-progress-fill").style.width = `${percentage}%`;
    document.querySelector("#sidebar-progress-fill").style.width = `${percentage}%`;
}

function renderSidebar() {
    moduleList.innerHTML = courseLearning.modules.map((module, moduleIndex) => {
        const moduleLessons = module.lessons.map((lesson, lessonIndex) => {
            const globalIndex = allLessons.findIndex((entry) => entry.lesson.id === lesson.id);
            const active = globalIndex === currentIndex;
            const completed = progress.completed.includes(lesson.id);
            return `
                <button class="lesson-link${active ? " active" : ""}${completed ? " completed" : ""}" type="button"
                    data-lesson-index="${globalIndex}" aria-current="${active ? "step" : "false"}">
                    <span class="lesson-link-status">${completed
                        ? '<i class="fa-solid fa-circle-check" aria-hidden="true"></i>'
                        : `<span>${moduleIndex + 1}.${lessonIndex + 1}</span>`}</span>
                    <span class="lesson-link-copy"><strong>${lesson.title}</strong><small>${lesson.duration}</small></span>
                </button>`;
        }).join("");
        const completedInModule = module.lessons.filter((lesson) => progress.completed.includes(lesson.id)).length;
        const isCurrentModule = module.lessons.some((lesson) => allLessons[currentIndex].lesson.id === lesson.id);
        return `
            <details class="module-item"${isCurrentModule ? " open" : ""}>
                <summary>
                    <span class="module-number">${String(moduleIndex + 1).padStart(2, "0")}</span>
                    <span class="module-summary-copy"><strong>${module.vietnameseTitle}</strong><small>${completedInModule}/${module.lessons.length} bài học</small></span>
                    <i class="fa-solid fa-chevron-down module-chevron" aria-hidden="true"></i>
                </summary>
                <div class="module-lessons">${moduleLessons}</div>
            </details>`;
    }).join("");

    moduleList.querySelectorAll("[data-lesson-index]").forEach((button) => {
        button.addEventListener("click", () => selectLesson(Number(button.dataset.lessonIndex)));
    });
}

function renderQuiz(quiz) {
    if (!quiz) {
        quizSection.hidden = true;
        return;
    }
    quizSection.hidden = false;
    const questions = quiz.questions || [quiz];
    document.querySelector("#quiz-question").textContent = questions.length > 1
        ? `Bài kiểm tra tổng kết (${questions.length} câu)`
        : questions[0].question;
    document.querySelector("#quiz-options").innerHTML = questions.map((question, questionIndex) => `
        <fieldset class="quiz-question-group">
            ${questions.length > 1 ? `<legend>${questionIndex + 1}. ${question.question}</legend>` : ""}
            ${question.options.map((option, optionIndex) => `
                <label class="quiz-option">
                    <input type="radio" name="lesson-answer-${questionIndex}" value="${optionIndex}">
                    <span>${option}</span>
                </label>
            `).join("")}
        </fieldset>
    `).join("");
    document.querySelector("#quiz-feedback").textContent = "";
    document.querySelector("#quiz-feedback").className = "quiz-feedback";
    document.querySelector("#quiz-submit").onclick = () => {
        const feedback = document.querySelector("#quiz-feedback");
        const selectedAnswers = questions.map((_, questionIndex) =>
            quizSection.querySelector(`input[name="lesson-answer-${questionIndex}"]:checked`)
        );
        if (selectedAnswers.some((selected) => !selected)) {
            feedback.textContent = "Hãy chọn một đáp án trước khi kiểm tra.";
            feedback.className = "quiz-feedback incorrect";
            return;
        }
        const score = questions.reduce((total, question, questionIndex) =>
            total + (Number(selectedAnswers[questionIndex].value) === question.answer ? 1 : 0), 0);
        const explanations = questions.map((question, questionIndex) =>
            `${questionIndex + 1}. ${question.explanation}`).join(" ");
        const passed = score === questions.length;
        feedback.textContent = questions.length > 1
            ? `Kết quả: ${score}/${questions.length}. ${explanations}`
            : `${passed ? "Chính xác." : "Chưa chính xác."} ${explanations}`;
        feedback.className = `quiz-feedback ${passed ? "correct" : "incorrect"}`;
    };
}

function selectLesson(index, updateUrl = true) {
    if (index < 0 || index >= allLessons.length) return;
    currentIndex = index;
    const { module, lesson } = allLessons[currentIndex];
    progress.lastLesson = lesson.id;
    saveProgress();
    renderSidebar();
    updateProgress();
    lessonTitle.textContent = lesson.title;
    lessonDuration.innerHTML = `<i class="fa-regular fa-clock" aria-hidden="true"></i> ${lesson.duration}`;
    document.querySelector("#lesson-breadcrumb").innerHTML = `
        <span>Học phần ${courseLearning.modules.indexOf(module) + 1}</span>
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        <span>${module.vietnameseTitle}</span>`;
    lessonContent.innerHTML = lesson.content;
    renderQuiz(lesson.quiz);
    const completed = progress.completed.includes(lesson.id);
    completeButton.classList.toggle("is-complete", completed);
    completeButton.innerHTML = completed
        ? '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> Đã hoàn thành'
        : '<i class="fa-regular fa-circle-check" aria-hidden="true"></i> Đánh dấu đã hoàn thành';
    lessonStatus.textContent = completed ? "Bạn đã hoàn thành bài học này." : "";
    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === allLessons.length - 1;
    if (currentIndex === allLessons.length - 1) {
        nextButton.querySelector("strong").textContent = "Hoàn thành lộ trình";
    } else {
        nextButton.querySelector("strong").textContent = "Tiếp tục học";
    }
    if (updateUrl) {
        const url = new URL(location.href);
        url.searchParams.set("lesson", lesson.id);
        history.replaceState(null, "", url);
    }
    closeSidebar();
}

function markCurrentComplete() {
    const lesson = allLessons[currentIndex].lesson;
    if (!progress.completed.includes(lesson.id)) progress.completed.push(lesson.id);
    if (saveProgress()) {
        renderSidebar();
        updateProgress();
        completeButton.classList.add("is-complete");
        completeButton.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> Đã hoàn thành';
        lessonStatus.textContent = "Đã lưu tiến độ học của bạn.";
    }
}

function openSidebar() {
    sidebar.classList.add("mobile-open");
    sidebarScrim.classList.add("visible");
    document.querySelector("#sidebar-open").setAttribute("aria-expanded", "true");
}

function closeSidebar() {
    sidebar.classList.remove("mobile-open");
    sidebarScrim.classList.remove("visible");
    document.querySelector("#sidebar-open").setAttribute("aria-expanded", "false");
}

completeButton.addEventListener("click", markCurrentComplete);
previousButton.addEventListener("click", () => selectLesson(currentIndex - 1));
nextButton.addEventListener("click", () => {
    markCurrentComplete();
    if (currentIndex < allLessons.length - 1) selectLesson(currentIndex + 1);
    else lessonStatus.textContent = "Chúc mừng bạn đã hoàn thành toàn bộ nội dung của lộ trình mô phỏng.";
});
document.querySelector("#sidebar-open").addEventListener("click", openSidebar);
document.querySelector("#sidebar-close").addEventListener("click", closeSidebar);
sidebarScrim.addEventListener("click", closeSidebar);
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeSidebar();
});

const initialLessonId = savedLessonId || progress.lastLesson;
const initialIndex = allLessons.findIndex(({ lesson }) => lesson.id === initialLessonId);
document.title = `Đang học: ${courseLearning.title} | Coursera`;
document.querySelector(".learning-course-crumb span").textContent = courseLearning.provider;
document.querySelector(".learning-course-crumb strong").textContent = courseLearning.title;
document.querySelector(".sidebar-heading h1").textContent = courseLearning.title;
document.querySelector(".back-to-course").href = `course.html?id=${encodeURIComponent(courseLearning.id)}`;
document.querySelector("#sidebar-lesson-count").textContent = `0 / ${allLessons.length} bài học hoàn thành`;
selectLesson(initialIndex < 0 ? 0 : initialIndex, false);
