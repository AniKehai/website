import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getInstallTarget, INSTALL_GUIDES } from "@/features/install/browsers";
import { InstallGuideHeader } from "@/features/install/InstallGuideHeader";
import { InstallSteps } from "@/features/install/InstallSteps";
import { OtherBrowsers } from "@/features/install/OtherBrowsers";
import { getLatestVersion } from "@/shared/api/queries";
import { guidePath, pageMetadata } from "@/shared/seo/metadata";
import { Container } from "@/shared/ui/Section";

export function generateStaticParams() {
    return Object.keys(INSTALL_GUIDES).map((browser) => ({ browser }));
}

export async function generateMetadata({
    params,
}: PageProps<"/install/[browser]">): Promise<Metadata> {
    const { browser } = await params;
    const guide = INSTALL_GUIDES[browser];
    const target = getInstallTarget(browser);
    if (!guide || !target) return {};
    const title =
        browser === "android"
            ? "How to show anime on Discord on Android"
            : `AniKehai for ${target.label} – Anime Discord Rich Presence`;
    const descriptions: Record<string, string> = {
        chrome: "Download the AniKehai ZIP, load it in Chrome, Brave, Opera or Vivaldi and link Discord to show anime titles and episode progress on your profile.",
        firefox:
            "Install AniKehai from Firefox Add-ons, link your Discord account and share the anime you watch on desktop or Android.",
        edge: "Get AniKehai from Microsoft Edge Add-ons, connect Discord and show anime episodes and playback progress while you watch in Edge.",
        android:
            "Set up Discord Rich Presence for anime on Android. Choose a compatible browser, install AniKehai and link your Discord account.",
    };
    return pageMetadata(
        `/install/${target.id}`,
        title,
        descriptions[target.id] ?? guide.intro,
    );
}

async function InstallContent({
    params,
}: {
    params: Promise<{ browser: string }>;
}) {
    const { browser } = await params;
    const guide = INSTALL_GUIDES[browser];
    const target = getInstallTarget(browser);
    if (!guide || !target) notFound();

    return (
        <main className="flex-1">
            <Container width="4xl" className="flex flex-col gap-10 py-12">
                <InstallGuideHeader
                    version={await getLatestVersion()}
                    target={target}
                    guide={guide}
                />
                <InstallSteps browser={target.label} steps={guide.steps} />
                <Link
                    className="text-primary underline underline-offset-4"
                    href={guidePath}
                >
                    Next, set up anime activity on Discord and check your
                    profile
                </Link>
                <OtherBrowsers currentId={target.id} />
            </Container>
        </main>
    );
}

function InstallSkeleton() {
    return (
        <main className="flex-1">
            <Container width="4xl" className="flex flex-col gap-10 py-12">
                <div className="flex flex-col items-center gap-4 py-12">
                    <div className="h-8 w-48 bg-surface-container rounded-base animate-pulse" />
                    <div className="h-4 w-64 bg-surface-container rounded-base animate-pulse" />
                </div>
                <div className="space-y-6">
                    {["header", "steps", "other", "footer"].map((key) => (
                        <div
                            key={`install-skeleton-${key}`}
                            className="h-24 bg-surface-container rounded-lg border animate-pulse"
                        />
                    ))}
                </div>
            </Container>
        </main>
    );
}

export default function InstallPage({
    params,
}: PageProps<"/install/[browser]">) {
    return (
        <Suspense fallback={<InstallSkeleton />}>
            <InstallContent params={params} />
        </Suspense>
    );
}
