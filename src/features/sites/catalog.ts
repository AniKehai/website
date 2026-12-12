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
        initials: "Ak",
        tone: "primary",
        featured: true,
    },
    {
        key: "aniwave",
        name: "AniWave",
        domains: ["aniwaves.ru"],
        tone: "discord",
        featured: true,
    },
    {
        key: "animepahe",
        name: "AnimePahe",
        domains: ["animepahe.pw"],
        initials: "AP",
        tone: "plum",
        featured: true,
    },
    {
        key: "hianime",
        name: "HiAnime",
        domains: ["hianime.fm"],
        initials: "Hi",
        tone: "primary",
        featured: true,
    },
    {
        key: "aniwatch",
        name: "AniWatch",
        domains: ["aniwatch.cx"],
        tone: "warning",
        featured: true,
    },
    {
        key: "reanime",
        name: "ReAnime",
        domains: ["reanime.bz", "reanime.cz", "reanime.wtf"],
        initials: "Re",
        tone: "plum",
        featured: true,
    },
    {
        key: "miruro",
        name: "Miruro",
        domains: ["www.miruro.cx", "miruro.cx"],
        initials: "Mi",
        tone: "primary",
        featured: true,
    },
    {
        key: "kaa",
        name: "KickAssAnime",
        domains: ["kaa.lt"],
        initials: "KA",
        tone: "discord",
        featured: true,
    },
    {
        key: "voiranime",
        name: "VoirAnime",
        domains: ["voiranime.cx"],
        tone: "primary",
        featured: true,
    },
    {
        key: "anigum",
        name: "AniGum",
        domains: ["anigum.com", "anirose.site"],
        initials: "AG",
        tone: "discord",
    },
    {
        key: "banime",
        name: "bAnime",
        domains: ["banime.top"],
        initials: "bA",
        tone: "warning",
    },
    {
        key: "animex",
        name: "AnimeX",
        domains: ["animex.one"],
        initials: "AX",
        tone: "primary",
    },
]);
