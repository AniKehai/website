import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITES } from "@/features/sites/catalog";
import { getSiteSlug } from "@/features/sites/helpers";
import { RelatedSites } from "@/features/sites/RelatedSites";
import { SiteDetails } from "@/features/sites/SiteDetails";
import { SiteHeader } from "@/features/sites/SiteHeader";
import { TroubleshootCallout } from "@/features/sites/TroubleshootCallout";
import { getSites } from "@/shared/api/queries";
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

    return {
        title: `${site.name} Discord Rich Presence`,
        description: `Show the anime you’re watching on ${site.name} on your Discord profile with title, episode, cover art, and live progress—no desktop app required.`,
    };
}

export default async function SitePage({ params }: PageProps<"/sites/[slug]">) {
    const { slug } = await params;
    const sites = await getSites();
    const site = sites.find((s) => s.key === slug);
    if (!site) notFound();

    return (
        <main className="flex-1">
            <Container width="4xl" className="flex flex-col gap-10 py-12">
                <SiteHeader site={site} />
                <SiteDetails site={site} />
                <TroubleshootCallout siteName={site.name} />
                <RelatedSites site={site} sites={sites} />
            </Container>
        </main>
    );
}
