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
                How to show {site.name} on Discord
            </h1>
            <p className="max-w-2xl text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                AniKehai turns playback on {site.name} into Discord Rich
                Presence (RPC). Your friends can see your anime, episode and
                progress while you watch in your browser. No desktop companion
                app is needed.
            </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button href="/#install" icon={LuDownload}>
                Install AniKehai
            </Button>
            <Button href={ISSUES_URL} variant="secondary" size="lgSlim">
                Request another domain
            </Button>
        </div>
    </header>
);
