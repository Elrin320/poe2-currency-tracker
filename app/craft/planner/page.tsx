"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { ITEM_BASES } from "@/lib/craft/data/bases";
import { affixesForBase } from "@/lib/craft/data/affixes";
import { planCraft } from "@/lib/craft/engine";
import StrategyCard from "@/components/craft/StrategyCard";
import MechanicsSuggestions from "@/components/craft/MechanicsSuggestions";

export default function PlannerPage() {
  const { t, locale } = useI18n();
  const [baseId, setBaseId] = useState<string>(ITEM_BASES[0].id);
  const [selectedAffixIds, setSelectedAffixIds] = useState<string[]>([]);
  const [result, setResult] = useState<ReturnType<typeof planCraft> | null>(null);

  const base = ITEM_BASES.find((b) => b.id === baseId) ?? ITEM_BASES[0];
  const availableAffixes = useMemo(() => affixesForBase(base.slot), [base.slot]);

  function toggleAffix(id: string) {
    setSelectedAffixIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function handleBaseChange(id: string) {
    setBaseId(id);
    setSelectedAffixIds([]);
    setResult(null);
  }

  function handleBuildPlan() {
    if (selectedAffixIds.length === 0) return;
    setResult(planCraft(baseId, selectedAffixIds));
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 space-y-8">
      <div>
        <Link href="/craft" className="text-sm" style={{ color: "var(--bronze-bright)" }}>
          ← {t.craft.backToCraft}
        </Link>
        <h1 className="font-[var(--font-display)] text-3xl mt-3 mb-2" style={{ color: "var(--text)" }}>
          {t.craft.plannerTitle}
        </h1>
        <p className="text-base" style={{ color: "var(--text-muted)" }}>
          {t.craft.plannerIntro}
        </p>
      </div>

      <div className="panel-cut p-5 space-y-3" style={{ background: "var(--bg-panel)" }}>
        <h2 className="text-sm font-semibold" style={{ color: "var(--text)" }}>
          {t.craft.chooseBase}
        </h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {ITEM_BASES.map((b) => (
            <button
              key={b.id}
              onClick={() => handleBaseChange(b.id)}
              className="text-left border px-3 py-2 input-cut transition-colors"
              style={{
                borderColor: b.id === baseId ? "var(--bronze-bright)" : "var(--border)",
                background: b.id === baseId ? "var(--bg-panel-raised)" : "transparent",
                color: "var(--text)",
              }}
            >
              <div className="text-sm font-medium">{locale === "fr" ? b.nameFr : b.nameEn}</div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                {locale === "fr" ? b.descriptionFr : b.descriptionEn}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="panel-cut p-5 space-y-3" style={{ background: "var(--bg-panel)" }}>
        <h2 className="text-sm font-semibold" style={{ color: "var(--text)" }}>
          {t.craft.chooseAffixes}
        </h2>
        <div className="flex flex-wrap gap-2">
          {availableAffixes.map((a) => {
            const active = selectedAffixIds.includes(a.id);
            return (
              <button
                key={a.id}
                onClick={() => toggleAffix(a.id)}
                className="border px-3 py-1.5 text-sm transition-colors"
                style={{
                  borderColor: active ? "var(--chaos-bright)" : "var(--border)",
                  background: active ? "var(--bg-panel-raised)" : "transparent",
                  color: active ? "var(--chaos-bright)" : "var(--text)",
                }}
              >
                {locale === "fr" ? a.nameFr : a.nameEn}
              </button>
            );
          })}
        </div>
      </div>

      <button
        onClick={handleBuildPlan}
        disabled={selectedAffixIds.length === 0}
        className="btn-cut px-6 py-3 font-medium disabled:opacity-40"
        style={{ background: "var(--bronze)", color: "var(--bg)" }}
      >
        {t.craft.buildPlan}
      </button>

      {result && (
        <div className="space-y-3">
          {result.matchedStrategy && <StrategyCard strategy={result.matchedStrategy} />}
          {result.generated && (
            <>
              <div className="panel-cut-sm p-3 text-sm" style={{ background: "var(--bg-panel)", color: "var(--text-muted)", borderLeft: "3px solid var(--oxide-bright)" }}>
                {t.craft.noStrategy} {t.craft.noStrategyHint}
              </div>
              <StrategyCard strategy={result.generated} />
            </>
          )}
          <MechanicsSuggestions alloys={result.alloySuggestions} fluxes={result.fluxSuggestions} />
        </div>
      )}
    </div>
  );
}
