// Match these checks to the episode readers in the extension's scraper modules.
export const detectionTips: Partial<Record<string, string>> = {
    anikoto:
        "AniKoto shows the episode number near the player and the title in the active episode row. If the number updates but the title is missing, check whether that row includes an episode name.",
    aniwave:
        "AniWave can show episode numbers without names. Check the highlighted row in the episode list. AniKehai reads the episode name from that row when available.",
    animepahe:
        "AnimePahe supplies the episode number through the episode menu. If Discord shows the previous episode, check which episode is selected in that menu and restart playback.",
    hianime:
        "HiAnime displays the episode number in the server notice and the name in the selected episode row. If the two disagree after autoplay, select the episode again before switching servers.",
    aniwatch:
        "AniWatch can display a translated series title. AniKehai prefers the English name when AniWatch supplies it, so your Discord title may differ from the one on screen.",
    reanime:
        "On ReAnime, use a watch page with /watch/ in the address. The tab title normally contains the series and episode number. If the title hasn’t changed after switching episodes, reload the watch page.",
    miruro: "On Miruro, the series page and the player have different addresses. Start the episode and look for /watch/ in the address bar, then check the episode heading above the player.",
    kaa: "KickAssAnime includes the series and episode number in the browser tab title. If your status is missing, check that you opened an episode and the tab title includes its number.",
    voiranime:
        "VoirAnime uses the selected chapter to identify the episode. Leading zeroes are removed, so Episode 003 can appear as Episode 3 on Discord.",
    anigum: "AniGum shows the current episode alongside the series total in its navigation counter. AniKehai uses the first number. Check that the counter changes when you move to the next episode.",
    banime: "On bAnime, check both the episode heading and the selected sidebar row. AniKehai can read the number from the sidebar if the heading has no episode number.",
    animex: "On AnimeX, check the current episode label and the highlighted episode in the list. If only the series name appears, make sure the selected episode has a title on the page.",
};
