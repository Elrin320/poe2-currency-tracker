"use client";

import { useI18n } from "@/lib/i18n/context";
import CurrencyTable from "@/components/CurrencyTable";

export default function DatabasePage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-3xl uppercase tracking-wide text-[var(--bronze-bright)] mb-8">{t.database.title}</h1>
      <CurrencyTable />
    </div>
  );
}
