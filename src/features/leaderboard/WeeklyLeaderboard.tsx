"use client";

import { createContext, type ReactNode, use, useState } from "react";
import type { LeaderboardResponse } from "@/types/api";

type WeeklyData = LeaderboardResponse | null;
const WeeklyContext = createContext<{
    initial: Promise<WeeklyData>;
    latest?: LeaderboardResponse;
    update: (data: LeaderboardResponse) => void;
} | null>(null);

// Share one server read and any subsequent weekly tab refreshes with the preview.
export function WeeklyLeaderboard({
    initial,
    children,
}: {
    initial: Promise<WeeklyData>;
    children: ReactNode;
}) {
    const [snapshot, setSnapshot] = useState<{
        source: Promise<WeeklyData>;
        data: LeaderboardResponse;
    }>();
    return (
        <WeeklyContext.Provider
            value={{
                initial,
                latest:
                    snapshot?.source === initial ? snapshot.data : undefined,
                update: (data) => setSnapshot({ source: initial, data }),
            }}
        >
            {children}
        </WeeklyContext.Provider>
    );
}

export function useWeeklyLeaderboard() {
    const context = use(WeeklyContext);
    if (!context) throw new Error("Missing weekly leaderboard provider");
    const initial = use(context.initial);
    return { weekly: context.latest ?? initial, update: context.update };
}
