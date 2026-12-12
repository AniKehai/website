import type { Metadata } from "next";
import { AuditCallout } from "@/features/privacy/AuditCallout";
import { PolicyClauses } from "@/features/privacy/PolicyClauses";
import { PolicyHeader } from "@/features/privacy/PolicyHeader";
import { PolicyToc } from "@/features/privacy/PolicyToc";
import { getLatestVersion, getSites } from "@/shared/api/queries";
import { pageMetadata } from "@/shared/seo/metadata";
import { Container } from "@/shared/ui/Section";

export const metadata: Metadata = pageMetadata(
    "/privacy",
    "Privacy policy and extension permissions",
    "See what AniKehai reads in your browser, which Discord account details it uses, how watch time is stored and how to control sharing.",
);

export default async function PrivacyPage() {
    const [version, sites] = await Promise.all([
        getLatestVersion(),
        getSites(),
    ]);
    return (
        <main className="flex-1">
            <Container
                width="5xl"
                className="flex flex-col gap-6 py-7 sm:gap-10 sm:py-12"
            >
                <PolicyHeader version={version} />

                <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12">
                    <aside className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
                        <PolicyToc />
                    </aside>
                    <div className="min-w-0 lg:col-span-8">
                        <PolicyClauses siteCount={sites.length} />
                    </div>
                </div>

                <AuditCallout />
            </Container>
        </main>
    );
}
