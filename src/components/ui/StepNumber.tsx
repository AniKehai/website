import type { ReactNode } from "react";

export const StepNumber = ({ children }: { children: ReactNode }) => (
    <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-surface-container font-mono text-xs font-medium leading-4 text-primary">
        {children}
    </span>
);
