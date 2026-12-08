"use client";

import { useEffect, useState } from "react";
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
    const progress = (playback.elapsed / toSeconds(duration)) * 100;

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

                {/* Activity */}
                <div className="flex flex-col gap-3">
                    <h4 className="text-xs font-medium uppercase leading-4 tracking-[0.6px] text-on-surface-variant">
                        Watching anime
                    </h4>

                    <div className="flex items-center gap-3.5">
                        <div className="size-16 shrink-0 rounded-md border bg-surface-container" />
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                            <h3 className="truncate text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                                {title}
                            </h3>
                            <p className="truncate text-sm leading-5.5 text-on-surface-variant">
                                {episode}
                            </p>
                        </div>
                    </div>

                    {/* Progress bar + tabular timestamps */}
                    <div className="flex flex-col gap-1.5 pt-1">
                        <div className="h-1.5 overflow-clip rounded-full bg-surface-container">
                            <div
                                key={playback.index}
                                className="h-full rounded-full bg-primary transition-[width] duration-1000 ease-linear"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <div className="flex items-center justify-between font-mono text-xs font-medium leading-4 tabular-nums text-on-surface-variant">
                            <span>{toClock(playback.elapsed)}</span>
                            <span>{duration}</span>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};
