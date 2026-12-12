import { LuDownload } from "react-icons/lu";
import { RELEASES_URL } from "@/shared/links";
import { Button } from "@/shared/ui/Button";
import { Card } from "@/shared/ui/Card";

/** Static fallback shown when the changelog API is unavailable or empty. */
export const ReleaseCard = ({ siteCount }: { siteCount: number }) => (
    <Card className="flex flex-col gap-5 border-primary/40 bg-surface-container-low p-8">
        <div className="flex flex-wrap items-center justify-between gap-y-3 font-mono text-xs font-medium leading-4 text-on-surface-variant">
            <span className="rounded-full bg-primary px-2.5 py-0.5 text-on-primary">
                Latest release
            </span>
            <span>{siteCount} supported sites</span>
        </div>

        <p className="text-sm leading-5.5 text-on-surface-variant">
            Firefox and Edge users receive updates automatically from their
            add-on stores. For Chrome, Brave, Opera, Vivaldi, and Android
            sideloading, grab the release ZIP below.
        </p>

        <div className="flex flex-wrap items-center gap-3">
            <Button
                href={RELEASES_URL}
                variant="secondary"
                size="ctaSecondary"
                icon={LuDownload}
            >
                View latest release
            </Button>
        </div>
    </Card>
);
