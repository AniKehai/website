"use client";

import type { KeyboardEvent } from "react";
import type { IconType } from "react-icons";

export interface TabItem {
    id: string;
    label: string;
    icon?: IconType;
}

interface TabsProps {
    label: string;
    items: readonly TabItem[];
    value: string;
    onChange: (id: string) => void;
    /** Shared id prefix; the active panel must use `${idPrefix}-panel`. */
    idPrefix: string;
}

export const Tabs = ({
    label,
    items,
    value,
    onChange,
    idPrefix,
}: TabsProps) => {
    const handleKeyDown = (e: KeyboardEvent, index: number) => {
        const step =
            e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = items[(index + step + items.length) % items.length];
        onChange(next.id);
        document.getElementById(`${idPrefix}-tab-${next.id}`)?.focus();
    };

    return (
        <div
            role="tablist"
            aria-label={label}
            className="grid w-full grid-cols-2 justify-center sm:flex sm:w-auto sm:flex-wrap gap-1 rounded-md border bg-surface-container p-1.5"
        >
            {items.map(({ id, label: text, icon: Icon }, index) => {
                const selected = id === value;
                return (
                    <button
                        key={id}
                        type="button"
                        role="tab"
                        id={`${idPrefix}-tab-${id}`}
                        aria-selected={selected}
                        aria-controls={`${idPrefix}-panel`}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => onChange(id)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        className={`flex items-center justify-center gap-2 rounded-sm px-2 max-lg:min-h-11 sm:px-4 py-2 text-sm font-medium leading-5 transition-colors ${
                            selected
                                ? "bg-primary text-on-primary"
                                : "text-on-surface-variant hover:text-on-surface"
                        }`}
                    >
                        {Icon && <Icon size={16} aria-hidden />}
                        {text}
                    </button>
                );
            })}
        </div>
    );
};
