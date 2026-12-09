import type { ReactNode } from "react";
import { RichText } from "@/components/ui/RichText";

interface PolicySectionProps {
    id: string;
    number: string;
    /** Optional right-aligned label next to "SECTION 0x". */
    aside?: string;
    title: string;
    children: ReactNode;
}

export const PolicySection = ({
    id,
    number,
    aside,
    title,
    children,
}: PolicySectionProps) => (
    <section
        id={id}
        aria-labelledby={`${id}-title`}
        className="flex scroll-mt-8 flex-col gap-4 rounded-lg border bg-surface-container-low p-7 shadow-elevated"
    >
        <div className="flex items-center justify-between font-mono text-xs font-medium leading-4">
            <span className="uppercase text-primary">Section {number}</span>
            {aside && <span className="text-on-surface-variant">{aside}</span>}
        </div>
        <h2
            id={`${id}-title`}
            className="font-display text-2xl font-semibold leading-7.5 tracking-[-0.5px] text-on-surface"
        >
            {title}
        </h2>
        {children}
    </section>
);

/** Body paragraph; supports `code`, **bold** and [link](/href) markers. */
export const PolicyText = ({ text }: { text: string }) => (
    <p className="text-sm leading-5.5 text-on-surface-variant">
        <RichText text={text} />
    </p>
);

interface PolicyMiniCardProps {
    title: string;
    body: string;
    /** `lg` = 18px semibold heading, `sm` = 14px medium heading. */
    titleSize?: "lg" | "sm";
}

export const PolicyMiniCard = ({
    title,
    body,
    titleSize = "lg",
}: PolicyMiniCardProps) => (
    <div
        className={`flex flex-1 flex-col rounded-base border bg-surface-container p-4 ${
            titleSize === "lg" ? "gap-1.5" : "gap-1"
        }`}
    >
        <h3
            className={
                titleSize === "lg"
                    ? "text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface"
                    : "text-sm font-medium leading-5 text-on-surface"
            }
        >
            {title}
        </h3>
        <p className="text-sm leading-5.5 text-on-surface-variant">{body}</p>
    </div>
);
