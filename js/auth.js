const authDialog = document.querySelector("#auth-dialog");
const authForm = document.querySelector("#auth-form");
const authMessage = document.querySelector("#auth-message");
const authTitle = document.querySelector("#auth-title");
const authDescription = document.querySelector("#auth-description");
const authSubmit = document.querySelector(".auth-submit");
const nameField = document.querySelector(".auth-name-field");
const nameInput = authForm.elements.namedItem("name");
const passwordInput = authForm.elements.namedItem("password");
const authTabs = document.querySelectorAll(".auth-tab");
let authMode = "login";
const isVietnamese = document.documentElement.lang === "vi";

function showAuthMessage(message, type = "error") {
    authMessage.textContent = message;
    authMessage.classList.toggle("success", type === "success");
}

function setAuthMode(mode) {
    authMode = mode;
    const registering = mode === "register";
    authTitle.textContent = registering
        ? (isVietnamese ? "Tạo tài khoản" : "Create your account")
        : (isVietnamese ? "Chào mừng bạn quay lại" : "Welcome back");
    authDescription.textContent = registering
        ? (isVietnamese
            ? "Tạo tài khoản miễn phí để lưu tiến độ và tiếp tục hành trình học tập."
            : "Create a free account to save your progress and keep learning.")
        : (isVietnamese
            ? "Đăng nhập để tiếp tục học và truy cập các khóa học của bạn."
            : "Sign in to continue learning and access your courses.");
    authSubmit.textContent = registering
        ? (isVietnamese ? "Tạo tài khoản" : "Create account")
        : (isVietnamese ? "Đăng nhập" : "Log in");
    nameField.hidden = !registering;
    nameInput.disabled = !registering;
    nameInput.required = registering;
    passwordInput.autocomplete = registering ? "new-password" : "current-password";
    authTabs.forEach((tab) => {
        const selected = tab.dataset.authMode === mode;
        tab.classList.toggle("active", selected);
        tab.setAttribute("aria-selected", String(selected));
    });
    showAuthMessage("");
}

function updateAccountActions(user) {
    const actions = document.querySelector(".header-actions");
    const mobileNavigation = document.querySelector(".mobile-navigation");
    if (!actions) return;

    actions.querySelectorAll(".account-name, .logout-button").forEach((element) => element.remove());
    const loginButton = actions.querySelector(".login-link");
    const registerButton = actions.querySelector(".join-button");
    const mobileLogin = mobileNavigation?.querySelector("[data-auth-open='login']");
    const mobileLogout = mobileNavigation?.querySelector("[data-auth-logout]");

    if (mobileLogout) mobileLogout.remove();
    if (user) {
        if (loginButton) loginButton.hidden = true;
        if (registerButton) registerButton.hidden = true;

        const name = document.createElement("span");
        name.className = "account-name";
        name.textContent = user.name;
        name.title = user.email;

        const logoutButton = document.createElement("button");
        logoutButton.className = "logout-button";
        logoutButton.type = "button";
        logoutButton.textContent = "Log out";
        logoutButton.addEventListener("click", logOut);
        actions.append(name, logoutButton);

        if (mobileLogin) mobileLogin.hidden = true;
        if (mobileNavigation) {
            const mobileLogoutButton = document.createElement("button");
            mobileLogoutButton.type = "button";
            mobileLogoutButton.dataset.authLogout = "";
            mobileLogoutButton.textContent = "Log out";
            mobileLogoutButton.addEventListener("click", logOut);
            mobileNavigation.append(mobileLogoutButton);
        }
    } else {
        if (loginButton) loginButton.hidden = false;
        if (registerButton) registerButton.hidden = false;
        if (mobileLogin) mobileLogin.hidden = false;
    }
}

async function requestJson(path, options = {}) {
    let response;
    try {
        response = await fetch(window.apiUrl(path), {
            ...options,
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                ...options.headers,
            },
        });
    } catch {
        throw new Error("Cannot connect to the API. Check the API URL in the deployment settings and confirm the Python server is running.");
    }

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "The request could not be completed.");
    return data;
}

async function logOut() {
    try {
        await requestJson("/api/logout", { method: "POST", body: "{}" });
        updateAccountActions(null);
    } catch (error) {
        if (authDialog && !authDialog.open) authDialog.showModal();
        showAuthMessage(error.message);
    }
}

document.querySelectorAll("[data-auth-open]").forEach((button) => {
    button.addEventListener("click", () => {
        setAuthMode(button.dataset.authOpen);
        if (!authDialog.open) authDialog.showModal();
    });
});

authTabs.forEach((tab) => {
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
});

document.querySelector(".auth-close").addEventListener("click", () => authDialog.close());

authDialog.addEventListener("click", (event) => {
    if (event.target === authDialog) authDialog.close();
});

authForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    authSubmit.disabled = true;
    showAuthMessage("");
    const formData = new FormData(authForm);
    const payload = {
        email: formData.get("email"),
        password: formData.get("password"),
    };
    if (authMode === "register") payload.name = formData.get("name");

    try {
        const result = await requestJson(`/api/${authMode}`, {
            method: "POST",
            body: JSON.stringify(payload),
        });
        updateAccountActions(result.user);
        authDialog.close();
        authForm.reset();
    } catch (error) {
        showAuthMessage(error.message);
    } finally {
        authSubmit.disabled = false;
    }
});

requestJson("/api/session")
    .then(({ user }) => updateAccountActions(user))
    .catch((error) => {
        updateAccountActions(null);
        console.error("Could not restore the sign-in session:", error);
    });
