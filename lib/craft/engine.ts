import { AFFIXES, findAffix } from "./data/affixes";
import { findBase } from "./data/bases";
import { findMethod } from "./data/methods";
import { STRATEGIES } from "./data/strategies";
import { ALLOY_VARIANTS, FLUX_VARIANTS } from "./data/alloys";
import { estimateRandomRollRange, poolSizeFor, riskFromProbability } from "./probability";
import type { AlloyVariant, Affix, FluxVariant, ItemBase, Mod, RiskLevel, Strategy } from "./types";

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
function suggestAlternativeMechanicsForTags(base: ItemBase, tags: string[]): { alloys: AlloyVariant[]; fluxes: FluxVariant[] } {
  const targetTags = new Set(tags);

  const alloys = ALLOY_VARIANTS.filter(
    (alloy) => alloy.slot === base.slot && alloy.tags?.some((tag) => targetTags.has(tag))
  );

  const fluxes = FLUX_VARIANTS.filter((flux) => targetTags.has(flux.toTag));

  return { alloys, fluxes };
}

function suggestAlternativeMechanics(base: ItemBase, targets: Affix[]): { alloys: AlloyVariant[]; fluxes: FluxVariant[] } {
  return suggestAlternativeMechanicsForTags(base, targets.flatMap((a) => a.tags));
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
    guaranteed: true,
  });

  rest.forEach((affix, i) => {
    const isLast = i === rest.length - 1;
    const homogenising = i !== 0;
    const priorTags = [first, ...rest.slice(0, i)].filter((a): a is Affix => Boolean(a)).flatMap((a) => a.tags);
    const range = base
      ? estimateRandomRollRange(base.itemClass, affix.kind, homogenising ? priorTags : undefined)
      : null;
    steps.push({
      methodId: "exalted",
      omenIds: i === 0 ? undefined : ["omen-homogenising-exaltation"],
      goalEn: `Add "${affix.nameEn}" with ${i === 0 ? "a plain Exalted Orb" : "a homogenising Exalted Orb, pulling toward tags already present"}.`,
      goalFr: `Ajouter « ${affix.nameFr} » avec ${i === 0 ? "une Orbe Exaltée simple" : "une Orbe Exaltée homogénéisante, orientée vers les tags déjà présents"}.`,
      risk: riskFromProbability(targets.length > 2 ? "high" : "medium", range?.worst.probability),
      alternativeEn: isLast
        ? "If the wrong modifier lands instead, Annul it (ideally with a directional Omen) and try again."
        : undefined,
      alternativeFr: isLast
        ? "Si le mauvais affixe apparaît à la place, l'annuler (idéalement avec un Augure directionnel) et retenter."
        : undefined,
      estimatedProbability: range?.best.probability,
      probabilityPoolSize: range?.best.poolSize,
      estimatedProbabilityWorstCase: range?.isRange ? range.worst.probability : undefined,
      probabilityPoolSizeWorstCase: range?.isRange ? range.worst.poolSize : undefined,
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
      guaranteed: true,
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

// --- Free-text / search-driven planning --------------------------------
// The curated planCraft() above only understands the ~40 hand-picked
// Affix entries. This section powers the redesigned planner: the player
// searches the real Mod database (mods.ts, sourced from DaOpa's PoE2
// Database) for whatever stats they actually want, on whatever base they
// typed in, and this still produces an honest, never-fabricated plan plus
// pointers to any hand-written guide that's a reasonable match.

export interface FreeformPlannerResult {
  relatedStrategies: Strategy[];
  generated: Strategy;
  alloySuggestions: AlloyVariant[];
  fluxSuggestions: FluxVariant[];
}

// Surfaces curated guides for this base whose own target affixes share tags
// with what the player is searching for, even on a partial/non-exact match --
// a hand-verified guide beats a generated heuristic whenever it's a
// reasonable fit, so this is checked before falling back to a generic plan.
export function findRelatedGuides(baseId: string, tags: string[]): Strategy[] {
  const tagSet = new Set(tags);
  if (tagSet.size === 0) return [];

  const scored = STRATEGIES.filter((s) => s.baseId === baseId)
    .map((s) => {
      const strategyTags = new Set(
        s.targetAffixIds.map((id) => findAffix(id)).filter((a): a is Affix => Boolean(a)).flatMap((a) => a.tags)
      );
      const overlap = [...tagSet].filter((t) => strategyTags.has(t)).length;
      return { strategy: s, overlap };
    })
    .filter((x) => x.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap);

  return scored.slice(0, 3).map((x) => x.strategy);
}

// Builds a generic, never-fabricated plan from an arbitrary set of real Mods
// (found via mods.ts search), for a base that may or may not be one of the
// curated ITEM_BASES. Mirrors planCraft's own heuristic (guarantee one mod
// via Essence, chase the rest with Exalted Orbs and homogenising Omens,
// Fracture once 3+ targets are present) but can't lean on hand-assigned
// rarity (Mod has none), so it orders prefixes before suffixes instead and
// is explicit that the exact Essence/Omen match for any given mod hasn't
// been individually verified.
export function planFromMods(baseId: string, mods: Mod[]): FreeformPlannerResult {
  const base = findBase(baseId);
  const tags = Array.from(new Set(mods.flatMap((m) => m.tags)));
  const related = findRelatedGuides(baseId, tags);

  // Order for the best realistic odds, not just "prefixes before suffixes":
  // guarantee (via Essence) whichever target is up against the biggest pool
  // of same-kind competitors -- i.e. the one least likely to show up on a
  // random roll -- then attempt the rest from easiest to hardest, so
  // homogenising Omens have the most tags already on the item by the time
  // the hardest remaining mod is attempted.
  const scored = mods.map((m) => ({ mod: m, poolSize: poolSizeFor(m.itemClass, m.kind) }));
  const hardestFirst = [...scored].sort((a, b) => b.poolSize - a.poolSize);
  const first = hardestFirst[0]?.mod;
  const rest = scored
    .filter((x) => x.mod !== first)
    .sort((a, b) => a.poolSize - b.poolSize)
    .map((x) => x.mod);

  const steps: Strategy["steps"] = [];

  if (first) {
    steps.push({
      methodId: "essence-normal",
      goalEn: `Look for an Essence matching "${first.name}" (${first.statText}) and use it on a Magic base, upgrading it to Rare. Not every modifier has a matching Essence -- verify one exists for this exact mod before committing currency.`,
      goalFr: `Chercher une Essence correspondant à « ${first.name} » (${first.statText}) et l'utiliser sur une base Magique pour la faire passer Rare. Toutes les modifications n'ont pas d'Essence correspondante -- vérifiez qu'une Essence existe pour ce mod précis avant d'investir de la currency.`,
      risk: "medium",
      alternativeEn: "If no Essence targets this modifier, use Alteration Orbs to spam Magic prefixes/suffixes until it rolls, then Regal Orb to Rare.",
      alternativeFr: "Si aucune Essence ne cible ce mod, utiliser des Orbes d'Altération pour faire défiler les préfixes/suffixes Magiques jusqu'à l'obtenir, puis une Orbe Régale pour passer Rare.",
      guaranteed: true,
    });
  }

  rest.forEach((m, i) => {
    const isLast = i === rest.length - 1;
    const homogenising = i !== 0;
    const priorTags = [first, ...rest.slice(0, i)].filter((r): r is Mod => Boolean(r)).flatMap((r) => r.tags);
    const range = estimateRandomRollRange(m.itemClass, m.kind, homogenising ? priorTags : undefined);
    steps.push({
      methodId: "exalted",
      omenIds: i === 0 ? undefined : ["omen-homogenising-exaltation"],
      goalEn: `Add "${m.name}" (${m.statText}) with ${i === 0 ? "a plain Exalted Orb" : "a homogenising Exalted Orb, pulling toward tags already present"}.`,
      goalFr: `Ajouter « ${m.name} » (${m.statText}) avec ${i === 0 ? "une Orbe Exaltée simple" : "une Orbe Exaltée homogénéisante, orientée vers les tags déjà présents"}.`,
      risk: riskFromProbability(mods.length > 2 ? "high" : "medium", range?.worst.probability),
      alternativeEn: isLast
        ? "If the wrong modifier lands instead, Annul it (ideally with a directional Omen) and try again."
        : undefined,
      alternativeFr: isLast
        ? "Si le mauvais affixe apparaît à la place, l'annuler (idéalement avec un Augure directionnel) et retenter."
        : undefined,
      estimatedProbability: range?.best.probability,
      probabilityPoolSize: range?.best.poolSize,
      estimatedProbabilityWorstCase: range?.isRange ? range.worst.probability : undefined,
      probabilityPoolSizeWorstCase: range?.isRange ? range.worst.poolSize : undefined,
    });
  });

  if (mods.length >= 3) {
    steps.push({
      methodId: "fracturing-orb",
      goalEn: "Once all target modifiers are present at an acceptable tier, Fracture the best one so it can never be lost to further gambling.",
      goalFr: "Une fois tous les affixes cibles présents à un palier acceptable, fracturer le meilleur pour qu'il ne puisse plus jamais être perdu lors d'un pari ultérieur.",
      risk: "low",
      alternativeEn: "Optional -- only worth the currency if you plan to keep gambling on the item afterward.",
      alternativeFr: "Optionnel -- ne vaut la currency que si vous comptez continuer à parier sur l'objet ensuite.",
      guaranteed: true,
    });
  }

  const overallRisk: RiskLevel = mods.length >= 3 ? "high" : mods.length === 2 ? "medium" : "low";
  const names = mods.map((m) => m.name).join(" + ");

  const generated: Strategy = {
    id: `freeform-${baseId}-${mods.map((m) => m.id).join("-")}`,
    baseId,
    targetAffixIds: [],
    tier: "balanced",
    titleEn: `Custom plan: ${names}`,
    titleFr: `Plan sur mesure : ${names}`,
    summaryEn: "Generated from your own search over the real modifier database -- no hand-written guide exists yet for this exact combination, and the Essence/Omen match for each modifier hasn't been individually verified.",
    summaryFr: "Généré à partir de votre propre recherche dans la véritable base de données de modificateurs -- aucun guide rédigé n'existe encore pour cette combinaison exacte, et la correspondance Essence/Augure pour chaque modificateur n'a pas été vérifiée individuellement.",
    overallRisk,
    confidence: "uncertain",
    note: "This plan is built from the real DaOpa modifier database (mods.ts), not invented, but the specific sequencing (which Essence, which Omen) is a generic best-practice heuristic, not a hand-verified recipe for these exact mods. The order itself follows one rule: whichever modifier is hardest to land on a random roll gets locked in with an Essence, and the rest are attempted easiest-first so homogenising Omens have the most tags to pull toward by the time the hardest remaining one comes up.",
    steps,
  };

  const { alloys, fluxes } = base
    ? suggestAlternativeMechanicsForTags(base, tags)
    : { alloys: [], fluxes: [] };

  return { relatedStrategies: related, generated, alloySuggestions: alloys, fluxSuggestions: fluxes };
}

// Counts how many units of each currency id a set of steps consumes, one
// unit per step (the data doesn't model bulk quantities -- a real craft
// often takes several attempts per step, so this is a floor, not a
// guarantee). Takes steps directly (not a whole Strategy) so callers can
// also cost out an arbitrary subset, e.g. "what's left after the steps I've
// already done."
export function estimateCurrencyCounts(steps: Strategy["steps"]): Record<string, number> {
  const counts: Record<string, number> = {};
  const add = (id: string) => {
    counts[id] = (counts[id] ?? 0) + 1;
  };
  for (const step of steps) {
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
