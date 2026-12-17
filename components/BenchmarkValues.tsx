"use client";

import CurrencyIcon from "./CurrencyIcon";
import type { CurrencyRow } from "@/lib/currency-service";

// The three currencies PoE2 players actually price things in day to day.
// Every value here is a live cross-rate derived from two real poe.ninja
// prices (row.primaryValue / benchmark.primaryValue) -- the same arithmetic
// ConverterWidget already does for an arbitrary pair -- never an invented or
// estimated number.
export const BENCHMARK_IDS = ["divine", "chaos", "exalted"] as const;

export function formatValue(v: number): string {
  if (v >= 100) return v.toFixed(0);
  if (v >= 1) return v.toFixed(2);
  return v.toFixed(4);
}

// Single cross-rate lookup, for the one-off "headline number" spots (the
// home hero ticker, the currency detail page header) that want one figure
// rather than the full three-currency row.
export function benchmarkValue(
  row: CurrencyRow,
  rows: CurrencyRow[],
  benchmarkId: (typeof BENCHMARK_IDS)[number]
): number | null {
  const bench = rows.find((r) => r.id === benchmarkId);
  if (!bench?.primaryValue || row.primaryValue === null) return null;
  if (row.id === benchmarkId) return 1;
  return row.primaryValue / bench.primaryValue;
}

export default function BenchmarkValues({
  row,
  rows,
  size = 18,
}: {
  row: CurrencyRow;
  rows: CurrencyRow[];
  size?: number;
}) {
  const entries = BENCHMARK_IDS.map((id) => rows.find((r) => r.id === id)).filter(
    (bench): bench is CurrencyRow => Boolean(bench) && bench!.id !== row.id
  );

  if (entries.length === 0) return <span className="text-[var(--text-muted)] text-sm">—</span>;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {entries.map((bench) => {
        const value =
          row.primaryValue !== null && bench.primaryValue
            ? row.primaryValue / bench.primaryValue
            : null;
        return (
          <span key={bench.id} className="flex items-center gap-1.5 text-sm whitespace-nowrap">
            <CurrencyIcon src={bench.icon} alt={bench.nameEn} category={bench.category} size={size} />
            <span className={value !== null ? "text-[var(--text)]" : "text-[var(--text-muted)]"}>
              {value !== null ? formatValue(value) : "—"}
            </span>
          </span>
        );
      })}
    </div>
  );
}
