"use client";

import { useI18n } from "@/lib/i18n/context";
import { useCurrencies } from "@/lib/hooks/useCurrencies";
import { benchmarkValue, formatValue } from "@/components/BenchmarkValues";
import CurrencyIcon from "@/components/CurrencyIcon";
import MethodIcon, { resolveMethodDisplay } from "./MethodIcon";
import { estimateCurrencyCounts } from "@/lib/craft/engine";
import type { Strategy, StrategyStep } from "@/lib/craft/types";

export default function CostEstimate({
  strategy,
  steps,
  labelOverride,
}: {
  strategy: Strategy;
  steps?: StrategyStep[]; // defaults to strategy.steps -- pass a subset to cost out just those steps
  labelOverride?: string;
}) {
  const { t, locale } = useI18n();
  const { data } = useCurrencies();
  const counts = estimateCurrencyCounts(steps ?? strategy.steps);
  const rows = data?.rows ?? [];

  let totalChaos = 0;
  let hasAnyPrice = false;
  const untracked: string[] = [];

  for (const [currencyId, qty] of Object.entries(counts)) {
    const row = rows.find((r) => r.id === currencyId);
    if (!row) {
      untracked.push(currencyId);
      continue;
    }
    const chaosValue = row.id === "chaos" ? 1 : benchmarkValue(row, rows, "chaos");
    if (chaosValue === null) {
      untracked.push(currencyId);
      continue;
    }
    totalChaos += chaosValue * qty;
    hasAnyPrice = true;
  }

  return (
    <div className="panel-cut-sm p-4 sm:p-5 space-y-3 sm:space-y-4" style={{ background: "var(--bg-panel)" }}>
      <div className="text-xs sm:text-sm uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
        {labelOverride ?? t.craft.estimatedCost}
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        {Object.entries(counts).map(([currencyId, qty]) => (
          <span key={currencyId} className="inline-flex items-center gap-2 text-sm sm:text-base" style={{ color: "var(--text)" }}>
            <MethodIcon id={currencyId} size={28} />
            <span style={{ color: "var(--text-muted)" }}>×{qty}</span>
          </span>
        ))}
      </div>

      {hasAnyPrice ? (
        <div className="flex items-center gap-2">
          <CurrencyIcon src={rows.find((r) => r.id === "chaos")?.icon ?? null} alt="Chaos Orb" size={22} />
          <span className="font-[var(--font-display)] text-xl tabular-nums" style={{ color: "var(--text)" }}>
            ≈ {formatValue(totalChaos)}
          </span>
          <span className="text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>
            {locale === "fr" ? "en Orbes Chaotiques" : "in Chaos Orbs"}
          </span>
        </div>
      ) : (
        <div className="text-sm" style={{ color: "var(--text-muted)" }}>—</div>
      )}
      {untracked.length > 0 && (
        <div className="text-xs sm:text-sm" style={{ color: "var(--text-muted)" }}>
          {t.craft.untrackedCurrencies}: {untracked.map((id) => resolveMethodDisplay(id, locale).name).join(", ")}
        </div>
      )}
    </div>
  );
}
