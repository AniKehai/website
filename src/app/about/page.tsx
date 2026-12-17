import type { Metadata } from "next";
import { EtymologyCard } from "@/features/about/EtymologyCard";
import { InfoCard } from "@/features/about/InfoCard";
import { getSites } from "@/shared/api/queries";
import { pageMetadata } from "@/shared/seo/metadata";
import { Button } from "@/shared/ui/Button";
import { Container } from "@/shared/ui/Section";

export const metadata: Metadata = pageMetadata(
    "/about",
    "About AniKehai, the open-source Discord anime extension",
    "Learn how AniKehai detects anime playback in your browser, updates Discord Rich Presence and lets you control what appears on your profile.",
);

export default async function AboutPage() {
    const sites = await getSites();
    return (
        <main className="flex-1">
            <Container width="3xl" className="flex flex-col gap-8 py-12">
                <header className="flex flex-col gap-3">
                    <h1 className="font-display text-[32px] font-semibold leading-9.5 tracking-[-0.8px] text-on-surface">
                        About AniKehai
                    </h1>
                    <p className="text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                        A free, open-source browser extension that shows the
                        anime you’re watching as a live Discord Rich Presence.
                    </p>
                </header>

                <EtymologyCard />

                <div className="flex flex-col gap-4 md:flex-row">
                    <InfoCard
                        title="What it does"
                        body={`Turns your active episode into a live Rich Presence with title, episode, cover art, and a progress bar reflecting playing and paused states across ${sites.length} anime sites—with customizable presence and an optional watch-time leaderboard.`}
                    />
                    <InfoCard
                        title="Who makes it"
                        body="Built by **Minkxx** and released under the MIT license. Contributions—including new anime site support—are welcome on GitHub."
                    />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <Button href="/install/chrome" size="cta">
                        Install AniKehai
                    </Button>
                    <Button
                        href="/privacy"
                        variant="secondary"
                        size="ctaSecondary"
                    >
                        Privacy & permissions
                    </Button>
                    <Button
                        href="/compare/premid"
                        variant="secondary"
                        size="ctaSecondary"
                    >
                        PreMiD alternative
                    </Button>
                </div>
            </Container>
        </main>
    );
}
