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
    voiranime:
        "VoirAnime uses the selected chapter to identify the episode. Leading zeroes are removed, so Episode 003 can appear as Episode 3 on Discord.",
    anigum: "AniGum shows the current episode alongside the series total in its navigation counter. AniKehai uses the first number. Check that the counter changes when you move to the next episode.",
    banime: "On bAnime, check both the episode heading and the selected sidebar row. AniKehai can read the number from the sidebar if the heading has no episode number.",
    animex: "On AnimeX, check the current episode label and the highlighted episode in the list. If only the series name appears, make sure the selected episode has a title on the page.",
    anidap: "Check the Episode line below the series heading. If it only shows a number, AniKehai also checks the matching link in Anidap’s episode previews for a title.",
    anify: "On Anify, open an episode under /watch/ and check the last part of the address. AniKehai reads the episode there and skips names that simply repeat the number.",
    anikage:
        "Select an episode on the Anikage watch page and look for ep= in the address. If the heading just says Episode 5, for example, Discord shows the number without repeating it as a title.",
    animegg:
        "Keep the AnimeGG episode page open and play the video in the selected server tab. AniKehai checks that tab for progress and reads the series and episode from the page heading.",
    animenexus:
        "Check the last part of the Anime Nexus watch address. If it starts with episode- followed by a number, AniKehai uses that number even if the page still shows the previous episode.",
    animesaturn:
        "AnimeSaturn uses a dash for fractional episodes in the address. For example, ep-12-5 appears as Episode 12.5 on Discord. AniKehai also removes the (ITA) suffix from the series name.",
    animeunity:
        "Look for Episodio followed by a number in the AnimeUnity tab title. The number at the end of the page address identifies the video and can differ from the episode number.",
    animexin:
        "Check the AnimeXin episode heading and browser tab title. If neither contains an episode number, AniKehai looks for a number after -episode- in the address.",
    anipm: "On ani.pm and its mirrors, select an episode before starting playback. If the address stays on the series page, check for an ep parameter and confirm the player heading has updated.",
    anisuge:
        "On AnimeSuge or suge.to, select an episode so the address ends in a segment like ep-3. The series overview alone doesn’t identify the current episode.",
    anitaku:
        "Check that the Anitaku episode heading includes Episode followed by a number. AniKehai reads the series separately from the link next to the episode list.",
    aniworld:
        "On AniWorld, open a specific Folge within a Staffel. An address ending in staffel-2/episode-3 identifies Episode 3 within that season.",
    anizone:
        "Choose an episode on AniZone and check that the address includes another segment after the series name. AniKehai reads the episode there and the anime title from the linked heading.",
    justanime:
        "Look for /episode/ followed by the episode number in the JustAnime watch address. If the number stays the same after autoplay, open the next episode directly from the list.",
    kotoplay:
        "Aniyan and KotoPlay share one site setting. Check the matching episode in the episode panel. AniKehai looks for the episode name in that link’s tooltip.",
    lunarx: "LunarX watch addresses contain the series, season and episode numbers. If the status looks wrong after switching seasons, check both the season and the final episode number in the address.",
    mkissa: "Check that the MKissa address ends in -sub or -dub. Both versions use the same episode number, and AniKehai checks the current episode notes for its title.",
    uniquestream:
        "Check the highlighted episode badge on UniqueStream. AniKehai uses its number first, then looks in the player heading for a title such as E3 – The Journey.",
    yenime: "Wait for the dots beside the Yenime player to change into the series name. If the episode label is missing, AniKehai uses the episode in the watch address.",
};
