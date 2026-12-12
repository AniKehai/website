import { Suspense } from "react";
import { adminGetSites } from "@/features/admin/api";
import { ErrorCard } from "@/features/admin/fields";
import { SitesManager } from "@/features/admin/SitesManager";
import { requireAdmin } from "@/features/admin/session";
import { SITES } from "@/features/sites/catalog";

async function Content() {
    await requireAdmin();
    const res = await adminGetSites();
    if (!res.ok) return <ErrorCard message={res.error} />;

    return (
        <SitesManager
            sites={res.data}
            builtIn={SITES.map(({ key, name }) => ({ key, name }))}
        />
    );
}

export default function AdminSitesPage() {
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
