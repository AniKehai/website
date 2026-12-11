"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/admin/actions";
import {
    Field,
    FormMessage,
    SubmitButton,
    TextInput,
} from "@/components/admin/fields";
import { Card } from "@/components/ui/Card";

export const LoginForm = () => {
    const [state, formAction] = useActionState(loginAction, null);

    return (
        <Card className="flex w-full max-w-sm flex-col gap-5 bg-surface-container-low p-8">
            <div className="flex flex-col gap-2">
                <h1 className="font-display text-2xl font-semibold leading-7.5 tracking-[-0.5px] text-on-surface">
                    Admin sign-in
                </h1>
                <p className="text-sm leading-5.5 text-on-surface-variant">
                    Enter the admin password to manage AniKehai content.
                </p>
            </div>
            <form action={formAction} className="flex flex-col gap-4">
                <Field label="Password" htmlFor="password">
                    <TextInput
                        id="password"
                        name="password"
                        type="password"
                        required
                        autoComplete="current-password"
                        autoFocus
                    />
                </Field>
                <div>
                    <SubmitButton pendingLabel="Signing in…">
                        Sign in
                    </SubmitButton>
                </div>
                <FormMessage state={state} />
            </form>
        </Card>
    );
};
