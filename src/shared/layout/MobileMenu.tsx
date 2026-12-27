"use client";

import { useEffect, useRef } from "react";
import { FaXmark } from "react-icons/fa6";
import { BrowserInstallButton } from "@/features/install/BrowserInstallButton";
import { NavLink } from "@/shared/layout/NavLink";
import { NAV_ACTIONS } from "@/shared/layout/navigation";
import { Button } from "@/shared/ui/Button";

interface MobileMenuProps {
    links: { href: string; label: string }[];
    isOpen: boolean;
    onClose: () => void;
}

export const MobileMenu = ({ links, isOpen, onClose }: MobileMenuProps) => {
    const dialog = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const menu = dialog.current;
        if (!isOpen || !menu) return;
        const root = document.documentElement;
        const previousOverflow = root.style.overflow;
        menu.showModal();
        root.style.overflow = "hidden";
        return () => {
            root.style.overflow = previousOverflow;
            menu.close();
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <dialog
            ref={dialog}
            aria-label="Main menu"
            onCancel={onClose}
            className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col bg-surface text-on-surface open:flex"
        >
            {/* Close header bar */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b px-6">
                <span className="font-semibold text-on-surface">Menu</span>
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-sm p-2.5 transition-colors hover:bg-surface-container"
                    aria-label="Close menu"
                >
                    <FaXmark size={24} className="text-on-surface" />
                </button>
            </div>

            {/* Menu content */}
            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-4">
                <div className="space-y-1 [&>a]:min-h-11 [&>a]:px-2">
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
                            variant="muted"
                            className="w-full"
                            onClick={onClose}
                        >
                            {label}
                        </Button>
                    ))}
                    <BrowserInstallButton placement="menu" onClick={onClose} />
                </div>
            </div>
        </dialog>
    );
};
