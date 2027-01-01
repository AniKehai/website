// Examples follow the v3 episode readers. These are illustrative inputs, not playback logs.
export interface EpisodeCheck {
    question: string;
    answer: string;
    example: string;
    number: string;
}

export const episodeChecks: Partial<Record<string, EpisodeCheck>> = {
    anidap: {
        question: "Where does Anidap show the episode title?",
        answer: "Check the Episode line below the series heading. If it only shows a number, AniKehai also checks the matching link in Anidap’s episode previews for a title.",
        example: "Episode 6 in the preview list",
        number: "6",
    },
    anify: {
        question: "Why does Anify show the number only once?",
        answer: "On Anify, open an episode under /watch/ and check the last part of the address. AniKehai reads the episode there and skips names that simply repeat the number.",
        example: "Watch address ending in /7",
        number: "7",
    },
    anigum: {
        question: "Which number in the AniGum counter is my episode?",
        answer: "AniGum shows the current episode alongside the series total in its navigation counter. AniKehai uses the first number. Check that the counter changes when you move to the next episode.",
        example: "Episode counter 4 / 12",
        number: "4",
    },
    anikage: {
        question: "What if the Anikage heading repeats the episode number?",
        answer: "Select an episode on the Anikage watch page and look for ep= in the address. If the heading just says Episode 5, for example, AniKehai skips the repeated title.",
        example: "Watch page with ?ep=5",
        number: "5",
    },
    anikoto: {
        question: "Why is my AniKoto episode missing a name?",
        answer: "AniKoto shows the episode number near the player and the title in the active episode row. If the number updates but the title is missing, check whether that row includes an episode name.",
        example: "Player label Episode 9",
        number: "9",
    },
    animegg: {
        question: "What should I check after switching AnimeGG servers?",
        answer: "The heading supplies the series and episode. Playback progress comes from the active server tab. If the title looks right but the timer is stuck, check that the video is playing in the selected tab.",
        example: "Selected server with heading Episode 8",
        number: "8",
    },
    animenexus: {
        question:
            "Why does Anime Nexus show a new number before the title changes?",
        answer: "Check the last part of the Anime Nexus watch address. If it starts with episode- followed by a number, AniKehai uses that number even if the page still shows the previous episode.",
        example: "Watch address ending in /episode-6",
        number: "6",
    },
    animepahe: {
        question: "Why is the previous AnimePahe episode still showing?",
        answer: "Compare the episode menu above the player with the Now tab. Select the correct episode and start playback again if the menu still points to the old one. AnimePahe supplies an episode label but no separate episode name.",
        example: "Episode 10 selected in the menu",
        number: "10",
    },
    animesaturn: {
        question: "How does AnimeSaturn display a half episode?",
        answer: "In the watch address, a dash separates the whole and fractional parts of an episode number. AniKehai converts the dash to a decimal point and removes the (ITA) suffix from the series name.",
        example: "Episode address ending in ep-12-5",
        number: "12.5",
    },
    animeunity: {
        question: "Why does the AnimeUnity address show a different number?",
        answer: "Look for Episodio followed by a number in the AnimeUnity tab title. The number at the end of the page address identifies the video and can differ from the episode number.",
        example: "Browser tab showing Episodio 4",
        number: "4",
    },
    animex: {
        question: "What if AnimeX only shows the series title?",
        answer: "On AnimeX, check the current episode label and the highlighted episode in the list. If only the series name appears, make sure the selected episode has a title on the page.",
        example: "Highlighted row 3. The Journey",
        number: "3",
    },
    animexin: {
        question:
            "Where does AnimeXin get the number if the heading is incomplete?",
        answer: "Check the AnimeXin episode heading and browser tab title. If neither contains an episode number, AniKehai looks for a number after -episode- in the address.",
        example: "Address ending in -episode-11",
        number: "11",
    },
    anipm: {
        question: "How can I tell if ani.pm has opened an episode?",
        answer: "On ani.pm and its mirrors, select an episode before starting playback. If the address stays on the series page, check for an ep parameter and confirm the player heading has updated.",
        example: "Episode address ending in /episode-2",
        number: "2",
    },
    anisuge: {
        question: "Why does AnimeSuge’s series page leave my status empty?",
        answer: "On AnimeSuge or suge.to, select an episode so the address ends in a segment like ep-3. The series overview alone doesn’t identify the current episode.",
        example: "AnimeSuge address ending in /ep-3",
        number: "3",
    },
    anitaku: {
        question: "Where should I look for the Anitaku episode number?",
        answer: "Check that the Anitaku episode heading includes Episode followed by a number. AniKehai reads the series separately from the link next to the episode list.",
        example: "Page heading ending in Episode 7",
        number: "7",
    },
    aniwatch: {
        question: "Why does the AniWatch series name differ on Discord?",
        answer: "AniWatch can display a translated series title. AniKehai prefers the English name when AniWatch supplies it, so your Discord title may differ from the one on screen.",
        example: "Active episode 4 with a translated series title",
        number: "4",
    },
    aniwave: {
        question: "Why does AniWave sometimes show a number without a name?",
        answer: "AniWave can show episode numbers without names. Check the highlighted row in the episode list. AniKehai reads the episode name from that row when available.",
        example: "Highlighted row with number 9 only",
        number: "9",
    },
    aniworld: {
        question: "How does AniWorld distinguish a season from an episode?",
        answer: "On AniWorld, open a specific Folge within a Staffel. An address ending in staffel-2/episode-3 identifies Episode 3 within that season.",
        example: "Address ending in /staffel-2/episode-3",
        number: "3",
    },
    anizone: {
        question: "What changes when I leave the AniZone series overview?",
        answer: "Choose an episode on AniZone and check that the address includes another segment after the series name. AniKehai reads the episode there and the anime title from the linked heading.",
        example: "Episode address ending in /6",
        number: "6",
    },
    banime: {
        question: "What if bAnime’s heading and sidebar disagree?",
        answer: "AniKehai uses the heading number first and checks the selected sidebar row if the number is missing. It ignores a sidebar title from a different episode while the page is updating.",
        example: "Heading for Episode 8 while the sidebar catches up",
        number: "8",
    },
    hianime: {
        question: "Why is the HiAnime title out of sync after autoplay?",
        answer: "HiAnime displays the episode number in the server notice and the name in the selected episode row. If the two disagree after autoplay, select the episode again before switching servers.",
        example: "Server notice showing Episode 6",
        number: "6",
    },
    justanime: {
        question:
            "What if JustAnime starts the next episode but the number stays the same?",
        answer: "Look for /episode/ followed by the episode number in the JustAnime watch address. If the number stays the same after autoplay, open the next episode directly from the list.",
        example: "Watch address ending in /episode/8",
        number: "8",
    },
    kotoplay: {
        question: "Where is the episode name on Aniyan and KotoPlay?",
        answer: "Aniyan and KotoPlay share one site setting. Check the matching episode in the episode panel. AniKehai looks for the episode name in that link’s tooltip.",
        example: "Episode 7 selected in the episode panel",
        number: "7",
    },
    lunarx: {
        question: "Which part of the LunarX address is the episode?",
        answer: "LunarX watch addresses contain the series, season and episode numbers. If the status looks wrong after switching seasons, check both the season and the final episode number in the address.",
        example: "Season 2 address ending in /2/5",
        number: "5",
    },
    miruro: {
        question: "Why does my Miruro series page show no activity?",
        answer: "Open an episode on a /watch/ page. Depending on the Miruro layout, AniKehai checks the selected episode or the heading above the player. If neither has a number, it checks the ep parameter in the address. After autoplay, compare the selected row with the Now tab.",
        example: "Selected episode 5 on a /watch/ page",
        number: "5",
    },
    mkissa: {
        question: "Does switching from sub to dub change the MKissa episode?",
        answer: "Check that the MKissa address ends in -sub or -dub. Both versions use the same episode number, and AniKehai checks the current episode notes for its title.",
        example: "Either p-9-sub or p-9-dub",
        number: "9",
    },
    reanime: {
        question: "Why is ReAnime still showing the last episode?",
        answer: "On ReAnime, use a watch page with /watch/ in the address. The tab title normally contains the series and episode number. If the title hasn’t changed after switching episodes, reload the watch page.",
        example: "Tab title ending in Episode 6 | Re:ANIME",
        number: "6",
    },
    uniquestream: {
        question: "How does UniqueStream combine a badge and a player heading?",
        answer: "Check the highlighted episode badge on UniqueStream. AniKehai uses its number first, then looks in the player heading for a title such as E3 – The Journey.",
        example: "Badge 3 with the heading E3 – The Journey",
        number: "3",
    },
    voiranime: {
        question:
            "Why does VoirAnime’s chapter number lose its leading zeroes?",
        answer: "VoirAnime uses the selected chapter to identify the episode. Leading zeroes are removed, so Episode 003 can appear as Episode 3 on Discord.",
        example: "Selected chapter 003",
        number: "3",
    },
    yenime: {
        question: "Why is Yenime slow to show the series name?",
        answer: "Wait for the dots beside the Yenime player to change into the series name. If the episode label is missing, AniKehai uses the episode in the watch address.",
        example: "Watch address ending in /12 while the label loads",
        number: "12",
    },
};
