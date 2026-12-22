"use client";

import type { ComponentProps, ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "@/features/admin/actions";

const CONTROL =
    "min-w-0 w-full max-lg:min-h-11 max-lg:text-base rounded-base border bg-surface-container px-3.5 py-2 text-sm leading-5.5 text-on-surface transition-colors placeholder:text-outline focus-visible:border-primary/40 focus-visible:outline-none";

export const BTN_PRIMARY =
    "inline-flex max-lg:min-h-11 items-center justify-center rounded-base border border-primary/40 bg-primary px-4 py-2 text-sm font-medium leading-5 text-on-primary transition-colors hover:bg-primary/90 disabled:opacity-60";

export const BTN_SECONDARY =
    "inline-flex max-lg:min-h-11 items-center justify-center rounded-base border bg-surface-container px-4 py-2 text-sm font-medium leading-5 text-on-surface transition-colors hover:border-outline/50 disabled:opacity-60";

interface FieldProps {
    label: string;
    hint?: string;
    htmlFor: string;
    children: ReactNode;
}

export const Field = ({ label, hint, htmlFor, children }: FieldProps) => (
    <div className="flex flex-col gap-1.5">
        <label
            htmlFor={htmlFor}
            className="text-xs font-medium uppercase leading-4 tracking-[0.6px] text-on-surface-variant"
        >
            {label}
        </label>
        {children}
        {hint && (
            <p className="text-xs leading-4 text-on-surface-variant">{hint}</p>
        )}
    </div>
);

export const TextInput = ({
    className = "",
    ...props
}: ComponentProps<"input">) => (
    <input className={`${CONTROL} ${className}`} {...props} />
);

export const TextArea = ({
    className = "",
    ...props
}: ComponentProps<"textarea">) => (
    <textarea
        className={`${CONTROL} min-h-24 resize-y ${className}`}
        {...props}
    />
);

export const SelectInput = ({
    className = "",
    ...props
}: ComponentProps<"select">) => (
    <select className={`${CONTROL} ${className}`} {...props} />
);

export const SubmitButton = ({
    children,
    pendingLabel = "Saving…",
    variant = "primary",
}: {
    children: ReactNode;
    pendingLabel?: string;
    variant?: "primary" | "secondary";
}) => {
    const { pending } = useFormStatus();
    return (
        <button
            type="submit"
            disabled={pending}
            className={variant === "primary" ? BTN_PRIMARY : BTN_SECONDARY}
        >
            {pending ? pendingLabel : children}
        </button>
    );
};

export const FormMessage = ({ state }: { state: FormState }) =>
    state?.message ? (
        <p
            role={state.ok && !state.warning ? "status" : "alert"}
            className={`text-sm leading-5.5 ${state.ok && !state.warning ? "text-success" : "text-error"}`}
        >
            {state.message}
            {state.discordUrl && (
                <a
                    href={state.discordUrl}
                    className="ml-1 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View message
                </a>
            )}
        </p>
    ) : null;

export const ErrorCard = ({ message }: { message: string }) => (
    <div
        role="alert"
        className="flex flex-col gap-1 rounded-lg border border-error/40 bg-surface-container-low p-5"
    >
        <p className="text-sm font-medium leading-5 text-on-surface">
            Couldn’t load from the API
        </p>
        <p className="text-sm leading-5.5 text-on-surface-variant">{message}</p>
    </div>
);
