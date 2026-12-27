"use client";

import Image from "next/image";
import { type CSSProperties, Suspense, useEffect, useState } from "react";
import { FaPlay } from "react-icons/fa6";
import { LuEllipsis } from "react-icons/lu";
import { EPISODES } from "@/features/home/episodes";
import { useWeeklyLeaderboard } from "@/features/leaderboard/WeeklyLeaderboard";
import { getAvatarUrl, getInitials } from "@/shared/format";
import { useChangeMotion } from "@/shared/ui/useChangeMotion";
import type { LeaderboardEntry } from "@/types/api";

/** How long each simulated episode is shown before rotating. */
const ROTATE_AFTER_SECONDS = 12;

const toSeconds = (time: string) => {
    const [minutes, seconds] = time.split(":").map(Number);
    return minutes * 60 + seconds;
};

const toClock = (total: number) =>
    `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;

export const DiscordPreviewCard = () => {
    const [playback, setPlayback] = useState({
        index: 0,
        elapsed: toSeconds(EPISODES[0].startAt),
        ticks: 0,
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setPlayback(({ index, elapsed, ticks }) => {
                if (ticks + 1 < ROTATE_AFTER_SECONDS) {
                    return { index, elapsed: elapsed + 1, ticks: ticks + 1 };
                }
                const next = (index + 1) % EPISODES.length;
                return {
                    index: next,
                    elapsed: toSeconds(EPISODES[next].startAt),
                    ticks: 0,
                };
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const [backdrop, setBackdrop] = useState<{ cover: string; src: string }>();
    const [failedCovers, setFailedCovers] = useState<string[]>([]);
    const { title, episode, duration, coverUrl } = EPISODES[playback.index];
    const showCover = coverUrl && !failedCovers.includes(coverUrl);
    const total = toSeconds(duration);
    const progress = (playback.elapsed / total) * 100;

    const changeRef = useChangeMotion(playback.index);

    return (
        <figure
            aria-label="Discord Rich Presence preview"
            className="discord-preview relative isolate mx-auto flex w-full max-w-md flex-col gap-4 overflow-clip rounded-xl border bg-surface-discord p-3 sm:gap-5 sm:p-5"
            style={
                showCover && backdrop?.cover === coverUrl
                    ? ({ "--cover": `url("${backdrop.src}")` } as CSSProperties)
                    : undefined
            }
        >
            <Suspense fallback={<PreviewProfile />}>
                <WeeklyProfile />
            </Suspense>

            {/* Activity panel */}
            <div className="flex flex-col gap-3 rounded-md border border-(--border-highlight) bg-surface-discord-raised/90 p-3 sm:gap-4 sm:p-4">
                <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold leading-4.5 text-on-surface sm:text-sm">
                        Watching Anime
                    </p>
                    <LuEllipsis
                        size={18}
                        aria-hidden
                        className="text-on-surface-variant"
                    />
                </div>

                <div
                    ref={changeRef}
                    className="flex items-center gap-3 sm:gap-4"
                >
                    {/* Episode cover and play badge */}
                    <div className="relative size-15 shrink-0 sm:size-20">
                        <Image
                            key={coverUrl}
                            src={
                                showCover
                                    ? coverUrl
                                    : "/images/anikehai-logo.png"
                            }
                            onLoad={(event) => {
                                if (showCover)
                                    setBackdrop({
                                        cover: coverUrl,
                                        src: event.currentTarget.currentSrc,
                                    });
                            }}
                            onError={
                                showCover
                                    ? () =>
                                          setFailedCovers((previous) => [
                                              ...previous,
                                              coverUrl,
                                          ])
                                    : undefined
                            }
                            alt=""
                            fill
                            sizes="(min-width: 640px) 80px, 60px"
                            className="size-full rounded-base object-cover shadow-md"
                        />
                        {/* Play badge overlay */}
                        <div className="absolute -right-1 -bottom-1 flex size-7 items-center justify-center rounded-full border-2 border-surface-discord-raised bg-white text-black drop-shadow-[0_1px_1px_rgb(0_0_0/0.05)]">
                            <FaPlay size={10} className="ml-0.5" />
                        </div>
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:gap-1">
                        <h4 className="truncate text-[15px] font-semibold leading-5 text-on-surface sm:text-base">
                            {title}
                        </h4>
                        <p className="truncate text-[13px] leading-4.5 text-on-surface-variant sm:text-sm">
                            {episode}
                        </p>

                        {/* Inline progress bar + tabular timestamps */}
                        <div className="flex items-center gap-2.5 pt-1.5 font-mono text-xs leading-4.5 tabular-nums text-on-surface-variant">
                            <span>{toClock(playback.elapsed)}</span>
                            <div
                                role="progressbar"
                                aria-label="Playback progress"
                                aria-valuemin={0}
                                aria-valuemax={total}
                                aria-valuenow={playback.elapsed}
                                className="h-1 min-w-px sm:h-1.5 flex-1 overflow-clip rounded-full bg-white/15"
                            >
                                <div
                                    key={playback.index}
                                    className="h-full origin-left rounded-full bg-white transition-transform duration-1000 ease-linear"
                                    style={{
                                        transform: `scaleX(${progress / 100})`,
                                    }}
                                />
                            </div>
                            <span>{duration}</span>
                        </div>
                    </div>
                </div>
            </div>
        </figure>
    );
};

function WeeklyProfile() {
    const { weekly } = useWeeklyLeaderboard();
    return (
        <PreviewProfile
            leader={weekly?.entries.find((entry) => entry.rank === 1)}
        />
    );
}

function PreviewProfile({ leader }: { leader?: LeaderboardEntry }) {
    const [failed, setFailed] = useState<string | null>(null);
    const name = leader?.globalName?.trim() || leader?.username || "AniKehai";
    const avatar = leader ? getAvatarUrl(leader) : null;
    return (
        <div className="flex items-center gap-3 px-1 pt-1">
            <div className="relative shrink-0">
                <div className="flex size-11 items-center sm:size-13 justify-center overflow-hidden rounded-full border bg-surface-discord-raised font-semibold">
                    {avatar && failed !== avatar ? (
                        <Image
                            src={avatar}
                            alt=""
                            width={52}
                            height={52}
                            unoptimized
                            className="size-full object-cover"
                            onError={() => setFailed(avatar)}
                        />
                    ) : leader ? (
                        getInitials(name)
                    ) : (
                        <Image
                            src="/images/anikehai-logo.png"
                            alt=""
                            width={52}
                            height={52}
                        />
                    )}
                </div>
                <div className="absolute -right-0.5 -bottom-0.5 size-3.5 rounded-full border-2 border-surface-discord bg-success" />
            </div>
            <div className="flex min-w-0 flex-col">
                <h3 className="truncate text-lg font-semibold leading-6 sm:text-xl tracking-[-0.2px] text-on-surface">
                    {name}
                </h3>
                <p className="truncate text-sm leading-5 text-on-surface-variant">
                    {leader?.username || "Discord preview"}
                </p>
            </div>
        </div>
    );
}
