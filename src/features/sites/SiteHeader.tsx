import { LuDownload } from "react-icons/lu";
import { ISSUES_URL } from "@/shared/links";
import { Button } from "@/shared/ui/Button";
import type { Site } from "@/types/sites";

export const SiteHeader = ({ site }: { site: Site }) => (
    <header className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
            <span className="self-start rounded-full border bg-surface-container px-2.5 py-0.5 font-mono text-xs font-medium leading-4 text-primary">
                {site.domain}
            </span>
            <h1 className="font-display text-[32px] font-semibold leading-9.5 tracking-[-0.8px] text-on-surface">
                {site.name} Discord Rich Presence
            </h1>
            <p className="max-w-2xl text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                Show the anime you’re watching on {site.name} on your Discord
                profile with title, episode, cover art, and live progress—no
                desktop app required.
            </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button href="/install/chrome" icon={LuDownload}>
                Install AniKehai
            </Button>
            <Button href={ISSUES_URL} variant="secondary" size="lgSlim">
                Request another domain
            </Button>
        </div>
    </header>
);
