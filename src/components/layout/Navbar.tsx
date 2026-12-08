"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ActionButton } from "@/components/layout/ActionButton";
import { HamburgerButton } from "@/components/layout/HamburgerButton";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLink } from "@/components/layout/NavLink";
import { Container } from "@/components/ui/Section";
import { NAV_ACTIONS, NAV_LINKS } from "@/constants";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Close mobile menu when resizing to desktop or pressing Escape
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) setIsOpen(false);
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
            <header className="sticky top-0 z-50 h-16 border-b bg-glass backdrop-blur-xl">
                <Container className="h-full">
                    <nav className="flex h-full items-center justify-between">
                        {/* Brand */}
                        <Link
                            href="/"
                            className="flex shrink-0 items-center gap-2.5 rounded-base"
                        >
                            <Image
                                src="/images/anikehai-logo.png"
                                alt="AniKehai Logo"
                                width={32}
                                height={32}
                                className="shrink-0"
                                priority
                            />
                            <span className="whitespace-nowrap text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                                AniKehai
                            </span>
                        </Link>

                        {/* Desktop: Primary Navigation */}
                        <div className="hidden shrink-0 items-center gap-5 lg:flex">
                            {NAV_LINKS.map((link) => (
                                <NavLink
                                    key={link.href}
                                    {...link}
                                    isActive={link.href === "/"}
                                />
                            ))}
                        </div>

                        {/* Desktop: Right Actions */}
                        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
                            {NAV_ACTIONS.map((action) => (
                                <ActionButton key={action.href} {...action} />
                            ))}
                        </div>

                        {/* Mobile: Hamburger toggle */}
                        <div className="flex shrink-0 items-center lg:hidden">
                            <HamburgerButton
                                isOpen={isOpen}
                                onToggle={() => setIsOpen(!isOpen)}
                            />
                        </div>
                    </nav>
                </Container>
            </header>

            {/* Mobile Menu Overlay — sibling of header, breaks out of sticky stacking context */}
            <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
};
