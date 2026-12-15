import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { mergeSites } from "@/features/sites/merge";
import {
    conservingQuota,
    fetchAnnouncement,
    fetchApiSites,
    fetchChangelogs,
    fetchFaqs,
    fetchLeaderboard,
    fetchStats,
} from "@/shared/api/public";
import { cleanVersion } from "@/shared/format";
import type {
    Announcement,
    ChangelogEntry,
    FaqEntry,
    LeaderboardPeriod,
    LeaderboardResponse,
    Stats,
} from "@/types/api";
import type { Site } from "@/types/sites";

type Profile = "content" | "live" | "announcement";
function setLifetime(profile: Profile, failed: boolean) {
    if (failed) {
        // Keep fallback data prerenderable while retrying after 30 seconds.
        cacheLife({ stale: 30, revalidate: 30, expire: 300 });
        return;
    }
    const profiles = {
        content: { revalidate: 86400, expire: 172800 },
        announcement: { revalidate: 3600, expire: 7200 },
        live: {
            revalidate: conservingQuota() ? 900 : 300,
            expire: 3600,
        },
    };
    cacheLife({ stale: 60, ...profiles[profile] });
}

export async function getChangelogs(
    limit = 20,
): Promise<ChangelogEntry[] | null> {
    "use cache";
    cacheTag("changelogs");
    const data = await fetchChangelogs(limit);
    setLifetime("content", data === null);
    return data;
}

export async function getLeaderboard(
    period: LeaderboardPeriod = "weekly",
    limit = 10,
): Promise<LeaderboardResponse | null> {
    "use cache";
    const data = await fetchLeaderboard(period, limit);
    setLifetime("live", data === null);
    return data;
}

export async function getStats(): Promise<Stats | null> {
    "use cache";
    const data = await fetchStats();
    setLifetime("live", data === null);
    return data;
}

export async function getSites(): Promise<Site[]> {
    "use cache";
    cacheTag("sites");
    const data = await fetchApiSites();
    setLifetime("content", data === null);
    return mergeSites(data);
}

export async function getFaqs(): Promise<FaqEntry[] | null> {
    "use cache";
    cacheTag("faqs");
    const data = await fetchFaqs();
    setLifetime("content", data === null);
    return data;
}

export async function getAnnouncement(): Promise<Announcement | null> {
    "use cache";
    cacheTag("announcement");
    const data = await fetchAnnouncement();
    setLifetime("announcement", data === undefined);
    return data ?? null;
}

export async function getLatestVersion() {
    const entries = await getChangelogs(20);
    return entries?.[0] ? cleanVersion(entries[0].version) : null;
}
