"use client";

import { useI18n } from "@/lib/i18n/context";
import type { Confidence } from "@/lib/craft/types";

const COLORS: Record<Confidence, string> = {
  official: "var(--chaos-bright)",
  community: "var(--bronze-bright)",
  uncertain: "var(--oxide-bright)",
};

export default function ConfidenceBadge({ confidence, note }: { confidence: Confidence; note?: string }) {
  const { t } = useI18n();
  const label = t.craft.confidence[confidence];
  return (
    <span
      title={note}
      className="inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-medium"
      style={{ borderColor: "var(--border)", color: COLORS[confidence] }}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: COLORS[confidence] }} />
      {label}
    </span>
  );
}
