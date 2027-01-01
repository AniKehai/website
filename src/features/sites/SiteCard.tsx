import Link from "next/link";
import { getSiteSlug } from "@/features/sites/helpers";
import { SiteBadge } from "@/features/sites/SiteBadge";
import type { Site } from "@/types/sites";

interface SiteCardProps {
    site: Site;
    /** Name-only variant used for "Other supported sites". */
    compact?: boolean;
    showDomains?: boolean;
}

export const SiteCard = ({
    site,
    compact = false,
    showDomains = false,
}: SiteCardProps) => (
    <Link
        prefetch={false}
        href={`/sites/${getSiteSlug(site)}`}
        className={`group h-full flex items-center rounded-base border bg-surface-container site-motion hover:border-outline/50 ${
            compact ? "gap-2.5 px-3.5 py-2.5" : "gap-3 p-4"
        }`}
    >
        <SiteBadge site={site} size={compact ? "sm" : "lg"} />
        {compact ? (
            <span className="truncate text-sm font-medium leading-5 text-on-surface-variant transition-colors group-hover:text-on-surface">
                {site.name}
            </span>
        ) : (
            <span className="min-w-0">
                <span className="block truncate text-sm font-medium leading-5 text-on-surface">
                    {site.name}
                </span>
                <span className="block wrap-anywhere font-mono text-xs font-medium leading-5 text-on-surface-variant">
                    {showDomains ? site.domains.join(" · ") : site.domain}
                </span>
            </span>
        )}
    </Link>
);
