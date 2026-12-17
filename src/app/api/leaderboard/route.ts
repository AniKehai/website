import { getLeaderboard } from "@/shared/api/queries";

export async function GET(request: Request) {
    const period = new URL(request.url).searchParams.get("period");
    if (
        period !== "daily" &&
        period !== "weekly" &&
        period !== "monthly" &&
        period !== "all_time"
    ) {
        return Response.json({ error: "Invalid period" }, { status: 400 });
    }
    const result = await getLeaderboard(period, 10);
    if (!result)
        return Response.json(null, {
            status: 503,
            headers: { "Cache-Control": "no-store" },
        });
    return Response.json(result, {
        headers: { "Cache-Control": "public, max-age=30" },
    });
}
