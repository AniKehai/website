import type { Site } from "@/types/sites";

export const getSiteSlug = ({ key }: Site) => encodeURIComponent(key);

// Start with neighbors so every guide receives links, including API additions.
// Fill the other slots with similar episode readers, then featured guides.
export function getRelatedSites(current: Site, sites: Site[], limit = 8) {
    const index = sites.findIndex(({ key }) => key === current.key);
    const others = [
        ...sites.slice(index + 1),
        ...sites.slice(0, Math.max(0, index)),
    ];
    const neighbors = others.splice(0, Math.ceil(limit / 2));
    const priority = (site: Site) =>
        site.reader && site.reader === current.reader
            ? 2
            : Number(!!site.featured);
    others.sort((a, b) => priority(b) - priority(a));
    return [...neighbors, ...others].slice(0, limit);
}
