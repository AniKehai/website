import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    reactCompiler: true,
    allowedDevOrigins: ["10.39.180.67"],
    async redirects() {
        // Enable only after Vercel serves the apex directly. The old platform
        // redirect runs before Next and would otherwise create a loop.
        const redirects = [];
        if (process.env.ANIKEHAI_APEX_PRIMARY === "1") {
            redirects.push({
                source: "/:path*",
                has: [
                    {
                        type: "host" as const,
                        value: "(?:www[.]anikehai[.]app|anikehai[.]vercel[.]app)",
                    },
                ],
                destination: "https://anikehai.app/:path*",
                permanent: true as const,
            });
        }
        return [
            ...redirects,
            {
                source: "/compare/premid-alternative",
                destination: "/compare/premid",
                permanent: true,
            },
            {
                source: "/sites/aniyan",
                destination: "/sites/kotoplay",
                permanent: true,
            },
            {
                source: "/sites/animesuge",
                destination: "/sites/anisuge",
                permanent: true,
            },
        ];
    },
    async headers() {
        const headers = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
        return [
            {
                source: "/:path*",
                has: [{ type: "host", value: "preview[.]anikehai[.]app" }],
                headers,
            },
            ...["/admin/:path*", "/auth", "/api/:path*"].map((source) => ({
                source,
                headers,
            })),
        ];
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "*.anilist.co",
            },
            {
                protocol: "https",
                hostname: "cdn.discordapp.com",
            },
        ],
    },
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
};

export default nextConfig;
