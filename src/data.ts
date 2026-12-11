import type { IconType } from "react-icons";
import { FaAndroid, FaChrome, FaEdge, FaFirefoxBrowser } from "react-icons/fa6";
import { LuCirclePlay, LuEye, LuWaves } from "react-icons/lu";

export const DISCORD_SERVER_URL = "https://discord.gg/w9Q7YUrzpn";
export const GITHUB_REPO_URL = "https://github.com/AniKehai/extension";
export const RELEASES_URL = `${GITHUB_REPO_URL}/releases/latest`;
export const ALL_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;
export const ISSUES_URL = `${GITHUB_REPO_URL}/issues/new`;
export const FIREFOX_ADDON_URL =
    "https://addons.mozilla.org/en-US/firefox/addon/anikehai/";
export const EDGE_ADDON_URL =
    "https://microsoftedge.microsoft.com/addons/detail/anikehai/dakljfkcpimaaolpikgogaenlikiemha";

/** Bundled fallback; the live version comes from the changelog API when available. */
export const EXTENSION_VERSION = "3.0.0-alpha.5";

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
        badge: `v${EXTENSION_VERSION} · Firefox Add-ons`,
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
        badge: `v${EXTENSION_VERSION} · Edge Add-ons`,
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
        badge: `v${EXTENSION_VERSION} · Load unpacked`,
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
        badge: `v${EXTENSION_VERSION} · Kiwi Browser`,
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

/* ---------------- Supported sites ---------------- */

export type SiteTone = "primary" | "plum" | "discord" | "warning";

export interface Site {
    /** Matches the extension's scraper key; also the page slug. */
    key: string;
    name: string;
    /** Every domain the extension runs on (authoritative list). */
    domains: string[];
    /** Primary domain, `domains[0]`. */
    domain: string;
    tone: SiteTone;
    initials?: string;
    /** Listed first in "Other supported sites" on every site page. */
    featured?: boolean;
}

/** Icons are looked up by site key so `Site` stays serializable for client components. */
export const SITE_ICONS: Record<string, IconType> = {
    aniwave: LuWaves,
    aniwatch: LuCirclePlay,
    voiranime: LuEye,
};

const defineSites = (sites: Omit<Site, "domain">[]): Site[] =>
    sites.map((site) => ({ ...site, domain: site.domains[0] }));

export const SITES = defineSites([
    {
        key: "anikoto",
        name: "AniKoto",
        domains: [
            "anikototv.bz",
            "anikototv.se",
            "anikoto.me",
            "anikoto.net",
            "anikoto.cz",
        ],
        initials: "Ak",
        tone: "primary",
        featured: true,
    },
    {
        key: "aniwave",
        name: "AniWave",
        domains: ["aniwaves.ru"],
        tone: "discord",
        featured: true,
    },
    {
        key: "animepahe",
        name: "AnimePahe",
        domains: ["animepahe.pw"],
        initials: "AP",
        tone: "plum",
        featured: true,
    },
    {
        key: "hianime",
        name: "HiAnime",
        domains: ["hianime.fm"],
        initials: "Hi",
        tone: "primary",
        featured: true,
    },
    {
        key: "aniwatch",
        name: "AniWatch",
        domains: ["aniwatch.cx"],
        tone: "warning",
        featured: true,
    },
    {
        key: "reanime",
        name: "ReAnime",
        domains: ["reanime.bz", "reanime.cz", "reanime.wtf"],
        initials: "Re",
        tone: "plum",
        featured: true,
    },
    {
        key: "miruro",
        name: "Miruro",
        domains: ["www.miruro.cx"],
        initials: "Mi",
        tone: "primary",
        featured: true,
    },
    {
        key: "miruro-v2",
        name: "Miruro v2",
        domains: ["miruro.cx"],
        initials: "M2",
        tone: "primary",
    },
    {
        key: "kaa",
        name: "KickAssAnime",
        domains: ["kaa.lt"],
        initials: "KA",
        tone: "discord",
        featured: true,
    },
    {
        key: "myanimex",
        name: "MyAnimeX",
        domains: ["myanimex.com", "www.myanimex.com"],
        initials: "MX",
        tone: "plum",
    },
    {
        key: "voiranime",
        name: "VoirAnime",
        domains: ["voiranime.cx"],
        tone: "primary",
        featured: true,
    },
    {
        key: "anigum",
        name: "AniGum",
        domains: ["anigum.com", "anirose.site"],
        initials: "AG",
        tone: "discord",
    },
    {
        key: "banime",
        name: "bAnime",
        domains: ["banime.top"],
        initials: "bA",
        tone: "warning",
    },
    {
        key: "animex",
        name: "AnimeX",
        domains: ["animex.one"],
        initials: "AX",
        tone: "primary",
    },
]);

export const getSiteSlug = ({ key }: Site) => key;

export const getSite = (slug: string) =>
    SITES.find((site) => getSiteSlug(site) === slug);

/** Sibling sites for a site page: featured first, then the rest, minus itself. */
export const getRelatedSites = (
    current: Site,
    sites: Site[] = SITES,
    limit = 8,
) =>
    [...sites.filter((s) => s.featured), ...sites.filter((s) => !s.featured)]
        .filter((s) => s.key !== current.key)
        .slice(0, limit);

/* ---------------- FAQ ---------------- */

export const FAQS = [
    {
        question: "Do I need a desktop app running?",
        answer: "No. AniKehai runs entirely as a browser extension. You sign in with Discord (OAuth2) once, and it talks to Discord directly from your browser—no Electron app or background middleware.",
    },
    {
        question:
            "Rich Presence isn’t showing on my Discord profile—how do I fix it?",
        answer: "Make sure your Discord activity privacy settings allow sharing detected activities, then click the AniKehai icon and confirm you’re signed in and the activity toggle is on. Keep the anime tab open and playing. Still stuck? Check the troubleshooting guide.",
    },
    {
        question: "Can I hide what I’m watching without logging out?",
        answer: "Yes. Turn on Privacy Mode to mask your title and episode, or switch the activity toggle off to stop all Discord updates. You stay signed in either way, and you can also disable individual sites in settings.",
    },
    {
        question: "Where do I install AniKehai?",
        answer: "Firefox and Edge users can install from the official Firefox Add-ons and Microsoft Edge Add-ons stores, on desktop and Android. Chrome, Brave, Vivaldi, and Opera load the release ZIP as an unpacked extension while Chrome Web Store review completes.",
    },
    {
        question: "Does AniKehai work on Android?",
        answer: "Yes. Firefox for Android and Edge for Android install from their official stores. Kiwi Browser works too—install the release ZIP the same way as on desktop Chromium.",
    },
    {
        question: "What is the leaderboard, and is my watch time tracked?",
        answer: "The community leaderboard ranks viewers by watch time. It’s opt-in: when you enable it in the extension, your watch-time totals are stored on the AniKehai API, and you appear publicly only if you’re also a member of the AniKehai Discord server. Turn it off any time.",
    },
    {
        question: "What data does AniKehai collect?",
        answer: "Playback details stay in your browser and go to Discord to build your presence. If you sign in, the API stores a minimal Discord profile and your watch-time totals, and the extension sends anonymous install and error telemetry you can switch off. The full details are in the [privacy policy](/privacy).",
    },
];

export const getReleaseNotesUrl = (version: string) =>
    `${GITHUB_REPO_URL}/releases/tag/v${version.replace(/^v/i, "")}`;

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

export const EFFECTIVE_DATE = "December 9, 2026";

export const POLICY_SECTIONS = [
    { id: "legal-entity", label: "01. Legal Entity & Controller" },
    { id: "information", label: "02. Information We Process" },
    { id: "permissions", label: "03. Browser Permissions" },
    { id: "third-party", label: "04. Third-Party Services" },
    { id: "retention", label: "05. Retention & Your Rights" },
    { id: "disclaimers", label: "06. Disclaimers & Contact" },
];
