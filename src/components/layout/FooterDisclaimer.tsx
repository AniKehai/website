"use client";

import { usePathname } from "next/navigation";
import { DEFAULT_DISCLAIMER, FOOTER_DISCLAIMERS } from "@/constants";
import { getSite } from "@/data";

export const FooterDisclaimer = () => {
    const pathname = usePathname();
    const [, section, slug] = pathname.split("/");
    const site = section === "sites" && slug ? getSite(slug) : undefined;

    return (
        <p>
            {site
                ? `Not affiliated with ${site.name} or Discord Inc.`
                : (FOOTER_DISCLAIMERS[pathname] ?? DEFAULT_DISCLAIMER)}
        </p>
    );
};
