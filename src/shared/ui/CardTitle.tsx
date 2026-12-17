import type { ReactNode } from "react";

export const CardTitle = ({ children }: { children: ReactNode }) => (
    <h2 className="text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
        {children}
    </h2>
);
