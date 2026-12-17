"use client";

import { useEffect, useState } from "react";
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

  // Per-step "done" checkmarks, so the player can tick off a step as they
  // actually perform it in-game and see the plan's own numbers (odds, cost)
  // update to reflect only what's left. Kept in localStorage, scoped to
  // this exact plan's id, so it survives a reload but never bleeds into a
  // different plan.
  const storageKey = `poe2-craft-progress:${strategy.id}`;
  const [completed, setCompleted] = useState<boolean[]>(() => strategy.steps.map(() => false));
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let next = strategy.steps.map(() => false);
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === strategy.steps.length && parsed.every((v) => typeof v === "boolean")) {
          next = parsed;
        }
      }
    } catch {
      // localStorage can be unavailable (private browsing) or hold a stale
      // shape from an older plan -- starting fresh is always safe here.
    }
    // localStorage isn't available during SSR, so this can't be a lazy
    // useState initializer without risking a hydration mismatch -- it has to
    // be read post-mount, in an effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCompleted(next);
    setHydrated(true);
    // Only the plan's own identity/length should reset progress -- re-running
    // this on every `strategy` object re-render would wipe ticks in place.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, strategy.steps.length]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(completed));
    } catch {
      // ignore -- progress just won't persist this session
    }
  }, [storageKey, completed, hydrated]);

  const toggleStep = (i: number) => {
    setCompleted((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  };

  const doneCount = completed.filter(Boolean).length;
  const remainingSteps = strategy.steps.filter((_, i) => !completed[i]);
  const showRemaining = doneCount > 0 && doneCount < strategy.steps.length;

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

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex-1 min-w-[140px]">
          <div className="h-1.5 w-full overflow-hidden" style={{ background: "var(--border)" }}>
            <div
              className="h-full transition-[width]"
              style={{
                width: `${(doneCount / strategy.steps.length) * 100}%`,
                background: "var(--bronze-bright)",
              }}
            />
          </div>
          <div className="mt-1 text-xs sm:text-sm" style={{ color: "var(--text-muted)" }}>
            {doneCount} / {strategy.steps.length} {t.craft.progress.stepsLabel}
          </div>
        </div>
        {doneCount > 0 && (
          <button
            type="button"
            onClick={() => setCompleted(strategy.steps.map(() => false))}
            className="text-xs sm:text-sm underline underline-offset-2"
            style={{ color: "var(--text-muted)" }}
          >
            {t.craft.progress.reset}
          </button>
        )}
      </div>

      <ol className="space-y-2">
        {strategy.steps.map((step, i) => {
          const methodDisplay = resolveMethodDisplay(step.methodId, locale);
          const goal = locale === "fr" ? step.goalFr : step.goalEn;
          const alt = locale === "fr" ? step.alternativeFr : step.alternativeEn;
          const done = completed[i] ?? false;
          return (
            <li
              key={i}
              className="flex gap-3 sm:gap-4 p-3 sm:p-4"
              style={{
                background: "var(--bg-panel-raised)",
                borderLeft: `3px solid ${done ? "var(--bronze-bright)" : "var(--border-bright)"}`,
                opacity: done ? 0.65 : 1,
              }}
            >
              <button
                type="button"
                onClick={() => toggleStep(i)}
                aria-label={`${t.craft.progress.markDone} -- ${t.craft.step} ${i + 1}`}
                aria-pressed={done}
                className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center text-xs sm:text-sm font-bold cursor-pointer"
                style={{
                  background: done ? "var(--bg-panel)" : "var(--bronze)",
                  color: done ? "var(--bronze-bright)" : "var(--bg)",
                  border: done ? "2px solid var(--bronze-bright)" : "none",
                  borderRadius: "999px",
                }}
              >
                {done ? "✓" : i + 1}
              </button>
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
                  <ProbabilityBadge
                    probability={step.estimatedProbability}
                    poolSize={step.probabilityPoolSize}
                    worstProbability={step.estimatedProbabilityWorstCase}
                    worstPoolSize={step.probabilityPoolSizeWorstCase}
                  />
                ) : step.guaranteed ? (
                  <GuaranteedBadge />
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>

      {showRemaining && (
        <div className="space-y-3 sm:space-y-4">
          <OverallSuccessEstimate steps={remainingSteps} labelOverride={t.craft.progress.remainingOdds} />
          <CostEstimate strategy={strategy} steps={remainingSteps} labelOverride={t.craft.progress.remainingCost} />
        </div>
      )}
      {doneCount === strategy.steps.length && (
        <p className="text-sm sm:text-base" style={{ color: "var(--bronze-bright)" }}>
          {t.craft.progress.allDone}
        </p>
      )}

      <CostEstimate strategy={strategy} />
    </div>
  );
}
