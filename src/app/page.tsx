import { Suspense } from "react";
import { DiscordPreviewCard } from "@/components/sections/DiscordPreviewCard";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroStats } from "@/components/sections/HeroStats";
import { InstallSwitcher } from "@/components/sections/InstallSwitcher";
import { LeaderboardSection } from "@/components/sections/LeaderboardSection";
import { SupportedSites } from "@/components/sections/SupportedSites";
import { Section } from "@/components/ui/Section";

export default function Home() {
    return (
        <main className="flex-1">
            <Section className="overflow-clip py-20">
                <div className="flex flex-col gap-12 lg:grid lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                        <Suspense fallback={null}>
                            <HeroStats />
                        </Suspense>
                    </div>
                    <div className="lg:col-span-5 lg:col-start-8">
                        <DiscordPreviewCard />
                    </div>
                </div>
            </Section>
            <InstallSwitcher />
            <SupportedSites />
            <Suspense fallback={<LeaderboardSkeleton />}>
                <LeaderboardSection />
            </Suspense>
            <FaqSection />
        </main>
    );
}

function LeaderboardSkeleton() {
    return (
        <Section id="leaderboard" width="4xl" className="py-16">
            <div className="flex flex-col gap-8">
                <div className="flex flex-col items-center gap-4 text-center">
                    <div className="h-6 w-48 bg-surface-container rounded-base animate-pulse" />
                    <div className="h-4 w-96 bg-surface-container rounded-base animate-pulse" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {["a", "b", "c", "d", "e"].map((key) => (
                        <div
                            key={`leaderboard-skeleton-${key}`}
                            className="flex flex-col gap-3 p-4 bg-surface-container rounded-lg border"
                        >
                            <div className="h-4 w-24 bg-surface rounded-base animate-pulse" />
                            <div className="h-4 w-32 bg-surface rounded-base animate-pulse" />
                            <div className="h-8 w-16 bg-surface rounded-base animate-pulse" />
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
