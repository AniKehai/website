import { LeaderboardTabs } from "@/features/leaderboard/LeaderboardTabs";

import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/SectionHeading";

export const LeaderboardSection = () => {
    return (
        <Section id="leaderboard" width="4xl" className="py-16">
            <div className="flex flex-col gap-8">
                <SectionHeading
                    align="center"
                    title="Community leaderboard"
                    description="Top viewers by watch time. Opt in from the extension and join the AniKehai Discord server to appear here."
                />
                <LeaderboardTabs />
            </div>
        </Section>
    );
};
