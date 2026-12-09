import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RelatedSites } from "@/components/sections/RelatedSites";
import { SiteDetails } from "@/components/sections/SiteDetails";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { TroubleshootCallout } from "@/components/sections/TroubleshootCallout";
import { Container } from "@/components/ui/Section";
import { getSite, getSiteSlug, SITES } from "@/data";
import { mergeSiteDomains } from "@/lib/api";
import { getApiSites } from "@/lib/cached-api";

export function generateStaticParams() {
    return SITES.map((site) => ({ slug: getSiteSlug(site) }));
}

export async function generateMetadata({
    params,
}: PageProps<"/sites/[slug]">): Promise<Metadata> {
    const { slug } = await params;
    const site = getSite(slug);
    if (!site) return {};

    return {
        title: `${site.name} Discord Rich Presence`,
        description: `Show the anime you're watching on ${site.name} on your Discord profile with title, episode, cover art, and live progress—no desktop app required.`,
    };
}

async function SiteContent({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const site = getSite(slug);
    if (!site) notFound();

    const domains = mergeSiteDomains(site, await getApiSites());

    return (
        <main className="flex-1">
            <Container width="4xl" className="flex flex-col gap-10 py-12">
                <SiteHeader site={site} />
                <SiteDetails site={site} domains={domains} />
                <TroubleshootCallout siteName={site.name} />
                <RelatedSites site={site} />
            </Container>
        </main>
    );
}

function SiteSkeleton() {
    return (
        <main className="flex-1">
            <Container width="4xl" className="flex flex-col gap-10 py-12">
                <div className="flex flex-col items-center gap-4 py-12">
                    <div className="h-8 w-48 bg-surface-container rounded-base animate-pulse" />
                    <div className="h-4 w-64 bg-surface-container rounded-base animate-pulse" />
                </div>
                <div className="space-y-6">
                    {["header", "details", "related"].map((key) => (
                        <div
                            key={`site-skeleton-${key}`}
                            className="h-32 bg-surface-container rounded-lg border animate-pulse"
                        />
                    ))}
                </div>
            </Container>
        </main>
    );
}

export default function SitePage({ params }: PageProps<"/sites/[slug]">) {
    return (
        <Suspense fallback={<SiteSkeleton />}>
            <SiteContent params={params} />
        </Suspense>
    );
}
