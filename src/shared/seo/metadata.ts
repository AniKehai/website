import type { Metadata } from "next";

export const origin = "https://anikehai.app";
export const guidePath = "/how-to-show-anime-on-discord";
export const logo = `${origin}/images/anikehai-logo.png`;

const shareImage = {
    url: `${origin}/images/og-image-1200x630.png`,
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "Share your anime on Discord. AniKehai shows the current episode and playback progress.",
};

export function pageMetadata(
    path: string,
    title: string,
    description: string,
    languages?: Record<string, string>,
): Metadata {
    const url = new URL(path, origin).href;
    const headline = title.includes("AniKehai") ? title : `${title} | AniKehai`;
    return {
        title: headline,
        description,
        alternates: { canonical: url, languages },
        openGraph: {
            type: "website",
            url,
            title: headline,
            siteName: "AniKehai",
            description,
            images: [shareImage],
        },
        twitter: {
            card: "summary_large_image",
            title: headline,
            description,
            images: [shareImage],
        },
    };
}
