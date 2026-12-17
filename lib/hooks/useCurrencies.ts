"use client";

import { useEffect, useState } from "react";
import type { CurrencyRow } from "@/lib/currency-service";

export interface CurrenciesResponse {
  league: string;
  quoteCurrency: string;
  rows: CurrencyRow[];
  source: "poe.ninja (live)" | "cache (stale)";
  lastSyncedAt: string | null;
  error: string | null;
}

export function useCurrencies(pollMs = 5 * 60 * 1000) {
  const [data, setData] = useState<CurrenciesResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/currencies");
        const json = (await res.json()) as CurrenciesResponse;
        if (!cancelled) setData(json);
      } catch (e) {
        if (!cancelled) {
          setData({
            league: "",
            quoteCurrency: "exalted",
            rows: [],
            source: "cache (stale)",
            lastSyncedAt: null,
            error: e instanceof Error ? e.message : "Network error",
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    const interval = setInterval(load, pollMs);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [pollMs]);

  return { data, loading };
}
