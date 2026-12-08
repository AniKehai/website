"use client";

import { useEffect, useState } from "react";
import { LuDownload } from "react-icons/lu";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { DEFAULT_INSTALL_TARGET, INSTALL_TARGETS, RELEASES_URL } from "@/data";

const ID = "install";

/** Renders `code` segments (wrapped in backticks) in the mono style. */
const InlineText = ({ text }: { text: string }) =>
    text.split("`").map((part, i) =>
        i % 2 ? (
            <code
                key={part}
                className="font-mono text-xs font-medium text-on-surface"
            >
                {part}
            </code>
        ) : (
            part
        ),
    );

export const InstallSwitcher = () => {
    const [active, setActive] = useState(DEFAULT_INSTALL_TARGET);

    // Pre-select the visitor's browser after hydration
    useEffect(() => {
        const ua = navigator.userAgent;
        if (/android/i.test(ua)) setActive("android");
        else if (/firefox/i.test(ua)) setActive("firefox");
        else if (/edg/i.test(ua)) setActive("edge");
    }, []);

    const target =
        INSTALL_TARGETS.find(({ id }) => id === active) ?? INSTALL_TARGETS[0];

    return (
        <Section id={ID} width="4xl" className="py-16">
            <div className="flex flex-col gap-8">
                <SectionHeading
                    align="center"
                    title="Install in under a minute."
                    description="Pick your browser for a direct download and inline setup checklist."
                />

                <div className="flex flex-col items-center gap-6">
                    <Tabs
                        label="Browser install targets"
                        idPrefix={ID}
                        items={INSTALL_TARGETS}
                        value={target.id}
                        onChange={setActive}
                    />

                    <Card
                        role="tabpanel"
                        id={`${ID}-panel`}
                        aria-labelledby={`${ID}-tab-${target.id}`}
                        className="grid w-full gap-8 bg-surface-container-low p-8 lg:grid-cols-12"
                    >
                        <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:self-center">
                            <span className="rounded-full border border-primary/30 bg-primary/15 px-2.5 py-0.5 font-mono text-xs font-medium leading-4 text-primary">
                                {target.badge}
                            </span>
                            <h3 className="font-display text-2xl font-semibold leading-7.5 tracking-[-0.5px] text-on-surface">
                                {target.title}
                            </h3>
                            <p className="text-sm leading-5.5 text-on-surface-variant lg:pr-7">
                                {target.description}
                            </p>
                            <Button
                                href={RELEASES_URL}
                                icon={LuDownload}
                                className="w-full"
                            >
                                {target.cta}
                            </Button>
                        </div>

                        <ol className="flex flex-col gap-4 border-t pt-8 lg:col-span-7 lg:col-start-6 lg:self-center lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                            {target.steps.map(({ title, body }, index) => (
                                <li
                                    key={title}
                                    className="flex items-start gap-3"
                                >
                                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-surface-container font-mono text-xs font-medium leading-4 text-primary">
                                        {index + 1}
                                    </span>
                                    <div>
                                        <p className="text-sm font-medium leading-5 text-on-surface">
                                            {title}
                                        </p>
                                        <p className="text-sm leading-5.5 text-on-surface-variant">
                                            <InlineText text={body} />
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </Card>
                </div>
            </div>
        </Section>
    );
};
