export const DISCORD_SERVER_URL = "https://discord.gg/w9Q7YUrzpn";
export const GITHUB_REPO_URL = "https://github.com/AniKehai/extension";
export const CHROME_ID = "oojiadnngkfbcmmgkfllpnfjmhfgnpab";
export const CHROME_STORE_URL = `https://chromewebstore.google.com/detail/${CHROME_ID}`;
export const ALL_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;
export const ISSUES_URL = `${GITHUB_REPO_URL}/issues/new`;
export const FIREFOX_ADDON_URL =
    "https://addons.mozilla.org/en-US/firefox/addon/anikehai/";
export const EDGE_ID = "dakljfkcpimaaolpikgogaenlikiemha";
export const EDGE_ADDON_URL = `https://microsoftedge.microsoft.com/addons/detail/anikehai/${EDGE_ID}`;

export const getReleaseNotesUrl = (version: string) =>
    `${GITHUB_REPO_URL}/releases/tag/v${version.replace(/^v/i, "")}`;

export const isExternal = (href: string) => href.startsWith("http");
