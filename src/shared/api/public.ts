import type {
    Announcement,
    ApiSite,
    ChangelogEntry,
    FaqEntry,
    LeaderboardPeriod,
    LeaderboardResponse,
    Stats,
} from "@/types/api";

export const API_URL = (
    process.env.NEXT_PUBLIC_API_URL || "https://api.anikehai.app"
).replace(/\/$/, "");

const TIMEOUT_MS = 8000;

const cooldowns = new Map<string, number>();
let conserveUntil = 0;
export function conservingQuota() {
    return process.env.QUOTA_MODE === "conserve" || Date.now() < conserveUntil;
}

export function retryDelay(response: Response) {
    const retry = response.headers.get("Retry-After");
    if (!retry) return 60000;
    const delay = Number.isFinite(Number(retry))
        ? Number(retry) * 1000
        : Date.parse(retry) - Date.now();
    return Number.isFinite(delay) ? Math.max(1000, delay) : 60000;
}

// Only anonymous public GETs share pending work. Never reuse a settled request.
const pending = new Map<string, Promise<unknown>>();
function get<T>(path: string): Promise<T | null> {
    const current = pending.get(path);
    if (current) return current as Promise<T | null>;
    const request = read<T>(path).finally(() => pending.delete(path));
    pending.set(path, request);
    return request;
}

async function read<T>(path: string): Promise<T | null> {
    const scope = path.startsWith("/v1/leaderboard") ? "leaderboard" : "public";
    if ((cooldowns.get(scope) ?? 0) > Date.now()) return null;
    try {
        const res = await fetch(`${API_URL}${path}`, {
            cache: "no-store",
            headers: { accept: "application/json" },
            signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        if (res.headers.get("X-AniKehai-Quota") === "conserve")
            conserveUntil = Date.now() + 3600000;
        if (res.status === 429 || res.status === 503) {
            cooldowns.set(
                scope,
                Math.max(
                    cooldowns.get(scope) ?? 0,
                    Date.now() + retryDelay(res),
                ),
            );
        }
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
    if (
        !Array.isArray(data) ||
        data.some(
            (entry) =>
                !entry ||
                typeof entry.version !== "string" ||
                !entry.version.trim(),
        )
    )
        return null;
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
