import type { IconType } from "react-icons";
import { FaDiscord, FaGithub } from "react-icons/fa6";
import {
    DISCORD_SERVER_URL,
    GITHUB_REPO_URL,
    ISSUES_URL,
} from "@/shared/links";
import { guidePath } from "@/shared/seo/metadata";

export const getNavLinks = (siteCount: number) => [
    { href: "/", label: "Home" },
    { href: "/sites", label: `Supported Sites (${siteCount})` },
    { href: "/troubleshooting", label: "Troubleshooting" },
    { href: "/changelog", label: "Changelog" },
    { href: "/about", label: "About" },
    { href: "/#faq", label: "FAQ" },
];

export const NAV_ACTIONS: { href: string; label: string; icon: IconType }[] = [
    { href: DISCORD_SERVER_URL, label: "Discord", icon: FaDiscord },
    { href: GITHUB_REPO_URL, label: "GitHub", icon: FaGithub },
];

export const getFooterColumns = (version: string | null) => [
    {
        title: "Install",
        links: [
            { label: "Chrome / Brave", href: "/install/chrome" },
            { label: "Firefox", href: "/install/firefox" },
            { label: "Edge", href: "/install/edge" },
            { label: "Android", href: "/install/android" },
            { label: "Discord setup guide", href: guidePath },
            { label: "How anime RPC works", href: "/guides/anime-discord-rpc" },
        ],
    },
    {
        title: "Project",
        links: [
            { label: "Supported sites", href: "/sites" },
            { label: "Changelog", href: "/changelog" },
            { label: "Privacy", href: "/privacy" },
            { label: "MAL-Sync comparison", href: "/compare/malsync" },
            { label: "PreMiD alternative", href: "/compare/premid" },
            { label: "Troubleshooting", href: "/troubleshooting" },
        ],
    },
    {
        title: "Community",
        links: [
            { label: "Leaderboard", href: "/#leaderboard" },
            { label: "GitHub", href: GITHUB_REPO_URL },
            {
                label: version ? `Releases (v${version})` : "Releases",
                href: "/changelog",
            },
            { label: "Report an issue", href: ISSUES_URL },
            { label: "Discord server", href: DISCORD_SERVER_URL },
        ],
    },
];

export const DEFAULT_DISCLAIMER =
    "Not affiliated with Discord Inc. or any listed anime site.";

/** Per-route footer disclaimer overrides. */
export const FOOTER_DISCLAIMERS: Record<string, string> = {
    "/compare/malsync":
        "Not affiliated with MAL-Sync, Discord Inc., or any listed anime site.",
    "/compare/premid":
        "Not affiliated with PreMiD, Discord Inc., or any listed anime site.",
};
