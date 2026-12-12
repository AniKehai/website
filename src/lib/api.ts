/**
 * Typed, failure-tolerant client for the public AniKehai API.
 * Every fetcher resolves to `null` on network/HTTP/shape errors so SSR and
 * `next build` never crash when the API is unreachable.
 */

export const API_URL = (
    process.env.NEXT_PUBLIC_API_URL || "https://api.anikehai.workers.dev"
).replace(/\/$/, "");

const TIMEOUT_MS = 8000;

export type LeaderboardPeriod = "daily" | "weekly" | "monthly" | "all_time";

export interface ChangelogEntry {
    id: number;
    /** e.g. "3.0.0" or "v3.0.0" */
    version: string;
    title: string;
    /** ISO datetime */
    publishedAt: string;
    changes: {
        added: string[];
        fixed: string[];
        improved: string[];
    };
}

export interface LeaderboardEntry {
    discordId: string;
    username: string;
    globalName: string | null;
    avatarHash: string | null;
    watchSeconds: number;
    rank: number;
}

export interface LeaderboardResponse {
    period: LeaderboardPeriod;
    periodKey: string;
    entries: LeaderboardEntry[];
}

export interface Stats {
    dailyActiveUsers: number;
    weeklyActiveUsers: number;
}

export interface FaqEntry {
    id: number;
    question: string;
    answer: string;
    sortOrder: number;
}

export type AnnouncementLevel = "info" | "warning" | "success";

export interface Announcement {
    id: number;
    message: string;
    level: AnnouncementLevel;
    /** Optional "Learn more" link: a site path or an https URL. */
    href: string | null;
    active: boolean;
    updatedAt: string;
}

export interface ApiSite {
    key: string;
    displayName: string;
    domains: string[];
}

async function get<T>(path: string): Promise<T | null> {
    try {
        const res = await fetch(`${API_URL}${path}`, {
            headers: { accept: "application/json" },
            signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        if (!res.ok) return null;
        return (await res.json()) as T;
    } catch {
        return null;
    }
}

export async function fetchChangelogs(
    limit = 20,
): Promise<ChangelogEntry[] | null> {
    const data = await get<ChangelogEntry[]>(`/v1/changelogs?limit=${limit}`);
    if (!Array.isArray(data)) return null;
    return data.map((entry) => ({
        ...entry,
        changes: {
            added: entry.changes?.added ?? [],
            fixed: entry.changes?.fixed ?? [],
            improved: entry.changes?.improved ?? [],
        },
    }));
}

export async function fetchLeaderboard(
    period: LeaderboardPeriod = "weekly",
    limit = 10,
): Promise<LeaderboardResponse | null> {
    const data = await get<LeaderboardResponse>(
        `/v1/leaderboard?period=${period}&limit=${limit}`,
    );
    return data && Array.isArray(data.entries) ? data : null;
}

export async function fetchStats(): Promise<Stats | null> {
    const data = await get<Stats>("/v1/stats");
    return data &&
        typeof data.dailyActiveUsers === "number" &&
        typeof data.weeklyActiveUsers === "number"
        ? data
        : null;
}

export async function fetchApiSites(): Promise<ApiSite[] | null> {
    const data = await get<{ sites: ApiSite[] }>("/v1/sites");
    return data && Array.isArray(data.sites) ? data.sites : null;
}

export async function fetchFaqs(): Promise<FaqEntry[] | null> {
    const data = await get<{ faqs: FaqEntry[] }>("/v1/faqs");
    return data && Array.isArray(data.faqs) ? data.faqs : null;
}

export async function fetchAnnouncement(): Promise<
    Announcement | null | undefined
> {
    const data = await get<{ announcement: Announcement | null }>(
        "/v1/announcement",
    );
    return data?.announcement;
}

/**
 * The extension's own list is authoritative (the API can lag behind), so local
 * domains come first and any extra API domains for the same site key are appended.
 */
export const mergeSiteDomains = (
    site: { key: string; domains: string[] },
    apiSites: ApiSite[] | null,
) => {
    const fromApi = apiSites?.find(({ key }) => key === site.key)?.domains;
    return [...new Set([...site.domains, ...(fromApi ?? [])])];
};
