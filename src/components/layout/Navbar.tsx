"use client";

import Image from "next/image";
import Link from "next/link";
import { FaDiscord, FaGithub } from "react-icons/fa6";
import { ActionButton } from "@/components/layout/ActionButton";
import { NavLink } from "@/components/layout/NavLink";

const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/sites", label: "Supported Sites (13)" },
    { href: "/troubleshooting", label: "Troubleshooting" },
    { href: "/changelog", label: "Changelog" },
    { href: "/about", label: "About" },
    { href: "/faq", label: "FAQ" },
];

const NAV_ACTIONS = [
    {
        href: "https://discord.gg/w9Q7YUrzpn",
        label: "Discord",
        icon: FaDiscord,
    },
    {
        href: "https://github.com/anikehai/extension",
        label: "GitHub",
        icon: FaGithub,
    },
    { href: "/install", label: "Install", icon: undefined },
];

export const Navbar = () => {
    return (
        <header className="sticky top-0 z-50 h-15 bg-surface/80 backdrop-blur-xl border-b border-on-surface-variant/10">
            <div className="max-w-6xl mx-auto h-full">
                <nav className="h-full flex items-center justify-between px-4">
                    {/* Brand */}
                    <Link
                        href="/"
                        className="flex gap-3 items-center rounded-sm shrink-0"
                    >
                        <Image
                            src="/icon.svg"
                            alt="AniKehai Logo"
                            width={32}
                            height={32}
                            className="shrink-0"
                            priority
                        />
                        <span className="font-sans font-semibold text-on-surface text-[18px] tracking-[-0.2px] whitespace-nowrap leading-6">
                            AniKehai
                        </span>
                    </Link>

                    {/* Primary Navigation */}
                    <div className="flex gap-5 items-center shrink-0">
                        {NAV_LINKS.map((link) => (
                            <NavLink
                                key={link.href}
                                {...link}
                                isActive={link.href === "/"}
                            />
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex gap-2 items-center shrink-0">
                        {NAV_ACTIONS.map((action) => (
                            <ActionButton key={action.href} {...action} />
                        ))}
                    </div>
                </nav>
            </div>
        </header>
    );
};
