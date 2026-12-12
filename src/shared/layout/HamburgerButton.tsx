"use client";

import { FaBars, FaXmark } from "react-icons/fa6";

interface HamburgerButtonProps {
    isOpen: boolean;
    onToggle: () => void;
}

export const HamburgerButton = ({ isOpen, onToggle }: HamburgerButtonProps) => {
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex items-center justify-center p-2.5 rounded-sm hover:bg-surface-container transition-colors"
        >
            {isOpen ? (
                <FaXmark size={24} className="text-on-surface" />
            ) : (
                <FaBars size={24} className="text-on-surface" />
            )}
        </button>
    );
};
