export interface Site {
    /** Matches the extension's scraper key; also the page slug. */
    key: string;
    name: string;
    /** Every domain the extension runs on (authoritative list). */
    domains: string[];
    /** Primary domain, `domains[0]`. */
    domain: string;
    /** Where to check the current episode when playback changes. */
    reader?: "address" | "selection" | "heading" | "season";
    /** Fill remaining related links after neighbors and similar readers. */
    featured?: boolean;
}
