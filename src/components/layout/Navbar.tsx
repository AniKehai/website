"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ActionButton } from "@/components/layout/ActionButton";
import { HamburgerButton } from "@/components/layout/HamburgerButton";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLink } from "@/components/layout/NavLink";
import { NAV_ACTIONS, NAV_LINKS } from "@/constants";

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
            <header className="sticky top-0 z-50 h-15 bg-surface/80 backdrop-blur-sm border-b border-on-surface-variant/20">
                <div className="max-w-6xl mx-auto px-4 sm:px-0 h-full">
                    <nav className="h-full flex items-center justify-between">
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
