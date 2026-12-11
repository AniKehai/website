import { SITES, type Site } from "@/data";
import { type ApiSite, mergeSiteDomains } from "@/lib/api";
import { getInitials } from "@/lib/format";

/**
 * Local (extension-authoritative) sites with API domains merged in, followed by
 * sites that exist only in the API (added from the admin panel).
 */
export const mergeSites = (apiSites: ApiSite[] | null): Site[] => {
    const known = new Set(SITES.map(({ key }) => key));

    const merged = SITES.map((site) => ({
        ...site,
        domains: mergeSiteDomains(site, apiSites),
    }));

    const extras: Site[] = (apiSites ?? [])
        .filter(
            ({ key, displayName, domains }) =>
                !known.has(key) && displayName && domains.length > 0,
        )
        .map(({ key, displayName, domains }) => ({
            key,
            name: displayName,
            domains,
            domain: domains[0],
            tone: "plum",
            initials: getInitials(displayName).slice(0, 2),
        }));

    return [...merged, ...extras];
};
