"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";

export function AnnouncementSlot({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    useLayoutEffect(() => {
        const banner = ref.current;
        if (!banner) return;
        const style = document.documentElement.style;
        const measure = () =>
            style.setProperty(
                "--announcement-height",
                `${banner.offsetHeight}px`,
            );
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(banner);
        return () => {
            observer.disconnect();
            style.removeProperty("--announcement-height");
        };
    }, []);
    return (
        <div
            ref={ref}
            role="status"
            className="border-b bg-surface-container-low"
        >
            {children}
        </div>
    );
}
