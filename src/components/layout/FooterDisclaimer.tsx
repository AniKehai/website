"use client";

import { usePathname } from "next/navigation";
import { DEFAULT_DISCLAIMER, FOOTER_DISCLAIMERS } from "@/constants";

export const FooterDisclaimer = () => {
    const pathname = usePathname();
    return <p>{FOOTER_DISCLAIMERS[pathname] ?? DEFAULT_DISCLAIMER}</p>;
};
