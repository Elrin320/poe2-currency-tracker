"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { useCurrencies } from "@/lib/hooks/useCurrencies";
import CurrencyIcon from "@/components/CurrencyIcon";
import StatusBadge from "@/components/StatusBadge";
import Sparkline from "@/components/Sparkline";
import BenchmarkValues, { benchmarkValue, formatValue } from "@/components/BenchmarkValues";
import { OrnateCorners, Rivets, SealBadge, BloodRule, PlaqueDivider } from "@/components/ornament/Ornament";

export default function HomePage() {
  const { t, locale } = useI18n();
  const { data, loading } = useCurrencies();
  const [query, setQuery] = useState("");

  const byVolume = useMemo(() => {
    const rows = data?.rows ?? [];
    return [...rows].sort((a, b) => (b.volume ?? 0) - (a.volume ?? 0));
  }, [data]);

  const ticker = byVolume[0];

  const top = useMemo(() => {
    const q = query.trim().toLowerCase();
    return byVolume
      .filter((r) => !q || (locale === "fr" ? r.nameFr : r.nameEn).toLowerCase().includes(q))
      .slice(0, 9);
  }, [byVolume, query, locale]);

  return (
    <div>
      <section className="border-b border-[var(--border)] relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 900px 480px at 30% -20%, rgba(60,90,122,0.3), transparent 60%), radial-gradient(ellipse 600px 400px at 90% 10%, rgba(201,163,90,0.08), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-14 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div
            className="relative border border-[var(--border-bright)] p-8 sm:p-10"
            style={{ background: "rgba(22,16,9,0.4)" }}
          >
            <OrnateCorners />
            <Rivets />
            <SealBadge
              title={t.home.title}
              className="hidden sm:block"
              style={{ position: "absolute", top: -26, right: 32 }}
            />
            <h1 className="font-display text-4xl md:text-5xl font-semibold uppercase tracking-wide text-[var(--bronze-bright)] mb-3 leading-tight">
              {t.home.title}
            </h1>
            <BloodRule />
            <p className="font-body text-[var(--text-muted)] max-w-md mt-4 mb-7">{t.home.subtitle}</p>

            <div className="max-w-md mb-7">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.home.searchPlaceholder}
                className="input-cut w-full border border-[var(--border)] bg-[var(--bg-panel)] px-4 py-3 text-sm outline-none focus:border-[var(--bronze)]"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/exchange"
                className="px-7 py-3 text-[13px] font-display font-semibold uppercase tracking-wider text-[var(--bronze-bright)]"
                style={{
                  background: "linear-gradient(180deg, var(--oxide-bright), var(--oxide) 80%)",
                  border: "1px solid var(--bronze)",
                  clipPath: "polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)",
                  boxShadow: "0 2px 14px rgba(122,31,31,0.5), 0 1px 0 rgba(255,255,255,0.12) inset",
                }}
              >
                {t.home.ctaExchange}
              </Link>
              <Link
                href="/database"
                className="btn-cut border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--bronze)]"
              >
                {t.home.ctaDatabase}
              </Link>
            </div>
          </div>

          {ticker && (
            <Link href={`/currency/${encodeURIComponent(ticker.id)}`} className="block">
              <div className="panel-cut p-6 relative">
                <OrnateCorners size={22} inset={8} />
                <p className="text-xs text-[var(--text-muted)] mb-4">{t.home.heroTicker}</p>
                <div className="flex items-center gap-4 mb-5">
                  <CurrencyIcon src={ticker.icon} alt={ticker.nameEn} category={ticker.category} size={52} />
                  <div>
                    <p className="font-display text-lg text-[var(--text)]">
                      {locale === "fr" ? ticker.nameFr : ticker.nameEn}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {locale === "fr" ? ticker.categoryFr : ticker.category}
                    </p>
                  </div>
                </div>
                {data &&
                  (() => {
                    const headlineId = ticker.id === "chaos" ? "divine" : "chaos";
                    const headlineBench = data.rows.find((r) => r.id === headlineId);
                    const headlineValue = headlineBench
                      ? benchmarkValue(ticker, data.rows, headlineId)
                      : null;
                    return (
                      <>
                        {headlineBench && (
                          <div className="flex items-baseline gap-2 mb-2">
                            <p className="font-display text-5xl text-[var(--bronze-bright)] leading-none">
                              {headlineValue !== null ? formatValue(headlineValue) : "—"}
                            </p>
                            <CurrencyIcon
                              src={headlineBench.icon}
                              alt={headlineBench.nameEn}
                              category={headlineBench.category}
                              size={24}
                            />
                          </div>
                        )}
                        <div className="mb-5">
                          <BenchmarkValues
                            row={ticker}
                            rows={data.rows.filter((r) => r.id !== headlineId)}
                            size={16}
                          />
                        </div>
                      </>
                    );
                  })()}
                <div className="h-10">
                  <Sparkline values={ticker.sparkline} />
                </div>
                {data && (
                  <div className="mt-4 pt-4 border-t border-[var(--border)]">
                    <StatusBadge source={data.source} lastSyncedAt={data.lastSyncedAt} error={data.error} />
                  </div>
                )}
              </div>
            </Link>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6">
          <PlaqueDivider label={t.home.topCurrencies} />
          {data && !ticker && (
            <div className="mt-3 flex justify-center">
              <StatusBadge source={data.source} lastSyncedAt={data.lastSyncedAt} error={data.error} />
            </div>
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
              className="panel-cut-sm p-4 flex items-center gap-3 hover:border-[var(--bronze)] transition-colors"
            >
              <CurrencyIcon src={r.icon} alt={r.nameEn} category={r.category} size={34} />
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm text-[var(--text)] mb-1">
                  {locale === "fr" ? r.nameFr : r.nameEn}
                </p>
                <BenchmarkValues row={r} rows={data?.rows ?? []} size={14} />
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
