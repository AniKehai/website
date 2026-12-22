import "server-only";
import { API_URL, retryDelay } from "@/shared/api/public";
import type {
    Announcement,
    ApiSite,
    ChangelogEntry,
    FaqEntry,
} from "@/types/api";

export type AdminResult<T> =
    { ok: true; data: T } | { ok: false; error: string };

type ChangelogSave = {
    discordMessage?: { guildId: string; channelId: string; id: string };
    discordError?: string;
    discord?: "sent" | "skipped" | "failed" | "unconfigured";
};
export interface ChangelogInput {
    notifyDiscord?: boolean;
    version: string;
    title: string;
    publishedAt: string;
    changes: { added: string[]; fixed: string[]; improved: string[] };
}

export interface FaqInput {
    question: string;
    answer: string;
    sortOrder: number;
}

export interface SiteInput {
    displayName: string;
    domains: string[];
}

export interface AnnouncementInput {
    message: string;
    level: Announcement["level"];
    href: string | null;
    active: boolean;
}

/**
 * Server-side only: the bearer token never reaches the browser. The Worker
 * must implement the `/v1/admin/*` endpoints in docs/admin-api-spec.md.
 */
let retryAt = 0;
async function adminFetch<T>(
    path: string,
    init: { method?: string; body?: unknown } = {},
): Promise<AdminResult<T>> {
    if (retryAt > Date.now())
        return {
            ok: false,
            error: `Please try again in ${Math.ceil((retryAt - Date.now()) / 1000)} seconds.`,
        };
    const token = process.env.ADMIN_API_TOKEN;
    if (!token) {
        return {
            ok: false,
            error: "ADMIN_API_TOKEN is not set on the server.",
        };
    }

    try {
        const res = await fetch(`${API_URL}${path}`, {
            method: init.method ?? "GET",
            cache: "no-store",
            headers: {
                accept: "application/json",
                authorization: `Bearer ${token}`,
                ...(init.body ? { "content-type": "application/json" } : {}),
            },
            body: init.body ? JSON.stringify(init.body) : undefined,
            signal: AbortSignal.timeout(10_000),
        });

        if (res.status === 429 || res.status === 503) {
            const wait = retryDelay(res);
            retryAt = Math.max(retryAt, Date.now() + wait);
            return {
                ok: false,
                error: `API temporarily busy. Please try again in ${Math.ceil(wait / 1000)} seconds.`,
            };
        }
        const text = await res.text();
        let json: unknown = null;
        try {
            json = text ? JSON.parse(text) : null;
        } catch {
            // non-JSON body: fall through to status handling
        }

        if (!res.ok) {
            const message =
                (json as { error?: string } | null)?.error ??
                (res.status === 404
                    ? "Endpoint not found. Has the Worker been updated with the admin API?"
                    : res.status === 401 || res.status === 403
                      ? "The Worker rejected ADMIN_API_TOKEN."
                      : `API responded with ${res.status}.`);
            return { ok: false, error: message };
        }
        return { ok: true, data: json as T };
    } catch {
        return { ok: false, error: "Couldn’t reach the AniKehai API." };
    }
}

/* ---- reads (uncached; the admin must always see current data) ---- */

export const adminGetChangelogs = () =>
    adminFetch<ChangelogEntry[]>("/v1/changelogs?limit=50");

export const adminGetFaqs = async (): Promise<AdminResult<FaqEntry[]>> => {
    const res = await adminFetch<{ faqs: FaqEntry[] }>("/v1/faqs");
    return res.ok ? { ok: true, data: res.data?.faqs ?? [] } : res;
};

export const adminGetSites = async (): Promise<AdminResult<ApiSite[]>> => {
    const res = await adminFetch<{ sites: ApiSite[] }>("/v1/sites");
    return res.ok ? { ok: true, data: res.data?.sites ?? [] } : res;
};

export const adminGetAnnouncement = async (): Promise<
    AdminResult<Announcement | null>
> => {
    const res = await adminFetch<{ announcement: Announcement | null }>(
        "/v1/admin/announcement",
    );
    return res.ok ? { ok: true, data: res.data?.announcement ?? null } : res;
};

/* ---- writes ---- */

export const adminCreateChangelog = (body: ChangelogInput) =>
    adminFetch<ChangelogSave>("/v1/admin/changelogs", { method: "POST", body });

export const adminUpdateChangelog = (id: number, body: ChangelogInput) =>
    adminFetch<ChangelogSave>(`/v1/admin/changelogs/${id}`, {
        method: "PUT",
        body,
    });

export const adminDeleteChangelog = (id: number) =>
    adminFetch(`/v1/admin/changelogs/${id}`, { method: "DELETE" });

export const adminCreateFaq = (body: FaqInput) =>
    adminFetch("/v1/admin/faqs", { method: "POST", body });

export const adminUpdateFaq = (id: number, body: FaqInput) =>
    adminFetch(`/v1/admin/faqs/${id}`, { method: "PUT", body });

export const adminDeleteFaq = (id: number) =>
    adminFetch(`/v1/admin/faqs/${id}`, { method: "DELETE" });

export const adminSaveSite = (key: string, body: SiteInput) =>
    adminFetch(`/v1/admin/sites/${encodeURIComponent(key)}`, {
        method: "PUT",
        body,
    });

export const adminDeleteSite = (key: string) =>
    adminFetch(`/v1/admin/sites/${encodeURIComponent(key)}`, {
        method: "DELETE",
    });

export const adminSaveAnnouncement = (body: AnnouncementInput) =>
    adminFetch("/v1/admin/announcement", { method: "PUT", body });

export const adminClearAnnouncement = () =>
    adminFetch("/v1/admin/announcement", { method: "DELETE" });
