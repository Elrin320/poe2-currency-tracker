import fs from "fs";
import os from "os";
import path from "path";
import {
  getCurrencyOverview,
  getCurrentLeagueId,
  PoeNinjaError,
  type CurrencyExchangeItemMeta,
} from "./poeninja";
import { enrichCurrency } from "./data/currency-i18n";
import { iconUrlFor } from "./data/currency-icons";
import { recordSnapshots, setSyncMeta, getSyncMeta } from "./db";

// Same writable-location logic as lib/db.ts: serverless platforms (Vercel,
// Lambda) only allow writes under /tmp, and that storage doesn't persist
// between cold starts/deployments. Locally this still uses ./data.
const CACHE_DIR =
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
    ? path.join(os.tmpdir(), "poe2-currency-tracker")
    : path.join(process.cwd(), "data");
const CACHE_FILE = (league: string) => path.join(CACHE_DIR, `cache-${league}.json`);

export interface CurrencyRow {
  id: string;
  nameEn: string;
  nameFr: string;
  icon: string | null;
  category: string;
  categoryFr: string;
  descriptionEn: string;
  descriptionFr: string;
  primaryValue: number | null;
  quoteCurrency: string; // what primaryValue is denominated in (poe.ninja's "primary")
  volume: number | null;
  sparkline: number[] | null;
}

export interface CurrencyDataResult {
  league: string;
  quoteCurrency: string;
  rows: CurrencyRow[];
  source: "poe.ninja (live)" | "cache (stale)";
  lastSyncedAt: string | null;
  error: string | null;
}

function itemsToMap(
  items: CurrencyExchangeOverviewItems
): Map<string, CurrencyExchangeItemMeta> {
  const map = new Map<string, CurrencyExchangeItemMeta>();
  if (!items) return map;
  if (Array.isArray(items)) {
    for (const it of items) map.set(it.id, it);
  } else {
    for (const [id, it] of Object.entries(items)) map.set(id, it);
  }
  return map;
}

type CurrencyExchangeOverviewItems =
  | Record<string, CurrencyExchangeItemMeta>
  | CurrencyExchangeItemMeta[]
  | undefined;

async function fetchLive(league: string): Promise<CurrencyDataResult> {
  const overview = await getCurrencyOverview(league);
  const itemMap = itemsToMap(overview.core.items);
  const quoteCurrency = overview.core.primary ?? "exalted";

  const rows: CurrencyRow[] = overview.lines.map((line) => {
    const meta = itemMap.get(line.id);
    // poe.ninja's `core.items` metadata (which should carry a human name) is
    // missing for many currencies -- enrichCurrency looks up the *stable id*
    // first (reliable), and only falls back to poe.ninja's name if it has no
    // better idea what the id means.
    const enrichment = enrichCurrency(line.id, meta?.name);
    return {
      id: line.id,
      nameEn: enrichment.nameEn,
      nameFr: enrichment.nameFr,
      // poe.ninja's `icon` field is always null for PoE2 currency; resolve a
      // real game-art icon from our id-keyed map first (see currency-icons.ts),
      // falling back to poe.ninja's field in case it's ever populated.
      icon: iconUrlFor(line.id) ?? meta?.icon ?? null,
      category: enrichment.category,
      categoryFr: enrichment.categoryFr,
      descriptionEn: enrichment.descriptionEn,
      descriptionFr: enrichment.descriptionFr,
      primaryValue: line.primaryValue ?? null,
      quoteCurrency,
      volume: line.volumePrimaryValue ?? null,
      // Extract the plain numeric array from poe.ninja's { totalChange, data }
      // shape, dropping null samples -- CurrencyRow.sparkline is a flat
      // number[] (or null) for every consumer (Sparkline, home page grid...).
      sparkline:
        line.sparkline?.data?.filter((v): v is number => v !== null && v !== undefined) ?? null,
    };
  });

  const lastSyncedAt = new Date().toISOString();

  // Persist a stale-but-usable fallback + history snapshots. This is a nice-
  // to-have: on a read-only filesystem (serverless platforms) it can fail,
  // but that must never discard a successful live fetch -- the viewer should
  // still see today's prices, just without history/offline-fallback.
  try {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(
      CACHE_FILE(league),
      JSON.stringify({ league, quoteCurrency, rows, lastSyncedAt }, null, 2)
    );
    recordSnapshots(
      league,
      rows.map((r) => ({ id: r.id, name: r.nameEn, primaryValue: r.primaryValue }))
    );
    setSyncMeta(league, "poe.ninja", "ok");
  } catch {
    // Non-fatal -- see comment above.
  }

  return { league, quoteCurrency, rows, source: "poe.ninja (live)", lastSyncedAt, error: null };
}

function readCache(league: string): CurrencyDataResult | null {
  const file = CACHE_FILE(league);
  if (!fs.existsSync(file)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf-8")) as {
      league: string;
      quoteCurrency: string;
      rows: CurrencyRow[];
      lastSyncedAt: string;
    };
    return {
      league: parsed.league,
      quoteCurrency: parsed.quoteCurrency,
      rows: parsed.rows,
      source: "cache (stale)",
      lastSyncedAt: parsed.lastSyncedAt,
      error: null,
    };
  } catch {
    return null;
  }
}

// In-memory short-lived cache to avoid hammering poe.ninja on every request
// (its own docs ask clients not to over-poll; it refreshes ~hourly anyway).
const MEMORY_TTL_MS = 5 * 60 * 1000;
let memoryCache: { league: string; data: CurrencyDataResult; fetchedAt: number } | null = null;

export async function getCurrencyData(leagueOverride?: string): Promise<CurrencyDataResult> {
  let league: string;
  try {
    league = leagueOverride ?? (await resolveLeague());
  } catch (err) {
    const reason = err instanceof PoeNinjaError ? err.message : String(err);
    return {
      league: "",
      quoteCurrency: "exalted",
      rows: [],
      source: "cache (stale)",
      lastSyncedAt: null,
      error: `Could not reach poe.ninja (${reason}), and no cached data exists yet.`,
    };
  }

  if (
    memoryCache &&
    memoryCache.league === league &&
    Date.now() - memoryCache.fetchedAt < MEMORY_TTL_MS
  ) {
    return memoryCache.data;
  }

  try {
    const live = await fetchLive(league);
    memoryCache = { league, data: live, fetchedAt: Date.now() };
    return live;
  } catch (err) {
    const reason = err instanceof PoeNinjaError ? err.message : String(err);
    setSyncMeta(league, "poe.ninja", "error");
    const cached = readCache(league);
    if (cached) {
      return { ...cached, error: `Live fetch failed (${reason}); showing last cached data.` };
    }
    return {
      league,
      quoteCurrency: "exalted",
      rows: [],
      source: "cache (stale)",
      lastSyncedAt: null,
      error: `Could not reach poe.ninja (${reason}), and no cached data exists yet.`,
    };
  }
}

let cachedLeagueId: string | null = null;
async function resolveLeague(): Promise<string> {
  if (cachedLeagueId) return cachedLeagueId;
  try {
    cachedLeagueId = await getCurrentLeagueId();
    return cachedLeagueId;
  } catch {
    // Fall back to whatever we last successfully cached to disk, if anything.
    const files = fs.existsSync(CACHE_DIR) ? fs.readdirSync(CACHE_DIR) : [];
    const cacheFile = files.find((f) => f.startsWith("cache-") && f.endsWith(".json"));
    if (cacheFile) {
      const league = cacheFile.replace(/^cache-/, "").replace(/\.json$/, "");
      cachedLeagueId = league;
      return league;
    }
    throw new PoeNinjaError("Unable to resolve a current PoE2 league (no network, no cache).");
  }
}

export function getLastSyncMeta(league: string) {
  return getSyncMeta(league);
}
