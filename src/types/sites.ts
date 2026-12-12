export type SiteTone = "primary" | "plum" | "discord" | "warning";

export interface Site {
    /** Matches the extension's scraper key; also the page slug. */
    key: string;
    name: string;
    /** Every domain the extension runs on (authoritative list). */
    domains: string[];
    /** Primary domain, `domains[0]`. */
    domain: string;
    tone: SiteTone;
    initials?: string;
    /** Listed first in "Other supported sites" on every site page. */
    featured?: boolean;
}
