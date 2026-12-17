import { formatWatchTime, getAvatarUrl, getInitials } from "@/shared/format";
import type { LeaderboardEntry } from "@/types/api";

export const LeaderboardRow = ({ entry }: { entry: LeaderboardEntry }) => {
    const name = entry.globalName || entry.username;
    const avatar = getAvatarUrl(entry);

    return (
        <li className="flex items-center gap-2 px-3 py-3 sm:gap-4 sm:px-5">
            <span
                className={`w-6 shrink-0 text-center font-mono text-xs font-medium leading-4 tabular-nums ${
                    entry.rank <= 3 ? "text-primary" : "text-on-surface-variant"
                }`}
            >
                {entry.rank}
            </span>

            {avatar ? (
                // biome-ignore lint/performance/noImgElement: remote Discord CDN avatar, tiny and lazy
                <img
                    src={avatar}
                    alt=""
                    width={36}
                    height={36}
                    loading="lazy"
                    className="size-9 shrink-0 rounded-full border bg-surface-container object-cover"
                />
            ) : (
                <span
                    aria-hidden
                    className="flex size-9 shrink-0 items-center justify-center rounded-full border bg-surface-container font-display text-sm font-semibold leading-5 text-on-surface"
                >
                    {getInitials(name)}
                </span>
            )}

            <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium leading-5 text-on-surface">
                    {name}
                </span>
                <span className="block truncate font-mono text-xs font-medium leading-4 text-on-surface-variant">
                    @{entry.username}
                </span>
            </span>

            <span className="shrink-0 font-mono text-sm font-medium leading-5 tabular-nums text-on-surface">
                {formatWatchTime(entry.watchSeconds)}
            </span>
        </li>
    );
};
