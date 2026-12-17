"use client";

import type { FormState } from "@/features/admin/actions";
import { FormMessage } from "@/features/admin/fields";
import { useContentAction } from "@/features/admin/useContentAction";

interface DeleteButtonProps {
    action: (prev: FormState, data: FormData) => Promise<FormState>;
    /** Hidden field sent with the form, e.g. { name: "id", value: "4" }. */
    field: { name: string; value: string | number };
    /** Used in the confirmation prompt. */
    label: string;
}

export const DeleteButton = ({ action, field, label }: DeleteButtonProps) => {
    const [state, formAction, pending] = useContentAction(action);

    return (
        <form
            action={formAction}
            onSubmit={(event) => {
                if (!window.confirm(`Delete ${label}? This can’t be undone.`)) {
                    event.preventDefault();
                }
            }}
            className="flex items-center gap-2"
        >
            <input type="hidden" name={field.name} value={field.value} />
            <button
                type="submit"
                disabled={pending}
                className="rounded-base border border-error/40 px-3 py-1.5 text-xs font-medium leading-4 text-error transition-colors hover:bg-error/10 disabled:opacity-60"
            >
                {pending ? "Deleting…" : "Delete"}
            </button>
            {!state?.ok && <FormMessage state={state} />}
        </form>
    );
};
