import type { Metadata } from "next";
import { AuditCallout } from "@/features/privacy/AuditCallout";
import { PolicyClauses } from "@/features/privacy/PolicyClauses";
import { PolicyHeader } from "@/features/privacy/PolicyHeader";
import { PolicyToc } from "@/features/privacy/PolicyToc";
import { getLatestVersion, getSites } from "@/shared/api/queries";
import { Container } from "@/shared/ui/Section";

export const metadata: Metadata = {
    title: "Privacy Policy, Permissions & Legal Notice",
    description:
        "How the AniKehai browser extension and website process information, the exact browser permissions required, and the legal entity responsible for the project.",
};

export default async function PrivacyPage() {
    const [version, sites] = await Promise.all([
        getLatestVersion(),
        getSites(),
    ]);
    return (
        <main className="flex-1">
            <Container width="5xl" className="flex flex-col gap-10 py-12">
                <PolicyHeader version={version} />

                <div className="grid gap-8 lg:grid-cols-12">
                    <aside className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
                        <PolicyToc />
                    </aside>
                    <div className="lg:col-span-8">
                        <PolicyClauses siteCount={sites.length} />
                    </div>
                </div>

                <AuditCallout />
            </Container>
        </main>
    );
}
