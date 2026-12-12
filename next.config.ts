import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    reactCompiler: true,
    allowedDevOrigins: ["10.39.180.67"],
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
