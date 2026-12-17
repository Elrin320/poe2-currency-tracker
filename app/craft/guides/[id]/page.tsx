"use client";

import { use } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { findStrategy } from "@/lib/craft/data/strategies";
import { findBase } from "@/lib/craft/data/bases";
import StrategyCard from "@/components/craft/StrategyCard";

export default function GuideDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const decodedId = decodeURIComponent(id);
  const { t, locale } = useI18n();

  const strategy = findStrategy(decodedId);

  if (!strategy) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center" style={{ color: "var(--text-muted)" }}>
        {t.craft.noStrategy}
        <div className="mt-4">
          <Link href="/craft/guides" className="underline" style={{ color: "var(--bronze-bright)" }}>
            {t.craft.backToGuides}
          </Link>
        </div>
      </div>
    );
  }

  const base = findBase(strategy.baseId);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-6">
      <Link href="/craft/guides" className="text-sm" style={{ color: "var(--bronze-bright)" }}>
        ← {t.craft.backToGuides}
      </Link>

      {base && (
        <p className="text-xs uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
          {locale === "fr" ? base.nameFr : base.nameEn}
        </p>
      )}

      <StrategyCard strategy={strategy} />
    </div>
  );
}
