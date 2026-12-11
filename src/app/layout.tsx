import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AnnouncementBanner } from "@/components/layout/AnnouncementBanner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { getSites } from "@/lib/cached-api";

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
    title: "AniKehai",
    description:
        "AniKehai — Anime Discord Rich Presence for your Discord profile",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
    const sites = await getSites();

    return (
        <html
            lang="en"
            className={`${display.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="flex min-h-full flex-col">
                <AnnouncementBanner />
                <Navbar siteCount={sites.length} />
                {children}
                <Footer />
            </body>
        </html>
    );
}
