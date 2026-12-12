import type { ReactNode } from "react";
import { AdminNav } from "@/features/admin/AdminNav";
import { logoutAction } from "@/features/admin/actions";
import { BTN_SECONDARY } from "@/features/admin/fields";
import { Container } from "@/shared/ui/Section";

export default function AdminPanelLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <main className="flex-1">
            <Container
                width="5xl"
                className="flex flex-col gap-6 py-6 wrap-anywhere sm:gap-8 sm:py-12"
            >
                <header className="flex flex-col gap-4 border-b pb-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <h1 className="font-display text-[32px] font-semibold leading-9.5 tracking-[-0.8px] text-on-surface">
                            Admin
                        </h1>
                        <form action={logoutAction}>
                            <button type="submit" className={BTN_SECONDARY}>
                                Sign out
                            </button>
                        </form>
                    </div>
                    <AdminNav />
                </header>
                {children}
            </Container>
        </main>
    );
}
