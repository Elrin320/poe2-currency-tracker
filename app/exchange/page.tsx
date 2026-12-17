"use client";

import { useI18n } from "@/lib/i18n/context";
import ConverterWidget from "@/components/ConverterWidget";

export default function ExchangePage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">
      <h1 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-[var(--bronze-bright)] mb-8 sm:mb-10">
        {t.exchange.title}
      </h1>
      <ConverterWidget />
    </div>
  );
}
