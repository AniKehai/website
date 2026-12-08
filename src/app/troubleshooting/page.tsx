import type { Metadata } from "next";
import { StillStuckCard } from "@/components/sections/StillStuckCard";
import { TroubleshootingChecklist } from "@/components/sections/TroubleshootingChecklist";
import { Container } from "@/components/ui/Section";
import { TROUBLESHOOTING_STEPS } from "@/data";

export const metadata: Metadata = {
    title: "Discord Rich Presence not showing? Fix it",
    description:
        "Work through these 5 checks in order. Most Discord Rich Presence issues are resolved in the first four.",
};

export default function TroubleshootingPage() {
    return (
        <main className="flex-1">
            <Container width="3xl" className="flex flex-col gap-8 py-12">
                <header className="flex flex-col gap-3">
                    <h1 className="font-display text-[32px] font-semibold leading-9.5 tracking-[-0.8px] text-on-surface">
                        Discord Rich Presence not showing? Fix it
                    </h1>
                    <p className="text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                        Work through these 5 checks in order. Most issues are
                        resolved in the first four.
                    </p>
                </header>
                <TroubleshootingChecklist items={TROUBLESHOOTING_STEPS} />
                <StillStuckCard />
            </Container>
        </main>
    );
}
