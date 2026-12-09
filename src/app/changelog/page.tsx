import type { Metadata } from "next";
import { ChangelogTimeline } from "@/components/sections/ChangelogTimeline";
import { OlderVersionsCard } from "@/components/sections/OlderVersionsCard";
import { ReleaseCard } from "@/components/sections/ReleaseCard";
import { Container } from "@/components/ui/Section";
import { getChangelogs, getLatestVersion } from "@/lib/cached-api";

export async function generateMetadata(): Promise<Metadata> {
    const version = await getLatestVersion();
    return {
        title: `AniKehai changelog & release notes (v${version})`,
        description: `Current release is v${version}. Full release notes and ZIP archives are published on GitHub.`,
    };
}

export default async function ChangelogPage() {
    const [entries, version] = await Promise.all([
        getChangelogs(20),
        getLatestVersion(),
    ]);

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
                            v{version}
                        </code>
                        . Full release notes and ZIP archives are published on
                        GitHub.
                    </p>
                </header>

                {entries && entries.length > 0 ? (
                    <ChangelogTimeline entries={entries} />
                ) : (
                    <ReleaseCard version={version} />
                )}

                <OlderVersionsCard />
            </Container>
        </main>
    );
}
