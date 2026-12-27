"use client";

import { useState } from "react";
import { useExtensionStatus } from "@/features/install/useExtensionStatus";
import { Section } from "@/shared/ui/Section";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { Tabs } from "@/shared/ui/Tabs";
import { getInstallTarget, INSTALL_TARGETS } from "./browsers";
import { InstallPanel } from "./InstallPanel";

const ID = "install";

export const InstallSwitcher = ({ version }: { version: string | null }) => {
    const { browser, installed } = useExtensionStatus();
    const [selection, setSelection] = useState<string>();
    const target =
        getInstallTarget(selection ?? browser?.guide ?? "chrome") ??
        INSTALL_TARGETS[0];

    return (
        <Section id={ID} width="4xl" className="py-16">
            <div className="flex flex-col gap-8">
                <SectionHeading
                    align="center"
                    title={
                        installed
                            ? "Install on another browser"
                            : "Install in under a minute."
                    }
                    description={
                        installed
                            ? "AniKehai is already installed in this browser. You can also set it up on another one."
                            : "Choose your browser to open its official store and follow the setup steps."
                    }
                />

                <div className="flex flex-col items-center gap-6">
                    <Tabs
                        label="Browser install targets"
                        idPrefix={ID}
                        items={INSTALL_TARGETS}
                        value={target.id}
                        onChange={setSelection}
                    />

                    <InstallPanel id={target.id} version={version} tab />
                </div>
            </div>
        </Section>
    );
};
