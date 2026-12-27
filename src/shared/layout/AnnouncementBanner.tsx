import Link from "next/link";
import { getAnnouncement } from "@/shared/api/queries";
import { isExternal } from "@/shared/links";
import { Container } from "@/shared/ui/Section";
import type { AnnouncementLevel } from "@/types/api";
import { AnnouncementSlot } from "./AnnouncementSlot";

const DOT: Record<AnnouncementLevel, string> = {
    info: "bg-primary",
    warning: "bg-warning",
    success: "bg-success",
};

/** Site-wide notice managed from the admin panel. */
export const AnnouncementBanner = async () => {
    const announcement = await getAnnouncement();
    if (!announcement?.active || !announcement.message) return null;

    const { message, level, href } = announcement;

    return (
        <AnnouncementSlot>
            <Container className="flex items-center justify-center gap-3 py-2 text-sm leading-5.5">
                <span
                    aria-hidden
                    className={`size-2 shrink-0 rounded-full ${DOT[level] ?? DOT.info}`}
                />
                <p className="text-on-surface-variant">{message}</p>
                {href && (
                    <Link
                        href={href}
                        target={isExternal(href) ? "_blank" : undefined}
                        rel={isExternal(href) ? "noreferrer" : undefined}
                        className="shrink-0 font-medium text-primary underline underline-offset-2 transition-opacity hover:opacity-80"
                    >
                        Learn more
                    </Link>
                )}
            </Container>
        </AnnouncementSlot>
    );
};
