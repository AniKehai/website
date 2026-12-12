import type {
    AnnouncementInput,
    ChangelogInput,
    FaqInput,
    SiteInput,
} from "@/features/admin/api";

export type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

const fail = (error: string): { ok: false; error: string } => ({
    ok: false,
    error,
});

const text = (data: FormData, name: string) =>
    String(data.get(name) ?? "").trim();

const lines = (value: string) =>
    value
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);

const parseId = (data: FormData) => {
    const raw = text(data, "id");
    if (!raw) return undefined;
    const id = Number(raw);
    return Number.isInteger(id) && id > 0 ? id : Number.NaN;
};

export const parseDeleteId = (data: FormData) => {
    const id = parseId(data);
    return id && !Number.isNaN(id) ? id : null;
};

const parseChangeList = (data: FormData, name: string) => {
    const items = lines(text(data, name));
    if (items.length > 30) return fail(`Too many lines in “${name}” (max 30).`);
    if (items.some((item) => item.length > 300)) {
        return fail(`Each “${name}” line must be 300 characters or fewer.`);
    }
    return { ok: true as const, value: items };
};

export function parseChangelog(
    data: FormData,
): Parsed<ChangelogInput & { id?: number }> {
    const id = parseId(data);
    if (Number.isNaN(id)) return fail("Invalid changelog id.");

    const version = text(data, "version").replace(/^v/i, "");
    if (!/^\d+\.\d+\.\d+([-+][0-9A-Za-z.-]+)?$/.test(version)) {
        return fail("Version must look like 3.0.0 or 3.0.0-alpha.5.");
    }

    const title = text(data, "title");
    if (!title || title.length > 120) {
        return fail("Title is required (120 characters max).");
    }

    const rawDate = text(data, "publishedAt");
    const date = new Date(
        /(Z|[+-]\d\d:\d\d)$/.test(rawDate) ? rawDate : `${rawDate}Z`,
    );
    if (!rawDate || Number.isNaN(date.getTime())) {
        return fail("Enter a valid publish date.");
    }

    const added = parseChangeList(data, "added");
    const fixed = parseChangeList(data, "fixed");
    const improved = parseChangeList(data, "improved");
    for (const list of [added, fixed, improved]) {
        if (!list.ok) return list;
    }
    if (!added.ok || !fixed.ok || !improved.ok) return fail("Invalid changes.");
    if (!added.value.length && !fixed.value.length && !improved.value.length) {
        return fail("Add at least one change.");
    }

    return {
        ok: true,
        value: {
            id,
            version,
            title,
            publishedAt: date.toISOString(),
            changes: {
                added: added.value,
                fixed: fixed.value,
                improved: improved.value,
            },
        },
    };
}

export function parseFaq(data: FormData): Parsed<FaqInput & { id?: number }> {
    const id = parseId(data);
    if (Number.isNaN(id)) return fail("Invalid FAQ id.");

    const question = text(data, "question");
    const answer = text(data, "answer");
    const sortOrder = Number(text(data, "sortOrder") || 0);

    if (!question || question.length > 200) {
        return fail("Question is required (200 characters max).");
    }
    if (!answer || answer.length > 1500) {
        return fail("Answer is required (1,500 characters max).");
    }
    if (!Number.isInteger(sortOrder) || sortOrder < 0 || sortOrder > 9999) {
        return fail("Sort order must be a whole number from 0 to 9999.");
    }
    return { ok: true, value: { id, question, answer, sortOrder } };
}

const HOSTNAME = /^(?=.{3,253}$)([a-z0-9-]+\.)+[a-z]{2,}$/;

export function parseSite(data: FormData): Parsed<SiteInput & { key: string }> {
    const key = text(data, "key").toLowerCase();
    if (!/^[a-z0-9][a-z0-9-]{1,39}$/.test(key)) {
        return fail(
            "Key must be 2–40 characters: lowercase letters, numbers, hyphens.",
        );
    }

    const displayName = text(data, "displayName");
    if (!displayName || displayName.length > 40) {
        return fail("Display name is required (40 characters max).");
    }

    const domains = [
        ...new Set(
            lines(text(data, "domains")).map((domain) =>
                domain
                    .toLowerCase()
                    .replace(/^https?:\/\//, "")
                    .replace(/\/.*$/, ""),
            ),
        ),
    ];
    if (!domains.length || domains.length > 20) {
        return fail("Add between 1 and 20 domains, one per line.");
    }
    const invalid = domains.find((domain) => !HOSTNAME.test(domain));
    if (invalid) return fail(`“${invalid}” isn’t a valid domain.`);

    return { ok: true, value: { key, displayName, domains } };
}

export function parseAnnouncement(data: FormData): Parsed<AnnouncementInput> {
    const message = text(data, "message");
    if (!message || message.length > 200) {
        return fail("Message is required (200 characters max).");
    }

    const level = text(data, "level");
    if (level !== "info" && level !== "warning" && level !== "success") {
        return fail("Pick a valid level.");
    }

    const href = text(data, "href");
    if (href && !/^(\/(?!\/)|https:\/\/)/.test(href)) {
        return fail("Link must start with / or https://.");
    }

    return {
        ok: true,
        value: {
            message,
            level,
            href: href || null,
            active: data.get("active") === "on",
        },
    };
}
