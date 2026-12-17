"use client";

import { useActionState } from "react";
import type { FormState } from "@/features/admin/actions";
import { notifyContentChange } from "@/shared/layout/ContentRefresh";

type Action = (previous: FormState, data: FormData) => Promise<FormState>;

export function useContentAction(action: Action) {
    return useActionState(async (previous: FormState, data: FormData) => {
        const result = await action(previous, data);
        // Notify here because a successful delete unmounts the row and its effects.
        if (result?.ok) notifyContentChange();
        return result;
    }, null);
}
