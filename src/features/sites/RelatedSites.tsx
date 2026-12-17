import { getRelatedSites } from "@/features/sites/helpers";
import { SiteCard } from "@/features/sites/SiteCard";
import { CardTitle } from "@/shared/ui/CardTitle";
import type { Site } from "@/types/sites";

interface RelatedSitesProps {
    site: Site;
    sites: Site[];
}

export const RelatedSites = ({ site, sites }: RelatedSitesProps) => (
    <section className="flex flex-col gap-4">
        <CardTitle>Other supported sites</CardTitle>
        <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {getRelatedSites(site, sites).map((related) => (
                <li key={related.key}>
                    <SiteCard site={related} compact />
                </li>
            ))}
        </ul>
    </section>
);
