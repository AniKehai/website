import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    reactCompiler: true,
    allowedDevOrigins: ["10.39.180.67"],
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
                hostname: "www.google.com",
                pathname: "/s2/favicons",
                port: "",
            },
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
