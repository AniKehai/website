"use client";

import { useEffect, useState } from "react";
import { LuDownload } from "react-icons/lu";
import { currentBrowser } from "@/features/install/detectBrowser";
import { Button } from "@/shared/ui/Button";

export function BrowserInstallButton() {
    const [browser, setBrowser] =
        useState<ReturnType<typeof currentBrowser>>(null);
    useEffect(() => {
        setBrowser(currentBrowser());
    }, []);
    return (
        <Button
            href={browser ? `/install/${browser.guide}` : "/#install"}
            icon={LuDownload}
        >
            {browser?.name
                ? `Add to ${browser.name}`
                : browser?.guide === "android"
                  ? "Install on Android"
                  : "Choose browser"}
        </Button>
    );
}
