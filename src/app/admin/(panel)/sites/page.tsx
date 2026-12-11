import { Suspense } from "react";
import { ErrorCard } from "@/components/admin/fields";
import { SitesManager } from "@/components/admin/SitesManager";
import { SITES } from "@/data";
import { adminGetSites } from "@/lib/admin-api";
import { requireAdmin } from "@/lib/admin-session";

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
