"use client";

import { useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";
import type { EpisodeCheck } from "@/features/sites/detectionTips";

type Props = Pick<EpisodeCheck, "example" | "number"> & { site: string };

export function EpisodePreview({ site, example, number }: Props) {
    const [paused, setPaused] = useState(false);
    const Icon = paused ? LuPlay : LuPause;
    return (
        <figure className="flex min-w-0 flex-col gap-3 rounded-lg border bg-surface-discord p-4">
            <figcaption className="wrap-anywhere text-sm text-on-surface-variant">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-primary">
                    Example on {site}
                </span>
                {example}
            </figcaption>
            <div className="flex items-center gap-3 rounded-md bg-surface-discord-raised p-3">
                <div className="min-w-0 flex-1" aria-live="polite">
                    <p className="text-xs text-on-surface-variant">
                        Discord preview · {paused ? "Paused" : "Playing"}
                    </p>
                    <p className="font-semibold">Episode {number}</p>
                    <div aria-hidden className="mt-2 h-1 rounded-full">
                        {!paused && (
                            <div className="h-full rounded-full bg-white/15">
                                <div className="h-full w-1/3 rounded-full bg-primary" />
                            </div>
                        )}
                    </div>
                </div>
                <button
                    type="button"
                    aria-label={paused ? "Resume preview" : "Pause preview"}
                    onClick={() => setPaused(!paused)}
                    className="grid size-11 shrink-0 place-items-center rounded-full border text-primary hover:bg-surface-container"
                >
                    <Icon aria-hidden size={18} />
                </button>
            </div>
            <p className="text-xs leading-5 text-on-surface-variant">
                Pausing keeps the episode visible and hides the progress bar.
            </p>
        </figure>
    );
}
