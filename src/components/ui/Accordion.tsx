"use client";

import { useId, useState } from "react";
import { LuPlus } from "react-icons/lu";
import { RichText } from "@/components/ui/RichText";

interface AccordionProps {
    items: { question: string; answer: string }[];
    /** Index opened on first render; `null` starts fully collapsed. */
    defaultOpen?: number | null;
}

/** Single-open accordion; the open item gets the primary outline. */
export const Accordion = ({ items, defaultOpen = 0 }: AccordionProps) => {
    const uid = useId();
    const [open, setOpen] = useState<number | null>(defaultOpen);

    return (
        <div className="flex flex-col gap-2">
            {items.map(({ question, answer }, index) => {
                const isOpen = open === index;
                const triggerId = `${uid}-trigger-${index}`;
                const panelId = `${uid}-panel-${index}`;

                return (
                    <div
                        key={question}
                        className={`rounded-md border bg-surface-container-low transition-colors ${
                            isOpen ? "border-primary/40" : ""
                        }`}
                    >
                        <h3>
                            <button
                                type="button"
                                id={triggerId}
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => setOpen(isOpen ? null : index)}
                                className="flex w-full items-center justify-between gap-4 rounded-md px-5 py-4 text-left text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface"
                            >
                                {question}
                                <LuPlus
                                    size={20}
                                    aria-hidden
                                    className={`shrink-0 text-on-surface-variant transition-transform duration-(--duration-surface-enter) ease-(--ease-surface-enter) ${
                                        isOpen ? "rotate-45" : ""
                                    }`}
                                />
                            </button>
                        </h3>
                        <section
                            id={panelId}
                            aria-labelledby={triggerId}
                            className={`grid transition-[grid-template-rows] duration-(--duration-surface-enter) ease-(--ease-surface-enter) ${
                                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                        >
                            <div className="overflow-hidden">
                                <p className="px-5 pt-1 pb-4 text-sm leading-5.5 text-on-surface-variant">
                                    <RichText text={answer} />
                                </p>
                            </div>
                        </section>
                    </div>
                );
            })}
        </div>
    );
};
