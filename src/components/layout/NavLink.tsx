"use client";

import Link from "next/link";

interface NavLinkProps {
    href: string;
    label: string;
    isActive?: boolean;
    onClick?: () => void;
}

export const NavLink = ({ href, label, isActive, onClick }: NavLinkProps) => {
    return (
        <Link
            href={href}
            onClick={onClick}
            className={`flex items-center shrink-0 whitespace-nowrap leading-5 font-sans font-medium text-[14px] transition-colors duration-150 ease-out ${
                isActive
                    ? "text-on-surface hover:text-on-surface"
                    : "text-on-surface-variant hover:text-on-surface"
            }`}
        >
            {label}
        </Link>
    );
};
