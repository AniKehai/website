import { LeaderboardTabs } from "@/components/sections/LeaderboardTabs";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getLeaderboard } from "@/lib/cached-api";

export const LeaderboardSection = async () => {
    const initial = await getLeaderboard("weekly", 10);

    return (
        <Section id="leaderboard" width="4xl" className="py-16">
            <div className="flex flex-col gap-8">
                <SectionHeading
                    align="center"
                    title="Community leaderboard"
                    description="Top viewers by watch time. Opt in from the extension and join the AniKehai Discord server to appear here."
                />
                <LeaderboardTabs initial={initial} />
            </div>
        </Section>
    );
};
