"use client";

import { LuCircleCheck, LuDownload, LuGlobe } from "react-icons/lu";
import { STORES } from "@/features/install/browsers";
import { useExtensionStatus } from "@/features/install/useExtensionStatus";
import { Button } from "@/shared/ui/Button";

interface InstallButtonProps {
    placement?: "hero" | "nav" | "menu";
    onClick?: () => void;
}

export function BrowserInstallButton({
    placement = "hero",
    onClick,
}: InstallButtonProps) {
    const { browser, installed } = useExtensionStatus();
    const hero = placement === "hero";
    const destination = browser?.store
        ? STORES[browser.store].href
        : browser?.guide === "android"
          ? "/install/android"
          : "/#install";
    const label = browser?.name
        ? `Add to ${browser.name}`
        : browser?.guide === "android"
          ? "Android install options"
          : "Choose browser";

    if (installed && !hero) {
        return (
            <span className="flex items-center justify-center gap-1.5 text-sm font-medium text-success">
                <LuCircleCheck size={16} aria-hidden />
                Installed
            </span>
        );
    }
    return (
        <Button
            href={installed ? "/#sites" : destination}
            size={placement === "nav" ? "sm" : "lg"}
            icon={hero ? (installed ? LuGlobe : LuDownload) : undefined}
            className={placement === "menu" ? "w-full" : ""}
            onClick={onClick}
        >
            {installed ? "Browse supported sites" : hero ? label : "Install"}
        </Button>
    );
}

export function InstallStatus() {
    const { installed } = useExtensionStatus();
    if (!installed) return null;

    return (
        <span
            role="status"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant max-sm:w-full max-sm:justify-center"
        >
            <span aria-hidden className="size-1.5 rounded-full bg-success" />
            Extension installed
        </span>
    );
}
