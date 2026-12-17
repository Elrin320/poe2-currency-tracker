// Thin client for poe.ninja's public (unofficial, unauthenticated) PoE2 economy API.
// Docs: https://poe.ninja/docs/api
//
// IMPORTANT: this is a community data source, not an official GGG product.
// poe.ninja explicitly documents no stability guarantee and will block
// misbehaving/excessive clients, so we cache aggressively and never hammer it.

const BASE = "https://poe.ninja/poe2/api/economy";
const USER_AGENT = "poe2-currency-tracker/0.1 (contact: set-your-email@example.com)";

export interface PoeNinjaLeague {
  id: string;
  name: string;
  isCurrent?: boolean;
}

export interface CurrencyExchangeItemMeta {
  id: string;
  name: string;
  icon?: string;
}

export interface CurrencyExchangeLine {
  id: string;
  primaryValue: number | null;
  volumePrimaryValue?: number | null;
  maxVolumeCurrency?: string | null;
  maxVolumeRate?: number | null;
  // poe.ninja returns this as an object, not a plain array: e.g.
  // { "totalChange": -65.09, "data": [null, -62.8, -62.95, ...] } -- the
  // `data` array can itself contain `null` entries for missing samples.
  sparkline?: { totalChange?: number | null; data?: (number | null)[] | null } | null;
}

export interface CurrencyExchangeOverview {
  lines: CurrencyExchangeLine[];
  core: {
    primary: string;
    secondary?: string;
    rates?: Record<string, number>;
    items?: Record<string, CurrencyExchangeItemMeta> | CurrencyExchangeItemMeta[];
  };
}

class PoeNinjaError extends Error {
  constructor(message: string, public cause?: unknown) {
    super(message);
    this.name = "PoeNinjaError";
  }
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
    // Always hit the network here; our own layer does the caching.
    cache: "no-store",
  });
  if (!res.ok) {
    throw new PoeNinjaError(`poe.ninja responded ${res.status} ${res.statusText} for ${url}`);
  }
  return (await res.json()) as T;
}

export async function getLeagues(): Promise<PoeNinjaLeague[]> {
  const data = await fetchJson<PoeNinjaLeague[] | { leagues: PoeNinjaLeague[] }>(
    `${BASE}/leagues`
  );
  return Array.isArray(data) ? data : data.leagues ?? [];
}

export async function getCurrentLeagueId(): Promise<string> {
  const leagues = await getLeagues();
  if (!leagues.length) throw new PoeNinjaError("poe.ninja returned no PoE2 leagues");
  return leagues[0].id ?? leagues[0].name;
}

export async function getCurrencyOverview(league: string): Promise<CurrencyExchangeOverview> {
  const url = `${BASE}/exchange/current/overview?league=${encodeURIComponent(
    league
  )}&type=Currency`;
  return fetchJson<CurrencyExchangeOverview>(url);
}

export { PoeNinjaError };
