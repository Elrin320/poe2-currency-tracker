"use client";

import { use } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { useCurrencies } from "@/lib/hooks/useCurrencies";
import CurrencyIcon from "@/components/CurrencyIcon";
import PriceHistoryChart from "@/components/PriceHistoryChart";
import ConverterWidget from "@/components/ConverterWidget";
import BenchmarkValues, { benchmarkValue, formatValue } from "@/components/BenchmarkValues";

export default function CurrencyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const decodedId = decodeURIComponent(id);
  const { t, locale } = useI18n();
  const { data, loading } = useCurrencies();

  const row = data?.rows.find((r) => r.id === decodedId);

  if (!loading && !row) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center text-[var(--text-muted)]">
        {t.exchange.noData}
        <div className="mt-4">
          <Link href="/database" className="text-[var(--bronze-bright)] underline">
            {t.database.title}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.9fr] gap-8 lg:gap-10 items-start">
        <div className="space-y-6 sm:space-y-8 min-w-0">
          {row && data && (
            <div className="panel-cut p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <CurrencyIcon src={row.icon} alt={row.nameEn} category={row.category} size={56} />
                <div>
                  <h1 className="font-display text-2xl sm:text-3xl text-[var(--text)]">
                    {locale === "fr" ? row.nameFr : row.nameEn}
                  </h1>
                  <p className="text-[var(--text-muted)] text-sm">
                    {locale === "fr" ? row.categoryFr : row.category}
                  </p>
                </div>
              </div>
              <div className="sm:ml-auto">
                {(() => {
                  const headlineId = row.id === "chaos" ? "divine" : "chaos";
                  const headlineBench = data.rows.find((r) => r.id === headlineId);
                  const headlineValue = headlineBench ? benchmarkValue(row, data.rows, headlineId) : null;
                  return (
                    <>
                      {headlineBench && (
                        <div className="flex items-baseline gap-2 justify-end mb-1">
                          <p className="font-display text-3xl sm:text-4xl text-[var(--bronze-bright)]">
                            {headlineValue !== null ? formatValue(headlineValue) : "—"}
                          </p>
                          <CurrencyIcon
                            src={headlineBench.icon}
                            alt={headlineBench.nameEn}
                            category={headlineBench.category}
                            size={20}
                          />
                        </div>
                      )}
                      <div className="flex justify-end">
                        <BenchmarkValues row={row} rows={data.rows.filter((r) => r.id !== headlineId)} size={16} />
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          )}

          {row && (locale === "fr" ? row.descriptionFr : row.descriptionEn) && (
            <p className="text-sm sm:text-base text-[var(--text-muted)] border-l-2 border-[var(--bronze)] pl-4">
              {locale === "fr" ? row.descriptionFr : row.descriptionEn}
            </p>
          )}

          {data?.league && row && <PriceHistoryChart league={data.league} currencyId={row.id} />}
        </div>

        <div className="lg:sticky lg:top-24">
          <h2 className="font-display text-lg uppercase tracking-wide text-[var(--bronze-bright)] mb-3">
            {t.exchange.title}
          </h2>
          <ConverterWidget initialFromId={row?.id} />
        </div>
      </div>
    </div>
  );
}
