import Link from "next/link";
import { Suspense } from "react";
import { LuCircleCheck, LuUsers } from "react-icons/lu";
import { TrustItem } from "@/features/home/HeroTrustItem";
import { BrowserInstallButton } from "@/features/install/BrowserInstallButton";
import { getSites, getStats } from "@/shared/api/queries";
import { formatCompact } from "@/shared/format";
import { getTrustItems } from "@/shared/layout/navigation";
import { GITHUB_REPO_URL } from "@/shared/links";
import { guidePath } from "@/shared/seo/metadata";
import { Button } from "@/shared/ui/Button";

export const HeroLeft = () => {
    return (
        <div className="flex flex-col items-start gap-6">
            <h1 className="font-display text-[32px] font-bold leading-9 tracking-[-1px] text-on-surface md:text-[52px] md:leading-14 md:tracking-[-1.8px]">
                Show the anime you’re
                <br className="hidden md:block" /> watching on Discord.
            </h1>

            <p className="max-w-xl text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                AniKehai turns your active anime tab into a live Discord Rich
                Presence with cover art, episode titles, and real-time progress.
                It runs in your browser.{" "}
                <Link
                    className="text-primary underline underline-offset-4"
                    href={guidePath}
                >
                    See how to show anime on Discord
                </Link>
                .
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1 max-sm:w-full max-sm:[&>a]:w-full">
                <BrowserInstallButton />
                <Button href={GITHUB_REPO_URL} variant="secondary">
                    View on GitHub
                </Button>
            </div>

            <Suspense fallback={<div aria-hidden="true" className="min-h-6" />}>
                <TrustStrip />
            </Suspense>
        </div>
    );
};

async function TrustStrip() {
    const [stats, sites] = await Promise.all([getStats(), getSites()]);
    return (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
            {getTrustItems(sites.length).map((label) => (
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
    );
}
