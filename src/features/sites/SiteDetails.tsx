import Link from "next/link";
import { OtherBrowsers } from "@/features/install/OtherBrowsers";
import { episodeChecks } from "@/features/sites/detectionTips";
import { EpisodePreview } from "@/features/sites/EpisodePreview";
import { SiteBadge } from "@/features/sites/SiteBadge";
import { guidePath } from "@/shared/seo/metadata";
import { Card } from "@/shared/ui/Card";
import { CardTitle } from "@/shared/ui/CardTitle";
import { StepNumber } from "@/shared/ui/StepNumber";
import type { Site } from "@/types/sites";

export const SiteDetails = ({ site }: { site: Site }) => {
    const { name, domains } = site;
    const check = episodeChecks[site.key];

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
                            <span className="wrap-anywhere font-mono text-xs font-medium leading-4 text-on-surface">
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
                <CardTitle>Set up {name} activity</CardTitle>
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
                            , and approve the connection.
                        </p>
                    </li>
                    <li className="flex items-start gap-3">
                        <StepNumber>3</StepNumber>
                        <p>
                            Start an episode on {name}. Check the Now tab in
                            AniKehai, then open your Discord profile to see your
                            activity.
                        </p>
                    </li>
                </ol>
            </Card>
            <section className="flex flex-col gap-3 lg:col-span-12">
                <CardTitle>Choose the browser you use for {name}</CardTitle>
                <OtherBrowsers />
            </section>
            {check && (
                <section className="grid items-center gap-5 lg:col-span-12 sm:grid-cols-2">
                    <div className="flex flex-col gap-3">
                        <CardTitle>{check.question}</CardTitle>
                        <p className="text-sm leading-6 text-on-surface-variant">
                            {check.answer}
                        </p>
                    </div>
                    <EpisodePreview
                        site={name}
                        example={check.example}
                        number={check.number}
                    />
                </section>
            )}
        </div>
    );
};
