import type { Metadata } from "next";
import { ChangelogTimeline } from "@/features/releases/ChangelogTimeline";
import { OlderVersionsCard } from "@/features/releases/OlderVersionsCard";
import { ReleaseCard } from "@/features/releases/ReleaseCard";
import {
    getChangelogs,
    getLatestVersion,
    getSites,
} from "@/shared/api/queries";
import { pageMetadata } from "@/shared/seo/metadata";
import { Container } from "@/shared/ui/Section";

export const metadata: Metadata = pageMetadata(
    "/changelog",
    "AniKehai changelog and extension release notes",
    "See the latest AniKehai extension features, fixes and improvements. Browse release notes and find the official browser stores.",
);

export default async function ChangelogPage() {
    const [entries, version, sites] = await Promise.all([
        getChangelogs(20),
        getLatestVersion(),
        getSites(),
    ]);

    return (
        <main className="flex-1">
            <Container width="3xl" className="flex flex-col gap-8 pt-12 pb-29">
                <header className="flex flex-col gap-3">
                    <h1 className="font-display text-[32px] font-semibold leading-9.5 tracking-[-0.8px] text-on-surface">
                        AniKehai changelog & release notes
                    </h1>
                    <p className="text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                        {version && (
                            <>
                                Current release is{" "}
                                <code className="font-mono text-xs font-medium text-primary">
                                    v{version}
                                </code>
                                .{" "}
                            </>
                        )}
                        Your browser installs updates as they become available
                        in its store.
                    </p>
                </header>

                {entries && entries.length > 0 ? (
                    <ChangelogTimeline entries={entries} />
                ) : (
                    <ReleaseCard siteCount={sites.length} />
                )}

                <OlderVersionsCard />
            </Container>
        </main>
    );
}
