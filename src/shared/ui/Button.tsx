import Link from "next/link";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { isExternal } from "@/shared/links";

const VARIANTS = {
    primary: "border-primary/40 bg-primary text-on-primary hover:bg-primary/90",
    secondary:
        "border-border bg-surface-container text-on-surface hover:border-outline/50",
    subtle: "border-border bg-surface-container-low text-on-surface hover:border-outline/50",
    muted: "border-border bg-surface-container text-on-surface-variant hover:border-outline/50 hover:text-on-surface",
};

const SIZES = {
    xs: "gap-1.5 px-3 py-1.5 text-xs leading-4 tracking-[0.2px]",
    sm: "gap-1.5 px-4 py-1.5 text-sm leading-5",
    md: "gap-1.5 px-3.5 py-2 text-sm leading-5",
    lg: "gap-2 px-5 py-3 text-sm leading-5",
    cta: "gap-2 px-4.75 py-2.25 text-sm leading-5",
    ctaSecondary: "gap-2 px-4 py-2.5 text-sm leading-5",
    compact: "gap-1.5 px-3.75 py-1.75 text-sm leading-5",
    mdWide: "gap-1.5 px-4 py-2 text-sm leading-5",
    lgSlim: "gap-2 px-4 py-3 text-sm leading-5",
    card: "gap-2 px-3.75 py-2.25 text-sm leading-5",
};

interface ButtonProps {
    href: string;
    children: ReactNode;
    variant?: keyof typeof VARIANTS;
    size?: keyof typeof SIZES;
    icon?: IconType;
    trailingIcon?: IconType;
    className?: string;
    onClick?: () => void;
}

export const Button = ({
    href,
    children,
    variant = "primary",
    size = "lg",
    icon: Icon,
    trailingIcon: TrailingIcon,
    className = "",
    onClick,
}: ButtonProps) => {
    const external = isExternal(href);
    const iconSize = size === "lg" || size === "ctaSecondary" ? 18 : 16;

    return (
        <Link
            href={href}
            onClick={onClick}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className={`inline-flex max-w-full items-center justify-center text-center wrap-anywhere max-lg:min-h-11 rounded-base border font-medium action-motion ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
        >
            {Icon && <Icon size={iconSize} aria-hidden />}
            <span>{children}</span>
            {TrailingIcon && <TrailingIcon size={iconSize} aria-hidden />}
        </Link>
    );
};
