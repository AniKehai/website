import { FaAndroid, FaChrome, FaEdge, FaFirefoxBrowser } from "react-icons/fa6";
import {
    CHROME_STORE_URL,
    EDGE_ADDON_URL,
    FIREFOX_ADDON_URL,
} from "@/shared/links";

export const INSTALL_TARGETS = [
    {
        id: "chrome",
        label: "Chrome",
        icon: FaChrome,
        title: "How to install AniKehai on Chrome, Brave, Opera or Vivaldi",
        description:
            "Install AniKehai from the Chrome Web Store on desktop and link Discord to show anime titles and episode progress on your profile.",
    },
    {
        id: "firefox",
        label: "Firefox",
        icon: FaFirefoxBrowser,
        title: "How to install AniKehai on Firefox",
        description:
            "Install AniKehai from Firefox Add-ons on desktop or Android and share what you’re watching on Discord.",
    },
    {
        id: "edge",
        label: "Edge",
        icon: FaEdge,
        title: "How to install AniKehai on Microsoft Edge",
        description:
            "Get AniKehai from Microsoft Edge Add-ons and show anime episodes and playback progress on Discord.",
    },
    {
        id: "android",
        label: "Android",
        icon: FaAndroid,
        title: "How to install AniKehai on Android",
        description:
            "Choose Firefox, Edge or a compatible Android browser to install AniKehai from an official store. Chrome for Android doesn’t run extensions.",
    },
] as const;

export type TargetId = (typeof INSTALL_TARGETS)[number]["id"];
export type StoreId = Exclude<TargetId, "android">;
export const getInstallTarget = (id: string) =>
    INSTALL_TARGETS.find((target) => target.id === id);

export const STORES = {
    chrome: { name: "Chrome Web Store", href: CHROME_STORE_URL },
    firefox: { name: "Firefox Add-ons", href: FIREFOX_ADDON_URL },
    edge: { name: "Microsoft Edge Add-ons", href: EDGE_ADDON_URL },
};

const DESKTOP = {
    chrome: {
        title: "AniKehai for Chrome",
        description:
            "Use the Chrome Web Store in Chrome, Brave, Opera or Vivaldi on desktop. Safari and iOS aren’t supported.",
        action: "Select **Add to Chrome** or the equivalent button for your browser. Review the permissions and confirm.",
    },
    firefox: {
        title: "AniKehai for Firefox",
        description:
            "Get AniKehai from Firefox Add-ons. Firefox keeps your extension up to date.",
        action: "Select **Add to Firefox**, review the permissions and select **Add**.",
    },
    edge: {
        title: "AniKehai for Edge",
        description:
            "Get AniKehai from Microsoft Edge Add-ons. Edge keeps your extension up to date.",
        action: "Select **Get**, review the permissions and select **Add extension**.",
    },
};

const ANDROID = {
    firefox: {
        title: "Firefox for Android",
        description: "Open Firefox Add-ons in Firefox on your Android device.",
        action: "Tap **Add to Firefox**, review the permissions and tap **Add**.",
    },
    edge: {
        title: "Edge for Android",
        description:
            "Open Microsoft Edge Add-ons in Edge on your Android device. If AniKehai isn’t available in the mobile store, use Firefox instead.",
        action: "If **Get** is available, tap it, review the permissions and confirm.",
    },
    chrome: {
        title: "Chrome extensions on Android",
        description:
            "Chrome for Android doesn’t support extensions. Lemur Browser and Yandex Browser can open the Chrome Web Store and install compatible extensions.",
        action: "If the store offers **Add**, tap it and confirm. If it only offers **Add to Desktop**, this browser can’t install AniKehai on your phone.",
    },
};

const ANDROID_ALTERNATIVES = [
    {
        title: "Firefox for Android",
        body: "Open the [Firefox guide](/install/firefox) in Firefox to install from Firefox Add-ons.",
    },
    {
        title: "Edge for Android",
        body: "Open the [Edge guide](/install/edge) in Edge to check mobile availability.",
    },
    {
        title: "Other Chromium browsers",
        body: "In Lemur or Yandex, check the Chrome Web Store for an **Add** button. **Add to Desktop** only installs on a computer.",
    },
];

export function installInstructions(
    id: StoreId,
    android: boolean,
    unsupported: boolean,
) {
    const store = STORES[id];
    if (unsupported) {
        return {
            name: store.name,
            title: "Chrome on Android",
            description:
                "Chrome for Android doesn’t support extensions. Use Firefox or Edge, or try a Chromium browser that supports the Chrome Web Store.",
            steps: ANDROID_ALTERNATIVES,
        };
    }
    const details = android ? ANDROID[id] : DESKTOP[id];
    const browser =
        android && id === "chrome"
            ? "Lemur or Yandex"
            : getInstallTarget(id)?.label;
    return {
        ...details,
        ...store,
        cta:
            android && id === "chrome"
                ? "Open Chrome Web Store"
                : `Add to ${browser}`,
        steps: [
            {
                title: `Open ${store.name}`,
                body: `Open the [AniKehai listing](${store.href}) in ${id === "chrome" && !android ? "your desktop browser" : browser}.`,
            },
            { title: "Add the extension", body: details.action },
            {
                title: "Link Discord and watch",
                body: `Open AniKehai from ${android ? "your browser’s extensions menu" : "the toolbar"}, select **Link with Discord** and play an episode on a [supported site](/#sites).`,
            },
        ],
    };
}
