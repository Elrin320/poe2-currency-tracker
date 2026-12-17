"use client";

import { useI18n } from "@/lib/i18n/context";
import { estimateOverallSuccessProbability } from "@/lib/craft/probability";
import type { StrategyStep } from "@/lib/craft/types";

function formatPct(probability: number): string {
  const pct = probability * 100;
  if (pct >= 10) return pct.toFixed(0);
  if (pct >= 1) return pct.toFixed(1);
  return pct.toFixed(2);
}

// The single most-asked-for number on this page: "what are my overall odds
// of this plan working?" Computed by chaining each already-labelled,
// already-approximate per-step estimate (lib/craft/probability.ts) --
// never a new, separately-invented figure. Shown once, prominently, near
// the top of the card, specifically so it isn't missed the way per-step
// badges buried inside the step list can be. Rendered as a range whenever
// any step itself carries a range (a homogenising roll's tag-narrowing
// uncertainty) -- a single point figure here would quietly launder away
// that same uncertainty one level up.
export default function OverallSuccessEstimate({
  steps,
  labelOverride,
}: {
  steps: StrategyStep[];
  labelOverride?: string;
}) {
  const { t } = useI18n();
  const overall = estimateOverallSuccessProbability(steps);
  if (!overall) return null;

  return (
    <div className="panel-cut p-3 sm:p-4" style={{ background: "var(--bg-panel-raised)", borderLeft: "3px solid var(--bronze-bright)" }}>
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="font-[var(--font-display)] text-2xl sm:text-3xl" style={{ color: "var(--bronze-bright)" }}>
          {overall.isRange ? (
            <>
              {formatPct(overall.low)}–{formatPct(overall.high)}%
            </>
          ) : (
            <>≈ {formatPct(overall.high)}%</>
          )}
        </span>
        <span className="text-sm sm:text-base font-medium" style={{ color: "var(--text)" }}>
          {labelOverride ?? t.craft.probability.overallLabel}
        </span>
      </div>
      <p className="mt-1 text-xs sm:text-sm" style={{ color: "var(--text-muted)" }}>
        {t.craft.probability.overallCaveat}
      </p>
      {!overall.complete && (
        <p className="mt-1 text-xs sm:text-sm italic" style={{ color: "var(--text-muted)" }}>
          {t.craft.probability.overallPartial}
        </p>
      )}
    </div>
  );
}
