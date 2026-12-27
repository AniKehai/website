/* ---------------- Troubleshooting ---------------- */

/** `body` supports `code`, **bold** and [link](/href) markers. */
export const TROUBLESHOOTING_STEPS = [
    {
        title: "1. Check the extension is connected",
        body: "Open the AniKehai popup from your toolbar. If it doesn’t say connected, press **Link with Discord** and approve OAuth2.",
    },
    {
        title: "2. Play an episode on a supported site",
        body: `AniKehai only updates while an episode is playing on a supported domain. [Check supported sites](/#sites).`,
    },
    {
        title: "3. Turn on Discord’s “Share your activity” setting",
        body: "Enable **Activity Privacy → Share your activity** in Discord settings, then reload the episode.",
    },
    {
        title: "4. Check the privacy and broadcast toggles",
        body: "Turn off **Hide Activity** to share your status. If the title is private, check **Go Incognito**. To show episode names, enable **Show Episode Title**.",
    },
    {
        title: "5. Use a supported browser",
        body: "On desktop, use Chrome, Brave, Opera, Vivaldi, Firefox or Edge. On [Android](/install/android), try Firefox or check availability in Edge. Chrome for Android, Safari and iOS are unsupported.",
    },
];
