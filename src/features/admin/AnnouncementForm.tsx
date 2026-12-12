"use client";

import {
    clearAnnouncementAction,
    saveAnnouncementAction,
} from "@/features/admin/actions";
import {
    Field,
    FormMessage,
    SelectInput,
    SubmitButton,
    TextInput,
} from "@/features/admin/fields";
import { useContentAction } from "@/features/admin/useContentAction";
import { Card } from "@/shared/ui/Card";
import type { Announcement } from "@/types/api";

export const AnnouncementForm = ({
    current,
}: {
    current: Announcement | null;
}) => {
    const [state, formAction] = useContentAction(saveAnnouncementAction);
    const [clearState, clearAction] = useContentAction(clearAnnouncementAction);

    return (
        <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
            <Card className="flex flex-col gap-4 bg-surface-container-low p-6">
                <h2 className="text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                    Site-wide banner
                </h2>
                <p className="text-sm leading-5.5 text-on-surface-variant">
                    Shown above the navigation on every page while it’s active.
                    {current && (
                        <>
                            {" "}
                            Currently{" "}
                            <strong className="font-medium text-on-surface">
                                {current.active ? "live" : "hidden"}
                            </strong>
                            .
                        </>
                    )}
                </p>
                <form
                    key={`${current?.updatedAt ?? "new"}-${state?.nonce ?? 0}`}
                    action={formAction}
                    className="flex flex-col gap-4"
                >
                    <Field
                        label="Message"
                        htmlFor="message"
                        hint="200 characters max."
                    >
                        <TextInput
                            id="message"
                            name="message"
                            required
                            maxLength={200}
                            defaultValue={current?.message ?? ""}
                        />
                    </Field>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Level" htmlFor="level">
                            <SelectInput
                                id="level"
                                name="level"
                                defaultValue={current?.level ?? "info"}
                            >
                                <option value="info">Info</option>
                                <option value="success">Success</option>
                                <option value="warning">Warning</option>
                            </SelectInput>
                        </Field>
                        <Field
                            label="Link (optional)"
                            htmlFor="href"
                            hint="/changelog or https://…"
                        >
                            <TextInput
                                id="href"
                                name="href"
                                defaultValue={current?.href ?? ""}
                            />
                        </Field>
                    </div>
                    <label className="flex items-center gap-2.5 text-sm leading-5 text-on-surface">
                        <input
                            type="checkbox"
                            name="active"
                            defaultChecked={current?.active ?? true}
                            className="size-4 accent-primary"
                        />
                        Show the banner
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                        <SubmitButton>Save announcement</SubmitButton>
                    </div>
                    <FormMessage state={state} />
                </form>
            </Card>

            {current && (
                <form
                    action={clearAction}
                    className="flex flex-wrap items-center gap-3"
                >
                    <SubmitButton variant="secondary" pendingLabel="Removing…">
                        Remove announcement
                    </SubmitButton>
                    <FormMessage state={clearState} />
                </form>
            )}
        </div>
    );
};
