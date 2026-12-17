"use client";

import { useI18n } from "@/lib/i18n/context";

// The counterpart to ProbabilityBadge for a step that isn't a dice roll at
// all (an Essence, a Fracturing Orb): rendered so every step in a plan
// carries *some* success indicator, not just the random-roll ones, without
// implying those steps carry the same kind of odds math.
export default function GuaranteedBadge() {
  const { t } = useI18n();

  return (
    <span className="inline-flex flex-col gap-0.5">
      <span
        className="inline-flex items-center gap-1.5 border px-2 py-0.5 text-xs sm:text-sm font-semibold w-fit"
        style={{ borderColor: "var(--moss-bright, var(--bronze-bright))", color: "var(--moss-bright, var(--bronze-bright))" }}
      >
        ✓ {t.craft.probability.guaranteedBadge}
      </span>
      <span className="text-[11px] sm:text-xs" style={{ color: "var(--text-muted)" }}>
        {t.craft.probability.guaranteedCaveat}
      </span>
    </span>
  );
}
