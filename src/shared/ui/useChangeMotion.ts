"use client";

import { animate } from "motion/mini";
import { useEffect, useRef } from "react";

// Animate a change only. Keep the initial server render and hydration still.
export function useChangeMotion(value: string | number) {
    const ref = useRef<HTMLDivElement>(null);
    const previous = useRef(value);

    useEffect(() => {
        if (previous.current === value) return;
        previous.current = value;
        const element = ref.current;
        if (!element?.animate) return;
        const preference = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );
        if (preference.matches) return;

        const animation = animate(
            element,
            { transform: ["translateY(4px)", "none"], opacity: [0.84, 1] },
            { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
        );
        const cancel = () => animation.cancel();
        preference.addEventListener("change", cancel);
        return () => {
            preference.removeEventListener("change", cancel);
            cancel();
        };
    }, [value]);

    return ref;
}
