"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { ITEM_BASES } from "@/lib/craft/data/bases";
import { allItemClasses, deriveTags, isAvailableAtIlvl, parseLevelRange, searchMods, MAX_KNOWN_LEVEL } from "@/lib/craft/data/mods";
import { planFromMods } from "@/lib/craft/engine";
import StrategyCard from "@/components/craft/StrategyCard";
import StrategyCardCompact from "@/components/craft/StrategyCardCompact";
import MechanicsSuggestions from "@/components/craft/MechanicsSuggestions";
import TagIcons from "@/components/craft/TagIcons";
import type { Mod } from "@/lib/craft/types";

const ITEM_CLASSES = allItemClasses();

/** The step labels in the dictionary carry their own "1. "/"2. " prefix for
 * contexts without a visual step indicator. The planner now has a numbered
 * rail doing that job, so strip the redundant leading digit for display. */
function stripStepNumber(label: string) {
  return label.replace(/^\d+\.\s*/, "");
}

function StepMedallion({ n, active }: { n: number; active: boolean }) {
  return (
    <div
      className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-display text-sm font-bold mb-8 sm:mb-10"
      style={
        active
          ? {
              background: "radial-gradient(circle at 35% 30%, var(--bronze-bright), var(--bronze-dim) 70%)",
              color: "#140e08",
              boxShadow: "0 0 0 3px var(--bg), 0 0 14px rgba(240,207,138,0.3)",
            }
          : {
              background: "var(--bg-panel-raised)",
              color: "var(--text-muted)",
              border: "1px solid var(--border-bright)",
              boxShadow: "0 0 0 3px var(--bg)",
            }
      }
    >
      {n}
    </div>
  );
}

function LevelBadge({ mod, ilvl, t }: { mod: Mod; ilvl: number; t: ReturnType<typeof useI18n>["t"] }) {
  const avail = isAvailableAtIlvl(mod, ilvl);
  if (avail === true) return null;
  if (avail === null) {
    return (
      <span className="text-[10px] sm:text-xs italic" style={{ color: "var(--text-muted)" }}>
        ({t.craft.search.unknownLevel})
      </span>
    );
  }
  const range = parseLevelRange(mod.levelRange);
  return (
    <span className="text-[10px] sm:text-xs font-medium" style={{ color: "var(--oxide-bright)" }}>
      {t.craft.search.requiresIlvl} {range?.min}
    </span>
  );
}

export default function PlannerPage() {
  const { t } = useI18n();
  const [itemClass, setItemClass] = useState<string>(ITEM_CLASSES[0]);
  const [ilvl, setIlvl] = useState<number>(MAX_KNOWN_LEVEL);
  const [query, setQuery] = useState("");
  const [selectedMods, setSelectedMods] = useState<Mod[]>([]);
  const [customOpen, setCustomOpen] = useState(false);
  const [customText, setCustomText] = useState("");
  const [result, setResult] = useState<ReturnType<typeof planFromMods> | null>(null);

  const base = useMemo(() => ITEM_BASES.find((b) => b.itemClass === itemClass) ?? ITEM_BASES[0], [itemClass]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    return searchMods(query, itemClass)
      .filter((m) => !selectedMods.some((s) => s.id === m.id))
      .slice(0, 20);
  }, [query, itemClass, selectedMods]);

  function handleClassChange(nextClass: string) {
    setItemClass(nextClass);
    setQuery("");
    setSelectedMods([]);
    setResult(null);
  }

  function addMod(m: Mod) {
    setSelectedMods((prev) => [...prev, m]);
    setResult(null);
  }

  function removeMod(id: string) {
    setSelectedMods((prev) => prev.filter((m) => m.id !== id));
    setResult(null);
  }

  function addCustomStat() {
    const text = customText.trim();
    if (!text) return;
    const custom: Mod = {
      id: `custom-${Date.now()}`,
      itemClass,
      kind: "suffix",
      name: text.length > 40 ? `${text.slice(0, 37)}...` : text,
      statText: text,
      tags: deriveTags(text),
      confidence: "uncertain",
      note: "User-entered free text, not found in the sourced mod database -- treated with extra caution in the generated plan.",
    };
    addMod(custom);
    setCustomText("");
    setCustomOpen(false);
  }

  function handleBuildPlan() {
    if (selectedMods.length === 0 || !base) return;
    setResult(planFromMods(base.id, selectedMods));
  }

  const hasLockedSelection = selectedMods.some((m) => isAvailableAtIlvl(m, ilvl) === false);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
      <div>
        <Link href="/craft" className="text-sm" style={{ color: "var(--bronze-bright)" }}>
          ← {t.craft.backToCraft}
        </Link>
        <h1 className="font-[var(--font-display)] text-3xl sm:text-4xl mt-3 mb-2" style={{ color: "var(--text)" }}>
          {t.craft.plannerTitle}
        </h1>
        <p className="text-base sm:text-lg" style={{ color: "var(--text-muted)" }}>
          {t.craft.plannerIntro}
        </p>
      </div>

      {/* Numbered workbench rail + steps */}
      <div className="grid grid-cols-[36px_1fr] sm:grid-cols-[44px_1fr] gap-0">
        <div className="relative hidden sm:flex flex-col items-center">
          <div
            className="absolute top-5 bottom-5 w-px"
            style={{ background: "linear-gradient(180deg, var(--bronze-dim), var(--border))", left: "50%", transform: "translateX(-50%)" }}
          />
          <StepMedallion n={1} active />
          <StepMedallion n={2} active />
          <StepMedallion n={3} active={query.trim().length > 0} />
          <StepMedallion n={4} active={selectedMods.length > 0} />
        </div>

        <div className="flex flex-col gap-6 sm:gap-8">
          {/* Step 1: item class */}
          <div
            className="panel-cut p-5 sm:p-6 space-y-3 sm:space-y-4"
            style={{ background: "var(--bg-panel)", borderColor: "var(--bronze-dim)", boxShadow: "0 0 0 1px var(--bronze-dim) inset" }}
          >
            <h2
              className="font-display text-[13px] sm:text-sm font-semibold uppercase tracking-wide"
              style={{ color: "var(--bronze-bright)" }}
            >
              {stripStepNumber(t.craft.search.chooseClass)}
            </h2>
            <div className="flex flex-wrap gap-2">
              {ITEM_CLASSES.map((cls) => (
                <button
                  key={cls}
                  onClick={() => handleClassChange(cls)}
                  className="border px-3.5 py-2 text-sm sm:text-base transition-colors"
                  style={{
                    borderColor: cls === itemClass ? "var(--bronze-bright)" : "var(--border)",
                    background: cls === itemClass ? "var(--bg-panel-raised)" : "transparent",
                    color: cls === itemClass ? "var(--bronze-bright)" : "var(--text)",
                  }}
                >
                  {cls}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: item level */}
          <div
            className="panel-cut p-5 sm:p-6 space-y-2"
            style={{ background: "var(--bg-panel)", borderColor: "var(--bronze-dim)", boxShadow: "0 0 0 1px var(--bronze-dim) inset" }}
          >
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="ilvl-slider" className="text-sm sm:text-base font-medium" style={{ color: "var(--text)" }}>
                {t.craft.search.ilvlLabel}
              </label>
              <span className="font-display text-lg sm:text-xl tabular-nums px-2.5 py-0.5" style={{ background: "var(--bg-panel-raised)", color: "var(--bronze-bright)" }}>
                {ilvl}
              </span>
            </div>
            <input
              id="ilvl-slider"
              type="range"
              min={1}
              max={100}
              value={ilvl}
              onChange={(e) => setIlvl(Number(e.target.value))}
              className="w-full"
              style={{ accentColor: "var(--bronze-bright)" }}
            />
            <p className="text-xs sm:text-sm" style={{ color: "var(--text-muted)" }}>
              {t.craft.search.ilvlHint}
            </p>
          </div>

          {/* Step 3: free-text mod search */}
          <div
            className="panel-cut p-5 sm:p-6 space-y-3 sm:space-y-4"
            style={
              query.trim().length > 0
                ? { background: "var(--bg-panel)", borderColor: "var(--bronze-dim)", boxShadow: "0 0 0 1px var(--bronze-dim) inset" }
                : { background: "var(--bg-panel)" }
            }
          >
            <h2
              className="font-display text-[13px] sm:text-sm font-semibold uppercase tracking-wide"
              style={{ color: query.trim().length > 0 ? "var(--bronze-bright)" : "var(--text)" }}
            >
              {stripStepNumber(t.craft.search.searchLabel)}
            </h2>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.craft.search.searchPlaceholder}
              className="input-cut w-full border px-4 py-3 text-base"
              style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--text)" }}
            />

            {query.trim() && (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {searchResults.length === 0 && (
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                    {t.craft.search.noResults}
                  </p>
                )}
                {searchResults.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-3 border px-3.5 py-2.5 text-sm sm:text-base"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[10px] uppercase px-1.5 py-0.5"
                          style={{ background: "var(--bg-panel-raised)", color: "var(--text-muted)" }}
                        >
                          {m.kind === "prefix" ? t.craft.search.prefixLabel : t.craft.search.suffixLabel}
                        </span>
                        <TagIcons tags={m.tags} size={15} />
                        <span className="font-medium text-sm sm:text-base" style={{ color: "var(--text)" }}>
                          {m.name}
                        </span>
                        <LevelBadge mod={m} ilvl={ilvl} t={t} />
                      </div>
                      <div className="text-xs sm:text-sm truncate" style={{ color: "var(--text-muted)" }}>
                        {m.statText}
                      </div>
                    </div>
                    <button
                      onClick={() => addMod(m)}
                      className="btn-cut shrink-0 px-3.5 py-2 text-xs sm:text-sm font-medium"
                      style={{ background: "var(--bronze)", color: "var(--bg)" }}
                    >
                      {t.craft.search.addTarget}
                    </button>
                  </div>
                ))}
              </div>
            )}

            {!customOpen ? (
              <button
                onClick={() => setCustomOpen(true)}
                className="text-sm underline"
                style={{ color: "var(--oxide-bright)" }}
              >
                {t.craft.search.customStatButton}
              </button>
            ) : (
              <div className="space-y-2 border-t pt-3" style={{ borderColor: "var(--border)" }}>
                <p className="text-xs sm:text-sm" style={{ color: "var(--text-muted)" }}>
                  {t.craft.search.customStatWarning}
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder={t.craft.search.customStatPlaceholder}
                    className="input-cut flex-1 border px-4 py-3 text-base"
                    style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--text)" }}
                  />
                  <button
                    onClick={addCustomStat}
                    disabled={!customText.trim()}
                    className="btn-cut px-4 py-2.5 text-sm font-medium disabled:opacity-40"
                    style={{ background: "var(--oxide)", color: "var(--bg)" }}
                  >
                    {t.craft.search.customStatAdd}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Step 4: selected targets */}
          <div
            className="panel-cut p-5 sm:p-6 space-y-3 sm:space-y-4"
            style={
              selectedMods.length > 0
                ? { background: "var(--bg-panel)", borderColor: "var(--bronze-dim)", boxShadow: "0 0 0 1px var(--bronze-dim) inset" }
                : { background: "var(--bg-panel)" }
            }
          >
            <h2
              className="font-display text-[13px] sm:text-sm font-semibold uppercase tracking-wide"
              style={{ color: selectedMods.length > 0 ? "var(--bronze-bright)" : "var(--text)" }}
            >
              {stripStepNumber(t.craft.search.selectedTargets)}
            </h2>
            {selectedMods.length === 0 ? (
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {t.craft.search.noTargetsYet}
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {selectedMods.map((m) => (
                  <span
                    key={m.id}
                    className="relative flex items-center gap-2 border pl-4 pr-3.5 py-2 text-sm sm:text-base"
                    style={{
                      borderColor: m.confidence === "uncertain" ? "var(--oxide-bright)" : "var(--chaos-bright)",
                      color: "var(--text)",
                      background: "var(--bg-panel-raised)",
                    }}
                    title={m.statText}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-[-1px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
                      style={{
                        background: "var(--bg-panel)",
                        boxShadow: `0 0 0 1px ${m.confidence === "uncertain" ? "var(--oxide-bright)" : "var(--chaos-bright)"}`,
                      }}
                    />
                    <TagIcons tags={m.tags} size={13} max={3} />
                    {m.name}
                    <LevelBadge mod={m} ilvl={ilvl} t={t} />
                    <button
                      onClick={() => removeMod(m.id)}
                      aria-label={t.craft.search.remove}
                      style={{ color: "var(--text-muted)" }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky summary + build action */}
      <div
        className="sticky bottom-0 z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4"
        style={{ background: "#0d0a07", borderTop: "1px solid var(--bronze-dim)" }}
      >
        <span className="text-xs sm:text-sm" style={{ color: "var(--text-muted)" }}>
          {selectedMods.length} · {itemClass} · {t.craft.search.ilvlLabel} {ilvl}
        </span>
        <button
          onClick={handleBuildPlan}
          disabled={selectedMods.length === 0}
          className="font-display font-bold text-[13px] sm:text-sm uppercase tracking-wider px-7 sm:px-9 py-3 sm:py-3.5 disabled:opacity-40"
          style={{
            background: "linear-gradient(180deg, var(--oxide-bright), var(--oxide) 80%)",
            color: "var(--bronze-bright)",
            border: "1px solid var(--bronze)",
            clipPath: "polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
            boxShadow: "0 2px 14px rgba(122,31,31,0.5), 0 1px 0 rgba(255,255,255,0.12) inset",
          }}
        >
          {t.craft.buildPlan}
        </button>
      </div>

      {result && (
        <div className="space-y-3">
          {hasLockedSelection && (
            <div
              className="panel-cut-sm p-3 text-sm"
              style={{ background: "var(--bg-panel)", color: "var(--oxide-bright)", borderLeft: "3px solid var(--oxide-bright)" }}
            >
              {t.craft.search.ilvlWarningBanner}
            </div>
          )}
          {result.relatedStrategies.length > 0 && (
            <div className="space-y-3">
              <div>
                <h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                  {t.craft.search.relatedGuidesTitle}
                </h3>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {t.craft.search.relatedGuidesIntro}
                </p>
              </div>
              {result.relatedStrategies.map((s) => (
                <StrategyCardCompact key={s.id} strategy={s} />
              ))}
            </div>
          )}

          <div
            className="panel-cut-sm p-3 text-sm"
            style={{ background: "var(--bg-panel)", color: "var(--text-muted)", borderLeft: "3px solid var(--oxide-bright)" }}
          >
            {t.craft.generatedPlanTitle}
          </div>
          <StrategyCard strategy={result.generated} />
          <MechanicsSuggestions alloys={result.alloySuggestions} fluxes={result.fluxSuggestions} />
        </div>
      )}
    </div>
  );
}
