import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ContentRefresh } from "@/shared/layout/ContentRefresh";
import { origin } from "@/shared/seo/metadata";
import "./globals.css";
import { Suspense } from "react";
import { getSites } from "@/shared/api/queries";
import { AnnouncementBanner } from "@/shared/layout/AnnouncementBanner";
import { Footer } from "@/shared/layout/Footer";
import { Navbar } from "@/shared/layout/Navbar";

const display = Plus_Jakarta_Sans({
    variable: "--font-pjs",
    subsets: ["latin"],
    weight: ["400", "600", "700"],
});

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
    weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
    weight: ["400", "500"],
});

export const metadata: Metadata = {
    metadataBase: new URL(origin),
    title: "AniKehai",
    robots:
        process.env.VERCEL_ENV === "preview"
            ? { index: false, follow: false }
            : {
                  googleBot: { "max-image-preview": "large" },
              },
};
async function SiteNavigation() {
    const sites = await getSites();
    return <Navbar siteCount={sites.length} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            data-scroll-behavior="smooth"
            className={`${display.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="flex min-h-full flex-col">
                <ContentRefresh />
                <Suspense fallback={null}>
                    <AnnouncementBanner />
                </Suspense>
                <Suspense
                    fallback={
                        <div aria-hidden="true" className="h-16 shrink-0" />
                    }
                >
                    <SiteNavigation />
                </Suspense>
                {children}
                <Suspense fallback={null}>
                    <Footer />
                </Suspense>
            </body>
        </html>
    );
}
