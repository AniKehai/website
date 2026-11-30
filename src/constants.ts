import { FaDiscord, FaGithub } from "react-icons/fa6";
import { DISCORD_SERVER_URL, GITHUB_REPO_URL } from "@/data";

export const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/sites", label: "Supported Sites (13)" },
    { href: "/troubleshooting", label: "Troubleshooting" },
    { href: "/changelog", label: "Changelog" },
    { href: "/about", label: "About" },
    { href: "/faq", label: "FAQ" },
];

export const NAV_ACTIONS = [
    { href: DISCORD_SERVER_URL, label: "Discord", icon: FaDiscord },
    { href: GITHUB_REPO_URL, label: "GitHub", icon: FaGithub },
    { href: "/install/chrome", label: "Install", icon: undefined },
];
