"use client";

import { usePathname } from "next/navigation";
import {
    DEFAULT_DISCLAIMER,
    FOOTER_DISCLAIMERS,
} from "@/shared/layout/navigation";

export const FooterDisclaimer = ({
    names,
}: {
    names: Record<string, string>;
}) => {
    const pathname = usePathname();
    const [, section, slug] = pathname.split("/");
    const site = section === "sites" && slug ? names[slug] : undefined;

    return (
        <p>
            {site
                ? `Not affiliated with ${site} or Discord Inc.`
                : (FOOTER_DISCLAIMERS[pathname] ?? DEFAULT_DISCLAIMER)}
        </p>
    );
};
