import { NextRequest, NextResponse } from "next/server";
import { getCurrencyData } from "@/lib/currency-service";

export async function GET(req: NextRequest) {
  const league = req.nextUrl.searchParams.get("league") ?? undefined;
  try {
    const data = await getCurrencyData(league);
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      {
        league: league ?? "",
        quoteCurrency: "exalted",
        rows: [],
        source: "cache (stale)",
        lastSyncedAt: null,
        error: `Unexpected server error: ${err instanceof Error ? err.message : String(err)}`,
      },
      { status: 200 }
    );
  }
}
