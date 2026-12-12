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
