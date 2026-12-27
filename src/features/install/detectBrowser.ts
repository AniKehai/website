import type { StoreId, TargetId } from "./browsers";

interface InstallBrowser {
    name: string | null;
    guide: TargetId;
    store: StoreId | null;
}

export function detectBrowser(
    ua: string,
    brave = false,
): InstallBrowser | null {
    if (/iPhone|iPad|iPod|FxiOS|CriOS|EdgiOS/i.test(ua)) return null;
    const android = /Android/i.test(ua);
    if (/Firefox\//i.test(ua))
        return {
            name: "Firefox",
            store: "firefox",
            guide: android ? "android" : "firefox",
        };
    if (/Edg(?:A|e)?\//i.test(ua))
        return {
            name: "Edge",
            store: "edge",
            guide: android ? "android" : "edge",
        };
    if (android) {
        if (/YaBrowser\//i.test(ua))
            return { name: "Yandex", store: "chrome", guide: "android" };
        if (/Lemur(?:Browser)?\//i.test(ua))
            return { name: "Lemur", store: "chrome", guide: "android" };
        return { name: null, store: null, guide: "android" };
    }
    // Chromium derivatives typically include Chrome in their user agent.
    if (brave || /Brave\//i.test(ua))
        return { name: "Brave", store: "chrome", guide: "chrome" };
    if (/OPR\//i.test(ua))
        return { name: "Opera", store: "chrome", guide: "chrome" };
    if (/Vivaldi\//i.test(ua))
        return { name: "Vivaldi", store: "chrome", guide: "chrome" };
    if (/Chrome\//i.test(ua))
        return { name: "Chrome", store: "chrome", guide: "chrome" };
    return null;
}

export function currentBrowser() {
    return detectBrowser(navigator.userAgent, "brave" in navigator);
}
