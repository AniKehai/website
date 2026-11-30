"use client";

import Link from "next/link";

interface ActionButtonProps {
    href: string;
    label: string;
    icon?: React.ComponentType<{ size?: number }>;
}

export const ActionButton = ({
    href,
    label,
    icon: Icon,
}: ActionButtonProps) => {
    const isPrimary = !Icon;

    return (
        <Link
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            className={`flex gap-1.5 items-center justify-center px-3 py-1.5 rounded-sm shrink-0 font-sans font-medium whitespace-nowrap transition-colors duration-150 ease-out ${
                isPrimary
                    ? "bg-primary border border-primary/40 text-on-primary text-[14px] hover:bg-primary/90"
                    : "bg-surface-container border border-outline/20 text-on-surface-variant text-[12px] tracking-[0.2px] hover:text-on-surface hover:border-outline/50"
            }`}
        >
            {Icon && <Icon size={16} />}
            <span>{label}</span>
        </Link>
    );
};
