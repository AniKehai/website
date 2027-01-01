"use client";

import { useState } from "react";
import { LuArrowUpRight, LuSearch } from "react-icons/lu";
import { SiteCard } from "@/features/sites/SiteCard";
import { ISSUES_URL } from "@/shared/links";
import { Button } from "@/shared/ui/Button";
import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import type { Site } from "@/types/sites";

export const SupportedSites = ({
    sites,
    directory = false,
}: {
    sites: Site[];
    directory?: boolean;
}) => {
    const [query, setQuery] = useState("");

    const term = query
        .trim()
        .toLowerCase()
        .replace(/^https?:\/\//, "")
        .split("/")[0];
    const visible = sites.filter(
        ({ key, name, domains }) =>
            key.toLowerCase().includes(term) ||
            name.toLowerCase().includes(term) ||
            domains.some((domain) => domain.toLowerCase().includes(term)),
    );

    return (
        <Section id="sites" className="bg-surface-container-low/40 py-16">
            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    {directory ? (
                        <header className="flex max-w-xl flex-col gap-2">
                            <h1 className="font-display text-[32px] font-semibold leading-tight tracking-tight">
                                Anime sites that work with Discord Rich Presence
                            </h1>
                            <p className="text-on-surface-variant">
                                Search {sites.length} sites by name or domain.
                                Open a guide to check the episode your friends
                                will see on Discord.
                            </p>
                        </header>
                    ) : (
                        <SectionHeading
                            title={`${sites.length} Supported Anime Sites`}
                            description="Choose a site to set up your Discord status, check supported domains and troubleshoot episode detection."
                        />
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative w-full sm:w-56">
                            <LuSearch
                                size={18}
                                aria-hidden
                                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-outline"
                            />
                            <input
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Find a site or domain"
                                aria-label="Filter supported anime sites"
                                autoComplete="off"
                                className="h-11 min-w-0 w-full max-lg:text-base lg:h-10 rounded-base border bg-surface-container pr-3.5 pl-9 text-sm text-on-surface transition-colors placeholder:text-outline focus-visible:border-primary/40 focus-visible:outline-none"
                            />
                        </div>
                        <Button
                            href={ISSUES_URL}
                            variant="secondary"
                            size="md"
                            trailingIcon={LuArrowUpRight}
                        >
                            Request a site
                        </Button>
                    </div>
                </div>

                {visible.length > 0 ? (
                    <ul
                        className={`grid gap-3 sm:grid-cols-2 ${directory ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
                    >
                        {visible.map((site) => (
                            <li key={site.key}>
                                <SiteCard site={site} showDomains={directory} />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p
                        role="status"
                        className="py-8 text-center text-sm leading-5.5 text-on-surface-variant"
                    >
                        No sites match “{query.trim()}”. Use “Request a site” to
                        suggest it.
                    </p>
                )}
            </div>
        </Section>
    );
};
