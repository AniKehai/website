import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SITES } from "@/features/sites/catalog";
import { episodeChecks } from "@/features/sites/detectionTips";
import { getSiteSlug } from "@/features/sites/helpers";
import { RelatedSites } from "@/features/sites/RelatedSites";
import { SiteDetails } from "@/features/sites/SiteDetails";
import { SiteHeader } from "@/features/sites/SiteHeader";
import { TroubleshootCallout } from "@/features/sites/TroubleshootCallout";
import { translationFor } from "@/features/sites/translations";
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

    const check = episodeChecks[site.key];
    return pageMetadata(
        `/sites/${getSiteSlug(site)}`,
        `${site.name} Discord Rich Presence (RPC)`,
        `Show ${site.name} on Discord with AniKehai. Set up ${site.domain} and check episode detection. ${check?.question ?? "See supported domains and setup tips."}`,
        translationFor(slug)?.alternates,
    );
}

async function SiteContent({
    params,
}: Pick<PageProps<"/sites/[slug]">, "params">) {
    const { slug } = await params;
    const sites = await getSites();
    const site = sites.find((s) => s.key === slug);
    if (!site) notFound();
    const translation = translationFor(slug);

    return (
        <>
            <div className="flex flex-col gap-4">
                <nav
                    aria-label="Site guides"
                    className="flex flex-wrap items-center justify-between gap-3 text-sm text-primary underline underline-offset-4"
                >
                    <Link href="/sites">All site guides</Link>
                    {translation && (
                        <Link
                            href={translation.path}
                            hrefLang={translation.lang}
                            lang={translation.lang}
                        >
                            {translation.label}
                        </Link>
                    )}
                </nav>
                <SiteHeader site={site} />
            </div>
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
