"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { useCurrencies } from "@/lib/hooks/useCurrencies";
import CurrencyIcon from "@/components/CurrencyIcon";
import StatusBadge from "@/components/StatusBadge";
import Sparkline from "@/components/Sparkline";

export default function HomePage() {
  const { t, locale } = useI18n();
  const { data, loading } = useCurrencies();
  const [query, setQuery] = useState("");

  const top = useMemo(() => {
    const rows = data?.rows ?? [];
    const q = query.trim().toLowerCase();
    return [...rows]
      .filter((r) => !q || (locale === "fr" ? r.nameFr : r.nameEn).toLowerCase().includes(q))
      .sort((a, b) => (b.volume ?? 0) - (a.volume ?? 0))
      .slice(0, 10);
  }, [data, query, locale]);

  return (
    <div>
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="font-display text-4xl md:text-5xl text-[var(--gold-bright)] mb-4">
            {t.home.title}
          </h1>
          <p className="text-[var(--text-muted)] max-w-xl mx-auto mb-8">{t.home.subtitle}</p>

          <div className="max-w-xl mx-auto">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.home.searchPlaceholder}
              className="w-full rounded-full border border-[var(--border)] bg-[var(--bg-panel)] px-5 py-3 text-sm outline-none focus:border-[var(--gold)]"
            />
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <Link
              href="/exchange"
              className="rounded-full bg-[var(--gold)] text-black px-5 py-2.5 text-sm font-medium hover:bg-[var(--gold-bright)] transition-colors"
            >
              {t.home.ctaExchange}
            </Link>
            <Link
              href="/database"
              className="rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--gold)] transition-colors"
            >
              {t.home.ctaDatabase}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl text-[var(--gold-bright)]">{t.home.topCurrencies}</h2>
          {data && (
            <StatusBadge source={data.source} lastSyncedAt={data.lastSyncedAt} error={data.error} />
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {!loading && top.length === 0 && (
            <p className="text-[var(--text-muted)] col-span-full text-center py-8">
              {t.exchange.noData}
            </p>
          )}
          {top.map((r) => (
            <Link
              key={r.id}
              href={`/currency/${encodeURIComponent(r.id)}`}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-panel)] p-4 flex items-center gap-3 hover:border-[var(--gold)] transition-colors"
            >
              <CurrencyIcon src={r.icon} alt={r.nameEn} category={r.category} size={36} />
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm text-[var(--text)]">
                  {locale === "fr" ? r.nameFr : r.nameEn}
                </p>
                <p className="text-[var(--gold-bright)] font-medium">
                  {r.primaryValue !== null ? r.primaryValue.toFixed(2) : "—"}{" "}
                  <span className="text-xs text-[var(--text-muted)] font-normal">
                    {data?.quoteCurrency}
                  </span>
                </p>
              </div>
              <div className="w-16">
                <Sparkline values={r.sparkline} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
