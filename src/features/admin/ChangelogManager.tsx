"use client";

import { useEffect, useState } from "react";
import {
    deleteChangelogAction,
    saveChangelogAction,
} from "@/features/admin/actions";
import { DeleteButton } from "@/features/admin/DeleteButton";
import {
    BTN_SECONDARY,
    Field,
    FormMessage,
    SubmitButton,
    TextArea,
    TextInput,
} from "@/features/admin/fields";
import { useContentAction } from "@/features/admin/useContentAction";
import { cleanVersion, formatMonthYear } from "@/shared/format";
import { Card } from "@/shared/ui/Card";
import type { ChangelogEntry } from "@/types/api";

interface ChangelogManagerProps {
    entries: ChangelogEntry[];
    /** `YYYY-MM-DDTHH:mm` (UTC) used as the default publish date. */
    defaultDate: string;
}

export const ChangelogManager = ({
    entries,
    defaultDate,
}: ChangelogManagerProps) => {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [state, formAction] = useContentAction(saveChangelogAction);
    const editing = entries.find(({ id }) => id === editingId);

    useEffect(() => {
        if (state?.ok) setEditingId(null);
    }, [state]);

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Card className="flex flex-col gap-4 self-start bg-surface-container-low p-6 lg:col-span-5">
                <h2 className="text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                    {editing
                        ? `Edit v${cleanVersion(editing.version)}`
                        : "New changelog"}
                </h2>
                <form
                    key={`${editing?.id ?? "new"}-${state?.nonce ?? 0}`}
                    action={formAction}
                    className="flex flex-col gap-4"
                >
                    {editing && (
                        <input type="hidden" name="id" value={editing.id} />
                    )}
                    <Field
                        label="Version"
                        htmlFor="version"
                        hint="e.g. 3.0.0 or 3.0.0-alpha.5"
                    >
                        <TextInput
                            id="version"
                            name="version"
                            required
                            defaultValue={editing?.version ?? ""}
                            placeholder="3.0.0"
                        />
                    </Field>
                    <Field label="Title" htmlFor="title">
                        <TextInput
                            id="title"
                            name="title"
                            required
                            maxLength={120}
                            defaultValue={editing?.title ?? ""}
                        />
                    </Field>
                    <Field label="Published (UTC)" htmlFor="publishedAt">
                        <TextInput
                            id="publishedAt"
                            name="publishedAt"
                            type="datetime-local"
                            required
                            defaultValue={
                                editing
                                    ? editing.publishedAt.slice(0, 16)
                                    : defaultDate
                            }
                        />
                    </Field>
                    <Field
                        label="Feat (added)"
                        htmlFor="added"
                        hint="One change per line."
                    >
                        <TextArea
                            id="added"
                            name="added"
                            defaultValue={
                                editing?.changes.added.join("\n") ?? ""
                            }
                        />
                    </Field>
                    <Field
                        label="Fixes"
                        htmlFor="fixed"
                        hint="One change per line."
                    >
                        <TextArea
                            id="fixed"
                            name="fixed"
                            defaultValue={
                                editing?.changes.fixed.join("\n") ?? ""
                            }
                        />
                    </Field>
                    <Field
                        label="Chore (improved)"
                        htmlFor="improved"
                        hint="One change per line."
                    >
                        <TextArea
                            id="improved"
                            name="improved"
                            defaultValue={
                                editing?.changes.improved.join("\n") ?? ""
                            }
                        />
                    </Field>
                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            name="notifyDiscord"
                            defaultChecked={!editing}
                        />
                        {editing
                            ? "Post a new announcement on Discord"
                            : "Announce on Discord"}
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                        <SubmitButton>
                            {editing ? "Save changes" : "Publish"}
                        </SubmitButton>
                        {editing && (
                            <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className={BTN_SECONDARY}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                    <FormMessage state={state} />
                </form>
            </Card>

            <div className="flex flex-col gap-3 lg:col-span-7">
                {entries.length === 0 && (
                    <p className="rounded-lg border bg-surface-container-low p-6 text-sm leading-5.5 text-on-surface-variant">
                        No changelogs yet. Publish the first one with the form.
                    </p>
                )}
                {entries.map((entry) => {
                    const total =
                        entry.changes.added.length +
                        entry.changes.fixed.length +
                        entry.changes.improved.length;
                    return (
                        <article
                            key={entry.id}
                            className={`flex flex-col gap-3 rounded-lg border bg-surface-container-low p-5 ${
                                entry.id === editingId
                                    ? "border-primary/40"
                                    : ""
                            }`}
                        >
                            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs font-medium leading-4 text-on-surface-variant">
                                <span className="rounded-full border bg-surface-container px-2.5 py-0.5 text-primary">
                                    v{cleanVersion(entry.version)}
                                </span>
                                <span>
                                    {formatMonthYear(entry.publishedAt)}
                                </span>
                                <span>
                                    {total} change{total === 1 ? "" : "s"}
                                </span>
                            </div>
                            <h3 className="text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                                {entry.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setEditingId(entry.id)}
                                    className="rounded-base border bg-surface-container px-3 py-1.5 text-xs font-medium leading-4 text-on-surface transition-colors hover:border-outline/50"
                                >
                                    Edit
                                </button>
                                <DeleteButton
                                    action={deleteChangelogAction}
                                    field={{ name: "id", value: entry.id }}
                                    label={`v${cleanVersion(entry.version)}`}
                                />
                            </div>
                        </article>
                    );
                })}
            </div>
        </div>
    );
};
