import { SITES } from "@/features/sites/catalog";
import { getInitials } from "@/shared/format";
import type { ApiSite } from "@/types/api";
import type { Site } from "@/types/sites";

// The API augments extension domains. Keep built-in support even during outages.
export function mergeSites(apiSites: ApiSite[] | null): Site[] {
    const byKey = new Map(SITES.map((site) => [site.key, site]));
    for (const row of apiSites ?? []) {
        if (
            !row ||
            typeof row.key !== "string" ||
            !row.key ||
            typeof row.displayName !== "string" ||
            !Array.isArray(row.domains)
        )
            continue;
        const name = row.displayName.trim();
        const domains = row.domains
            .filter((domain) => typeof domain === "string" && domain.trim())
            .map((domain) => domain.trim());
        if (!name || !domains.length) continue;
        const base = byKey.get(row.key);
        byKey.set(
            row.key,
            base
                ? {
                      ...base,
                      name,
                      domains: [...new Set([...base.domains, ...domains])],
                  }
                : {
                      key: row.key,
                      name,
                      domain: domains[0],
                      domains: [...new Set(domains)],
                      tone: "plum",
                      initials: getInitials(name).slice(0, 2),
                  },
        );
    }
    return [...byKey.values()];
}
