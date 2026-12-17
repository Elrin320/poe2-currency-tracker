"use client";

import { useI18n } from "@/lib/i18n/context";

function formatPct(probability: number): string {
  const pct = probability * 100;
  return pct >= 10 ? pct.toFixed(0) : pct.toFixed(1);
}

// Renders an approximate odds figure for a random-roll step (computed in
// lib/craft/probability.ts), always paired with its basis so it can never
// be mistaken for a verified in-game percentage. When the step is a
// homogenising roll, there's a second, structural uncertainty beyond the
// uniform-weight assumption -- whether the tag-narrowing actually applies
// the way our data models it -- so a single point figure would overstate
// how precise this is. In that case this shows a range instead: a high end
// (the narrowed pool) and a low end (the full pool), each with its own pool
// size spelled out, rather than one number that can look like 100% out of
// nowhere.
export default function ProbabilityBadge({
  probability,
  poolSize,
  worstProbability,
  worstPoolSize,
}: {
  probability: number;
  poolSize: number;
  worstProbability?: number;
  worstPoolSize?: number;
}) {
  const { t } = useI18n();
  const isRange = typeof worstProbability === "number" && typeof worstPoolSize === "number";

  return (
    <span className="inline-flex flex-col gap-0.5">
      <span
        className="inline-flex items-center gap-1.5 border px-2 py-0.5 text-xs sm:text-sm font-semibold w-fit"
        style={{ borderColor: "var(--bronze-bright)", color: "var(--bronze-bright)" }}
      >
        {isRange ? (
          <>
            {formatPct(worstProbability)}–{formatPct(probability)}%
          </>
        ) : (
          <>≈ {formatPct(probability)}%</>
        )}{" "}
        <span className="font-normal italic" style={{ color: "var(--text-muted)" }}>({t.craft.probability.badge})</span>
      </span>
      {isRange ? (
        <span className="text-[11px] sm:text-xs" style={{ color: "var(--text-muted)" }}>
          {t.craft.probability.rangeBasisBest} {poolSize} {t.craft.probability.rangeBasisBestSuffix}{" "}
          {t.craft.probability.rangeBasisWorst} {worstPoolSize} {t.craft.probability.rangeBasisWorstSuffix}
        </span>
      ) : (
        <span className="text-[11px] sm:text-xs" style={{ color: "var(--text-muted)" }}>
          {t.craft.probability.basis} {poolSize} {t.craft.probability.basisSuffix}
        </span>
      )}
    </span>
  );
}
