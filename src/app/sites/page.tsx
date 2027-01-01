import Link from "next/link";
import { Suspense } from "react";
import { SITES } from "@/features/sites/catalog";
import { SupportedSites } from "@/features/sites/SupportedSites";
import { getSites } from "@/shared/api/queries";
import { guidePath, pageMetadata } from "@/shared/seo/metadata";
import { Container } from "@/shared/ui/Section";

export const metadata = pageMetadata(
    "/sites",
    "Supported anime sites for Discord Rich Presence (RPC)",
    "Search by anime site or domain to find AniKehai setup instructions, supported mirrors and fixes for missing or incorrect episodes on Discord.",
);

async function Directory() {
    return <SupportedSites sites={await getSites()} directory />;
}

export default function SitesPage() {
    return (
        <main className="flex-1">
            <Suspense fallback={<SupportedSites sites={SITES} directory />}>
                <Directory />
            </Suspense>
            <Container className="flex flex-wrap gap-x-6 gap-y-3 py-8 text-primary underline underline-offset-4">
                <Link href={guidePath}>Set up Discord Rich Presence</Link>
                <Link href="/troubleshooting">Fix missing activity</Link>
            </Container>
        </main>
    );
}
