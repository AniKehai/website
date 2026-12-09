"use client";

import { useEffect, useState } from "react";
import { LeaderboardRow } from "@/components/sections/LeaderboardRow";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import {
    fetchLeaderboard,
    type LeaderboardPeriod,
    type LeaderboardResponse,
} from "@/lib/api";

const ID = "leaderboard";

const PERIODS: { id: LeaderboardPeriod; label: string }[] = [
    { id: "daily", label: "Daily" },
    { id: "weekly", label: "Weekly" },
    { id: "monthly", label: "Monthly" },
    { id: "all_time", label: "All Time" },
];

type Cache = Partial<Record<LeaderboardPeriod, LeaderboardResponse | null>>;

interface LeaderboardTabsProps {
    /** Weekly data prefetched on the server (null if the API was unreachable). */
    initial: LeaderboardResponse | null;
}

export const LeaderboardTabs = ({ initial }: LeaderboardTabsProps) => {
    const [period, setPeriod] = useState<LeaderboardPeriod>("weekly");
    const [cache, setCache] = useState<Cache>(
        initial ? { weekly: initial } : {},
    );

    const hasLoaded = period in cache;
    const data = cache[period];

    useEffect(() => {
        if (hasLoaded) return;
        let cancelled = false;
        fetchLeaderboard(period, 10).then((result) => {
            if (!cancelled) setCache((prev) => ({ ...prev, [period]: result }));
        });
        return () => {
            cancelled = true;
        };
    }, [period, hasLoaded]);

    const retry = () =>
        setCache((prev) => {
            const next = { ...prev };
            delete next[period];
            return next;
        });

    return (
        <div className="flex flex-col items-center gap-6">
            <Tabs
                label="Leaderboard period"
                idPrefix={ID}
                items={PERIODS}
                value={period}
                onChange={(id) => setPeriod(id as LeaderboardPeriod)}
            />

            <Card
                role="tabpanel"
                id={`${ID}-panel`}
                aria-labelledby={`${ID}-tab-${period}`}
                aria-busy={!hasLoaded}
                className="w-full overflow-clip bg-surface-container-low"
            >
                {!hasLoaded && (
                    <p className="px-5 py-10 text-center text-sm leading-5.5 text-on-surface-variant">
                        Loading leaderboard…
                    </p>
                )}

                {hasLoaded && !data && (
                    <div className="flex flex-col items-center gap-3 px-5 py-10 text-center">
                        <p className="text-sm leading-5.5 text-on-surface-variant">
                            The leaderboard couldn’t be loaded right now.
                        </p>
                        <button
                            type="button"
                            onClick={retry}
                            className="rounded-base border bg-surface-container px-4 py-2 text-sm font-medium leading-5 text-on-surface transition-colors hover:border-outline/50"
                        >
                            Try again
                        </button>
                    </div>
                )}

                {data && data.entries.length === 0 && (
                    <p className="px-5 py-10 text-center text-sm leading-5.5 text-on-surface-variant">
                        No watch time recorded for this period yet.
                    </p>
                )}

                {data && data.entries.length > 0 && (
                    <ol className="divide-y">
                        {data.entries.map((entry) => (
                            <LeaderboardRow
                                key={entry.discordId}
                                entry={entry}
                            />
                        ))}
                    </ol>
                )}
            </Card>
        </div>
    );
};
