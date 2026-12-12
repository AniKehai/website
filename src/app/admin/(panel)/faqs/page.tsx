import { Suspense } from "react";
import { adminGetFaqs } from "@/features/admin/api";
import { FaqManager } from "@/features/admin/FaqManager";
import { ErrorCard } from "@/features/admin/fields";
import { requireAdmin } from "@/features/admin/session";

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
