"use client";

import { useEffect, useState } from "react";
import { POLICY_SECTIONS } from "@/features/privacy/policy";

/** Sticky table of contents that follows the section currently in view. */
export const PolicyToc = () => {
    const [active, setActive] = useState(POLICY_SECTIONS[0].id);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) setActive(entry.target.id);
                }
            },
            { rootMargin: "-20% 0px -70% 0px" },
        );
        for (const { id } of POLICY_SECTIONS) {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        }
        return () => observer.disconnect();
    }, []);

    return (
        <nav
            aria-label="Policy sections"
            className="flex flex-col gap-3 rounded-lg border bg-surface-container-low p-5"
        >
            <p className="text-xs font-medium uppercase leading-4 tracking-[0.6px] text-on-surface-variant">
                Policy sections
            </p>
            <ul className="flex flex-col gap-1.5">
                {POLICY_SECTIONS.map(({ id, label }) => {
                    const isActive = active === id;
                    return (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                onClick={() => setActive(id)}
                                aria-current={isActive ? "location" : undefined}
                                className={`block rounded-sm px-3 py-2 text-sm font-medium leading-5 transition-colors ${
                                    isActive
                                        ? "border bg-surface-container text-on-surface"
                                        : "text-on-surface-variant hover:text-on-surface"
                                }`}
                            >
                                {label}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};
