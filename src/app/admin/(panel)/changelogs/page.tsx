import { Suspense } from "react";
import { ChangelogManager } from "@/components/admin/ChangelogManager";
import { ErrorCard } from "@/components/admin/fields";
import { adminGetChangelogs } from "@/lib/admin-api";
import { requireAdmin } from "@/lib/admin-session";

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
