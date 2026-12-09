import type { IconType } from "react-icons";
import { FaAndroid, FaChrome, FaEdge, FaFirefoxBrowser } from "react-icons/fa6";
import { LuCirclePlay, LuEye, LuWaves } from "react-icons/lu";

export const DISCORD_SERVER_URL = "https://discord.gg/w9Q7YUrzpn";
export const GITHUB_REPO_URL = "https://github.com/anikehai/extension";
export const RELEASES_URL = `${GITHUB_REPO_URL}/releases/latest`;
export const ISSUES_URL = `${GITHUB_REPO_URL}/issues/new`;
export const EXTENSION_VERSION = "2.9.1";

/* ---------------- Hero: Discord preview ---------------- */

export const EPISODES = [
    {
        title: "Fruits Basket: The Final",
        episode: "Episode 10: I Just Love Her",
        duration: "23:50",
        startAt: "13:16",
    },
    {
        title: "Oshi no Ko",
        episode: "Episode 5: The Truth",
        duration: "24:00",
        startAt: "07:12",
    },
    {
        title: "Spy x Family",
        episode: "Episode 12: Interview",
        duration: "23:30",
        startAt: "15:16",
    },
    {
        title: "Demon Slayer: Kimetsu no Yaiba",
        episode: "Episode 8: Kagaya Ubuyashiki",
        duration: "24:10",
        startAt: "03:37",
    },
];

/* ---------------- Install switcher ---------------- */

export interface InstallTarget {
    id: string;
    label: string;
    icon: IconType;
    badge: string;
    title: string;
    description: string;
    cta: string;
    steps: { title: string; body: string }[];
}

const zip = (browser: string) => `anikehai-${EXTENSION_VERSION}-${browser}.zip`;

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
        badge: `v${EXTENSION_VERSION} · Temporary add-on`,
        title: "AniKehai for Firefox",
        description: "Load the release ZIP as a temporary add-on in Firefox.",
        cta: "Download Extension ZIP",
        steps: [
            {
                title: "Download & unzip",
                body: `Extract \`${zip("firefox")}\` to a permanent folder.`,
            },
            {
                title: "Load temporary add-on",
                body: "Open `about:debugging#/runtime/this-firefox`, choose Load Temporary Add-on, and select the manifest file.",
            },
            LINK_DISCORD_STEP,
        ],
    },
    {
        id: "edge",
        label: "Edge",
        icon: FaEdge,
        badge: `v${EXTENSION_VERSION} · Load unpacked`,
        title: "AniKehai for Edge",
        description:
            "Edge runs the Chromium build, so the same release ZIP works.",
        cta: "Download Extension ZIP",
        steps: [
            {
                title: "Download & unzip",
                body: `Extract \`${zip("chrome")}\` to a permanent folder.`,
            },
            {
                title: "Load unpacked",
                body: "Open `edge://extensions`, enable Developer mode, and select the folder.",
            },
            LINK_DISCORD_STEP,
        ],
    },
    {
        id: "chrome",
        label: "Chrome",
        icon: FaChrome,
        badge: `v${EXTENSION_VERSION} · Load unpacked`,
        title: "AniKehai for Chromium",
        description:
            "Works on Chrome, Brave, Vivaldi, and Opera while Chrome Web Store review completes.",
        cta: "Download Extension ZIP",
        steps: [
            {
                title: "Download & unzip",
                body: `Extract \`${zip("chrome")}\` to a permanent folder.`,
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
        badge: `v${EXTENSION_VERSION} · Kiwi Browser`,
        title: "AniKehai for Android",
        description:
            "Runs inside Kiwi Browser, which supports Chrome extensions on Android.",
        cta: "Download Extension ZIP",
        steps: [
            {
                title: "Download the ZIP",
                body: `Save \`${zip("chrome")}\` to your device.`,
            },
            {
                title: "Install in Kiwi",
                body: "Open `chrome://extensions` in Kiwi Browser, enable Developer mode, and add the ZIP.",
            },
            LINK_DISCORD_STEP,
        ],
    },
];

/* ---------------- Supported sites ---------------- */

export type SiteTone = "primary" | "plum" | "discord" | "warning";

export interface Site {
    name: string;
    domain: string;
    tone: SiteTone;
    initials?: string;
    icon?: IconType;
    /** Listed first in "Other supported sites" on every site page. */
    featured?: boolean;
}

export const SITES: Site[] = [
    {
        name: "Anikoto",
        domain: "anikototv.to",
        initials: "Ak",
        tone: "primary",
        featured: true,
    },
    {
        name: "Aniwave",
        domain: "aniwaves.ru",
        icon: LuWaves,
        tone: "discord",
        featured: true,
    },
    {
        name: "AnimePahe",
        domain: "animepahe.pw",
        initials: "AP",
        tone: "plum",
        featured: true,
    },
    {
        name: "HiAnime",
        domain: "hianime.fm",
        initials: "Hi",
        tone: "primary",
        featured: true,
    },
    {
        name: "Aniwatch",
        domain: "aniwatch.cx",
        icon: LuCirclePlay,
        tone: "warning",
        featured: true,
    },
    {
        name: "ReAnime",
        domain: "reanime.to",
        initials: "Re",
        tone: "plum",
        featured: true,
    },
    {
        name: "Miruro",
        domain: "miruro.cx",
        initials: "Mi",
        tone: "primary",
        featured: true,
    },
    {
        name: "KissAssAnime",
        domain: "kaa.lt",
        initials: "KA",
        tone: "discord",
        featured: true,
    },
    { name: "MyAnimeX", domain: "myanimex.com", initials: "MX", tone: "plum" },
    {
        name: "VoirAnime",
        domain: "voiranime.cx",
        icon: LuEye,
        tone: "primary",
        featured: true,
    },
    { name: "AniGum", domain: "anigum.com", initials: "AG", tone: "discord" },
    { name: "bAnime", domain: "banime.top", initials: "bA", tone: "warning" },
    { name: "AnimeX", domain: "animex.one", initials: "AX", tone: "primary" },
];

export const getSiteSlug = ({ name }: Site) => name.toLowerCase();

export const getSite = (slug: string) =>
    SITES.find((site) => getSiteSlug(site) === slug);

/** Sibling sites for a site page: featured first, then the rest, minus itself. */
export const getRelatedSites = (current: Site, limit = 8) =>
    [...SITES.filter((s) => s.featured), ...SITES.filter((s) => !s.featured)]
        .filter((s) => s.domain !== current.domain)
        .slice(0, limit);

/* ---------------- FAQ ---------------- */

export const FAQS = [
    {
        question: "Do I need a desktop app running?",
        answer: "No. Since v2, AniKehai runs 100% in your browser using Discord OAuth2 and WebSockets—no Electron app or background middleware.",
    },
    {
        question:
            "Rich Presence isn’t showing on my Discord profile—how do I fix it?",
        answer: "Make sure your Discord activity privacy settings allow sharing detected activities, then click the AniKehai icon and confirm your account is linked. Keep the anime tab open and playing. Still stuck? Check the troubleshooting guide.",
    },
    {
        question: "Can I hide what I’m watching without logging out?",
        answer: "Yes. Use the Pause and Privacy controls in the AniKehai popup to clear your presence instantly. Your Discord account stays linked, so you can turn it back on whenever you like.",
    },
    {
        question: "Why isn’t AniKehai on the Chrome Web Store yet?",
        answer: "The Chrome Web Store review is still in progress. Until it completes, load the release ZIP as an unpacked extension—it takes about a minute and works on Chrome, Brave, Vivaldi, and Opera.",
    },
    {
        question: "Does AniKehai work on Android?",
        answer: "Yes, through Kiwi Browser, which supports Chrome extensions on Android. Install the same release ZIP and link Discord the way you would on desktop.",
    },
];

/* ---------------- Compare: PreMiD ---------------- */

export const COMPARISON_ROWS = [
    {
        feature: "Needs a desktop app",
        anikehai: { text: "No", positive: true },
        premid: "No",
    },
    {
        feature: "Where it runs",
        anikehai: { text: "Inside your browser" },
        premid: "Inside your browser",
    },
    {
        feature: "Android support",
        anikehai: { text: "Yes", positive: true },
        premid: "Generally desktop only",
    },
    {
        feature: "Focus",
        anikehai: { text: "Anime only" },
        premid: "Many websites & services",
    },
    {
        feature: "One-click privacy toggle",
        anikehai: { text: "Yes", positive: true },
        premid: "Varies",
    },
];

export const CHOOSE_ANIKEHAI = [
    "You only need anime and want zero-config setup.",
    "You want Rich Presence from an Android browser.",
    "You want one-click Privacy Mode in the popup.",
];

export const CHOOSE_PREMID = [
    "You want presence for many services beyond anime.",
    "Your anime site isn’t supported by AniKehai yet.",
];

/* ---------------- Install guides (/install/[browser]) ---------------- */

export const LAST_UPDATED = "Nov 19, 2026";

export interface InstallGuide {
    title: string;
    intro: string;
    /** `body` supports `code` and **bold** markers; `code` renders a copy field. */
    steps: { title: string; body: string; code?: string }[];
}

const INTRO_SUFFIX =
    "Shows the anime you’re watching as a live Discord Rich Presence with zero desktop apps.";

const EXTRACT_STEP = {
    title: "Extract the ZIP",
    body: "Unzip it into a normal folder you won’t delete later.",
};

const LINK_STEP_BODY =
    "Click the AniKehai icon in your toolbar, press **Link with Discord**, and open any supported episode.";

export const INSTALL_GUIDES: Record<string, InstallGuide> = {
    chrome: {
        title: "How to install AniKehai on Chrome, Brave, Opera & Vivaldi",
        intro: `Loaded unpacked until we reach the Chrome Web Store. ${INTRO_SUFFIX}`,
        steps: [
            {
                title: "Download the release ZIP",
                body: `Grab \`${zip("chrome")}\` from GitHub Releases.`,
            },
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
        intro: `Edge runs the Chromium build, so you load the same release ZIP unpacked. ${INTRO_SUFFIX}`,
        steps: [
            {
                title: "Download the release ZIP",
                body: `Grab \`${zip("chrome")}\` from GitHub Releases.`,
            },
            EXTRACT_STEP,
            {
                title: "Open the extensions page",
                body: "Paste this into your address bar and press Enter:",
                code: "edge://extensions",
            },
            {
                title: "Turn on Developer mode",
                body: "Toggle Developer mode in the left sidebar of the extensions page.",
            },
            {
                title: "Click “Load unpacked”",
                body: `Select the folder you extracted. ${LINK_STEP_BODY}`,
            },
        ],
    },
    firefox: {
        title: "How to install AniKehai on Firefox",
        intro: `Loaded as a temporary add-on in Firefox. ${INTRO_SUFFIX}`,
        steps: [
            {
                title: "Download the release ZIP",
                body: `Grab \`${zip("firefox")}\` from GitHub Releases.`,
            },
            EXTRACT_STEP,
            {
                title: "Open the debugging page",
                body: "Paste this into your address bar and press Enter:",
                code: "about:debugging#/runtime/this-firefox",
            },
            {
                title: "Click “Load Temporary Add-on”",
                body: "Choose the manifest file inside the folder you extracted.",
            },
            {
                title: "Link Discord & watch",
                body: `${LINK_STEP_BODY} Temporary add-ons are removed when Firefox restarts.`,
            },
        ],
    },
    android: {
        title: "How to install AniKehai on Android",
        intro: `Android needs a Chromium browser that supports extensions, such as Kiwi Browser. ${INTRO_SUFFIX}`,
        steps: [
            {
                title: "Install Kiwi Browser",
                body: "Use a Chromium-based Android browser that supports extensions, such as Kiwi Browser.",
            },
            {
                title: "Download the release ZIP",
                body: `Save \`${zip("chrome")}\` from GitHub Releases to your device.`,
            },
            {
                title: "Open the extensions page",
                body: "Paste this into the address bar and press Enter:",
                code: "chrome://extensions",
            },
            {
                title: "Turn on Developer mode",
                body: "Toggle the switch at the top of the extensions page.",
            },
            {
                title: "Add the ZIP",
                body: `Tap the + (from .zip) button and pick the ZIP. ${LINK_STEP_BODY}`,
            },
        ],
    },
};

export const getInstallTarget = (id: string) =>
    INSTALL_TARGETS.find((target) => target.id === id);

/* ---------------- Troubleshooting ---------------- */

/** `body` supports `code`, **bold** and [link](/href) markers. */
export const TROUBLESHOOTING_STEPS = [
    {
        title: "1. Check the extension is connected",
        body: "Open the AniKehai popup from your toolbar. If it doesn’t say connected, press **Link with Discord** and approve OAuth2.",
    },
    {
        title: "2. Play an episode on a supported site",
        body: `AniKehai only updates while an episode is playing on one of the ${SITES.length} supported domains. [Check supported sites](/sites).`,
    },
    {
        title: "3. Turn on Discord’s “Share your activity” setting",
        body: "Enable **Activity Privacy → Share your activity** in Discord settings, then reload the episode.",
    },
    {
        title: "4. Check the privacy and broadcast toggles",
        body: "Privacy mode shows “Anime — Private Session.” Broadcast off sends nothing at all. Your Discord account stays linked either way.",
    },
    {
        title: "5. Use a supported browser",
        body: "Works on Firefox, Chrome, Edge, Brave, Opera, Vivaldi, and Android extension browsers (Kiwi/Lemur). Safari and iOS are not supported.",
    },
];

/* ---------------- Privacy policy ---------------- */

export const RELEASE_DATE = "November 19, 2026";
export const EFFECTIVE_DATE = RELEASE_DATE;
export const RELEASE_NOTES_URL = `${GITHUB_REPO_URL}/releases/tag/v${EXTENSION_VERSION}`;
export const ALL_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;

export const POLICY_SECTIONS = [
    { id: "legal-entity", label: "01. Legal Entity & Controller" },
    { id: "information", label: "02. Information We Process" },
    { id: "permissions", label: "03. Browser Permissions" },
    { id: "third-party", label: "04. Third-Party Services" },
    { id: "retention", label: "05. Retention & Your Rights" },
    { id: "disclaimers", label: "06. Disclaimers & Contact" },
];
