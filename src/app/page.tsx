import { Suspense } from "react";
import { FaqSection } from "@/features/faq/FaqSection";
import { DiscordPreviewCard } from "@/features/home/DiscordPreviewCard";
import { HeroLeft } from "@/features/home/HeroLeft";
import { HeroStats } from "@/features/home/HeroStats";
import { InstallSwitcher } from "@/features/install/InstallSwitcher";
import { LeaderboardSection } from "@/features/leaderboard/LeaderboardSection";
import { WeeklyLeaderboard } from "@/features/leaderboard/WeeklyLeaderboard";
import { SITES } from "@/features/sites/catalog";
import { SupportedSites } from "@/features/sites/SupportedSites";
import {
    getLatestVersion,
    getLeaderboard,
    getSites,
} from "@/shared/api/queries";
import { pageMetadata } from "@/shared/seo/metadata";
import { SiteIdentity } from "@/shared/seo/SiteIdentity";
import { Container } from "@/shared/ui/Section";

export const metadata = pageMetadata(
    "/",
    "AniKehai – Anime Discord Rich Presence (RPC) Extension",
    "Show what anime you’re watching on Discord with episode titles, cover art and live progress. Install the free extension for Chrome, Firefox, Edge or Android.",
);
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
                <SiteIdentity />
                <section className="overflow-clip border-b">
                    <Container className="flex min-h-[calc(100dvh-4rem-var(--announcement-height,0px)-1px)] flex-col">
                        <div className="flex flex-1 flex-col justify-center gap-6 py-5 sm:gap-12 sm:py-12 lg:grid lg:grid-cols-12 lg:items-center">
                            <div className="lg:col-span-7">
                                <HeroLeft />
                            </div>
                            <div className="lg:col-span-5 lg:col-start-8">
                                <DiscordPreviewCard />
                            </div>
                        </div>
                        <Suspense
                            fallback={
                                <div
                                    aria-hidden
                                    className="h-34 sm:h-46 md:h-29 lg:h-35"
                                />
                            }
                        >
                            <HeroStats />
                        </Suspense>
                    </Container>
                </section>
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
