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
 * read the shared leaderboard through the same-origin route handler.
 */

export async function getChangelogs(
    limit = 20,
): Promise<ChangelogEntry[] | null> {
    "use cache";
    cacheTag("changelogs");
    const data = await fetchChangelogs(limit);
    cacheLife(
        data === null
            ? { stale: 10, revalidate: 30, expire: 120 }
            : { stale: 60, revalidate: 86400, expire: 172800 },
    );
    return data;
}

export async function getLeaderboard(
    period: LeaderboardPeriod = "weekly",
    limit = 10,
): Promise<LeaderboardResponse | null> {
    "use cache";
    const data = await fetchLeaderboard(period, limit);
    cacheLife(
        data === null
            ? { stale: 10, revalidate: 30, expire: 120 }
            : {
                  stale: 60,
                  revalidate: process.env.QUOTA_MODE === "conserve" ? 900 : 300,
                  expire: 3600,
              },
    );
    return data;
}

export async function getStats(): Promise<Stats | null> {
    "use cache";
    const data = await fetchStats();
    cacheLife(
        data === null
            ? { stale: 10, revalidate: 30, expire: 120 }
            : {
                  stale: 60,
                  revalidate: process.env.QUOTA_MODE === "conserve" ? 900 : 300,
                  expire: 3600,
              },
    );
    return data;
}

export async function getApiSites(): Promise<ApiSite[] | null> {
    "use cache";
    cacheTag("sites");
    const data = await fetchApiSites();
    cacheLife(
        data === null
            ? { stale: 10, revalidate: 30, expire: 120 }
            : { stale: 60, revalidate: 86400, expire: 172800 },
    );
    return data;
}

export async function getFaqs(): Promise<FaqEntry[] | null> {
    "use cache";
    cacheTag("faqs");
    const data = await fetchFaqs();
    cacheLife(
        data === null
            ? { stale: 10, revalidate: 30, expire: 120 }
            : { stale: 60, revalidate: 86400, expire: 172800 },
    );
    return data;
}

export async function getAnnouncement(): Promise<Announcement | null> {
    "use cache";
    cacheTag("announcement");
    const data = await fetchAnnouncement();
    cacheLife(
        data === undefined
            ? { stale: 10, revalidate: 30, expire: 120 }
            : { stale: 60, revalidate: 3600, expire: 7200 },
    );
    return data ?? null;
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
