"use client";

import { useI18n } from "@/lib/i18n/context";
import ConverterWidget from "@/components/ConverterWidget";

export default function ExchangePage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-display text-3xl text-[var(--gold-bright)] mb-8 text-center">
        {t.exchange.title}
      </h1>
      <ConverterWidget />
    </div>
  );
}
