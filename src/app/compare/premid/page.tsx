import type { Metadata } from "next";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { DecisionCard } from "@/components/sections/DecisionCard";
import { Container } from "@/components/ui/Section";
import { CHOOSE_ANIKEHAI, CHOOSE_PREMID } from "@/data";

export const metadata: Metadata = {
    title: "AniKehai as a PreMiD alternative for anime",
    description:
        "Both tools put what you’re watching on Discord, but take different approaches. Here’s how AniKehai and PreMiD compare.",
};

export default function ComparePreMiD() {
    return (
        <main className="flex-1">
            <Container width="4xl" className="flex flex-col gap-8 py-12">
                <div className="flex flex-col gap-3">
                    <h1 className="font-display text-[32px] font-semibold leading-9.5 tracking-[-0.8px] text-on-surface">
                        AniKehai as a PreMiD alternative for anime
                    </h1>
                    <p className="max-w-2xl text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                        Both tools put what you’re watching on Discord, but take
                        different approaches. Here’s how they compare.
                    </p>
                </div>

                <ComparisonTable />

                <div className="flex flex-col gap-4 md:flex-row">
                    <DecisionCard
                        title="Choose AniKehai if"
                        items={CHOOSE_ANIKEHAI}
                        cta={{ href: "/install/chrome", label: "Try AniKehai" }}
                    />
                    <DecisionCard
                        title="Choose PreMiD if"
                        items={CHOOSE_PREMID}
                    />
                </div>
            </Container>
        </main>
    );
}
