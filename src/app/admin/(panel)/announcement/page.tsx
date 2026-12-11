import { Suspense } from "react";
import { AnnouncementForm } from "@/components/admin/AnnouncementForm";
import { ErrorCard } from "@/components/admin/fields";
import { adminGetAnnouncement } from "@/lib/admin-api";
import { requireAdmin } from "@/lib/admin-session";

async function Content() {
    await requireAdmin();
    const res = await adminGetAnnouncement();
    if (!res.ok) return <ErrorCard message={res.error} />;
    return <AnnouncementForm current={res.data} />;
}

export default function AdminAnnouncementPage() {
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
