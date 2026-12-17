"use client";

import { useI18n } from "@/lib/i18n/context";

// Renders an approximate "1 in N" odds figure for a random-roll step
// (computed in lib/craft/probability.ts), always paired with its basis so
// it can never be mistaken for a verified in-game percentage. The pool size
// is shown right next to the percentage -- not hidden behind a tooltip --
// since that's the one number that tells the player how rough the estimate
// really is (a 1-in-3 guess is a very different kind of claim than a
// 1-in-40 one, even though both are "just an estimate").
export default function ProbabilityBadge({ probability, poolSize }: { probability: number; poolSize: number }) {
  const { t } = useI18n();
  const pct = probability * 100;
  const pctLabel = pct >= 10 ? pct.toFixed(0) : pct.toFixed(1);

  return (
    <span className="inline-flex flex-col gap-0.5">
      <span
        className="inline-flex items-center gap-1.5 border px-2 py-0.5 text-xs sm:text-sm font-semibold w-fit"
        style={{ borderColor: "var(--bronze-bright)", color: "var(--bronze-bright)" }}
      >
        ≈ {pctLabel}% <span className="font-normal italic" style={{ color: "var(--text-muted)" }}>({t.craft.probability.badge})</span>
      </span>
      <span className="text-[11px] sm:text-xs" style={{ color: "var(--text-muted)" }}>
        {t.craft.probability.basis} {poolSize} {t.craft.probability.basisSuffix}
      </span>
    </span>
  );
}
