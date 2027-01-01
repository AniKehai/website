import Link from "next/link";
import {
    BrowserInstallButton,
    InstallStatus,
} from "@/features/install/BrowserInstallButton";
import { GITHUB_REPO_URL } from "@/shared/links";
import { guidePath } from "@/shared/seo/metadata";
import { Button } from "@/shared/ui/Button";

export const HeroLeft = () => {
    return (
        <div className="flex flex-col items-start gap-5 sm:gap-6">
            <h1 className="font-display text-[32px] font-bold leading-9 tracking-[-1px] text-on-surface md:text-[52px] md:leading-14 md:tracking-[-1.8px]">
                Show the anime you’re
                <br className="hidden md:block" /> watching on Discord.
            </h1>

            <p className="max-w-xl text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                AniKehai turns your active anime tab into a live Discord Rich
                Presence (RPC) with cover art, episode titles and real-time
                progress. It runs in your browser.{" "}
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
                <InstallStatus />
            </div>
        </div>
    );
};
