"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
    href: string;
    label: string;
    onClick?: () => void;
}

export const NavLink = ({ href, label, onClick }: NavLinkProps) => {
    const pathname = usePathname();
    const isActive =
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    return (
        <Link
            href={href}
            onClick={onClick}
            aria-current={isActive ? "page" : undefined}
            className={`flex shrink-0 items-center whitespace-nowrap text-sm font-medium leading-5 transition-colors ${
                isActive
                    ? "text-on-surface"
                    : "text-on-surface-variant hover:text-on-surface"
            }`}
        >
            {label}
        </Link>
    );
};
