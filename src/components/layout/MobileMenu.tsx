"use client";

import { FaXmark } from "react-icons/fa6";
import { NavLink } from "@/components/layout/NavLink";
import { Button } from "@/components/ui/Button";
import { NAV_ACTIONS, NAV_LINKS } from "@/constants";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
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
                    {NAV_LINKS.map((link) => (
                        <NavLink
                            key={link.href}
                            {...link}
                            isActive={link.href === "/"}
                            onClick={onClose}
                        />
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
