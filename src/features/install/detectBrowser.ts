interface InstallBrowser {
    name: string | null;
    guide: "chrome" | "firefox" | "edge" | "android";
}

export function detectBrowser(
    ua: string,
    brave = false,
): InstallBrowser | null {
    if (/iPhone|iPad|iPod|FxiOS|CriOS|EdgiOS/i.test(ua)) return null;
    const android = /Android/i.test(ua);
    if (/Firefox\//i.test(ua))
        return { name: "Firefox", guide: android ? "android" : "firefox" };
    if (/Edg(?:A|e)?\//i.test(ua))
        return { name: "Edge", guide: android ? "android" : "edge" };
    if (android) return { name: null, guide: "android" };
    // Chromium derivatives typically include Chrome in their user agent.
    if (brave || /Brave\//i.test(ua)) return { name: "Brave", guide: "chrome" };
    if (/OPR\//i.test(ua)) return { name: "Opera", guide: "chrome" };
    if (/Vivaldi\//i.test(ua)) return { name: "Vivaldi", guide: "chrome" };
    if (/Chrome\//i.test(ua)) return { name: "Chrome", guide: "chrome" };
    return null;
}

export function currentBrowser() {
    return detectBrowser(navigator.userAgent, "brave" in navigator);
}
