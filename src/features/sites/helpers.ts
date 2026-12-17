import type { Site } from "@/types/sites";
export const getSiteSlug = ({ key }: Site) => key;

/** Sibling sites for a site page: featured first, then the rest, minus itself. */
export const getRelatedSites = (current: Site, sites: Site[], limit = 8) =>
    [...sites.filter((s) => s.featured), ...sites.filter((s) => !s.featured)]
        .filter((s) => s.key !== current.key)
        .slice(0, limit);
