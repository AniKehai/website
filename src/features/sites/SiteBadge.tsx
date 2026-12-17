"use client";

import Image from "next/image";
import { useState } from "react";
import { LuGlobe } from "react-icons/lu";
import type { Site } from "@/types/sites";

const SIZES = { sm: 28, md: 32, lg: 36 };

interface SiteBadgeProps {
    site: Pick<Site, "domain">;
    size?: keyof typeof SIZES;
}

export const SiteBadge = ({
    site: { domain },
    size = "lg",
}: SiteBadgeProps) => {
    const [failedDomain, setFailedDomain] = useState<string | null>(null);
    const icon = SIZES[size];
    const host = domain.replace(/^www\./i, "");
    return (
        <span
            aria-hidden="true"
            className="flex shrink-0 items-center justify-center text-on-surface-variant"
            style={{ width: icon, height: icon }}
        >
            {host && failedDomain !== domain ? (
                <Image
                    key={domain}
                    src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`}
                    alt=""
                    width={icon}
                    height={icon}
                    className="object-contain"
                    onError={() => setFailedDomain(domain)}
                />
            ) : (
                <LuGlobe size={icon} />
            )}
        </span>
    );
};
