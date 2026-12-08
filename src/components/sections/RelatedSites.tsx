import { SiteCard } from "@/components/sections/SiteCard";
import { CardTitle } from "@/components/ui/CardTitle";
import { getRelatedSites, type Site } from "@/data";

export const RelatedSites = ({ site }: { site: Site }) => (
    <section className="flex flex-col gap-4">
        <CardTitle>Other supported sites</CardTitle>
        <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {getRelatedSites(site).map((related) => (
                <li key={related.domain}>
                    <SiteCard site={related} compact />
                </li>
            ))}
        </ul>
    </section>
);
