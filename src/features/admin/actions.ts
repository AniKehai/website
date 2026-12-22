"use server";

import { revalidatePath, updateTag } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
    adminClearAnnouncement,
    adminCreateChangelog,
    adminCreateFaq,
    adminDeleteChangelog,
    adminDeleteFaq,
    adminDeleteSite,
    adminSaveAnnouncement,
    adminSaveSite,
    adminUpdateChangelog,
    adminUpdateFaq,
} from "@/features/admin/api";
import {
    ADMIN_COOKIE,
    createSession,
    isAdminConfigured,
    passwordMatches,
    requireAdmin,
    SESSION_SECONDS,
} from "@/features/admin/session";
import {
    parseAnnouncement,
    parseChangelog,
    parseDeleteId,
    parseFaq,
    parseSite,
} from "@/features/admin/validation";
import { FAQS } from "@/features/faq/defaults";

export type FormState = {
    ok: boolean;
    message: string;
    nonce: number;
    discordUrl?: string;
    warning?: boolean;
} | null;

const failure = (message: string): FormState => ({
    ok: false,
    message,
    nonce: Date.now(),
});
const success = (message: string): NonNullable<FormState> => ({
    ok: true,
    message,
    nonce: Date.now(),
});

/** Public pages read these through cache tags; refresh them and the admin list. */
const refresh = (tag: "sites" | "changelogs" | "faqs" | "announcement") => {
    updateTag(tag);
    if (tag === "sites") revalidatePath("/sitemap.xml");
    revalidatePath(`/admin/${tag}`);
    if (tag === "faqs") revalidatePath("/");
    else revalidatePath("/", "layout");
};

/* ---------------- auth ---------------- */

export async function loginAction(
    _prev: FormState,
    data: FormData,
): Promise<FormState> {
    if (!isAdminConfigured()) {
        return failure(
            "Admin is not configured. Set ADMIN_PASSWORD on the server.",
        );
    }
    if (!passwordMatches(String(data.get("password") ?? ""))) {
        // Slow down guessing; add rate limiting at the edge for real protection
        await new Promise((resolve) => setTimeout(resolve, 600));
        return failure("Incorrect password.");
    }

    (await cookies()).set(ADMIN_COOKIE, createSession(), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/admin",
        maxAge: SESSION_SECONDS,
    });
    redirect("/admin/changelogs");
}

export async function logoutAction() {
    (await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" });
    redirect("/admin/login");
}

/* ---------------- changelogs ---------------- */

export async function saveChangelogAction(
    _prev: FormState,
    data: FormData,
): Promise<FormState> {
    await requireAdmin();
    const parsed = parseChangelog(data);
    if (!parsed.ok) return failure(parsed.error);

    const { id, ...body } = parsed.value;
    body.notifyDiscord = data.has("notifyDiscord");
    const res = id
        ? await adminUpdateChangelog(id, body)
        : await adminCreateChangelog(body);
    if (!res.ok) return failure(res.error);

    refresh("changelogs");
    const saved = id ? "Changelog updated." : "Changelog published.";
    if (!body.notifyDiscord) return success(saved);
    const receipt = res.data?.discordMessage;
    if (
        res.data?.discord === "sent" &&
        receipt &&
        [receipt.guildId, receipt.channelId, receipt.id].every((value) =>
            /^\d{16,20}$/.test(value),
        )
    ) {
        return {
            ...success(`${saved} Posted to Discord.`),
            discordUrl: `https://discord.com/channels/${receipt.guildId}/${receipt.channelId}/${receipt.id}`,
        };
    }
    const reason =
        res.data?.discordError ??
        "Discord delivery unconfirmed. Check the channel before announcing again from Edit.";
    return { ...success(`${saved} ${reason}`), warning: true };
}

export async function deleteChangelogAction(
    _prev: FormState,
    data: FormData,
): Promise<FormState> {
    await requireAdmin();
    const id = parseDeleteId(data);
    if (!id) return failure("Invalid changelog id.");

    const res = await adminDeleteChangelog(id);
    if (!res.ok) return failure(res.error);

    refresh("changelogs");
    return success("Changelog deleted.");
}

/* ---------------- FAQ ---------------- */

export async function saveFaqAction(
    _prev: FormState,
    data: FormData,
): Promise<FormState> {
    await requireAdmin();
    const parsed = parseFaq(data);
    if (!parsed.ok) return failure(parsed.error);

    const { id, ...body } = parsed.value;
    const res = id
        ? await adminUpdateFaq(id, body)
        : await adminCreateFaq(body);
    if (!res.ok) return failure(res.error);

    refresh("faqs");
    return success(id ? "FAQ updated." : "FAQ added.");
}

export async function deleteFaqAction(
    _prev: FormState,
    data: FormData,
): Promise<FormState> {
    await requireAdmin();
    const id = parseDeleteId(data);
    if (!id) return failure("Invalid FAQ id.");

    const res = await adminDeleteFaq(id);
    if (!res.ok) return failure(res.error);

    refresh("faqs");
    return success("FAQ deleted.");
}

/** Copies the built-in FAQ list into the API so it can be edited. */
export async function seedFaqsAction(): Promise<FormState> {
    await requireAdmin();

    for (const [index, { question, answer }] of FAQS.entries()) {
        const res = await adminCreateFaq({
            question,
            answer,
            sortOrder: (index + 1) * 10,
        });
        if (!res.ok) {
            refresh("faqs");
            return failure(`Stopped after ${index} FAQs: ${res.error}`);
        }
    }

    refresh("faqs");
    return success(`Imported ${FAQS.length} built-in FAQs.`);
}

/* ---------------- sites ---------------- */

export async function saveSiteAction(
    _prev: FormState,
    data: FormData,
): Promise<FormState> {
    await requireAdmin();
    const parsed = parseSite(data);
    if (!parsed.ok) return failure(parsed.error);

    const { key, ...body } = parsed.value;
    const res = await adminSaveSite(key, body);
    if (!res.ok) return failure(res.error);

    refresh("sites");
    return success(`Saved ${body.displayName}.`);
}

export async function deleteSiteAction(
    _prev: FormState,
    data: FormData,
): Promise<FormState> {
    await requireAdmin();
    const key = String(data.get("key") ?? "").trim();
    if (!key) return failure("Missing site key.");

    const res = await adminDeleteSite(key);
    if (!res.ok) return failure(res.error);

    refresh("sites");
    return success("Site override removed.");
}

/* ---------------- announcement ---------------- */

export async function saveAnnouncementAction(
    _prev: FormState,
    data: FormData,
): Promise<FormState> {
    await requireAdmin();
    const parsed = parseAnnouncement(data);
    if (!parsed.ok) return failure(parsed.error);

    const res = await adminSaveAnnouncement(parsed.value);
    if (!res.ok) return failure(res.error);

    refresh("announcement");
    return success(
        parsed.value.active
            ? "Announcement is live."
            : "Announcement saved (hidden).",
    );
}

export async function clearAnnouncementAction(): Promise<FormState> {
    await requireAdmin();
    const res = await adminClearAnnouncement();
    if (!res.ok) return failure(res.error);

    refresh("announcement");
    return success("Announcement removed.");
}
