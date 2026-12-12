import { LuArrowUpRight } from "react-icons/lu";
import { ALL_RELEASES_URL } from "@/shared/links";
import { Button } from "@/shared/ui/Button";
import { CardTitle } from "@/shared/ui/CardTitle";

export const OlderVersionsCard = () => (
    <section className="flex flex-col gap-4 rounded-lg border bg-surface-container-low p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
            <CardTitle>Older versions</CardTitle>
            <p className="max-w-[30rem] text-sm leading-5.5 text-on-surface-variant">
                Every earlier release, changelog diff, and ZIP archive is hosted
                on GitHub Releases.
            </p>
        </div>
        <Button
            href={ALL_RELEASES_URL}
            variant="secondary"
            size="mdWide"
            trailingIcon={LuArrowUpRight}
        >
            All releases
        </Button>
    </section>
);
