import { Suspense } from "react";
import { FaqManager } from "@/components/admin/FaqManager";
import { ErrorCard } from "@/components/admin/fields";
import { adminGetFaqs } from "@/lib/admin-api";
import { requireAdmin } from "@/lib/admin-session";

async function Content() {
    await requireAdmin();
    const res = await adminGetFaqs();
    if (!res.ok) return <ErrorCard message={res.error} />;
    return <FaqManager faqs={res.data} />;
}

export default function AdminFaqsPage() {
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
