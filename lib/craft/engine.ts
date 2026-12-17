import { AFFIXES, findAffix } from "./data/affixes";
import { findBase } from "./data/bases";
import { findMethod } from "./data/methods";
import { STRATEGIES } from "./data/strategies";
import { ALLOY_VARIANTS, FLUX_VARIANTS } from "./data/alloys";
import { findMatchingEssence, type EssenceFamily } from "./data/essences";
import { estimateRandomRollRange, poolSizeFor, riskFromProbability, type ProbabilityRange } from "./probability";
import type { AlloyVariant, Affix, FluxVariant, ItemBase, Mod, ModKind, RiskLevel, Strategy } from "./types";

// Greedily sequences the random-roll ("chase") targets of a plan to
// minimize avoidable failure/cost rather than just sorting by raw pool
// size once: at each remaining slot, it asks "which of the targets I
// haven't locked in yet has the best odds *right now*" -- recomputed
// every round against whatever tags are already on the item -- and takes
// that one next. A homogenising Omen is only attached when it actually
// narrows that specific roll given the tags accumulated so far
// (estimateRandomRollRange's own isRange flag); when a target's tags don't
// overlap with anything already present, it's left as a plain Exalted Orb
// instead of charging for an Omen that this project's own model shows no
// benefit from. This is a greedy, not a globally-optimal, search -- it
// never second-guesses an earlier pick to find a better overall ordering --
// but it's honest about that in the generated plan's note rather than
// claiming a true optimum.
function buildChaseOrder<T extends { tags: string[]; kind: ModKind }>(
  itemClass: string,
  candidates: T[],
  initialTags: string[]
): { item: T; useOmen: boolean; range: ProbabilityRange | null }[] {
  const remaining = [...candidates];
  let accumulatedTags = [...initialTags];
  const order: { item: T; useOmen: boolean; range: ProbabilityRange | null }[] = [];

  while (remaining.length > 0) {
    let bestIdx = 0;
    let bestRange: ProbabilityRange | null = null;
    let bestProbability = -1;

    for (let idx = 0; idx < remaining.length; idx++) {
      const candidate = remaining[idx];
      const range = estimateRandomRollRange(
        itemClass,
        candidate.kind,
        accumulatedTags.length > 0 ? accumulatedTags : undefined
      );
      const candidateProbability = range?.best.probability ?? 0;
      if (candidateProbability > bestProbability) {
        bestIdx = idx;
        bestRange = range;
        bestProbability = candidateProbability;
      }
    }

    const chosen = remaining[bestIdx];
    order.push({ item: chosen, useOmen: Boolean(bestRange?.isRange), range: bestRange });
    accumulatedTags = [...accumulatedTags, ...chosen.tags];
    remaining.splice(bestIdx, 1);
  }

  return order;
}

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

  // Generic heuristic: guarantee the rarest-tagged mod with an Essence --
  // but only if a real Essence family actually targets it (essences.ts),
  // never just assumed. If the rarest mod has no matching Essence, the next
  // rarest one that DOES gets the guaranteed slot instead; if none of the
  // targets have a matching Essence at all, there's no guaranteed step --
  // everything goes through the Exalted/homogenising chase, which is the
  // honest outcome rather than a step that couldn't actually be performed.
  const sortedByRarity = [...targets].sort((a, b) => {
    const order = { rare: 0, uncommon: 1, common: 2 } as const;
    return order[a.rarity] - order[b.rarity];
  });

  const essenceMatch = sortedByRarity
    .map((affix) => ({ affix, essence: findMatchingEssence(base.itemClass, affix.tags) }))
    .find((x): x is { affix: Affix; essence: EssenceFamily } => Boolean(x.essence));

  const essenceTarget = essenceMatch?.affix;
  const chase = sortedByRarity.filter((a) => a !== essenceTarget);

  const steps: Strategy["steps"] = [];

  if (essenceTarget && essenceMatch) {
    const essenceName = essenceMatch.essence.nameEn;
    const essenceNameFr = essenceMatch.essence.nameFr;
    steps.push({
      methodId: "essence-normal",
      goalEn: `Guarantee "${essenceTarget.nameEn}" via ${essenceName} on a Magic base, upgrading it to Rare.`,
      goalFr: `Garantir « ${essenceTarget.nameFr} » via l'${essenceNameFr} sur une base Magique, la faisant passer Rare.`,
      risk: "low",
      alternativeEn: "Alteration-spamming the same modifier then Regal Orb-ing to Rare also works, but costs more currency on average than a single Essence.",
      alternativeFr: "Faire défiler le même affixe à l'Orbe d'Altération puis passer Rare à l'Orbe Régale fonctionne aussi, mais coûte plus de currency en moyenne qu'une seule Essence.",
      guaranteed: true,
    });
  }

  const chaseOrder = buildChaseOrder(base.itemClass, chase, essenceTarget ? essenceTarget.tags : []);

  chaseOrder.forEach(({ item: affix, useOmen, range }, i) => {
    const isLast = i === chaseOrder.length - 1;
    steps.push({
      methodId: "exalted",
      omenIds: useOmen ? ["omen-homogenising-exaltation"] : undefined,
      goalEn: `Add "${affix.nameEn}" with ${useOmen ? "a homogenising Exalted Orb, pulling toward tags already present" : "a plain Exalted Orb"}.`,
      goalFr: `Ajouter « ${affix.nameFr} » avec ${useOmen ? "une Orbe Exaltée homogénéisante, orientée vers les tags déjà présents" : "une Orbe Exaltée simple"}.`,
      risk: riskFromProbability(targets.length > 2 ? "high" : "medium", range?.best.probability),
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

  const essenceNoteEn = essenceTarget
    ? ""
    : " No known Essence guarantees any of these modifiers on this item class, so this plan has no guaranteed step at all -- every modifier goes through a random Exalted Orb roll instead.";
  const essenceNoteFr = essenceTarget
    ? ""
    : " Aucune Essence connue ne garantit l'un de ces affixes sur cette classe d'objet : ce plan n'a donc aucune étape garantie -- chaque affixe passe par un tirage aléatoire à l'Orbe Exaltée à la place.";

  const generated: Strategy = {
    id: `generated-${baseId}-${targetAffixIds.join("-")}`,
    baseId,
    targetAffixIds,
    tier: "balanced",
    titleEn: `Custom plan: ${targets.map((a) => a.nameEn).join(" + ")}`,
    titleFr: `Plan sur mesure : ${targets.map((a) => a.nameFr).join(" + ")}`,
    summaryEn: `Generated from general crafting principles -- no hand-written guide exists yet for this exact combination.${essenceNoteEn}`,
    summaryFr: `Généré à partir des principes de craft généraux -- aucun guide rédigé n'existe encore pour cette combinaison exacte.${essenceNoteFr}`,
    overallRisk,
    confidence: "uncertain",
    note: "This specific sequence hasn't been hand-verified -- it follows the same logic as the curated guides (guarantee the rarest Essence-matchable mod via Essence, then chase the rest in whatever order currently offers the best odds, using a homogenising Omen only when it actually narrows that roll), but treat the risk/cost as an estimate.",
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

  // Guarantee (via Essence) whichever target is up against the biggest pool
  // of same-kind competitors -- i.e. the one least likely to show up on a
  // random roll -- then hand the rest to buildChaseOrder, which sequences
  // them greedily for the best odds at each remaining slot instead of a
  // single easiest-to-hardest sort. The Essence slot only goes to a mod a
  // real Essence family (essences.ts) actually targets -- if the hardest
  // mod has no match, the next-hardest one that does gets it instead; if
  // NONE of them match, there's no Essence step at all, and every mod goes
  // through the Exalted chase.
  const scored = mods.map((m) => ({ mod: m, poolSize: poolSizeFor(m.itemClass, m.kind) }));
  const hardestFirst = [...scored].sort((a, b) => b.poolSize - a.poolSize);
  const essenceMatch = hardestFirst
    .map((x) => ({ mod: x.mod, essence: findMatchingEssence(x.mod.itemClass, x.mod.tags) }))
    .find((x): x is { mod: Mod; essence: EssenceFamily } => Boolean(x.essence));
  const first = essenceMatch?.mod;
  const restMods = scored.filter((x) => x.mod !== first).map((x) => x.mod);

  const steps: Strategy["steps"] = [];

  if (first && essenceMatch) {
    steps.push({
      methodId: "essence-normal",
      goalEn: `Guarantee "${first.name}" (${first.statText}) via ${essenceMatch.essence.nameEn} on a Magic base, upgrading it to Rare.`,
      goalFr: `Garantir « ${first.name} » (${first.statText}) via l'${essenceMatch.essence.nameFr} sur une base Magique, la faisant passer Rare.`,
      risk: "medium",
      alternativeEn: "Alteration-spamming the same modifier then Regal Orb-ing to Rare also works, but costs more currency on average than a single Essence.",
      alternativeFr: "Faire défiler le même affixe à l'Orbe d'Altération puis passer Rare à l'Orbe Régale fonctionne aussi, mais coûte plus de currency en moyenne qu'une seule Essence.",
      guaranteed: true,
    });
  }

  // All mods searched through the planner share one item class (the search
  // is scoped to it), so any of them -- or the base, as a fallback -- names
  // the right pool to measure odds against.
  const itemClassForPool = mods[0]?.itemClass ?? base?.itemClass ?? "";
  const chaseOrder = buildChaseOrder(itemClassForPool, restMods, first ? first.tags : []);

  chaseOrder.forEach(({ item: m, useOmen, range }, i) => {
    const isLast = i === chaseOrder.length - 1;
    steps.push({
      methodId: "exalted",
      omenIds: useOmen ? ["omen-homogenising-exaltation"] : undefined,
      goalEn: `Add "${m.name}" (${m.statText}) with ${useOmen ? "a homogenising Exalted Orb, pulling toward tags already present" : "a plain Exalted Orb"}.`,
      goalFr: `Ajouter « ${m.name} » (${m.statText}) avec ${useOmen ? "une Orbe Exaltée homogénéisante, orientée vers les tags déjà présents" : "une Orbe Exaltée simple"}.`,
      risk: riskFromProbability(mods.length > 2 ? "high" : "medium", range?.best.probability),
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

  const essenceNoteEn = first
    ? ""
    : " No known Essence guarantees any of these modifiers on this item class, so this plan has no guaranteed step at all -- every modifier goes through a random Exalted Orb roll instead.";
  const essenceNoteFr = first
    ? ""
    : " Aucune Essence connue ne garantit l'un de ces affixes sur cette classe d'objet : ce plan n'a donc aucune étape garantie -- chaque affixe passe par un tirage aléatoire à l'Orbe Exaltée à la place.";

  const generated: Strategy = {
    id: `freeform-${baseId}-${mods.map((m) => m.id).join("-")}`,
    baseId,
    targetAffixIds: [],
    tier: "balanced",
    titleEn: `Custom plan: ${names}`,
    titleFr: `Plan sur mesure : ${names}`,
    summaryEn: `Generated from your own search over the real modifier database -- no hand-written guide exists yet for this exact combination.${essenceNoteEn}`,
    summaryFr: `Généré à partir de votre propre recherche dans la véritable base de données de modificateurs -- aucun guide rédigé n'existe encore pour cette combinaison exacte.${essenceNoteFr}`,
    overallRisk,
    confidence: "uncertain",
    note: "This plan is built from the real DaOpa modifier database (mods.ts), not invented, but the specific sequencing (which Essence, which Omen) is a generic best-practice heuristic, not a hand-verified recipe for these exact mods. Whichever modifier is hardest to land on a random roll gets locked in with an Essence (only when a real Essence actually targets it); the rest are then taken one at a time in whatever order currently gives the best odds, recomputed after each step against the tags already on the item -- a homogenising Omen is only used when it actually narrows that specific roll, and skipped (falling back to a plain Exalted Orb) for a modifier whose tags don't overlap with anything already present. This is a greedy, step-by-step choice, not a search over every possible ordering, so it isn't guaranteed to be the mathematical optimum -- just a consistently better-than-arbitrary one.",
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
