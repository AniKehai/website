import { EFFECTIVE_DATE } from "@/features/privacy/policy";

const SUMMARY = [
    {
        label: "Data controller",
        value: "AniKehai (Minkxx)",
        tone: "text-on-surface",
    },
    {
        label: "Server storage",
        value: "Profile & optional watch time",
        tone: "text-on-surface",
    },
    {
        label: "Tracking & ads",
        value: "No ads · optional reports",
        tone: "text-on-surface",
    },
    { label: "License", value: "MIT Open Source", tone: "text-primary" },
];

export const PolicyHeader = ({ version }: { version: string | null }) => (
    <header className="flex flex-col gap-5 border-b pb-8">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs font-medium leading-4 text-on-surface-variant">
            <span className="rounded-full border border-primary/30 bg-primary/15 px-2.5 py-0.5 text-primary">
                Privacy Policy & Legal Notice
            </span>
            <span>Effective: {EFFECTIVE_DATE}</span>
            <span aria-hidden>·</span>
            {version && <span>Version {version}</span>}
        </div>

        <div className="flex flex-col gap-3">
            <h1 className="font-display text-[32px] font-semibold leading-9.5 tracking-[-0.8px] text-on-surface">
                Privacy Policy, Permissions & Legal Notice
            </h1>
            <p className="max-w-3xl text-[17px] leading-6.5 tracking-[-0.1px] text-on-surface-variant">
                This document explains how the AniKehai browser extension and
                website process information, the exact browser permissions
                required, and the legal entity responsible for maintaining the
                project.
            </p>
        </div>

        <dl className="grid grid-cols-2 gap-2 sm:gap-3 pt-2 lg:grid-cols-4">
            {SUMMARY.map(({ label, value, tone }) => (
                <div
                    key={label}
                    className="flex flex-col gap-1 rounded-base border bg-surface-container-low p-2.5 sm:p-3.5"
                >
                    <dt className="text-xs font-medium uppercase leading-4 tracking-[0.6px] text-on-surface-variant">
                        {label}
                    </dt>
                    <dd
                        className={`text-base font-semibold leading-5 sm:text-lg sm:leading-6 tracking-[-0.2px] ${tone}`}
                    >
                        {value}
                    </dd>
                </div>
            ))}
        </dl>
    </header>
);
