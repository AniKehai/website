import { SITES } from "@/features/sites/catalog";
import { getSites } from "@/shared/api/queries";

// A transparent pixel keeps the default globe visible for missing favicons.
const EMPTY_ICON = Buffer.from(
    "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
    "base64",
);

export async function GET(
    _request: Request,
    { params }: RouteContext<"/api/site-icon/[key]">,
) {
    const { key } = await params;
    const site =
        SITES.find((s) => s.key === key) ??
        (await getSites()).find((s) => s.key === key);
    if (!site) return new Response(null, { status: 404 });

    const url = new URL("https://www.google.com/s2/favicons");
    url.searchParams.set("domain", site.domain.replace(/^www\./i, ""));
    url.searchParams.set("sz", "64");
    try {
        const response = await fetch(url, {
            signal: AbortSignal.timeout(4000),
        });
        const type = response.headers.get("content-type")?.split(";")[0];
        if (
            response.ok &&
            type &&
            /^image\/(png|webp|gif|jpeg|x-icon|vnd\.microsoft\.icon)$/.test(
                type,
            )
        ) {
            return new Response(await response.arrayBuffer(), {
                headers: {
                    "Content-Type": type,
                    "Cache-Control": "public, max-age=86400, s-maxage=604800",
                },
            });
        }
    } catch {
        // A timeout should behave like a missing icon.
    }
    return new Response(EMPTY_ICON, {
        headers: {
            "Content-Type": "image/gif",
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
        },
    });
}
