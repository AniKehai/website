import type { Site } from "@/types/sites";

const defineSites = (sites: Omit<Site, "domain">[]): Site[] =>
    sites.map((site) => ({ ...site, domain: site.domains[0] }));

export const SITES = defineSites([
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
        key: "aniwave",
        name: "AniWave",
        domains: ["aniwaves.ru"],
        featured: true,
    },
    {
        key: "animepahe",
        name: "AnimePahe",
        domains: ["animepahe.pw"],
        featured: true,
    },
    {
        key: "hianime",
        name: "HiAnime",
        domains: ["hianime.fm"],
        featured: true,
    },
    {
        key: "aniwatch",
        name: "AniWatch",
        domains: ["aniwatch.cx"],
        featured: true,
    },
    {
        key: "reanime",
        name: "ReAnime",
        domains: ["reanime.bz", "reanime.cz", "reanime.wtf"],
        featured: true,
    },
    {
        key: "miruro",
        name: "Miruro",
        domains: ["www.miruro.cx", "miruro.cx"],
        featured: true,
    },
    {
        key: "kaa",
        name: "KickAssAnime",
        domains: ["kaa.lt"],
        featured: true,
    },
    {
        key: "voiranime",
        name: "VoirAnime",
        domains: ["voiranime.cx"],
        featured: true,
    },
    {
        key: "anigum",
        name: "AniGum",
        domains: ["anigum.com", "anirose.site"],
    },
    {
        key: "banime",
        name: "bAnime",
        domains: ["banime.top"],
    },
    {
        key: "animex",
        name: "AnimeX",
        domains: ["animex.one"],
    },
]);
