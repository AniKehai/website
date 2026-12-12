import { Suspense } from "react";
import { DiscordPreviewCard } from "@/components/sections/DiscordPreviewCard";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroLeft } from "@/components/sections/HeroLeft";
import { HeroStats } from "@/components/sections/HeroStats";
import { InstallSwitcher } from "@/components/sections/InstallSwitcher";
import { LeaderboardSection } from "@/components/sections/LeaderboardSection";
import { SupportedSites } from "@/components/sections/SupportedSites";
import { Section } from "@/components/ui/Section";
import { SITES } from "@/data";
import { getSites } from "@/lib/cached-api";

async function ManagedSites() {
    return <SupportedSites sites={await getSites()} />;
}

export default function Home() {
    return (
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
            <InstallSwitcher />
            <Suspense fallback={<SupportedSites sites={SITES} />}>
                <ManagedSites />
            </Suspense>
            <Suspense fallback={null}>
                <LeaderboardSection />
            </Suspense>
            <Suspense fallback={null}>
                <FaqSection />
            </Suspense>
        </main>
    );
}
