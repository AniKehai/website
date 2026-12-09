import { cacheLife } from "next/cache";
import { EXTENSION_VERSION } from "@/data";
import {
    type ApiSite,
    type ChangelogEntry,
    fetchApiSites,
    fetchChangelogs,
    fetchLeaderboard,
    fetchStats,
    type LeaderboardPeriod,
    type LeaderboardResponse,
    type Stats,
} from "@/lib/api";
import { cleanVersion } from "@/lib/format";

/**
 * Server-only cached wrappers (Next 16 `cacheComponents`). Client components
 * must use the plain fetchers from `@/lib/api` instead.
 */

export async function getChangelogs(
    limit = 20,
): Promise<ChangelogEntry[] | null> {
    "use cache";
    cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
    return fetchChangelogs(limit);
}

export async function getLeaderboard(
    period: LeaderboardPeriod = "weekly",
    limit = 10,
): Promise<LeaderboardResponse | null> {
    "use cache";
    cacheLife({ stale: 60, revalidate: 120, expire: 3600 });
    return fetchLeaderboard(period, limit);
}

export async function getStats(): Promise<Stats | null> {
    "use cache";
    cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
    return fetchStats();
}

export async function getApiSites(): Promise<ApiSite[] | null> {
    "use cache";
    cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });
    return fetchApiSites();
}

/** Latest published version (changelog API), falling back to the bundled one. */
export async function getLatestVersion() {
    const entries = await getChangelogs(20);
    return entries?.[0] ? cleanVersion(entries[0].version) : EXTENSION_VERSION;
}
