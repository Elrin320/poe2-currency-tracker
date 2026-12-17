"use client";

import { useI18n } from "@/lib/i18n/context";
import { estimateOverallSuccessProbability } from "@/lib/craft/probability";
import type { StrategyStep } from "@/lib/craft/types";

// The single most-asked-for number on this page: "what are my overall odds
// of this plan working?" Computed by chaining each already-labelled,
// already-approximate per-step estimate (lib/craft/probability.ts) --
// never a new, separately-invented figure. Shown once, prominently, near
// the top of the card, specifically so it isn't missed the way per-step
// badges buried inside the step list can be.
export default function OverallSuccessEstimate({ steps }: { steps: StrategyStep[] }) {
  const { t } = useI18n();
  const overall = estimateOverallSuccessProbability(steps);
  if (!overall) return null;

  const pct = overall.probability * 100;
  const pctLabel = pct >= 10 ? pct.toFixed(0) : pct >= 1 ? pct.toFixed(1) : pct.toFixed(2);

  return (
    <div className="panel-cut p-3 sm:p-4" style={{ background: "var(--bg-panel-raised)", borderLeft: "3px solid var(--bronze-bright)" }}>
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="font-[var(--font-display)] text-2xl sm:text-3xl" style={{ color: "var(--bronze-bright)" }}>
          ≈ {pctLabel}%
        </span>
        <span className="text-sm sm:text-base font-medium" style={{ color: "var(--text)" }}>
          {t.craft.probability.overallLabel}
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
