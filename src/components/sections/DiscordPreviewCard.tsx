"use client";

import { useEffect, useRef, useState } from "react";

const EPISODES = [
    {
        title: "Fruits Basket: The Final",
        episode: "Episode 10: I Just Love Her",
        duration: "23:50",
        progress: 44,
    },
    {
        title: "Oshi no Ko",
        episode: "Episode 5: The Truth",
        duration: "24:00",
        progress: 30,
    },
    {
        title: "Spy x Family",
        episode: "Episode 12: Interview",
        duration: "23:30",
        progress: 65,
    },
    {
        title: "Demon Slayer: Kimetsu no Yaiba",
        episode: "Episode 8: Kagaya Ubuyashiki",
        duration: "24:10",
        progress: 15,
    },
];

export const DiscordPreviewCard = () => {
    const [episodeIndex, setEpisodeIndex] = useState(0);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const currentEpisode = EPISODES[episodeIndex];
    const totalSeconds =
        parseInt(currentEpisode.duration.split(":")[0], 10) * 60 +
        parseInt(currentEpisode.duration.split(":")[1], 10);
    const elapsed = Math.min(elapsedSeconds, totalSeconds);

    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setElapsedSeconds((prev) => {
                if (prev >= totalSeconds) {
                    setEpisodeIndex((idx) => (idx + 1) % EPISODES.length);
                    return 0;
                }
                return prev + 1;
            });
        }, 1000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [totalSeconds]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60)
            .toString()
            .padStart(2, "0");
        const s = (seconds % 60).toString().padStart(2, "0");
        return `${m}:${s}`;
    };

    const progressPercent =
        totalSeconds > 0 ? (elapsed / totalSeconds) * 100 : 0;

    return (
        <div className="flex flex-col items-center justify-center relative size-full">
            {/* Ambient Radial Glow */}
            <div
                className="absolute -inset-12 pointer-events-none -z-10"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at center, rgba(var(--primary),0.22) 0%, rgba(var(--plum),0.22) 42%, rgba(var(--plum),0) 72%)",
                }}
            />

            {/* Discord Profile Card */}
            <div className="bg-surface-discord border border-on-surface-variant/10 border-solid content-stretch flex flex-col gap-4 items-start max-w-md p-5.25 relative rounded-2xl shrink-0 w-full z-10">
                {/* Drop shadow + inner edge highlight */}
                <div className="absolute -inset-px pointer-events-none rounded-2xl shadow-[0px_16px_40px_-12px_rgba(0,0,0,0.65)]">
                    <div
                        aria-hidden
                        className="absolute bg-transparent bg-clip-padding border-0 border-transparent border-solid inset-0 rounded-2xl"
                    />
                    <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_0px_1px_rgba(255,255,255,0.06)]" />
                </div>

                {/* User Header */}
                <div className="border-on-surface-variant/10 border-b border-solid relative shrink-0 w-full">
                    <div className="bg-clip-padding border-0 border-transparent border-solid content-stretch flex items-center pb-3.25 relative size-full">
                        <div className="relative shrink-0">
                            <div className="bg-clip-padding border-0 border-transparent border-solid content-stretch flex gap-3 items-center relative size-full">
                                <div className="content-stretch flex flex-col items-start relative shrink-0">
                                    <div className="border border-on-surface-variant/10 border-solid max-w-11 relative rounded-full shrink-0 size-11 bg-surface-container">
                                        <div className="absolute inset-0 flex items-center justify-center text-on-surface-variant text-[10px] font-sans font-medium">
                                            M
                                        </div>
                                    </div>
                                    <div className="absolute bg-success border-2 border-surface-discord border-solid -bottom-0.5 -right-0.5 rounded-full size-3.5" />
                                </div>
                                <div className="content-stretch flex flex-col items-start relative shrink-0">
                                    <div className="content-stretch flex items-center relative shrink-0 w-full">
                                        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0">
                                            <h3 className="font-sans font-semibold text-on-surface text-[18px] tracking[-0.2px] leading-none whitespace-nowrap">
                                                Minkxx
                                            </h3>
                                        </div>
                                    </div>
                                    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full">
                                        <p className="font-mono font-medium text-on-surface-variant text-[12px] leading-4 whitespace-nowrap">
                                            minkxx23 · he/him
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Activity Section */}
                <div className="relative shrink-0 w-full">
                    <div className="bg-clip-padding border-0 border-transparent border-solid content-stretch flex flex-col gap-3 items-start relative size-full">
                        <div className="content-stretch flex items-center relative shrink-0 w-full">
                            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                                <h4 className="font-sans font-medium text-on-surface-variant text-[12px] tracking-[0.6px] uppercase leading-4 w-full">
                                    WATCHING ANIME
                                </h4>
                            </div>
                        </div>
                        <div className="content-stretch flex gap-3.5 items-center relative shrink-0 w-full">
                            {/* Anime cover art */}
                            <div className="bg-surface-container border border-on-surface-variant/10 border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-xl shrink-0 size-16">
                                <div className="flex-[1_0_0] min-h-px relative w-full" />
                            </div>
                            <div className="content-stretch flex flex-[1_0_0] flex-col gap-0.5 items-start min-w-px relative">
                                <h3 className="font-sans font-semibold text-on-surface text-[18px] tracking[-0.2px] leading-6 w-full">
                                    {currentEpisode.title}
                                </h3>
                                <p className="font-sans text-[14px] leading-5.5 text-on-surface-variant w-full">
                                    {currentEpisode.episode}
                                </p>
                            </div>
                        </div>

                        {/* Progress Bar + Tabular Timestamps */}
                        <div className="content-stretch flex flex-col gap-1.5 items-start pt-1 relative shrink-0 w-full">
                            <div className="bg-surface-container h-1.5 overflow-clip relative rounded-full shrink-0 w-full">
                                <div
                                    className={`absolute bg-primary inset-[0_${progressPercent}%_0_0] rounded-full transition-all duration-1000`}
                                />
                            </div>
                            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                                <span className="font-mono font-medium text-on-surface-variant text-[12px] leading-4 whitespace-nowrap tabular-nums">
                                    {formatTime(elapsed)}
                                </span>
                                <span className="font-mono font-medium text-on-surface-variant text-[12px] leading-4 whitespace-nowrap tabular-nums">
                                    {currentEpisode.duration}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
