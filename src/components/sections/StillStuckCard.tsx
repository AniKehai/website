import { Button } from "@/components/ui/Button";
import { CardTitle } from "@/components/ui/CardTitle";
import { DISCORD_SERVER_URL, ISSUES_URL } from "@/data";

export const StillStuckCard = () => (
    <section className="flex flex-col gap-4 rounded-lg border border-plum/40 bg-surface-container p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
            <CardTitle>Still stuck?</CardTitle>
            <p className="max-w-xs text-sm leading-5.5 text-on-surface-variant">
                Ask in the Discord server or open a GitHub issue with your
                browser and anime site.
            </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
            <Button href={DISCORD_SERVER_URL} size="compact">
                Ask on Discord
            </Button>
            <Button href={ISSUES_URL} variant="subtle" size="mdWide">
                GitHub Issue
            </Button>
        </div>
    </section>
);
