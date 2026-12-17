"use client";

import { use } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { useCurrencies } from "@/lib/hooks/useCurrencies";
import CurrencyIcon from "@/components/CurrencyIcon";
import PriceHistoryChart from "@/components/PriceHistoryChart";
import ConverterWidget from "@/components/ConverterWidget";
import BenchmarkValues from "@/components/BenchmarkValues";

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
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-8">
      {row && (
        <div className="panel-cut p-5 flex items-center gap-4">
          <CurrencyIcon src={row.icon} alt={row.nameEn} category={row.category} size={56} />
          <div>
            <h1 className="font-display text-2xl text-[var(--text)]">
              {locale === "fr" ? row.nameFr : row.nameEn}
            </h1>
            <p className="text-[var(--text-muted)] text-sm">
              {locale === "fr" ? row.categoryFr : row.category}
            </p>
          </div>
          <div className="ml-auto text-right">
            <p className="font-display text-3xl text-[var(--bronze-bright)]">
              {row.primaryValue !== null ? row.primaryValue.toFixed(2) : "—"}
            </p>
            <p className="text-xs text-[var(--text-muted)]">{data?.quoteCurrency}</p>
          </div>
        </div>
      )}

      {row && data && (
        <div>
          <p className="text-xs text-[var(--text-muted)] mb-2">{t.exchange.equivalentValues}</p>
          <BenchmarkValues row={row} rows={data.rows} size={22} />
        </div>
      )}

      {row && (locale === "fr" ? row.descriptionFr : row.descriptionEn) && (
        <p className="text-sm text-[var(--text-muted)] border-l-2 border-[var(--bronze)] pl-4">
          {locale === "fr" ? row.descriptionFr : row.descriptionEn}
        </p>
      )}

      {data?.league && row && <PriceHistoryChart league={data.league} currencyId={row.id} />}

      <div>
        <h2 className="font-display text-lg text-[var(--text)] mb-3">{t.exchange.title}</h2>
        <ConverterWidget initialFromId={row?.id} />
      </div>
    </div>
  );
}
