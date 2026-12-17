import { Suspense } from "react";
import { adminGetChangelogs } from "@/features/admin/api";
import { ChangelogManager } from "@/features/admin/ChangelogManager";
import { ErrorCard } from "@/features/admin/fields";
import { requireAdmin } from "@/features/admin/session";

async function Content() {
    await requireAdmin();
    const res = await adminGetChangelogs();
    if (!res.ok) return <ErrorCard message={res.error} />;

    return (
        <ChangelogManager
            entries={res.data}
            defaultDate={new Date().toISOString().slice(0, 16)}
        />
    );
}

export default function AdminChangelogsPage() {
    return (
        <Suspense
            fallback={
                <p className="text-sm text-on-surface-variant">Loading…</p>
            }
        >
            <Content />
        </Suspense>
    );
}
