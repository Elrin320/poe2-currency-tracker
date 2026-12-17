"use client";

import { useI18n } from "@/lib/i18n/context";
import { findAffix } from "@/lib/craft/data/affixes";
import { findMethod } from "@/lib/craft/data/methods";
import ConfidenceBadge from "./ConfidenceBadge";
import RiskBadge from "./RiskBadge";
import CostEstimate from "./CostEstimate";
import type { Strategy } from "@/lib/craft/types";

export default function StrategyCard({ strategy }: { strategy: Strategy }) {
  const { locale, t } = useI18n();
  const title = locale === "fr" ? strategy.titleFr : strategy.titleEn;
  const summary = locale === "fr" ? strategy.summaryFr : strategy.summaryEn;

  return (
    <div className="panel-cut p-5 space-y-4" style={{ background: "var(--bg-panel)" }}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wide mb-1" style={{ color: "var(--bronze-bright)" }}>
            {t.craft.tier[strategy.tier]}
          </div>
          <h3 className="font-[var(--font-display)] text-xl" style={{ color: "var(--text)" }}>
            {title}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <RiskBadge risk={strategy.overallRisk} />
          <ConfidenceBadge confidence={strategy.confidence} note={strategy.note} />
        </div>
      </div>

      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
        {summary}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {strategy.targetAffixIds.map((id) => {
          const affix = findAffix(id);
          if (!affix) return null;
          return (
            <span
              key={id}
              className="border px-2 py-0.5 text-xs"
              style={{ borderColor: "var(--border)", color: "var(--text)" }}
            >
              {locale === "fr" ? affix.nameFr : affix.nameEn}
            </span>
          );
        })}
      </div>

      <ol className="space-y-3">
        {strategy.steps.map((step, i) => {
          const method = findMethod(step.methodId);
          const goal = locale === "fr" ? step.goalFr : step.goalEn;
          const alt = locale === "fr" ? step.alternativeFr : step.alternativeEn;
          return (
            <li key={i} className="border-l-2 pl-3" style={{ borderColor: "var(--border-bright)" }}>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-xs font-semibold" style={{ color: "var(--bronze-bright)" }}>
                  {t.craft.step} {i + 1}
                </span>
                <span className="text-sm font-medium" style={{ color: "var(--text)" }}>
                  {method ? (locale === "fr" ? method.nameFr : method.nameEn) : step.methodId}
                </span>
                {step.omenIds?.map((omenId) => {
                  const omen = findMethod(omenId);
                  if (!omen) return null;
                  return (
                    <span key={omenId} className="text-xs" style={{ color: "var(--oxide-bright)" }}>
                      + {locale === "fr" ? omen.nameFr : omen.nameEn}
                    </span>
                  );
                })}
                <RiskBadge risk={step.risk} />
              </div>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {goal}
              </p>
              {alt && (
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                  <span style={{ color: "var(--bronze-bright)" }}>{t.craft.alternative}: </span>
                  {alt}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <CostEstimate strategy={strategy} />
    </div>
  );
}
