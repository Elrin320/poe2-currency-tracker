"use client";

import { useI18n } from "@/lib/i18n/context";
import { findAffix } from "@/lib/craft/data/affixes";
import ConfidenceBadge from "./ConfidenceBadge";
import RiskBadge from "./RiskBadge";
import CostEstimate from "./CostEstimate";
import MethodIcon, { resolveMethodDisplay } from "./MethodIcon";
import TagIcons from "./TagIcons";
import ProbabilityBadge from "./ProbabilityBadge";
import GuaranteedBadge from "./GuaranteedBadge";
import OverallSuccessEstimate from "./OverallSuccessEstimate";
import type { Strategy } from "@/lib/craft/types";

export default function StrategyCard({ strategy }: { strategy: Strategy }) {
  const { locale, t } = useI18n();
  const title = locale === "fr" ? strategy.titleFr : strategy.titleEn;
  const summary = locale === "fr" ? strategy.summaryFr : strategy.summaryEn;

  return (
    <div className="panel-cut p-4 sm:p-6 space-y-4 sm:space-y-5" style={{ background: "var(--bg-panel)" }}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wide mb-1" style={{ color: "var(--bronze-bright)" }}>
            {t.craft.tier[strategy.tier]}
          </div>
          <h3 className="font-[var(--font-display)] text-xl sm:text-2xl" style={{ color: "var(--text)" }}>
            {title}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <RiskBadge risk={strategy.overallRisk} />
          <ConfidenceBadge confidence={strategy.confidence} note={strategy.note} />
        </div>
      </div>

      <p className="text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>
        {summary}
      </p>

      <OverallSuccessEstimate steps={strategy.steps} />

      <div className="flex flex-wrap gap-2">
        {strategy.targetAffixIds.map((id) => {
          const affix = findAffix(id);
          if (!affix) return null;
          return (
            <span
              key={id}
              className="inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs sm:text-sm"
              style={{ borderColor: "var(--border)", color: "var(--text)" }}
            >
              <TagIcons tags={affix.tags} size={15} max={3} />
              {locale === "fr" ? affix.nameFr : affix.nameEn}
            </span>
          );
        })}
      </div>

      <ol className="space-y-2">
        {strategy.steps.map((step, i) => {
          const methodDisplay = resolveMethodDisplay(step.methodId, locale);
          const goal = locale === "fr" ? step.goalFr : step.goalEn;
          const alt = locale === "fr" ? step.alternativeFr : step.alternativeEn;
          return (
            <li
              key={i}
              className="flex gap-3 sm:gap-4 p-3 sm:p-4"
              style={{ background: "var(--bg-panel-raised)", borderLeft: "3px solid var(--border-bright)" }}
            >
              <span
                aria-label={`${t.craft.step} ${i + 1}`}
                className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center text-xs sm:text-sm font-bold"
                style={{ background: "var(--bronze)", color: "var(--bg)", borderRadius: "999px" }}
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <MethodIcon id={step.methodId} size={30} />
                  <span className="text-sm sm:text-base font-medium" style={{ color: "var(--text)" }}>
                    {methodDisplay.name}
                  </span>
                  {step.omenIds?.map((omenId) => {
                    const omenDisplay = resolveMethodDisplay(omenId, locale);
                    return (
                      <span
                        key={omenId}
                        className="inline-flex items-center gap-1 text-xs sm:text-sm"
                        style={{ color: "var(--oxide-bright)" }}
                      >
                        + <MethodIcon id={omenId} size={24} /> {omenDisplay.name}
                      </span>
                    );
                  })}
                  <RiskBadge risk={step.risk} />
                </div>
                <p className="text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>
                  {goal}
                </p>
                {alt && (
                  <p className="text-xs sm:text-sm" style={{ color: "var(--text-muted)" }}>
                    <span style={{ color: "var(--bronze-bright)" }}>{t.craft.alternative}: </span>
                    {alt}
                  </p>
                )}
                {typeof step.estimatedProbability === "number" && typeof step.probabilityPoolSize === "number" ? (
                  <ProbabilityBadge probability={step.estimatedProbability} poolSize={step.probabilityPoolSize} />
                ) : step.guaranteed ? (
                  <GuaranteedBadge />
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>

      <CostEstimate strategy={strategy} />
    </div>
  );
}
