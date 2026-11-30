"use client";

import Link from "next/link";
import { FaDiscord, FaGithub, FaXmark } from "react-icons/fa6";
import { NavLink } from "@/components/layout/NavLink";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

const MOBILE_LINKS = [
    { href: "/", label: "Home" },
    { href: "/sites", label: "Supported Sites (13)" },
    { href: "/troubleshooting", label: "Troubleshooting" },
    { href: "/changelog", label: "Changelog" },
    { href: "/about", label: "About" },
    { href: "/faq", label: "FAQ" },
];

const MOBILE_ACTIONS = [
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

export const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-40 bg-surface/95 backdrop-blur-xl">
            {/* Close header bar */}
            <div className="h-15 border-b border-on-surface-variant/10 flex items-center justify-between px-6">
                <span className="font-sans font-semibold text-on-surface">
                    Menu
                </span>
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                    }}
                    className="p-2 rounded-sm hover:bg-surface-container transition-colors"
                    aria-label="Close menu"
                >
                    <FaXmark size={24} className="text-on-surface" />
                </button>
            </div>

            {/* Menu content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Navigation links */}
                <div className="space-y-3">
                    {MOBILE_LINKS.map((link) => (
                        <NavLink
                            key={link.href}
                            {...link}
                            isActive={link.href === "/"}
                            onClick={onClose}
                        />
                    ))}
                </div>

                {/* Actions */}
                <div className="space-y-3 pt-4 border-t border-on-surface-variant/10">
                    {MOBILE_ACTIONS.map((action) => (
                        <Link
                            key={action.href}
                            href={action.href}
                            target={
                                action.href.startsWith("http")
                                    ? "_blank"
                                    : undefined
                            }
                            rel={
                                action.href.startsWith("http")
                                    ? "noreferrer"
                                    : undefined
                            }
                            onClick={onClose}
                            className={`flex gap-2 items-center justify-center px-4 py-3 rounded-md w-full font-sans font-medium whitespace-nowrap transition-colors ${
                                action.icon
                                    ? "bg-surface-container border-border-color text-on-surface-variant text-[12px] tracking-[0.2px] hover:text-on-surface hover:border-on-surface/50"
                                    : "bg-primary border-primary/40 text-on-primary text-[14px] hover:bg-primary/90"
                            }`}
                        >
                            {action.icon && <action.icon size={16} />}
                            <span>{action.label}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};
