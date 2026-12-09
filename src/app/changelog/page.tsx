import type { Metadata } from "next";
import { OlderVersionsCard } from "@/components/sections/OlderVersionsCard";
import { ReleaseCard } from "@/components/sections/ReleaseCard";
import { Container } from "@/components/ui/Section";
import { EXTENSION_VERSION } from "@/data";

export const metadata: Metadata = {
    title: `AniKehai changelog & release notes (v${EXTENSION_VERSION})`,
    description: `Current release is v${EXTENSION_VERSION}. Full release notes and signed ZIP archives are published on GitHub.`,
};

export default function ChangelogPage() {
    return (
        <main className="flex-1">
            <Container width="3xl" className="flex flex-col gap-8 pt-12 pb-29">
                <header className="flex flex-col gap-3">
                    <h1 className="font-display text-[32px] font-semibold leading-9.5 tracking-[-0.8px] text-on-surface">
                        AniKehai changelog & release notes
                    </h1>
                    <p className="text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                        Current release is{" "}
                        <code className="font-mono text-xs font-medium text-primary">
                            v{EXTENSION_VERSION}
                        </code>
                        . Full release notes and signed ZIP archives are
                        published on GitHub.
                    </p>
                </header>
                <ReleaseCard />
                <OlderVersionsCard />
            </Container>
        </main>
    );
}
