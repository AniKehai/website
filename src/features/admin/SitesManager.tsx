"use client";

import { useEffect, useState } from "react";
import { deleteSiteAction, saveSiteAction } from "@/features/admin/actions";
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
import { Card } from "@/shared/ui/Card";
import type { ApiSite } from "@/types/api";

interface SitesManagerProps {
    /** Rows stored in the API. */
    sites: ApiSite[];
    /** Built-in site keys, offered as suggestions. */
    builtIn: { key: string; name: string }[];
}

export const SitesManager = ({ sites, builtIn }: SitesManagerProps) => {
    const [editingKey, setEditingKey] = useState<string | null>(null);
    const [state, formAction] = useContentAction(saveSiteAction);
    const editing = sites.find(({ key }) => key === editingKey);
    const builtInKeys = new Set(builtIn.map(({ key }) => key));

    useEffect(() => {
        if (state?.ok) setEditingKey(null);
    }, [state]);

    return (
        <div className="flex flex-col gap-6">
            <p className="rounded-lg border bg-surface-container-low p-5 text-sm leading-5.5 text-on-surface-variant">
                The extension’s built-in list stays authoritative. Entries here{" "}
                <strong className="font-medium text-on-surface">
                    add mirror domains
                </strong>{" "}
                to a built-in site (use its key) or{" "}
                <strong className="font-medium text-on-surface">
                    add a brand-new site
                </strong>
                . Removing an entry never removes built-in domains. New sites
                only work in the extension once a release supports them.
            </p>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <Card className="flex flex-col gap-4 self-start bg-surface-container-low p-6 lg:col-span-5">
                    <h2 className="text-lg font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                        {editing
                            ? `Edit ${editing.displayName}`
                            : "Add or update a site"}
                    </h2>
                    <form
                        key={`${editing?.key ?? "new"}-${state?.nonce ?? 0}`}
                        action={formAction}
                        className="flex flex-col gap-4"
                    >
                        <Field
                            label="Key"
                            htmlFor="key"
                            hint="Matches the extension’s scraper key, e.g. hianime or miruro-v2."
                        >
                            <TextInput
                                id="key"
                                name="key"
                                required
                                list="built-in-keys"
                                readOnly={Boolean(editing)}
                                defaultValue={editing?.key ?? ""}
                                autoComplete="off"
                            />
                            <datalist id="built-in-keys">
                                {builtIn.map(({ key, name }) => (
                                    <option key={key} value={key}>
                                        {name}
                                    </option>
                                ))}
                            </datalist>
                        </Field>
                        <Field
                            label="Display name"
                            htmlFor="displayName"
                            hint="For built-in sites this is only a label."
                        >
                            <TextInput
                                id="displayName"
                                name="displayName"
                                required
                                maxLength={40}
                                defaultValue={editing?.displayName ?? ""}
                            />
                        </Field>
                        <Field
                            label="Domains"
                            htmlFor="domains"
                            hint="One per line, e.g. hianime.example"
                        >
                            <TextArea
                                id="domains"
                                name="domains"
                                required
                                defaultValue={editing?.domains.join("\n") ?? ""}
                            />
                        </Field>
                        <div className="flex flex-wrap items-center gap-3">
                            <SubmitButton>
                                {editing ? "Save changes" : "Save site"}
                            </SubmitButton>
                            {editing && (
                                <button
                                    type="button"
                                    onClick={() => setEditingKey(null)}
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
                    {sites.length === 0 && (
                        <p className="rounded-lg border bg-surface-container-low p-6 text-sm leading-5.5 text-on-surface-variant">
                            No API-managed sites yet.
                        </p>
                    )}
                    {sites.map((site) => (
                        <article
                            key={site.key}
                            className={`flex flex-col gap-3 rounded-lg border bg-surface-container-low p-5 ${
                                site.key === editingKey
                                    ? "border-primary/40"
                                    : ""
                            }`}
                        >
                            <div className="flex flex-wrap items-center gap-2.5">
                                <h3 className="text-base font-semibold leading-6 tracking-[-0.2px] text-on-surface">
                                    {site.displayName}
                                </h3>
                                <span className="rounded-full border bg-surface-container px-2.5 py-0.5 font-mono text-xs font-medium leading-4 text-primary">
                                    {site.key}
                                </span>
                                <span className="font-mono text-xs font-medium leading-4 text-on-surface-variant">
                                    {builtInKeys.has(site.key)
                                        ? "built-in + extra domains"
                                        : "new site"}
                                </span>
                            </div>
                            <ul className="flex flex-wrap gap-2">
                                {site.domains.map((domain) => (
                                    <li
                                        key={domain}
                                        className="rounded-base border bg-surface-container px-2.5 py-1 font-mono text-xs font-medium leading-4 text-on-surface"
                                    >
                                        {domain}
                                    </li>
                                ))}
                            </ul>
                            <div className="flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setEditingKey(site.key)}
                                    className="rounded-base border bg-surface-container px-3 py-1.5 text-xs font-medium leading-4 text-on-surface transition-colors hover:border-outline/50"
                                >
                                    Edit
                                </button>
                                <DeleteButton
                                    action={deleteSiteAction}
                                    field={{ name: "key", value: site.key }}
                                    label={site.displayName}
                                />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};
