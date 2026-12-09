import { Card } from "@/components/ui/Card";
import { CardTitle } from "@/components/ui/CardTitle";
import { SiteBadge } from "@/components/ui/SiteBadge";
import { StepNumber } from "@/components/ui/StepNumber";
import type { Site } from "@/data";

interface SiteDetailsProps {
    site: Site;
    /** Local + API-merged domains for this site. */
    domains: string[];
}

export const SiteDetails = ({ site, domains }: SiteDetailsProps) => {
    const { name } = site;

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
                            Install AniKehai in Firefox, Chromium, or a
                            supported Android browser.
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
            </Card>
        </div>
    );
};
