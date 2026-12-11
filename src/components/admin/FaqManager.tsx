"use client";

import { useActionState, useEffect, useState } from "react";
import {
    deleteFaqAction,
    saveFaqAction,
    seedFaqsAction,
} from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import {
    BTN_SECONDARY,
    Field,
    FormMessage,
    SubmitButton,
    TextArea,
    TextInput,
} from "@/components/admin/fields";
import { Card } from "@/components/ui/Card";
import type { FaqEntry } from "@/lib/api";

export const FaqManager = ({ faqs }: { faqs: FaqEntry[] }) => {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [state, formAction] = useActionState(saveFaqAction, null);
    const [seedState, seedAction] = useActionState(seedFaqsAction, null);
    const editing = faqs.find(({ id }) => id === editingId);
    const nextSort =
        (faqs.reduce((max, { sortOrder }) => Math.max(max, sortOrder), 0) ||
            0) + 10;

    useEffect(() => {
        if (state?.ok) setEditingId(null);
    }, [state]);

    return (
        <div className="flex flex-col gap-6">
            <p className="rounded-lg border bg-surface-container-low p-5 text-sm leading-5.5 text-on-surface-variant">
                Once at least one FAQ exists here, the home page shows these
                instead of the built-in list. Answers support{" "}
                <code className="font-mono text-xs font-medium text-on-surface">
                    `code`
                </code>
                ,{" "}
                <code className="font-mono text-xs font-medium text-on-surface">
                    **bold**
                </code>{" "}
                and{" "}
                <code className="font-mono text-xs font-medium text-on-surface">
                    [links](/path)
                </code>
                .
            </p>

            <div className="grid gap-6 lg:grid-cols-12">
                <Card className="flex flex-col gap-4 self-start bg-surface-container-low p-6 lg:col-span-5">
                    <h2 className="text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                        {editing ? "Edit FAQ" : "New FAQ"}
                    </h2>
                    <form
                        key={`${editingId ?? "new"}-${state?.nonce ?? 0}`}
                        action={formAction}
                        className="flex flex-col gap-4"
                    >
                        {editing && (
                            <input type="hidden" name="id" value={editing.id} />
                        )}
                        <Field label="Question" htmlFor="question">
                            <TextInput
                                id="question"
                                name="question"
                                required
                                maxLength={200}
                                defaultValue={editing?.question ?? ""}
                            />
                        </Field>
                        <Field label="Answer" htmlFor="answer">
                            <TextArea
                                id="answer"
                                name="answer"
                                required
                                maxLength={1500}
                                className="min-h-36"
                                defaultValue={editing?.answer ?? ""}
                            />
                        </Field>
                        <Field
                            label="Sort order"
                            htmlFor="sortOrder"
                            hint="Lower numbers appear first."
                        >
                            <TextInput
                                id="sortOrder"
                                name="sortOrder"
                                type="number"
                                min={0}
                                max={9999}
                                required
                                defaultValue={editing?.sortOrder ?? nextSort}
                            />
                        </Field>
                        <div className="flex flex-wrap items-center gap-3">
                            <SubmitButton>
                                {editing ? "Save changes" : "Add FAQ"}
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
                    {faqs.length === 0 && (
                        <div className="flex flex-col items-start gap-3 rounded-lg border bg-surface-container-low p-6">
                            <p className="text-sm leading-5.5 text-on-surface-variant">
                                No managed FAQs yet, so the built-in list is
                                showing. Import it to start editing the existing
                                questions.
                            </p>
                            <form
                                action={seedAction}
                                className="flex items-center gap-3"
                            >
                                <SubmitButton
                                    variant="secondary"
                                    pendingLabel="Importing…"
                                >
                                    Import built-in FAQs
                                </SubmitButton>
                                <FormMessage state={seedState} />
                            </form>
                        </div>
                    )}
                    {faqs.map((faq) => (
                        <article
                            key={faq.id}
                            className={`flex flex-col gap-3 rounded-lg border bg-surface-container-low p-5 ${
                                faq.id === editingId ? "border-primary/40" : ""
                            }`}
                        >
                            <div className="flex items-start justify-between gap-3">
                                <h3 className="text-base font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                                    {faq.question}
                                </h3>
                                <span className="shrink-0 font-mono text-xs font-medium leading-4 text-on-surface-variant">
                                    #{faq.sortOrder}
                                </span>
                            </div>
                            <p className="line-clamp-2 text-sm leading-5.5 text-on-surface-variant">
                                {faq.answer}
                            </p>
                            <div className="flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setEditingId(faq.id)}
                                    className="rounded-base border bg-surface-container px-3 py-1.5 text-xs font-medium leading-4 text-on-surface transition-colors hover:border-outline/50"
                                >
                                    Edit
                                </button>
                                <DeleteButton
                                    action={deleteFaqAction}
                                    field={{ name: "id", value: faq.id }}
                                    label="this FAQ"
                                />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};
