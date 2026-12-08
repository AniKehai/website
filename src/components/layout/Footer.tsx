import Link from "next/link";
import { Container } from "@/components/ui/Section";
import { FOOTER_COLUMNS } from "@/constants";
import { EXTENSION_VERSION } from "@/data";
import { isExternal } from "@/lib/utils";

export const Footer = () => {
    return (
        <footer className="bg-surface-container-low/60 py-12">
            <Container>
                <div className="grid gap-8 border-b pb-10 md:grid-cols-12">
                    {/* Brand Summary */}
                    <div className="flex flex-col gap-3 md:col-span-5">
                        <div className="flex items-center gap-2">
                            <span className="text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                                AniKehai
                            </span>
                            <span className="text-xs leading-4 text-primary">
                                気配
                            </span>
                        </div>
                        <p className="max-w-96 text-sm leading-5.5 text-on-surface-variant">
                            Named after 気配 (kehai) — a subtle presence. Free,
                            open-source browser extension for live Discord Rich
                            Presence.
                        </p>
                    </div>

                    {/* Navigation Columns */}
                    <div className="grid gap-6 sm:grid-cols-3 md:col-span-7 md:col-start-6">
                        {FOOTER_COLUMNS.map(({ title, links }) => (
                            <div key={title} className="flex flex-col gap-2.5">
                                <h3 className="text-xs font-medium uppercase leading-4 tracking-[0.6px] text-on-surface">
                                    {title}
                                </h3>
                                {links.map(({ label, href }) => (
                                    <Link
                                        key={label}
                                        href={href}
                                        target={
                                            isExternal(href)
                                                ? "_blank"
                                                : undefined
                                        }
                                        rel={
                                            isExternal(href)
                                                ? "noreferrer"
                                                : undefined
                                        }
                                        className="text-sm leading-5.5 text-on-surface-variant transition-colors hover:text-on-surface"
                                    >
                                        {label}
                                    </Link>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom row */}
                <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs font-medium leading-4 tracking-[0.2px] text-on-surface-variant sm:flex-row">
                    <p>© 2026 AniKehai · v{EXTENSION_VERSION} · MIT Licensed</p>
                    <p>
                        Not affiliated with Discord Inc. or any listed anime
                        site.
                    </p>
                </div>
            </Container>
        </footer>
    );
};
