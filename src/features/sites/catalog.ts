import type { Site } from "@/types/sites";

const defineSites = (sites: Omit<Site, "domain">[]): Site[] =>
    sites.map((site) => ({ ...site, domain: site.domains[0] }));

export const SITES = defineSites([
    {
        key: "anidap",
        name: "Anidap",
        domains: ["anidap.lol"],
    },
    {
        key: "anify",
        name: "Anify",
        domains: ["anify.to", "www.anify.to"],
    },
    {
        key: "anigum",
        name: "AniGum",
        domains: ["anigum.com", "anirose.site"],
    },
    {
        key: "anikage",
        name: "Anikage",
        domains: ["anikage.cc"],
    },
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
        featured: true,
    },
    {
        key: "animegg",
        name: "AnimeGG",
        domains: ["animegg.org", "www.animegg.org"],
    },
    {
        key: "animenexus",
        name: "Anime Nexus",
        domains: ["anime.nexus"],
    },
    {
        key: "animepahe",
        name: "AnimePahe",
        domains: ["animepahe.pw"],
        featured: true,
    },
    {
        key: "animesaturn",
        name: "AnimeSaturn",
        domains: ["animesaturn.net", "www.animesaturn.net"],
    },
    {
        key: "animeunity",
        name: "AnimeUnity",
        domains: ["animeunity.cv", "animeunity.cx"],
    },
    {
        key: "animex",
        name: "AnimeX",
        domains: ["animex.one"],
    },
    {
        key: "animexin",
        name: "AnimeXin",
        domains: ["animexin.dev"],
    },
    {
        key: "anipm",
        name: "ani.pm",
        domains: ["anipm.pk", "lite.anipm.pk", "ani.nz", "ani.vg"],
    },
    {
        key: "anisuge",
        name: "AnimeSuge",
        domains: ["anisuge.tv", "suge.to"],
    },
    {
        key: "anitaku",
        name: "Anitaku",
        domains: ["anitaku.io"],
    },
    {
        key: "aniwatch",
        name: "AniWatch",
        domains: ["aniwatch.cx"],
        featured: true,
    },
    {
        key: "aniwave",
        name: "AniWave",
        domains: ["aniwave.ms"],
        featured: true,
    },
    {
        key: "aniworld",
        name: "AniWorld",
        domains: ["aniworld.to"],
    },
    {
        key: "anizone",
        name: "AniZone",
        domains: ["anizone.to"],
    },
    {
        key: "banime",
        name: "bAnime",
        domains: ["banime.top"],
    },
    {
        key: "hianime",
        name: "HiAnime",
        domains: ["hianime.fm"],
        featured: true,
    },
    {
        key: "justanime",
        name: "JustAnime",
        domains: ["justanime.to"],
    },
    {
        key: "kotoplay",
        name: "Aniyan",
        domains: ["aniyan.to", "kotoplay.to", "kotoplay.tv"],
    },
    {
        key: "lunarx",
        name: "LunarX",
        domains: ["lunarx.cz", "lunarx.lol"],
    },
    {
        key: "miruro",
        name: "Miruro",
        domains: ["miruro.cx", "www.miruro.cx"],
        featured: true,
    },
    {
        key: "mkissa",
        name: "MKissa",
        domains: ["mkissa.to"],
    },
    {
        key: "reanime",
        name: "ReAnime",
        domains: ["reanime.bz", "reanime.cz", "reanime.wtf"],
        featured: true,
    },
    {
        key: "uniquestream",
        name: "UniqueStream",
        domains: ["anime.uniquestream.net"],
    },
    {
        key: "voiranime",
        name: "VoirAnime",
        domains: ["voiranime.cx"],
        featured: true,
    },
    {
        key: "yenime",
        name: "Yenime",
        domains: ["yenime.net", "www.yenime.net"],
    },
]);
