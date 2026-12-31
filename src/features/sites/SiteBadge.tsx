"use client";

import Image from "next/image";
import { useState } from "react";
import { LuGlobe } from "react-icons/lu";
import type { Site } from "@/types/sites";

const SIZES = { sm: 28, md: 32, lg: 36 };

interface SiteBadgeProps {
    site: Pick<Site, "key">;
    size?: keyof typeof SIZES;
}

export const SiteBadge = ({ site: { key }, size = "lg" }: SiteBadgeProps) => {
    const [loadedKey, setLoadedKey] = useState<string | null>(null);
    const icon = SIZES[size];
    const loaded = loadedKey === key;
    return (
        <span
            aria-hidden="true"
            className="relative flex shrink-0 items-center justify-center text-on-surface-variant"
            style={{ width: icon, height: icon }}
        >
            {!loaded && <LuGlobe size={icon} />}
            <Image
                key={key}
                src={`/api/site-icon/${encodeURIComponent(key)}`}
                unoptimized
                alt=""
                width={icon}
                height={icon}
                className={`absolute inset-0 object-contain ${loaded ? "opacity-100" : "opacity-0"}`}
                onLoad={({ currentTarget }) => {
                    const { naturalWidth, naturalHeight } = currentTarget;
                    setLoadedKey(
                        naturalWidth > 16 && naturalHeight > 16 ? key : null,
                    );
                }}
                onError={() => setLoadedKey(null)}
            />
        </span>
    );
};
