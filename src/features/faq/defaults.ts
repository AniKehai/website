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
        answer: "Yes. Go Incognito shows a generic Private Session. Hide Activity clears your anime status on Discord. Both pause new watch-time tracking. You can also disable individual sites.",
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
        answer: "Public leaderboard is off for new accounts. Enable it in Account to sync watch time. If you also belong to the AniKehai Discord server, your Discord ID, username, display name, avatar, rank and watch time can appear publicly. Turning it off discards unsynced time.",
    },
    {
        question: "What data does AniKehai collect?",
        answer: "Discord receives your activity. AniKehai stores your Discord profile and membership, and syncs watch time when you enable the public leaderboard. Daily usage statistics include a random installation ID, browser, OS and extension version. They are on by default in Chrome and Edge and optional in Firefox. The full details are in the [privacy policy](/privacy).",
    },
];
