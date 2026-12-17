"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { useCurrencies } from "@/lib/hooks/useCurrencies";
import CurrencyIcon from "./CurrencyIcon";
import StatusBadge from "./StatusBadge";
import Sparkline from "./Sparkline";
import { BENCHMARK_IDS, benchmarkValue, formatValue } from "./BenchmarkValues";
import type { CurrencyRow } from "@/lib/currency-service";

// One real table column per benchmark currency, rather than a flex-wrap of
// icon+number chips crammed into a single cell -- that's what let rows
// misalign in the first place (a row that *is* one of the benchmarks has
// one fewer chip, so every chip after it drifts left). A fixed column per
// currency, with the currency's icon pinned in the header, keeps every
// row's numbers in the same place and makes which currency is which
// unambiguous without re-reading an icon on every single row.
function BenchmarkCell({
  row,
  rows,
  benchmarkId,
}: {
  row: CurrencyRow;
  rows: CurrencyRow[];
  benchmarkId: (typeof BENCHMARK_IDS)[number];
}) {
  const value = benchmarkValue(row, rows, benchmarkId);
  return (
    <td className="px-3 py-3 text-right tabular-nums text-[var(--text)]">
      {value !== null ? formatValue(value) : "—"}
    </td>
  );
}

export default function CurrencyTable() {
  const { t, locale } = useI18n();
  const { data, loading } = useCurrencies();
  const rows = useMemo(() => data?.rows ?? [], [data]);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const set = new Set<string>();
    rows.forEach((r) => set.add(locale === "fr" ? r.categoryFr : r.category));
    return Array.from(set).sort();
  }, [rows, locale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows
      .filter((r) => {
        const name = (locale === "fr" ? r.nameFr : r.nameEn).toLowerCase();
        const matchesQuery = !q || name.includes(q);
        const cat = locale === "fr" ? r.categoryFr : r.category;
        const matchesCategory = category === "all" || cat === category;
        return matchesQuery && matchesCategory;
      })
      .sort((a, b) => (b.primaryValue ?? 0) - (a.primaryValue ?? 0));
  }, [rows, query, category, locale]);

  const benchmarkHeader = (id: (typeof BENCHMARK_IDS)[number], hiddenUntil: string) => {
    const bench = rows.find((r) => r.id === id);
    return (
      <th className={`px-3 py-3 font-medium text-right ${hiddenUntil}`}>
        <span className="inline-flex items-center gap-1.5 justify-end">
          <CurrencyIcon src={bench?.icon ?? null} alt={bench?.nameEn ?? id} category={bench?.category ?? "Basic Currency"} size={16} />
          <span className="hidden 2xl:inline">{bench ? (locale === "fr" ? bench.nameFr : bench.nameEn) : id}</span>
        </span>
      </th>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.database.search}
          className="input-cut border border-[var(--border)] bg-[var(--bg-panel-raised)] px-3 py-2 text-sm outline-none focus:border-[var(--bronze)] md:w-72"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="input-cut border border-[var(--border)] bg-[var(--bg-panel-raised)] px-3 py-2 text-sm outline-none focus:border-[var(--bronze)]"
        >
          <option value="all">{t.database.all}</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {data && (
        <StatusBadge source={data.source} lastSyncedAt={data.lastSyncedAt} error={data.error} />
      )}

      <div className="overflow-x-auto border border-[var(--border)] scrollbar-thin">
        <table className="w-full text-sm">
          <thead className="bg-[var(--bg-panel-raised)] text-[var(--text-muted)] text-left">
            <tr>
              <th className="sticky left-0 z-10 bg-[var(--bg-panel-raised)] px-4 py-3 font-medium">
                {t.database.name}
              </th>
              <th className="px-4 py-3 font-medium hidden lg:table-cell">{t.database.category}</th>
              {benchmarkHeader("chaos", "")}
              {benchmarkHeader("exalted", "hidden sm:table-cell")}
              {benchmarkHeader("divine", "hidden md:table-cell")}
              <th className="px-4 py-3 font-medium hidden lg:table-cell">7d</th>
              <th className="px-4 py-3 font-medium hidden xl:table-cell">{t.database.updated}</th>
            </tr>
          </thead>
          <tbody>
            {!loading && filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[var(--text-muted)]">
                  {t.exchange.noData}
                </td>
              </tr>
            )}
            {filtered.map((r) => (
              <tr
                key={r.id}
                className="border-t border-[var(--border)] hover:bg-[var(--bg-panel-raised)]/60 transition-colors"
              >
                <td className="sticky left-0 z-10 bg-[var(--bg)] px-4 py-3">
                  <Link href={`/currency/${encodeURIComponent(r.id)}`} className="flex items-center gap-3">
                    <CurrencyIcon src={r.icon} alt={r.nameEn} category={r.category} size={28} />
                    <span className="text-[var(--text)] whitespace-nowrap">
                      {locale === "fr" ? r.nameFr : r.nameEn}
                    </span>
                  </Link>
                </td>
                <td className="px-4 py-3 hidden lg:table-cell text-[var(--text-muted)]">
                  {locale === "fr" ? r.categoryFr : r.category}
                </td>
                <BenchmarkCell row={r} rows={rows} benchmarkId="chaos" />
                <BenchmarkCell row={r} rows={rows} benchmarkId="exalted" />
                <BenchmarkCell row={r} rows={rows} benchmarkId="divine" />
                <td className="px-4 py-3 hidden lg:table-cell w-28">
                  <Sparkline values={r.sparkline} />
                </td>
                <td className="px-4 py-3 hidden xl:table-cell text-[var(--text-muted)]">
                  {data?.lastSyncedAt
                    ? new Date(data.lastSyncedAt).toLocaleTimeString(locale === "fr" ? "fr-FR" : "en-US")
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
