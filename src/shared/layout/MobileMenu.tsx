"use client";

import { FaXmark } from "react-icons/fa6";
import { NavLink } from "@/shared/layout/NavLink";
import { NAV_ACTIONS } from "@/shared/layout/navigation";
import { Button } from "@/shared/ui/Button";

interface MobileMenuProps {
    links: { href: string; label: string }[];
    isOpen: boolean;
    onClose: () => void;
}

export const MobileMenu = ({ links, isOpen, onClose }: MobileMenuProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex flex-col bg-surface">
            {/* Close header bar */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b px-6">
                <span className="font-semibold text-on-surface">Menu</span>
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-sm p-2 transition-colors hover:bg-surface-container"
                    aria-label="Close menu"
                >
                    <FaXmark size={24} className="text-on-surface" />
                </button>
            </div>

            {/* Menu content */}
            <div className="flex-1 space-y-8 overflow-y-auto p-6">
                <div className="space-y-3">
                    {links.map((link) => (
                        <NavLink key={link.href} {...link} onClick={onClose} />
                    ))}
                </div>

                <div className="space-y-3 border-t pt-4">
                    {NAV_ACTIONS.map(({ href, label, icon }) => (
                        <Button
                            key={href}
                            href={href}
                            icon={icon}
                            variant={icon ? "muted" : "primary"}
                            className="w-full"
                            onClick={onClose}
                        >
                            {label}
                        </Button>
                    ))}
                </div>
            </div>
        </div>
    );
};
