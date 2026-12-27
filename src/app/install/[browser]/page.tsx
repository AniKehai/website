import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getInstallTarget, INSTALL_TARGETS } from "@/features/install/browsers";
import { InstallPanel } from "@/features/install/InstallPanel";
import { OtherBrowsers } from "@/features/install/OtherBrowsers";
import { getLatestVersion } from "@/shared/api/queries";
import { guidePath, pageMetadata } from "@/shared/seo/metadata";
import { Container } from "@/shared/ui/Section";

export function generateStaticParams() {
    return INSTALL_TARGETS.map(({ id }) => ({ browser: id }));
}

export async function generateMetadata({
    params,
}: PageProps<"/install/[browser]">): Promise<Metadata> {
    const { browser } = await params;
    const target = getInstallTarget(browser);
    if (!target) return {};
    const title =
        browser === "android"
            ? "How to show anime on Discord on Android"
            : `AniKehai for ${target.label} – Anime Discord Rich Presence`;
    return pageMetadata(`/install/${target.id}`, title, target.description);
}

async function InstallContent({
    params,
}: {
    params: Promise<{ browser: string }>;
}) {
    const { browser } = await params;
    const target = getInstallTarget(browser);
    if (!target) notFound();

    return (
        <main className="flex-1">
            <Container width="4xl" className="flex flex-col gap-10 py-12">
                <header className="flex flex-col gap-3">
                    <h1 className="font-display text-[32px] font-semibold leading-9.5 tracking-[-0.8px] text-on-surface">
                        {target.title}
                    </h1>
                    <p className="max-w-2xl text-[17px] leading-6.5 text-on-surface-variant">
                        {target.description}
                    </p>
                </header>
                <InstallPanel
                    id={target.id}
                    version={await getLatestVersion()}
                />
                <div className="flex flex-wrap gap-x-6 gap-y-3 text-primary underline underline-offset-4">
                    <Link href={guidePath}>
                        Set up anime activity on Discord
                    </Link>
                    <Link href="/troubleshooting">
                        Troubleshooting checklist
                    </Link>
                </div>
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
