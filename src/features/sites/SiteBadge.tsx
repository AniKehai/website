import { SITE_ICONS } from "@/features/sites/icons";
import type { Site, SiteTone } from "@/types/sites";

const TONES: Record<SiteTone, string> = {
    primary: "border-primary/30 bg-primary/15 text-primary",
    plum: "border-plum/50 bg-plum/25 text-on-surface",
    discord: "border-discord/40 bg-discord/20 text-on-surface",
    warning: "border-warning/30 bg-warning/15 text-warning",
};

const SIZES = {
    sm: "size-7 text-xs leading-4 tracking-[0.2px]",
    md: "size-8 text-sm leading-5",
    lg: "size-9 text-sm leading-5",
};

interface SiteBadgeProps {
    site: Pick<Site, "key" | "initials" | "tone">;
    size?: keyof typeof SIZES;
}

/** Tinted rounded square with the site's initials or icon. */
export const SiteBadge = ({
    site: { key, initials, tone },
    size = "lg",
}: SiteBadgeProps) => {
    const Icon = SITE_ICONS[key];

    return (
        <span
            className={`flex shrink-0 items-center justify-center rounded-base border font-display font-semibold ${SIZES[size]} ${TONES[tone]}`}
        >
            {Icon ? (
                <Icon size={size === "sm" ? 16 : 18} aria-hidden />
            ) : (
                initials
            )}
        </span>
    );
};
