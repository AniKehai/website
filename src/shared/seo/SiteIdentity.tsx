import {
    CHROME_STORE_URL,
    EDGE_ADDON_URL,
    FIREFOX_ADDON_URL,
    GITHUB_REPO_URL,
} from "@/shared/links";
import { logo, origin } from "@/shared/seo/metadata";

const identity = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            "@id": `${origin}/#website`,
            url: `${origin}/`,
            name: "AniKehai",
            inLanguage: "en",
            mainEntity: { "@id": `${origin}/#extension` },
        },
        {
            "@type": "SoftwareApplication",
            "@id": `${origin}/#extension`,
            name: "AniKehai",
            url: `${origin}/`,
            image: logo,
            sameAs: GITHUB_REPO_URL,
            installUrl: [CHROME_STORE_URL, FIREFOX_ADDON_URL, EDGE_ADDON_URL],
            applicationCategory: "BrowserApplication",
            operatingSystem: "Windows, macOS, Linux, Android",
            description:
                "A free browser extension that shows anime titles, episodes and playback progress on Discord using Rich Presence.",
            offers: {
                "@type": "Offer",
                price: 0,
                priceCurrency: "USD",
                url: `${origin}/#install`,
            },
        },
    ],
};
export function SiteIdentity() {
    return (
        <script type="application/ld+json">
            {JSON.stringify(identity).replace(/</g, "\\u003c")}
        </script>
    );
}
