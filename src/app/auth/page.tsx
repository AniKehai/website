import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthStatus } from "@/components/sections/AuthStatus";
import { Container } from "@/components/ui/Section";

export const metadata: Metadata = {
    title: "Discord sign-in",
    description: "Completing Discord sign-in for the AniKehai extension.",
    robots: { index: false, follow: false },
    // Keep the OAuth `code` out of the Referer header on outbound clicks
    referrer: "no-referrer",
};

export default function AuthPage() {
    return (
        <main className="flex-1">
            <Container className="flex justify-center py-24">
                <Suspense fallback={null}>
                    <AuthStatus />
                </Suspense>
            </Container>
        </main>
    );
}
