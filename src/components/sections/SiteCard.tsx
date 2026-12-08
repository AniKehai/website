import type { Site, SiteTone } from "@/data";

const TONES: Record<SiteTone, string> = {
    primary: "border-primary/30 bg-primary/15 text-primary",
    plum: "border-plum/50 bg-plum/25 text-on-surface",
    discord: "border-discord/40 bg-discord/20 text-on-surface",
    warning: "border-warning/30 bg-warning/15 text-warning",
};

export const SiteCard = ({
    name,
    domain,
    initials,
    icon: Icon,
    tone,
}: Site) => (
    <a
        href={`https://${domain}`}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-3 rounded-base border bg-surface-container p-4 transition-colors hover:border-outline/50"
    >
        <span
            className={`flex size-9 shrink-0 items-center justify-center rounded-base border font-display text-sm font-semibold leading-5 ${TONES[tone]}`}
        >
            {Icon ? <Icon size={18} aria-hidden /> : initials}
        </span>
        <span className="min-w-0">
            <span className="block truncate text-sm font-medium leading-5 text-on-surface">
                {name}
            </span>
            <span className="block truncate font-mono text-xs font-medium leading-4 text-on-surface-variant">
                {domain}
            </span>
        </span>
    </a>
);
