"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { STRATEGIES } from "@/lib/craft/data/strategies";
import StrategyCardCompact from "@/components/craft/StrategyCardCompact";

export default function GuidesPage() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-8">
      <div>
        <Link href="/craft" className="text-sm" style={{ color: "var(--bronze-bright)" }}>
          ← {t.craft.backToCraft}
        </Link>
        <h1 className="font-[var(--font-display)] text-3xl mt-3 mb-2" style={{ color: "var(--text)" }}>
          {t.craft.guidesTitle}
        </h1>
        <p className="text-base" style={{ color: "var(--text-muted)" }}>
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
