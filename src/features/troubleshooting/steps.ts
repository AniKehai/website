/* ---------------- Troubleshooting ---------------- */

/** `body` supports `code`, **bold** and [link](/href) markers. */
export const TROUBLESHOOTING_STEPS = [
    {
        title: "1. Check the extension is connected",
        body: "Open the AniKehai popup from your toolbar. If it doesn’t say connected, press **Link with Discord** and approve OAuth2.",
    },
    {
        title: "2. Play an episode on a supported site",
        body: `Check the exact domain in the [site directory](/sites). Open an episode and compare the **Now** tab with the player. On [AnimeSuge](/sites/anisuge), look for the episode in the address. On [AnimeUnity](/sites/animeunity), check the browser tab title.`,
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
        title: "5. Check the episode after autoplay",
        body: "If Discord shows the previous episode, compare the [HiAnime server notice](/sites/hianime), [Miruro watch page](/sites/miruro) or [AnimePahe episode menu](/sites/animepahe) with **Now**. Reselect the episode and resume playback.",
    },
    {
        title: "6. Use a supported browser",
        body: "On desktop, use Chrome, Brave, Opera, Vivaldi, Firefox or Edge. On [Android](/install/android), try Firefox or check availability in Edge. Chrome for Android, Safari and iOS are unsupported.",
    },
];
