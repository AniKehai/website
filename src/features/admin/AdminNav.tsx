"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
    { href: "/admin/changelogs", label: "Changelogs" },
    { href: "/admin/sites", label: "Sites & domains" },
    { href: "/admin/faqs", label: "FAQ" },
    { href: "/admin/announcement", label: "Announcement" },
];

export const AdminNav = () => {
    const pathname = usePathname();

    return (
        <nav
            aria-label="Admin sections"
            className="grid grid-cols-2 gap-1 sm:flex sm:flex-wrap"
        >
            {LINKS.map(({ href, label }) => {
                const active = pathname.startsWith(href);
                return (
                    <Link
                        key={href}
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-11 items-center justify-center rounded-sm px-2 sm:px-3 py-2 text-sm font-medium leading-5 transition-colors ${
                            active
                                ? "border bg-surface-container text-on-surface"
                                : "text-on-surface-variant hover:text-on-surface"
                        }`}
                    >
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
};
