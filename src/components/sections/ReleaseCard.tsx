import { LuArrowUpRight, LuDownload } from "react-icons/lu";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
    EXTENSION_VERSION,
    RELEASE_DATE,
    RELEASE_NOTES_URL,
    RELEASES_URL,
    SITES,
} from "@/data";

export const ReleaseCard = () => (
    <Card className="flex flex-col gap-5 border-primary/40 bg-surface-container-low p-8">
        <div className="flex flex-wrap items-center justify-between gap-y-3 font-mono text-xs font-medium leading-4 text-on-surface-variant">
            <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-primary px-2.5 py-0.5 text-on-primary">
                    Latest · v{EXTENSION_VERSION}
                </span>
                <span>{RELEASE_DATE}</span>
            </div>
            <span>{SITES.length} supported sites</span>
        </div>

        <p className="text-sm leading-5.5 text-on-surface-variant">
            Firefox and Edge users receive updates automatically from their
            add-on stores. For Chrome, Brave, Opera, Vivaldi, and Android
            sideloading, grab the release ZIP below.
        </p>

        <div className="flex flex-wrap items-center gap-3">
            <Button
                href={RELEASE_NOTES_URL}
                size="cta"
                trailingIcon={LuArrowUpRight}
            >
                View v{EXTENSION_VERSION} release notes
            </Button>
            <Button
                href={RELEASES_URL}
                variant="secondary"
                size="ctaSecondary"
                icon={LuDownload}
            >
                Download ZIP
            </Button>
        </div>
    </Card>
);
