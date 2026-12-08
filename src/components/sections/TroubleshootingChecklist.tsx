"use client";

import { useId, useState } from "react";
import { RichText } from "@/components/ui/RichText";

interface TroubleshootingChecklistProps {
    items: { title: string; body: string }[];
}

export const TroubleshootingChecklist = ({
    items,
}: TroubleshootingChecklistProps) => {
    const uid = useId();
    const [done, setDone] = useState<number[]>([]);

    const toggle = (index: number) =>
        setDone((prev) =>
            prev.includes(index)
                ? prev.filter((i) => i !== index)
                : [...prev, index],
        );

    return (
        <ol className="flex flex-col gap-3">
            {items.map(({ title, body }, index) => {
                const checked = done.includes(index);
                const id = `${uid}-${index}`;

                return (
                    <li
                        key={title}
                        className={`flex items-start gap-4 rounded-lg border bg-surface-container-low p-5 shadow-elevated transition-colors ${
                            checked ? "border-primary/40" : ""
                        }`}
                    >
                        <input
                            id={id}
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggle(index)}
                            className="mt-1 size-4 shrink-0 cursor-pointer appearance-none rounded-full border border-outline bg-surface-container transition-colors checked:border-primary checked:bg-primary checked:shadow-[inset_0_0_0_3px_var(--surface-container)]"
                        />
                        <div className="flex min-w-0 flex-col gap-1">
                            <h2 className="text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                                <label htmlFor={id} className="cursor-pointer">
                                    {title}
                                </label>
                            </h2>
                            <p className="text-sm leading-5.5 text-on-surface-variant">
                                <RichText text={body} />
                            </p>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
};
