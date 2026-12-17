"use client";

import { useI18n } from "@/lib/i18n/context";
import type { RiskLevel } from "@/lib/craft/types";

const COLORS: Record<RiskLevel, string> = {
  low: "var(--chaos-bright)",
  medium: "var(--bronze-bright)",
  high: "var(--oxide-bright)",
};

export default function RiskBadge({ risk }: { risk: RiskLevel }) {
  const { t } = useI18n();
  return (
    <span
      className="inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide"
      style={{ borderColor: COLORS[risk], color: COLORS[risk] }}
    >
      {t.craft.risk[risk]}
    </span>
  );
}
