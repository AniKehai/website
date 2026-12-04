import Link from "next/link";

export const Footer = () => {
    return (
        <footer className="bg-surface-container-low/60 px-4 sm:px-16 py-12 w-full">
            <div className="content-stretch flex flex-col items-start max-w-6xl px-6 relative shrink-0 w-full mx-auto">
                <div className="border-on-surface/10 border-b border-solid gap-y-8 grid grid-cols-1 sm:grid-cols-12 sm:gap-x-8 gap-y-4 sm:gap-y-8 pb-10.25 relative shrink-0 w-full">
                    {/* Brand Summary */}
                    <div className="col-span-full sm:col-[1/span_5] justify-self-stretch relative row-1 self-start shrink-0">
                        <div className="flex flex-col gap-3 items-start pb-8 sm:pb-16 relative w-full">
                            <div className="flex gap-2 items-center relative shrink-0 w-full">
                                <div className="flex flex-col items-start relative shrink-0">
                                    <h3 className="font-sans font-semibold text-on-surface text-[18px] tracking-[-0.2px] leading-none">
                                        AniKehai
                                    </h3>
                                </div>
                                <div className="flex flex-col items-start relative shrink-0">
                                    <p className="text-primary text-[12px] leading-4">
                                        気配
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col items-start w-full sm:max-w-[384px] sm:w-[384px] relative shrink-0">
                                <p className="text-on-surface-variant text-[14px] leading-5.5 mb-0">
                                    Named after 気配 (kehai) — a subtle
                                    presence. Free, open-
                                </p>
                                <p className="block text-on-surface-variant text-[14px] leading-5.5">
                                    source browser extension for live Discord
                                    Rich Presence.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div className="col-span-full sm:col-[6/span_7] h-auto sm:h-36 justify-self-stretch relative row-2 sm:row-1 shrink-0">
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start justify-center relative w-full">
                            {/* INSTALL */}
                            <div className="flex-[1_0_0] flex-col gap-2.5 items-start min-w-px relative">
                                <h4 className="font-sans font-medium text-on-surface text-[12px] tracking-[0.6px] uppercase leading-none mb-2.5">
                                    INSTALL
                                </h4>
                                <Link
                                    href="#"
                                    className="block text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Firefox
                                </Link>
                                <Link
                                    href="#"
                                    className="block text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Edge
                                </Link>
                                <Link
                                    href="/install/chrome"
                                    className="block text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Chrome / Brave
                                </Link>
                                <Link
                                    href="#"
                                    className="block text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Android
                                </Link>
                            </div>

                            {/* PROJECT */}
                            <div className="flex-[1_0_0] flex-col gap-2.5 items-start min-w-px relative">
                                <h4 className="font-sans font-medium text-on-surface text-[12px] tracking-[0.6px] uppercase leading-none mb-2.5">
                                    PROJECT
                                </h4>
                                <Link
                                    href="/changelog"
                                    className="block text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Changelog
                                </Link>
                                <Link
                                    href="/privacy"
                                    className="block text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Privacy
                                </Link>
                                <Link
                                    href="/compare/premid"
                                    className="block text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    PreMiD alternative
                                </Link>
                                <Link
                                    href="/troubleshooting"
                                    className="block text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Troubleshooting
                                </Link>
                            </div>

                            {/* COMMUNITY */}
                            <div className="flex-[1_0_0] flex-col gap-2.5 items-start min-w-px relative">
                                <h4 className="font-sans font-medium text-on-surface text-[12px] tracking-[0.6px] uppercase leading-none mb-2.5">
                                    COMMUNITY
                                </h4>
                                <Link
                                    href="https://github.com/anikehai/extension"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="block text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    GitHub
                                </Link>
                                <Link
                                    href="/changelog"
                                    className="block text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Releases (v2.9.1)
                                </Link>
                                <Link
                                    href="#"
                                    className="block text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Report an issue
                                </Link>
                                <Link
                                    href="#"
                                    className="block text-on-surface-variant text-[14px] leading-5.5"
                                >
                                    Discord server
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0 pt-6 relative shrink-0 w-full">
                    <p className="font-sans font-medium text-on-surface-variant text-[12px] tracking-[0.2px] leading-4">
                        © 2026 AniKehai · v2.9.1 · MIT Licensed
                    </p>
                    <p className="font-sans font-medium text-on-surface-variant text-[12px] tracking-[0.2px] leading-4">
                        Not affiliated with Discord Inc. or any listed anime
                        site.
                    </p>
                </div>
            </div>
        </footer>
    );
};
