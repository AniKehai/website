import Link from "next/link";
import { getSiteSlug } from "@/features/sites/helpers";
import { SiteBadge } from "@/features/sites/SiteBadge";
import type { Site } from "@/types/sites";

interface SiteCardProps {
    site: Site;
    /** Name-only variant used for "Other supported sites". */
    compact?: boolean;
}

export const SiteCard = ({ site, compact = false }: SiteCardProps) => (
    <Link
        href={`/sites/${getSiteSlug(site)}`}
        className={`group flex items-center rounded-base border bg-surface-container transition-colors hover:border-outline/50 ${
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
                <span className="block truncate font-mono text-xs font-medium leading-4 text-on-surface-variant">
                    {site.domain}
                </span>
            </span>
        )}
    </Link>
);
