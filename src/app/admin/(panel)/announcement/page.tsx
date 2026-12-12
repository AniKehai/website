import { Suspense } from "react";
import { AnnouncementForm } from "@/features/admin/AnnouncementForm";
import { adminGetAnnouncement } from "@/features/admin/api";
import { ErrorCard } from "@/features/admin/fields";
import { requireAdmin } from "@/features/admin/session";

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
