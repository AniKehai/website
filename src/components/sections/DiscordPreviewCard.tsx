"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaPlay } from "react-icons/fa6";
import { LuEllipsis } from "react-icons/lu";
import { Card } from "@/components/ui/Card";
import { EPISODES } from "@/data";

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

    const { title, episode, duration } = EPISODES[playback.index];
    const total = toSeconds(duration);
    const progress = (playback.elapsed / total) * 100;

    return (
        <div className="relative isolate flex w-full flex-col items-center">
            {/* Ambient radial glow */}
            <div
                aria-hidden
                className="pointer-events-none absolute -inset-12 -z-10 bg-(image:--gradient-ambient-glow)"
            />

            {/* Discord Profile Card */}
            <Card
                aria-label="Discord Rich Presence preview"
                className="flex w-full max-w-md flex-col gap-4 bg-surface-discord p-5"
            >
                {/* User Header */}
                <div className="flex items-center gap-3 border-b pb-3">
                    <div className="relative shrink-0">
                        <div className="size-11 rounded-full border" />
                        <div className="absolute -right-0.5 -bottom-0.5 size-3.5 rounded-full border-2 border-surface-discord bg-success" />
                    </div>
                    <div className="flex flex-col">
                        <h3 className="text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                            Minkxx
                        </h3>
                        <p className="font-mono text-xs font-medium leading-4 text-on-surface-variant">
                            minkxx23 · he/him
                        </p>
                    </div>
                </div>

                {/* Activity panel */}
                <div className="flex flex-col gap-2.5 rounded-lg border border-(--border-highlight) bg-surface-discord-raised p-3.5">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-medium leading-4.5 text-on-surface">
                            Watching Anime
                        </p>
                        <LuEllipsis
                            size={18}
                            aria-hidden
                            className="text-on-surface-variant"
                        />
                    </div>

                    <div className="flex items-center gap-3.5">
                        {/* Activity icon and play badge */}
                        <div className="relative size-17 shrink-0">
                            <Image
                                src="/images/anikehai-logo.png"
                                alt=""
                                fill
                                sizes="68px"
                                className="size-full rounded-md object-cover"
                            />
                            {/* Play badge overlay */}
                            <div className="absolute -right-1 -bottom-1 flex size-7 items-center justify-center rounded-full border-2 border-surface-discord-raised bg-white text-black drop-shadow-[0_1px_1px_rgb(0_0_0/0.05)]">
                                <FaPlay size={10} className="ml-0.5" />
                            </div>
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                            <h4 className="truncate text-[15px] font-semibold leading-[20.63px] text-on-surface">
                                {title}
                            </h4>
                            <p className="truncate text-[13px] leading-[17.88px] text-on-surface-variant">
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
                                    className="h-1 min-w-px flex-1 overflow-clip rounded-full bg-white/15"
                                >
                                    <div
                                        key={playback.index}
                                        className="h-full rounded-full bg-white transition-[width] duration-1000 ease-linear"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                                <span>{duration}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};
