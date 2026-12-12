import type { Metadata } from "next";
import { StillStuckCard } from "@/features/troubleshooting/StillStuckCard";
import { TROUBLESHOOTING_STEPS } from "@/features/troubleshooting/steps";
import { TroubleshootingChecklist } from "@/features/troubleshooting/TroubleshootingChecklist";
import { pageMetadata } from "@/shared/seo/metadata";
import { Container } from "@/shared/ui/Section";

export const metadata: Metadata = pageMetadata(
    "/troubleshooting",
    "Anime activity not showing on Discord? Fix Rich Presence",
    "Check your Discord connection, site detection, playback and privacy settings to find out why your anime status is missing or stuck.",
);

export default function TroubleshootingPage() {
    return (
        <main className="flex-1">
            <Container width="3xl" className="flex flex-col gap-8 py-12">
                <header className="flex flex-col gap-3">
                    <h1 className="font-display text-[32px] font-semibold leading-9.5 tracking-[-0.8px] text-on-surface">
                        Discord Rich Presence not showing? Fix it
                    </h1>
                    <p className="text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                        Work through these {TROUBLESHOOTING_STEPS.length} checks
                        while an episode is playing.
                    </p>
                </header>
                <TroubleshootingChecklist items={TROUBLESHOOTING_STEPS} />
                <StillStuckCard />
            </Container>
        </main>
    );
}
