import { LuArrowRight } from "react-icons/lu";
import { Button } from "@/components/ui/Button";
import { CardTitle } from "@/components/ui/CardTitle";

export const TroubleshootCallout = ({ siteName }: { siteName: string }) => (
    <section className="flex flex-col gap-4 rounded-lg border border-plum/40 bg-surface-container p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
            <CardTitle>{siteName} not showing on Discord?</CardTitle>
            <p className="text-sm leading-5.5 text-on-surface-variant">
                Verify the popup says connected, an episode is playing, and
                Discord’s “Share your activity” is on.
            </p>
        </div>
        <Button
            href="/troubleshooting"
            variant="subtle"
            size="mdWide"
            trailingIcon={LuArrowRight}
        >
            Open checklist
        </Button>
    </section>
);
