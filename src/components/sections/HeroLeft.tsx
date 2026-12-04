"use client";

import Link from "next/link";
import { FaCheck, FaDownload } from "react-icons/fa6";
import { TrustItem } from "@/components/sections/HeroTrustItem";

export const HeroLeft = () => {
    return (
        <div className="flex flex-col gap-6 px-4 sm:px-0 w-full min-h-auto">
            {/* Heading */}
            <div className="flex flex-col items-start shrink-0">
                <h1 className="font-display font-bold text-[40px] sm:text-[52px] tracking-[-1.8px] leading-14 text-on-surface">
                    Show the anime you're <br /> watching on Discord.
                </h1>
            </div>

            {/* Description */}
            <div className="flex flex-col items-start max-w-xl shrink-0">
                <p className="font-sans text-[17px] tracking-[-0.1px] leading-6.5 text-on-surface-variant">
                    AniKehai turns your active anime tab into a live Discord
                    Rich Presence with <br />
                    cover art, episode titles, and real-time progress. Zero
                    desktop apps— <br />
                    everything runs inside your browser.
                </p>
            </div>

            {/* Primary + Secondary CTAs */}
            <div className="flex flex-row gap-3 items-center shrink-0">
                <Link
                    href="/install/chrome"
                    className="flex gap-2 items-center justify-center px-5 py-3 rounded-sm bg-primary border border-primary/40 text-on-primary text-[14px] font-sans font-medium hover:bg-primary/90"
                >
                    <FaDownload size={18} className="text-on-primary" />
                    <span>Add to Chrome</span>
                </Link>
                <Link
                    href="https://github.com/anikehai/extension"
                    target="_blank"
                    rel="noreferrer"
                    className="flex gap-2 items-center justify-center px-5 py-3 rounded-sm bg-surface-container-low border border-outline/20 text-on-surface-variant text-[14px] font-sans font-medium hover:text-on-surface hover:border-outline/50"
                >
                    <span>View on GitHub</span>
                </Link>
            </div>

            {/* 3-Item Trust Strip */}
            <div className="flex flex-wrap gap-y-2 gap-x-6 items-center pt-2 shrink-0 w-full">
                <TrustItem
                    icon={<FaCheck size={16} className="text-success" />}
                    label="100% Browser-Native"
                />
                <TrustItem
                    icon={<FaCheck size={16} className="text-success" />}
                    label="MIT Open Source"
                />
                <TrustItem
                    icon={<FaCheck size={16} className="text-success" />}
                    label="13 Sites Supported"
                />
            </div>
        </div>
    );
};
