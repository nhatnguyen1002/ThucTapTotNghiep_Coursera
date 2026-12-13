(() => {
    const configuredApiUrl = "__API_BASE_URL__";
    const apiBaseUrl = configuredApiUrl === "__API_BASE_URL__"
        ? ""
        : configuredApiUrl.replace(/\/+$/, "");

    window.apiUrl = (path) => `${apiBaseUrl}${path.startsWith("/") ? path : `/${path}`}`;
})();
