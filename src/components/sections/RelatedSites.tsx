import { SiteCard } from "@/components/sections/SiteCard";
import { CardTitle } from "@/components/ui/CardTitle";
import { getRelatedSites, type Site } from "@/data";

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
