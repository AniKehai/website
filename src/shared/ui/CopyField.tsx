"use client";

import { useState } from "react";

/** Read-only mono value with a copy-to-clipboard button. */
export const CopyField = ({ value }: { value: string }) => {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard can be unavailable (insecure context); the value stays selectable.
        }
    };

    return (
        <div className="flex w-full max-w-sm items-center justify-between gap-4 rounded-base border bg-surface-container px-3.5 py-2">
            <code className="min-w-0 wrap-anywhere font-mono text-xs font-medium leading-4 text-primary">
                {value}
            </code>
            <button
                type="button"
                onClick={copy}
                aria-live="polite"
                className="shrink-0 max-lg:min-h-11 text-xs font-medium leading-4 tracking-[0.2px] text-on-surface-variant transition-colors hover:text-on-surface"
            >
                {copied ? "Copied" : "Copy"}
            </button>
        </div>
    );
};
