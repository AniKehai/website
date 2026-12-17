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
