import { cacheLife, cacheTag } from "next/cache";
import type { Site } from "@/data";
import { EXTENSION_VERSION } from "@/data";
import {
    type Announcement,
    type ApiSite,
    type ChangelogEntry,
    type FaqEntry,
    fetchAnnouncement,
    fetchApiSites,
    fetchChangelogs,
    fetchFaqs,
    fetchLeaderboard,
    fetchStats,
    type LeaderboardPeriod,
    type LeaderboardResponse,
    type Stats,
} from "@/lib/api";
import { cleanVersion } from "@/lib/format";
import { mergeSites } from "@/lib/sites";

/**
 * Server-only cached wrappers (Next 16 `cacheComponents`). Client components
 * must use the plain fetchers from `@/lib/api` instead.
 */

export async function getChangelogs(
    limit = 20,
): Promise<ChangelogEntry[] | null> {
    "use cache";
    cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
    cacheTag("changelogs");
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
    cacheTag("sites");
    return fetchApiSites();
}

export async function getFaqs(): Promise<FaqEntry[] | null> {
    "use cache";
    cacheLife({ stale: 300, revalidate: 600, expire: 86400 });
    cacheTag("faqs");
    return fetchFaqs();
}

export async function getAnnouncement(): Promise<Announcement | null> {
    "use cache";
    cacheLife({ stale: 60, revalidate: 120, expire: 3600 });
    cacheTag("announcement");
    return fetchAnnouncement();
}

/** Built-in sites with API-managed domains merged in, plus API-only extras. */
export async function getSites(): Promise<Site[]> {
    return mergeSites(await getApiSites());
}

/** Latest published version (changelog API), falling back to the bundled one. */
export async function getLatestVersion() {
    const entries = await getChangelogs(20);
    return entries?.[0] ? cleanVersion(entries[0].version) : EXTENSION_VERSION;
}
