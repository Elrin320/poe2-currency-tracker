import { NextRequest, NextResponse } from "next/server";
import { getHistory } from "@/lib/db";

export async function GET(req: NextRequest) {
  const league = req.nextUrl.searchParams.get("league");
  const currencyId = req.nextUrl.searchParams.get("id");
  const days = Number(req.nextUrl.searchParams.get("days") ?? "30");

  if (!league || !currencyId) {
    return NextResponse.json(
      { error: "Missing required query params: league, id" },
      { status: 400 }
    );
  }

  try {
    const rows = getHistory(league, currencyId, Number.isFinite(days) ? days : 30);
    return NextResponse.json({
      league,
      currencyId,
      points: rows.map((r) => ({ t: r.captured_at, v: r.primary_value })),
    });
  } catch (err) {
    // On serverless platforms the sqlite cache can be unavailable (read-only
    // fs, cold /tmp) -- degrade to "no history yet" instead of a 500.
    return NextResponse.json({
      league,
      currencyId,
      points: [],
      error: `History unavailable: ${err instanceof Error ? err.message : String(err)}`,
    });
  }
}
