"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { STRATEGIES } from "@/lib/craft/data/strategies";
import StrategyCardCompact from "@/components/craft/StrategyCardCompact";

export default function GuidesPage() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
      <div>
        <Link href="/craft" className="text-sm" style={{ color: "var(--bronze-bright)" }}>
          ← {t.craft.backToCraft}
        </Link>
        <h1 className="font-[var(--font-display)] text-3xl sm:text-4xl mt-3 mb-2" style={{ color: "var(--text)" }}>
          {t.craft.guidesTitle}
        </h1>
        <p className="text-base sm:text-lg" style={{ color: "var(--text-muted)" }}>
          {t.craft.guidesIntro}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {STRATEGIES.map((strategy) => (
          <StrategyCardCompact key={strategy.id} strategy={strategy} />
        ))}
      </div>
    </div>
  );
}
