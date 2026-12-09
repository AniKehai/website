"use client";

import { useSearchParams } from "next/navigation";
import { LuCircleAlert, LuLoaderCircle } from "react-icons/lu";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

/**
 * Landing page for the extension's Discord OAuth2 redirect
 * (Firefox & Android). The extension reads this tab's URL and closes it.
 */
export const AuthStatus = () => {
    const params = useSearchParams();
    const error = params.get("error");
    const description = params.get("error_description");
    const hasCode = Boolean(params.get("code"));

    if (error) {
        return (
            <Card className="flex w-full max-w-md flex-col items-start gap-4 border-error/40 bg-surface-container-low p-8">
                <LuCircleAlert size={28} aria-hidden className="text-error" />
                <div className="flex flex-col gap-2">
                    <h1 className="font-display text-2xl font-semibold leading-7.5 tracking-[-0.5px] text-on-surface">
                        Sign-in didn’t complete
                    </h1>
                    <p
                        role="alert"
                        className="text-sm leading-5.5 text-on-surface-variant"
                    >
                        {description || error}
                    </p>
                    {description && (
                        <p className="font-mono text-xs font-medium leading-4 text-on-surface-variant">
                            {error}
                        </p>
                    )}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <Button href="/troubleshooting" size="ctaSecondary">
                        Open troubleshooting
                    </Button>
                    <Button href="/" variant="secondary" size="ctaSecondary">
                        Back to home
                    </Button>
                </div>
            </Card>
        );
    }

    return (
        <Card className="flex w-full max-w-md flex-col items-start gap-4 bg-surface-container-low p-8">
            <LuLoaderCircle
                size={28}
                aria-hidden
                className={`text-primary ${hasCode ? "animate-spin" : ""}`}
            />
            <div className="flex flex-col gap-2">
                <h1
                    role="status"
                    className="font-display text-2xl font-semibold leading-7.5 tracking-[-0.5px] text-on-surface"
                >
                    {hasCode
                        ? "Completing Discord sign-in…"
                        : "Discord sign-in"}
                </h1>
                <p className="text-sm leading-5.5 text-on-surface-variant">
                    {hasCode
                        ? "The AniKehai extension is finishing the sign-in and will close this tab automatically. You can leave this page open for a moment."
                        : "This page finishes Discord sign-in for the AniKehai extension. Start sign-in from the extension popup and you’ll be brought back here."}
                </p>
            </div>
            <Button href="/" variant="secondary" size="ctaSecondary">
                Back to home
            </Button>
        </Card>
    );
};
