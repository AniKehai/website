import { Suspense } from "react";
import { FaqSection } from "@/features/faq/FaqSection";
import { DiscordPreviewCard } from "@/features/home/DiscordPreviewCard";
import { HeroLeft } from "@/features/home/HeroLeft";

import { InstallSwitcher } from "@/features/install/InstallSwitcher";
import { LeaderboardSection } from "@/features/leaderboard/LeaderboardSection";
import { WeeklyLeaderboard } from "@/features/leaderboard/WeeklyLeaderboard";
import { SITES } from "@/features/sites/catalog";
import { SupportedSites } from "@/features/sites/SupportedSites";
import {
    getLatestVersion,
    getLeaderboard,
    getSites,
    getStats,
} from "@/shared/api/queries";
import { Section } from "@/shared/ui/Section";

async function HeroStats() {
    const [stats, sites] = await Promise.all([getStats(), getSites()]);
    return <HeroLeft stats={stats} siteCount={sites.length} />;
}

async function InstallSection() {
    return <InstallSwitcher version={await getLatestVersion()} />;
}

async function SiteDirectory() {
    return <SupportedSites sites={await getSites()} />;
}

export default function Home() {
    return (
        <WeeklyLeaderboard initial={getLeaderboard("weekly", 10)}>
            <main className="flex-1">
                <Section className="overflow-clip py-20">
                    <div className="flex flex-col gap-12 lg:grid lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-7">
                            <Suspense
                                fallback={
                                    <HeroLeft
                                        stats={null}
                                        siteCount={SITES.length}
                                    />
                                }
                            >
                                <HeroStats />
                            </Suspense>
                        </div>
                        <div className="lg:col-span-5 lg:col-start-8">
                            <DiscordPreviewCard />
                        </div>
                    </div>
                </Section>
                <Suspense fallback={<InstallSwitcher version={null} />}>
                    <InstallSection />
                </Suspense>
                <Suspense fallback={<SupportedSites sites={SITES} />}>
                    <SiteDirectory />
                </Suspense>
                <Suspense fallback={null}>
                    <LeaderboardSection />
                </Suspense>
                <Suspense fallback={null}>
                    <FaqSection />
                </Suspense>
            </main>
        </WeeklyLeaderboard>
    );
}
