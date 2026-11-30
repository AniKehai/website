"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaDiscord, FaGithub } from "react-icons/fa6";
import { ActionButton } from "@/components/layout/ActionButton";
import { HamburgerButton } from "@/components/layout/HamburgerButton";
import { MobileMenu } from "@/components/layout/MobileMenu";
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
    { href: "/install/chrome", label: "Install", icon: undefined },
];

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Close mobile menu when resizing to desktop or pressing Escape
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsOpen(false);
        };
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("resize", handleResize);
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <>
            <header className="sticky top-0 z-50 h-15 bg-surface/80 backdrop-blur-6 border-b border-on-surface-variant/20">
                <div className="max-w-6xl mx-auto h-full">
                    <nav className="h-full flex items-center justify-between px-4">
                        {/* Brand */}
                        <Link
                            href="/"
                            className="flex gap-3 items-center rounded-sm shrink-0"
                        >
                            <Image
                                src="/images/anikehai-logo.png"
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

                        {/* Desktop: Primary Navigation */}
                        <div className="hidden md:flex gap-5 items-center shrink-0">
                            {NAV_LINKS.map((link) => (
                                <NavLink
                                    key={link.href}
                                    {...link}
                                    isActive={link.href === "/"}
                                />
                            ))}
                        </div>

                        {/* Desktop: Right Actions */}
                        <div className="hidden md:flex gap-2 items-center shrink-0">
                            {NAV_ACTIONS.map((action) => (
                                <ActionButton key={action.href} {...action} />
                            ))}
                        </div>

                        {/* Mobile: Hamburger toggle */}
                        <div className="md:hidden flex items-center shrink-0">
                            <HamburgerButton
                                isOpen={isOpen}
                                onToggle={() => setIsOpen(!isOpen)}
                            />
                        </div>
                    </nav>
                </div>
            </header>

            {/* Mobile Menu Overlay — sibling of header, breaks out of sticky stacking context */}
            <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
};
