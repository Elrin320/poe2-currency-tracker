// Shared types for the Crafting Assistant.
//
// Honesty is the whole point of this feature (per the project brief: never
// invent a probability or a mechanic). Every piece of game-mechanics data
// carries a `confidence` tag so the UI can show the player exactly how much
// to trust it, the same way the Currency Tracker shows "live" vs "cached"
// data instead of silently pretending everything is equally certain.
export type Confidence =
  | "official" // confirmed directly against GGG's own 1.0.0 patch notes
  | "community" // confirmed via multiple current community sources (wikis/guides), not the primary source itself
  | "uncertain"; // real mechanic, but exact numbers/edge cases aren't nailed down yet

export interface Sourced {
  confidence: Confidence;
  note?: string; // shown in the UI when confidence isn't "official" -- what exactly is unverified
}

export type ItemSlot =
  | "weapon"
  | "body-armour"
  | "helmet"
  | "gloves"
  | "boots"
  | "amulet"
  | "ring"
  | "belt"
  | "quiver"
  | "shield"
  | "jewel";

export interface ItemBase extends Sourced {
  id: string;
  slot: ItemSlot;
  // The game's real item class (e.g. "Wands", "Body Armours", "Crossbows").
  // Affix pools in PoE2 are shared within an item class, not just a slot --
  // a Wand and a Crossbow are both the "weapon" slot but roll from
  // completely different modifier tables. Matches Mod.itemClass in mods.ts.
  itemClass: string;
  nameEn: string;
  nameFr: string;
  descriptionEn: string;
  descriptionFr: string;
  maxPrefixes: number;
  maxSuffixes: number;
}

export type ModKind = "prefix" | "suffix";

// A real modifier (affix) family, sourced from a community item-class
// database rather than hand-picked. Deliberately flatter than Affix (no FR
// translation, no hand-assigned rarity) because this is a much larger,
// search-first dataset -- see mods.ts for sourcing notes and caveats per
// item class (some suffix tables came through with garbled tier/level
// numbers and are left undefined rather than guessed).
export interface Mod extends Sourced {
  id: string;
  itemClass: string;
  kind: ModKind;
  name: string;
  statText: string;
  tiers?: number;
  levelRange?: string;
  tags: string[];
}

export type AffixKind = "prefix" | "suffix";

// A representative affix, not a full datamined mod table (see the research
// findings: no verified mod-weight source exists for PoE2). `rarity` is a
// qualitative stand-in for "how many competing mods exist in this pool /
// how commonly this rolls" -- deliberately NOT a fabricated percentage.
export type AffixRarity = "common" | "uncommon" | "rare";

export interface Affix extends Sourced {
  id: string;
  kind: AffixKind;
  slots: ItemSlot[];
  nameEn: string;
  nameFr: string;
  descriptionEn: string;
  descriptionFr: string;
  rarity: AffixRarity;
  tags: string[]; // e.g. "life", "fire", "spell-damage", "attack-speed" -- used to match Essences/Omens that target a tag
}

export type CraftMethodCategory =
  | "basic-currency"
  | "essence"
  | "omen"
  | "fracturing"
  | "alloy"
  | "desecration"
  | "socketable"
  | "flux";

export interface CraftMethod extends Sourced {
  id: string;
  category: CraftMethodCategory;
  nameEn: string;
  nameFr: string;
  summaryEn: string;
  summaryFr: string;
  // Currency ids (matching the Currency Tracker's ids) this method consumes,
  // for cost estimation. A method can need more than one (e.g. a currency +
  // an Omen).
  currencyCost: string[];
  // Which other craft-method ids this one must be paired with to work (e.g.
  // an Omen's id pointing at the currency id it modifies), or that it can
  // optionally be paired with.
  pairsWith?: string[];
  requirements?: { en: string; fr: string };
  acquisition?: { en: string; fr: string };
}

export type RiskLevel = "low" | "medium" | "high";

export interface StrategyStep {
  methodId: string; // CraftMethod.id
  omenIds?: string[]; // optional Omens stacked onto this step
  goalEn: string; // what this step is *for*, in plain language
  goalFr: string;
  risk: RiskLevel;
  alternativeEn?: string; // a cheaper/safer/riskier alternative to this specific step
  alternativeFr?: string;
  // Optional estimated odds for a random-roll step (plain/homogenising
  // Exalted Orb, Chaos spam, etc.), computed in lib/craft/probability.ts
  // under an explicit simplifying assumption (every known mod in the
  // relevant pool is equally likely to roll) -- real PoE2 mod weights are
  // NOT uniform and are not verified for this project, so this is always
  // an approximation, never asserted as the game's real odds. Omitted
  // entirely (not zero) for steps this assumption can't reasonably cover
  // (Essence, Fracturing, Alloy, Flux, etc.).
  estimatedProbability?: number; // 0..1 -- the optimistic/"best case" figure
  probabilityPoolSize?: number; // how many known mods the best-case estimate divides by
  // For a homogenising step, the pessimistic/"worst case" counterpart: the
  // odds if the Omen's tag-narrowing doesn't actually apply the way our tag
  // vocabulary models it, so the roll is really across the full, unnarrowed
  // pool. Left undefined (not equal to estimatedProbability) for a plain
  // roll, where there's no such ambiguity to show a range for.
  estimatedProbabilityWorstCase?: number; // 0..1
  probabilityPoolSizeWorstCase?: number;
  // True for a step that isn't a dice roll at all (an Essence locking in its
  // guaranteed mod type, a Fracturing Orb locking in a mod already present) --
  // shown in the UI as its own "guaranteed" indicator rather than a percentage,
  // so every step in a plan shows *some* success indicator, not just the
  // random-roll ones. Still caveated per-step (goalEn/alternativeEn already
  // note when the match itself isn't certain, e.g. "if an Essence exists for
  // this mod") -- "guaranteed" describes the mechanic, not a promise that the
  // prerequisite currency exists.
  guaranteed?: boolean;
}

export type StrategyTier = "economic" | "balanced" | "god-roll";

// A specific named Alloy variant. Community-datamined sources conflict with
// each other on several of these (even on which slot some apply to), so
// every entry is deliberately conservative and tagged "uncertain" unless a
// value is corroborated by more than one independent source.
export interface AlloyVariant extends Sourced {
  id: string;
  nameEn: string;
  nameFr: string;
  slot: ItemSlot;
  effectEn: string;
  effectFr: string;
  // Tags matching Affix.tags, used by the planner to suggest this Alloy
  // when it plausibly covers one of the player's target affixes. Left
  // empty when the effect doesn't correspond to any modelled affix tag.
  tags?: string[];
}

// A specific Flux (Chilling/Blazing/Crackling/Void). These transform
// resistance (or Chaos, for Void) modifiers from one damage type to
// another.
export interface FluxVariant extends Sourced {
  id: string;
  nameEn: string;
  nameFr: string;
  fromTagsEn: string;
  fromTagsFr: string;
  toTagEn: string;
  toTagFr: string;
  // The Affix tag this Flux's destination element corresponds to (e.g.
  // "fire-res" for Blazing Flux), used by the planner for matching.
  toTag: string;
}

export interface Strategy extends Sourced {
  id: string;
  baseId: string; // ItemBase.id
  targetAffixIds: string[]; // Affix.id[] this strategy is aiming for
  tier: StrategyTier;
  titleEn: string;
  titleFr: string;
  summaryEn: string;
  summaryFr: string;
  overallRisk: RiskLevel;
  steps: StrategyStep[];
}
