import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export const ADMIN_COOKIE = "ak_admin";
export const SESSION_SECONDS = 60 * 60 * 12;

const password = () => process.env.ADMIN_PASSWORD ?? "";

/** Changing the password (or secret) invalidates every existing session. */
const secret = () => `${process.env.ADMIN_SESSION_SECRET ?? ""}|${password()}`;

const sign = (value: string) =>
    createHmac("sha256", secret()).update(value).digest("hex");

const safeEqual = (a: string, b: string) => {
    const left = Buffer.from(a);
    const right = Buffer.from(b);
    return left.length === right.length && timingSafeEqual(left, right);
};

export const isAdminConfigured = () => password().length > 0;

export const passwordMatches = (input: string) => {
    if (!isAdminConfigured()) return false;
    // Hash first so the comparison is constant-length
    const digest = (value: string) =>
        createHash("sha256").update(value).digest("hex");
    return safeEqual(digest(input), digest(password()));
};

export const createSession = () => {
    const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
    return `${expires}.${sign(String(expires))}`;
};

const verifySession = (token: string | undefined) => {
    if (!token || !isAdminConfigured()) return false;
    const [expires, signature] = token.split(".");
    if (!expires || !signature) return false;
    if (Number(expires) <= Math.floor(Date.now() / 1000)) return false;
    return safeEqual(signature, sign(expires));
};

/** Call at the top of every admin page and every admin server action. */
export async function requireAdmin() {
    await connection();
    const token = (await cookies()).get(ADMIN_COOKIE)?.value;
    if (!verifySession(token)) redirect("/admin/login");
}
