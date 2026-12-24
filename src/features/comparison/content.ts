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
    "You want to hide your anime activity or show a private session.",
];

export const CHOOSE_PREMID = [
    "You want presence for many services beyond anime.",
    "Your anime site isn’t supported by AniKehai yet.",
];
