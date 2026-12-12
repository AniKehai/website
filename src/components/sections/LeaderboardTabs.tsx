"use client";

import { useEffect, useRef, useState } from "react";
import { LeaderboardRow } from "@/components/sections/LeaderboardRow";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import type { LeaderboardPeriod, LeaderboardResponse } from "@/lib/api";

const pending = new Map<
    LeaderboardPeriod,
    Promise<LeaderboardResponse | null>
>();
function readPeriod(period: LeaderboardPeriod) {
    const existing = pending.get(period);
    if (existing) return existing;
    const request = fetch(`/api/leaderboard?period=${period}`, {
        signal: AbortSignal.timeout(10000),
    })
        .then(
            async (response): Promise<LeaderboardResponse | null> =>
                response.ok ? response.json() : null,
        )
        .catch(() => null)
        .finally(() => pending.delete(period));
    pending.set(period, request);
    return request;
}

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

    const lastRead = useRef<Partial<Record<LeaderboardPeriod, number>>>({});
    useEffect(() => {
        let active = true;
        if (data && !lastRead.current[period])
            lastRead.current[period] = Date.now();
        const refresh = () => {
            if (
                document.hidden ||
                (hasLoaded &&
                    (!data ||
                        Date.now() - (lastRead.current[period] ?? 0) < 300000))
            )
                return;
            lastRead.current[period] = Date.now();
            void readPeriod(period).then((result) => {
                if (active && (result || !data))
                    setCache((prev) => ({ ...prev, [period]: result }));
            });
        };
        refresh();
        document.addEventListener("visibilitychange", refresh);
        return () => {
            active = false;
            document.removeEventListener("visibilitychange", refresh);
        };
    }, [period, hasLoaded, data]);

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
