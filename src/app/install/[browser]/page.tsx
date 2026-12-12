import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getInstallTarget, INSTALL_GUIDES } from "@/features/install/browsers";
import { InstallGuideHeader } from "@/features/install/InstallGuideHeader";
import { InstallSteps } from "@/features/install/InstallSteps";
import { OtherBrowsers } from "@/features/install/OtherBrowsers";
import { getLatestVersion } from "@/shared/api/queries";
import { Container } from "@/shared/ui/Section";

export function generateStaticParams() {
    return Object.keys(INSTALL_GUIDES).map((browser) => ({ browser }));
}

export async function generateMetadata({
    params,
}: PageProps<"/install/[browser]">): Promise<Metadata> {
    const { browser } = await params;
    const guide = INSTALL_GUIDES[browser];
    return guide ? { title: guide.title, description: guide.intro } : {};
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
