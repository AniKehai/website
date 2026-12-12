import type { LeaderboardEntry } from "@/types/api";

export const cleanVersion = (version: string) => version.replace(/^v/i, "");

export const formatMonthYear = (iso: string) => {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    }).format(date);
};

export const formatCompact = (value: number) =>
    new Intl.NumberFormat("en-US", {
        notation: "compact",
        maximumFractionDigits: 1,
    }).format(value);

/** 4000s -> "1h 6m", 1500s -> "25 min", 20s -> "<1 min" */
export const formatWatchTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    if (minutes < 1) return "<1 min";
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ${minutes % 60}m`;
};

export const getAvatarUrl = ({
    discordId,
    avatarHash,
}: Pick<LeaderboardEntry, "discordId" | "avatarHash">) =>
    avatarHash
        ? `https://cdn.discordapp.com/avatars/${discordId}/${avatarHash}.${avatarHash.startsWith("a_") ? "gif" : "png"}?size=64`
        : null;

export const getInitials = (name: string) =>
    name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("") || "?";
