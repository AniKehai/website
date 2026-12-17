import type { ReactNode } from "react";

const SIZES = { md: "size-6", lg: "size-7" };

interface StepNumberProps {
    children: ReactNode;
    size?: keyof typeof SIZES;
}

export const StepNumber = ({ children, size = "md" }: StepNumberProps) => (
    <span
        className={`flex shrink-0 items-center justify-center rounded-full border border-primary/40 bg-surface-container font-mono text-xs font-medium leading-4 text-primary ${SIZES[size]}`}
    >
        {children}
    </span>
);
