import type { Metadata } from "next";
import { AuditCallout } from "@/components/sections/AuditCallout";
import { PolicyClauses } from "@/components/sections/PolicyClauses";
import { PolicyHeader } from "@/components/sections/PolicyHeader";
import { PolicyToc } from "@/components/sections/PolicyToc";
import { Container } from "@/components/ui/Section";

export const metadata: Metadata = {
    title: "Privacy Policy, Permissions & Legal Notice",
    description:
        "How the AniKehai browser extension and website process information, the exact browser permissions required, and the legal entity responsible for the project.",
};

export default function PrivacyPage() {
    return (
        <main className="flex-1">
            <Container width="5xl" className="flex flex-col gap-10 py-12">
                <PolicyHeader />

                <div className="grid gap-8 lg:grid-cols-12">
                    <aside className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
                        <PolicyToc />
                    </aside>
                    <div className="lg:col-span-8">
                        <PolicyClauses />
                    </div>
                </div>

                <AuditCallout />
            </Container>
        </main>
    );
}
