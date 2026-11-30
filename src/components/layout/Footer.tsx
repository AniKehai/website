import Link from "next/link";

export const Footer = () => {
    return (
        <footer className="bg-surface-container-low w-full">
            <div className="max-w-6xl mx-auto px-4 py-8 lg:py-12 w-full">
                <div className="border-b border-outline gap-8 md:gap-8 grid md:grid-cols-12 gap-y-8 pb-10 relative shrink-0 w-full">
                    {/* Brand Summary */}
                    <div className="col-span-1 md:col-span-5 relative self-start shrink-0">
                        <div className="flex flex-col gap-3 pb-10 relative w-full">
                            <div className="flex gap-2 items-center relative w-full">
                                <div className="flex flex-col relative w-full">
                                    <h3 className="font-sans font-semibold text-on-surface text-[18px] tracking-[-0.2px] leading-none whitespace-nowrap">
                                        AniKehai
                                    </h3>
                                </div>
                                <div className="flex flex-col relative w-full">
                                    <p className="font-sans font-medium text-primary text-[12px] leading-none whitespace-nowrap">
                                        気配
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col max-w-[384px] relative w-full">
                                <p className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5 mb-0">
                                    Named after 気配 (kehai) — a subtle
                                    presence. Free, open-
                                </p>
                                <p className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5">
                                    source browser extension for live Discord
                                    Rich Presence.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div className="col-span-1 md:col-span-7 relative shrink-0">
                        <div className="flex flex-col md:flex-row gap-6 items-start justify-center relative w-full">
                            {/* INSTALL */}
                            <div className="flex-1 flex-col gap-2.5 items-start min-w-px relative w-full">
                                <h4 className="font-sans font-medium text-on-surface text-[12px] tracking-[0.6px] uppercase leading-none">
                                    INSTALL
                                </h4>
                                <Link
                                    href="/install/chrome"
                                    className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Chrome / Brave
                                </Link>
                                <Link
                                    href="#"
                                    className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Edge
                                </Link>
                                <Link
                                    href="#"
                                    className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Firefox
                                </Link>
                                <Link
                                    href="#"
                                    className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Android
                                </Link>
                            </div>

                            {/* PROJECT */}
                            <div className="flex-1 flex-col gap-2.5 items-start min-w-px relative w-full">
                                <h4 className="font-sans font-medium text-on-surface text-[12px] tracking-[0.6px] uppercase leading-none">
                                    PROJECT
                                </h4>
                                <Link
                                    href="/changelog"
                                    className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Changelog
                                </Link>
                                <Link
                                    href="/privacy"
                                    className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Privacy
                                </Link>
                                <Link
                                    href="/compare/premid"
                                    className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    PreMiD alternative
                                </Link>
                                <Link
                                    href="/troubleshooting"
                                    className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Troubleshooting
                                </Link>
                            </div>

                            {/* COMMUNITY */}
                            <div className="flex-1 flex-col gap-2.5 items-start min-w-px relative w-full">
                                <h4 className="font-sans font-medium text-on-surface text-[12px] tracking-[0.6px] uppercase leading-none">
                                    COMMUNITY
                                </h4>
                                <Link
                                    href="https://github.com/anikehai/extension"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    GitHub
                                </Link>
                                <Link
                                    href="/changelog"
                                    className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Releases (v2.9.1)
                                </Link>
                                <Link
                                    href="#"
                                    className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Report an issue
                                </Link>
                                <Link
                                    href="#"
                                    className="font-sans font-normal text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Discord server
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom row */}
                <div className="flex items-center justify-between pt-6 relative w-full">
                    <p className="font-sans font-medium text-on-surface-variant text-[12px] tracking-[0.2px] whitespace-nowrap leading-4">
                        © 2026 AniKehai · v2.9.1 · MIT Licensed
                    </p>
                    <p className="font-sans font-medium text-on-surface-variant text-[12px] tracking-[0.2px] whitespace-nowrap leading-4">
                        Not affiliated with Discord Inc. or any listed anime
                        site.
                    </p>
                </div>
            </div>
        </footer>
    );
};
