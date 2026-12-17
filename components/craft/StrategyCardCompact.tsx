"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { findAffix } from "@/lib/craft/data/affixes";
import { findBase } from "@/lib/craft/data/bases";
import ConfidenceBadge from "./ConfidenceBadge";
import RiskBadge from "./RiskBadge";
import TagIcons from "./TagIcons";
import type { Strategy } from "@/lib/craft/types";

export default function StrategyCardCompact({ strategy }: { strategy: Strategy }) {
  const { locale, t } = useI18n();
  const title = locale === "fr" ? strategy.titleFr : strategy.titleEn;
  const summary = locale === "fr" ? strategy.summaryFr : strategy.summaryEn;
  const base = findBase(strategy.baseId);

  return (
    <Link
      href={`/craft/guides/${strategy.id}`}
      className="panel-cut-sm block p-4 space-y-3 transition-colors hover:border-[var(--border-bright)]"
      style={{ background: "var(--bg-panel)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="text-xs uppercase tracking-wide" style={{ color: "var(--bronze-bright)" }}>
          {t.craft.tier[strategy.tier]} {base ? `· ${locale === "fr" ? base.nameFr : base.nameEn}` : ""}
        </div>
        <RiskBadge risk={strategy.overallRisk} />
      </div>
      <h3 className="font-[var(--font-display)] text-lg" style={{ color: "var(--text)" }}>
        {title}
      </h3>
      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
        {summary}
      </p>
      <div className="flex flex-wrap items-center gap-1.5">
        {strategy.targetAffixIds.slice(0, 4).map((id) => {
          const affix = findAffix(id);
          if (!affix) return null;
          return (
            <span
              key={id}
              className="inline-flex items-center gap-1.5 border px-2 py-0.5 text-xs"
              style={{ borderColor: "var(--border)", color: "var(--text)" }}
            >
              <TagIcons tags={affix.tags} size={13} max={3} />
              {locale === "fr" ? affix.nameFr : affix.nameEn}
            </span>
          );
        })}
      </div>
      <ConfidenceBadge confidence={strategy.confidence} note={strategy.note} />
    </Link>
  );
}
