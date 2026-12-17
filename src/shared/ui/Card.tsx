import type { ComponentProps } from "react";

/** Elevated surface: 16px radius, 1px border, soft shadow + top highlight. */
export const Card = ({ className = "", ...props }: ComponentProps<"div">) => (
    <div
        className={`rounded-lg border shadow-elevated ${className}`}
        {...props}
    />
);
