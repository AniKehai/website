"use client";

import { useState } from "react";
import { LuDownload } from "react-icons/lu";
import { Button } from "@/shared/ui/Button";
import { Card } from "@/shared/ui/Card";
import { RichText } from "@/shared/ui/RichText";
import { StepNumber } from "@/shared/ui/StepNumber";
import { useChangeMotion } from "@/shared/ui/useChangeMotion";
import { installInstructions, type StoreId, type TargetId } from "./browsers";
import { useExtensionStatus } from "./useExtensionStatus";

const ANDROID_OPTIONS = [
    { id: "firefox", label: "Firefox" },
    { id: "edge", label: "Edge" },
    { id: "chrome", label: "Chrome" },
] as const;

interface InstallPanelProps {
    id: TargetId;
    version: string | null;
    tab?: boolean;
}

export function InstallPanel({ id, version, tab }: InstallPanelProps) {
    const { browser } = useExtensionStatus();
    const [choice, setChoice] = useState<StoreId>();
    const onAndroid = browser?.guide === "android";
    const android = id === "android" || onAndroid;
    const defaultStore = onAndroid ? (browser.store ?? "chrome") : "firefox";
    const store = id === "android" ? (choice ?? defaultStore) : id;
    const unsupported =
        onAndroid && store === "chrome" && browser.store !== "chrome";
    const instructions = installInstructions(store, android, unsupported);
    const changeRef = useChangeMotion(`${id}-${store}`);
    const Heading = tab ? "h3" : "h2";

    return (
        <Card
            ref={changeRef}
            role={tab ? "tabpanel" : undefined}
            id={tab ? "install-panel" : undefined}
            aria-labelledby={tab ? `install-tab-${id}` : undefined}
            className="grid w-full grid-cols-1 gap-5 bg-surface-container-low p-4 sm:gap-8 sm:p-8 lg:grid-cols-12"
        >
            <div className="flex min-w-0 flex-col items-start gap-4 lg:col-span-5 lg:self-center">
                {id === "android" && (
                    <fieldset className="grid w-full min-w-0 grid-cols-3 gap-1 rounded-md border bg-surface-container p-1">
                        <legend className="sr-only">Android browser</legend>
                        {ANDROID_OPTIONS.map(({ id, label }) => (
                            <button
                                key={id}
                                type="button"
                                aria-pressed={store === id}
                                onClick={() => setChoice(id)}
                                className="min-h-11 rounded-base text-sm font-medium text-on-surface-variant hover:text-on-surface aria-pressed:bg-primary aria-pressed:text-on-primary"
                            >
                                {label}
                            </button>
                        ))}
                    </fieldset>
                )}
                <span className="rounded-full border border-primary/30 bg-primary/15 px-2.5 py-0.5 font-mono text-xs font-medium leading-4 text-primary">
                    {version && `v${version} · `}
                    {instructions.name}
                </span>
                <Heading className="font-display text-2xl font-semibold leading-7.5 tracking-[-0.5px] text-on-surface">
                    {instructions.title}
                </Heading>
                <p className="text-sm leading-5.5 text-on-surface-variant lg:pr-7">
                    {instructions.description}
                </p>
                {"href" in instructions && (
                    <Button
                        href={instructions.href}
                        icon={LuDownload}
                        className="w-full"
                    >
                        {instructions.cta}
                    </Button>
                )}
            </div>
            <ol className="flex flex-col gap-4 border-t pt-5 lg:col-span-7 lg:col-start-6 lg:self-center lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                {instructions.steps.map(({ title, body }, index) => (
                    <li key={title} className="flex items-start gap-3">
                        <StepNumber>{index + 1}</StepNumber>
                        <div>
                            <p className="text-sm font-medium leading-5 text-on-surface">
                                {title}
                            </p>
                            <p className="text-sm leading-5.5 text-on-surface-variant">
                                <RichText text={body} />
                            </p>
                        </div>
                    </li>
                ))}
            </ol>
        </Card>
    );
}
