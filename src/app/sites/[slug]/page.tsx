import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SITES } from "@/features/sites/catalog";
import { getSiteSlug } from "@/features/sites/helpers";
import { RelatedSites } from "@/features/sites/RelatedSites";
import { SiteDetails } from "@/features/sites/SiteDetails";
import { SiteHeader } from "@/features/sites/SiteHeader";
import { TroubleshootCallout } from "@/features/sites/TroubleshootCallout";
import { getSites } from "@/shared/api/queries";
import { pageMetadata } from "@/shared/seo/metadata";
import { Container } from "@/shared/ui/Section";

export function generateStaticParams() {
    return SITES.map((site) => ({ slug: getSiteSlug(site) }));
}

export async function generateMetadata({
    params,
}: PageProps<"/sites/[slug]">): Promise<Metadata> {
    const { slug } = await params;
    const site = (await getSites()).find((s) => s.key === slug);
    if (!site) return {};

    return pageMetadata(
        `/sites/${encodeURIComponent(site.key)}`,
        `Discord Status for ${site.name}`,
        `Show your anime and episode from ${site.domain} on Discord with AniKehai Rich Presence. Set up ${site.name}, check supported domains and fix detection issues.`,
    );
}

async function SiteContent({
    params,
}: Pick<PageProps<"/sites/[slug]">, "params">) {
    const { slug } = await params;
    const sites = await getSites();
    const site = sites.find((s) => s.key === slug);
    if (!site) notFound();

    return (
        <>
            <SiteHeader site={site} />
            <SiteDetails site={site} />
            <TroubleshootCallout siteName={site.name} />
            <RelatedSites site={site} sites={sites} />
        </>
    );
}

function SiteSkeleton() {
    return (
        <div role="status" className="space-y-10 motion-safe:animate-pulse">
            <span className="sr-only">Loading site details…</span>
            <div className="h-48 rounded-base bg-surface-container" />
            <div className="grid gap-6 lg:grid-cols-12">
                <div className="h-64 rounded-base bg-surface-container lg:col-span-5" />
                <div className="h-80 rounded-base bg-surface-container lg:col-span-7" />
            </div>
        </div>
    );
}

export default function SitePage({ params }: PageProps<"/sites/[slug]">) {
    return (
        <main className="flex-1">
            <Container width="4xl" className="flex flex-col gap-10 py-12">
                <Suspense fallback={<SiteSkeleton />}>
                    <SiteContent params={params} />
                </Suspense>
            </Container>
        </main>
    );
}
