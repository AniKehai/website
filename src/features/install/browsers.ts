import type { IconType } from "react-icons";
import { FaAndroid, FaChrome, FaEdge, FaFirefoxBrowser } from "react-icons/fa6";
import {
    EDGE_ADDON_URL,
    FIREFOX_ADDON_URL,
    RELEASES_URL,
} from "@/shared/links";
/* ---------------- Install switcher ---------------- */

export interface InstallTarget {
    id: string;
    label: string;
    icon: IconType;
    badge: string;
    title: string;
    description: string;
    cta: string;
    /** Official store listing, or the GitHub release ZIP for sideloading. */
    href: string;
    steps: { title: string; body: string }[];
}

const LINK_DISCORD_STEP = {
    title: "Link Discord & watch",
    body: "Click the AniKehai icon, approve Discord OAuth2, and play any episode.",
};

export const DEFAULT_INSTALL_TARGET = "chrome";

export const INSTALL_TARGETS: InstallTarget[] = [
    {
        id: "firefox",
        label: "Firefox",
        icon: FaFirefoxBrowser,
        badge: `Firefox Add-ons`,
        title: "AniKehai for Firefox",
        description:
            "Install from the official Firefox Add-ons store on desktop and Android. Updates arrive automatically.",
        cta: "Add to Firefox",
        href: FIREFOX_ADDON_URL,
        steps: [
            {
                title: "Open Firefox Add-ons",
                body: `Visit the [AniKehai listing](${FIREFOX_ADDON_URL}) on addons.mozilla.org.`,
            },
            {
                title: "Add to Firefox",
                body: "Click Add to Firefox and approve the permissions prompt.",
            },
            LINK_DISCORD_STEP,
        ],
    },
    {
        id: "edge",
        label: "Edge",
        icon: FaEdge,
        badge: `Edge Add-ons`,
        title: "AniKehai for Edge",
        description:
            "Install from the official Microsoft Edge Add-ons store on desktop and Android. Updates arrive automatically.",
        cta: "Add to Edge",
        href: EDGE_ADDON_URL,
        steps: [
            {
                title: "Open Edge Add-ons",
                body: `Visit the [AniKehai listing](${EDGE_ADDON_URL}) on Microsoft Edge Add-ons.`,
            },
            {
                title: "Get the extension",
                body: "Click Get, then Add extension to approve the permissions prompt.",
            },
            LINK_DISCORD_STEP,
        ],
    },
    {
        id: "chrome",
        label: "Chrome",
        icon: FaChrome,
        badge: `Load unpacked`,
        title: "AniKehai for Chromium",
        description:
            "Works on Chrome, Brave, Vivaldi, and Opera while Chrome Web Store review completes.",
        cta: "Download Extension ZIP",
        href: RELEASES_URL,
        steps: [
            {
                title: "Download & unzip",
                body: "Extract the release ZIP from GitHub Releases to a permanent folder.",
            },
            {
                title: "Load unpacked",
                body: "Open `chrome://extensions`, enable Developer mode, and select the folder.",
            },
            LINK_DISCORD_STEP,
        ],
    },
    {
        id: "android",
        label: "Android",
        icon: FaAndroid,
        badge: `Kiwi Browser`,
        title: "AniKehai for Android",
        description:
            "Use Firefox or Edge for Android with the official stores, or Kiwi Browser with the release ZIP.",
        cta: "Download Extension ZIP",
        href: RELEASES_URL,
        steps: [
            {
                title: "Download the ZIP",
                body: "Save the release ZIP from GitHub Releases to your device.",
            },
            {
                title: "Install in Kiwi",
                body: "Open `chrome://extensions` in Kiwi Browser, enable Developer mode, and add the ZIP.",
            },
            LINK_DISCORD_STEP,
        ],
    },
];

/* ---------------- Install guides (/install/[browser]) ---------------- */

export const LAST_UPDATED = "Dec 9, 2026";

export interface InstallGuide {
    title: string;
    intro: string;
    /** `body` supports `code`, **bold** and [link](/href) markers; `code` renders a copy field. */
    steps: { title: string; body: string; code?: string }[];
}

const INTRO_SUFFIX =
    "Shows the anime you’re watching as a live Discord Rich Presence.";

const EXTRACT_STEP = {
    title: "Extract the ZIP",
    body: "Unzip it into a normal folder you won’t delete later.",
};

const LINK_STEP_BODY =
    "Click the AniKehai icon in your toolbar, press **Link with Discord**, and open any supported episode.";

const DOWNLOAD_STEP = {
    title: "Download the release ZIP",
    body: `Grab the latest ZIP from [GitHub Releases](${RELEASES_URL}).`,
};

export const INSTALL_GUIDES: Record<string, InstallGuide> = {
    chrome: {
        title: "How to install AniKehai on Chrome, Brave, Opera & Vivaldi",
        intro: `Loaded unpacked until we reach the Chrome Web Store. ${INTRO_SUFFIX}`,
        steps: [
            DOWNLOAD_STEP,
            EXTRACT_STEP,
            {
                title: "Open the extensions page",
                body: "Paste this into your address bar and press Enter:",
                code: "chrome://extensions",
            },
            {
                title: "Turn on Developer mode",
                body: "Toggle the switch in the top-right corner of the extensions page.",
            },
            {
                title: "Click “Load unpacked”",
                body: `Select the folder you extracted. ${LINK_STEP_BODY}`,
            },
        ],
    },
    edge: {
        title: "How to install AniKehai on Microsoft Edge",
        intro: `Available on the official Microsoft Edge Add-ons store for desktop and Android. ${INTRO_SUFFIX}`,
        steps: [
            {
                title: "Open Edge Add-ons",
                body: `Visit the [AniKehai listing](${EDGE_ADDON_URL}) on Microsoft Edge Add-ons.`,
            },
            {
                title: "Get the extension",
                body: "Click **Get**, then **Add extension** to approve the permissions prompt.",
            },
            {
                title: "Link Discord & watch",
                body: LINK_STEP_BODY,
            },
        ],
    },
    firefox: {
        title: "How to install AniKehai on Firefox",
        intro: `Available on the official Firefox Add-ons store for desktop and Android. ${INTRO_SUFFIX}`,
        steps: [
            {
                title: "Open Firefox Add-ons",
                body: `Visit the [AniKehai listing](${FIREFOX_ADDON_URL}) on addons.mozilla.org.`,
            },
            {
                title: "Add to Firefox",
                body: "Click **Add to Firefox** and approve the permissions prompt.",
            },
            {
                title: "Link Discord & watch",
                body: `${LINK_STEP_BODY} Discord sign-in returns you to anikehai.vercel.app/auth, and the extension finishes the process automatically.`,
            },
        ],
    },
    android: {
        title: "How to install AniKehai on Android",
        intro: `Firefox and Edge for Android install from their official stores; Kiwi Browser uses the release ZIP. ${INTRO_SUFFIX}`,
        steps: [
            {
                title: "Pick your Android browser",
                body: `Use [Firefox](${FIREFOX_ADDON_URL}) or [Edge](${EDGE_ADDON_URL}) for a one-tap store install, or Kiwi Browser to sideload the ZIP below.`,
            },
            { ...DOWNLOAD_STEP, title: "Kiwi: download the release ZIP" },
            {
                title: "Kiwi: open the extensions page",
                body: "Paste this into the address bar and press Enter:",
                code: "chrome://extensions",
            },
            {
                title: "Kiwi: turn on Developer mode",
                body: "Toggle the switch at the top of the extensions page.",
            },
            {
                title: "Kiwi: add the ZIP",
                body: `Tap the + (from .zip) button and pick the ZIP. ${LINK_STEP_BODY}`,
            },
        ],
    },
};

export const getInstallTarget = (id: string) =>
    INSTALL_TARGETS.find((target) => target.id === id);
