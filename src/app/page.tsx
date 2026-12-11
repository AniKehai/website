import { DiscordPreviewCard } from "@/components/sections/DiscordPreviewCard";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroLeft } from "@/components/sections/HeroLeft";
import { InstallSwitcher } from "@/components/sections/InstallSwitcher";
import { LeaderboardSection } from "@/components/sections/LeaderboardSection";
import { SupportedSites } from "@/components/sections/SupportedSites";
import { Section } from "@/components/ui/Section";
import { getSites, getStats } from "@/lib/cached-api";

export default async function Home() {
    const [stats, sites] = await Promise.all([getStats(), getSites()]);

    return (
        <main className="flex-1">
            <Section className="overflow-clip py-20">
                <div className="flex flex-col gap-12 lg:grid lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                        <HeroLeft stats={stats} siteCount={sites.length} />
                    </div>
                    <div className="lg:col-span-5 lg:col-start-8">
                        <DiscordPreviewCard />
                    </div>
                </div>
            </Section>
            <InstallSwitcher />
            <SupportedSites sites={sites} />
            <LeaderboardSection />
            <FaqSection />
        </main>
    );
}
