import Link from "next/link";
import { detectionTips } from "@/features/sites/detectionTips";
import { SiteBadge } from "@/features/sites/SiteBadge";
import { guidePath } from "@/shared/seo/metadata";
import { Card } from "@/shared/ui/Card";
import { CardTitle } from "@/shared/ui/CardTitle";
import { StepNumber } from "@/shared/ui/StepNumber";
import type { Site } from "@/types/sites";

export const SiteDetails = ({ site }: { site: Site }) => {
    const { name, domains } = site;
    const tip = detectionTips[site.key];

    return (
        <div className="grid gap-6 lg:grid-cols-12">
            <Card className="flex flex-col gap-4 bg-surface-container-low p-6 lg:col-span-5">
                <CardTitle>Supported {name} domains</CardTitle>
                <ul className="flex flex-col gap-2">
                    {domains.map((domain) => (
                        <li
                            key={domain}
                            className="flex items-center gap-3 rounded-base border bg-surface-container px-4 py-3"
                        >
                            <SiteBadge site={site} size="md" />
                            <span className="font-mono text-xs font-medium leading-4 text-on-surface">
                                {domain}
                            </span>
                        </li>
                    ))}
                </ul>
                <p className="text-sm leading-5.5 text-on-surface-variant">
                    Streaming sites change domains often. If your {name} mirror
                    isn’t listed, open a site request on GitHub.
                </p>
            </Card>

            <Card className="flex flex-col gap-4 bg-surface-container-low p-6 lg:col-span-7">
                <CardTitle>How to show {name} on Discord</CardTitle>
                <ol className="flex flex-col gap-3 text-sm leading-5.5 text-on-surface-variant">
                    <li className="flex items-start gap-3">
                        <StepNumber>1</StepNumber>
                        <p>
                            <Link
                                className="text-primary underline underline-offset-4"
                                href={guidePath}
                            >
                                Set up AniKehai
                            </Link>{" "}
                            in the browser you use for {name}.
                        </p>
                    </li>
                    <li className="flex items-start gap-3">
                        <StepNumber>2</StepNumber>
                        <p>
                            Open the extension popup, press{" "}
                            <strong className="font-medium text-on-surface">
                                Link with Discord
                            </strong>
                            , and approve OAuth2.
                        </p>
                    </li>
                    <li className="flex items-start gap-3">
                        <StepNumber>3</StepNumber>
                        <p>
                            Play any episode on {name}—your Discord profile
                            updates as you play or pause.
                        </p>
                    </li>
                </ol>
                {tip && (
                    <aside className="border-t pt-4 text-sm leading-6 text-on-surface-variant">
                        <h3 className="font-semibold text-on-surface">
                            Checking episode detection on {name}
                        </h3>
                        {tip}
                    </aside>
                )}
            </Card>
        </div>
    );
};
