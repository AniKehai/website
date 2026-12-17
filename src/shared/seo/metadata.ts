import type { Metadata } from "next";

export const origin = "https://anikehai.app";
export const guidePath = "/how-to-show-anime-on-discord";
export const logo = `${origin}/images/anikehai-logo.png`;

export function pageMetadata(
    path: string,
    title: string,
    description: string,
): Metadata {
    const url = new URL(path, origin).href;
    const headline = title.includes("AniKehai") ? title : `${title} | AniKehai`;
    return {
        title: headline,
        description,
        alternates: { canonical: url },
        openGraph: {
            type: "website",
            url,
            title: headline,
            siteName: "AniKehai",
            description,
            images: [
                { url: logo, width: 1024, height: 1024, alt: "AniKehai logo" },
            ],
        },
        twitter: {
            card: "summary",
            title: headline,
            description,
            images: [logo],
        },
    };
}
