import { LuCircleCheck, LuDownload, LuUsers } from "react-icons/lu";
import { TrustItem } from "@/features/home/HeroTrustItem";
import { formatCompact } from "@/shared/format";
import { getTrustItems } from "@/shared/layout/navigation";
import { GITHUB_REPO_URL } from "@/shared/links";
import { Button } from "@/shared/ui/Button";
import type { Stats } from "@/types/api";

interface HeroLeftProps {
    stats?: Stats | null;
    siteCount: number;
}

export const HeroLeft = ({ stats, siteCount }: HeroLeftProps) => {
    return (
        <div className="flex flex-col items-start gap-6">
            <h1 className="font-display text-[32px] font-bold leading-9 tracking-[-1px] text-on-surface md:text-[52px] md:leading-14 md:tracking-[-1.8px]">
                Show the anime you’re
                <br className="hidden md:block" /> watching on Discord.
            </h1>

            <p className="max-w-xl text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                AniKehai turns your active anime tab into a live Discord Rich
                Presence with cover art, episode titles, and real-time progress.
                Zero desktop apps—everything runs inside your browser.
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button href="/install/chrome" icon={LuDownload}>
                    Add to Chrome
                </Button>
                <Button href={GITHUB_REPO_URL} variant="secondary">
                    View on GitHub
                </Button>
            </div>

            {/* 3-Item Trust Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                {getTrustItems(siteCount).map((label) => (
                    <TrustItem
                        key={label}
                        label={label}
                        icon={
                            <LuCircleCheck
                                size={16}
                                aria-hidden
                                className="text-success"
                            />
                        }
                    />
                ))}
                {stats && (
                    <TrustItem
                        label={`${formatCompact(stats.dailyActiveUsers)} active today · ${formatCompact(stats.weeklyActiveUsers)} this week`}
                        icon={
                            <LuUsers
                                size={16}
                                aria-hidden
                                className="text-primary"
                            />
                        }
                    />
                )}
            </div>
        </div>
    );
};
