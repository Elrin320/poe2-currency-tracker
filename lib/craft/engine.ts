import { AFFIXES, findAffix } from "./data/affixes";
import { findBase } from "./data/bases";
import { findMethod } from "./data/methods";
import { STRATEGIES } from "./data/strategies";
import { ALLOY_VARIANTS, FLUX_VARIANTS } from "./data/alloys";
import type { AlloyVariant, Affix, FluxVariant, ItemBase, RiskLevel, Strategy } from "./types";

// The planner is deliberately rule-based, not a probability simulator: the
// research behind this project found no verified mod-weight data source for
// PoE2, so anything that looked like "62% chance" here would be invented.
// Instead, given a base + a set of target affixes, it:
//   1) looks for an existing hand-written Strategy that already covers
//      exactly (or a superset of) the requested affixes on that base, and
//   2) failing that, falls back to a generic heuristic sequence built from
//      real mechanics, so the planner is never a dead end -- only ever
//      honest about which output is curated vs. generated on the fly.

export interface PlannerResult {
  matchedStrategy: Strategy | null;
  generated: Strategy | null;
  alloySuggestions: AlloyVariant[];
  fluxSuggestions: FluxVariant[];
}

// Alloys and Fluxes aren't baked into the generic step-generation heuristic
// (their exact tooltip values are too unevenly verified to script a step
// around confidently -- see alloys.ts), but when one plausibly matches a
// target affix on the right slot, it's surfaced as an advisory alternative
// rather than silently left out.
function suggestAlternativeMechanics(base: ItemBase, targets: Affix[]): { alloys: AlloyVariant[]; fluxes: FluxVariant[] } {
  const targetTags = new Set(targets.flatMap((a) => a.tags));

  const alloys = ALLOY_VARIANTS.filter(
    (alloy) => alloy.slot === base.slot && alloy.tags?.some((tag) => targetTags.has(tag))
  );

  const fluxes = FLUX_VARIANTS.filter((flux) => targetTags.has(flux.toTag));

  return { alloys, fluxes };
}

export function planCraft(baseId: string, targetAffixIds: string[]): PlannerResult {
  const exactMatches = STRATEGIES.filter(
    (s) =>
      s.baseId === baseId &&
      targetAffixIds.every((id) => s.targetAffixIds.includes(id))
  );

  const base = findBase(baseId);

  if (exactMatches.length > 0) {
    // Prefer the lowest-risk curated strategy that covers the request.
    const order: RiskLevel[] = ["low", "medium", "high"];
    exactMatches.sort((a, b) => order.indexOf(a.overallRisk) - order.indexOf(b.overallRisk));
    const matched = exactMatches[0];
    const matchedTargets = matched.targetAffixIds.map((id) => findAffix(id)).filter((a): a is Affix => Boolean(a));
    const { alloys, fluxes } = base ? suggestAlternativeMechanics(base, matchedTargets) : { alloys: [], fluxes: [] };
    return { matchedStrategy: matched, generated: null, alloySuggestions: alloys, fluxSuggestions: fluxes };
  }

  if (!base) return { matchedStrategy: null, generated: null, alloySuggestions: [], fluxSuggestions: [] };

  const targets = targetAffixIds.map((id) => findAffix(id)).filter((a): a is Affix => Boolean(a));
  if (targets.length === 0) return { matchedStrategy: null, generated: null, alloySuggestions: [], fluxSuggestions: [] };

  // Generic heuristic: guarantee the rarest-tagged mod with an Essence if
  // one plausibly exists for it, then chase the rest with Exalted Orbs,
  // homogenising toward tags already on the item once there's something to
  // homogenise toward. This mirrors the hand-written strategies' own logic
  // rather than inventing a new approach.
  const sortedByRarity = [...targets].sort((a, b) => {
    const order = { rare: 0, uncommon: 1, common: 2 } as const;
    return order[a.rarity] - order[b.rarity];
  });

  const steps: Strategy["steps"] = [];
  const [first, ...rest] = sortedByRarity;

  steps.push({
    methodId: "essence-normal",
    goalEn: `Guarantee "${first.nameEn}" via a matching Essence on a Magic base, upgrading it to Rare.`,
    goalFr: `Garantir « ${first.nameFr} » via une Essence correspondante sur une base Magique, la faisant passer Rare.`,
    risk: "low",
    alternativeEn: "If no Essence targets this exact modifier, substitute an Alteration-spam-then-Regal approach instead.",
    alternativeFr: "Si aucune Essence ne cible cet affixe précis, substituer une approche Altération-puis-Royale.",
  });

  rest.forEach((affix, i) => {
    const isLast = i === rest.length - 1;
    steps.push({
      methodId: "exalted",
      omenIds: i === 0 ? undefined : ["omen-homogenising-exaltation"],
      goalEn: `Add "${affix.nameEn}" with ${i === 0 ? "a plain Exalted Orb" : "a homogenising Exalted Orb, pulling toward tags already present"}.`,
      goalFr: `Ajouter « ${affix.nameFr} » avec ${i === 0 ? "une Orbe Exaltée simple" : "une Orbe Exaltée homogénéisante, orientée vers les tags déjà présents"}.`,
      risk: targets.length > 2 ? "high" : "medium",
      alternativeEn: isLast
        ? "If the wrong modifier lands instead, Annul it (ideally with a directional Omen) and try again."
        : undefined,
      alternativeFr: isLast
        ? "Si le mauvais affixe apparaît à la place, l'annuler (idéalement avec un Augure directionnel) et retenter."
        : undefined,
    });
  });

  if (targets.length >= 3) {
    steps.push({
      methodId: "fracturing-orb",
      goalEn: "Once all target modifiers are present at an acceptable tier, Fracture the best one so it can never be lost to further gambling.",
      goalFr: "Une fois tous les affixes cibles présents à un palier acceptable, fracturer le meilleur pour qu'il ne puisse plus jamais être perdu lors d'un pari ultérieur.",
      risk: "low",
      alternativeEn: "Optional -- only worth the currency if you plan to keep gambling on the item afterward.",
      alternativeFr: "Optionnel -- ne vaut la currency que si vous comptez continuer à parier sur l'objet ensuite.",
    });
  }

  const overallRisk: RiskLevel = targets.length >= 3 ? "high" : targets.length === 2 ? "medium" : "low";

  const generated: Strategy = {
    id: `generated-${baseId}-${targetAffixIds.join("-")}`,
    baseId,
    targetAffixIds,
    tier: "balanced",
    titleEn: `Custom plan: ${targets.map((a) => a.nameEn).join(" + ")}`,
    titleFr: `Plan sur mesure : ${targets.map((a) => a.nameFr).join(" + ")}`,
    summaryEn: "Generated from general crafting principles -- no hand-written guide exists yet for this exact combination.",
    summaryFr: "Généré à partir des principes de craft généraux -- aucun guide rédigé n'existe encore pour cette combinaison exacte.",
    overallRisk,
    confidence: "uncertain",
    note: "This specific sequence hasn't been hand-verified -- it follows the same logic as the curated guides (guarantee the rarest mod, then chase the rest), but treat the risk/cost as an estimate.",
    steps,
  };

  const { alloys, fluxes } = suggestAlternativeMechanics(base, targets);

  return { matchedStrategy: null, generated, alloySuggestions: alloys, fluxSuggestions: fluxes };
}

// Counts how many units of each currency id a strategy consumes, one unit
// per step (the data doesn't model bulk quantities -- a real craft often
// takes several attempts per step, so this is a floor, not a guarantee).
export function estimateCurrencyCounts(strategy: Strategy): Record<string, number> {
  const counts: Record<string, number> = {};
  const add = (id: string) => {
    counts[id] = (counts[id] ?? 0) + 1;
  };
  for (const step of strategy.steps) {
    const method = findMethod(step.methodId);
    method?.currencyCost.forEach(add);
    step.omenIds?.forEach((omenId) => {
      const omen = findMethod(omenId);
      omen?.currencyCost.forEach(add);
    });
  }
  return counts;
}

export { AFFIXES };
