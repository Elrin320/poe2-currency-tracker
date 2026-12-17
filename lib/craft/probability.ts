import { MODS } from "./data/mods";
import type { ModKind, RiskLevel, StrategyStep } from "./types";

// Approximate odds for a random-roll crafting step (plain or homogenising
// Exalted Orb, Chaos Orb reroll, Regal Orb). This project's one hard rule
// is to never invent a probability, but this project also has no verified
// PoE2 mod-weight data (see lib/craft/data/mods.ts's header) -- real
// weights make common mods roll far more often than rare ones, and we
// simply don't have that table.
//
// So rather than show nothing, this computes an explicit, clearly-labelled
// APPROXIMATION under one stated simplifying assumption: every known mod
// family in the relevant pool (this item class, this prefix/suffix side,
// optionally narrowed to mods sharing a tag for a homogenising Omen) is
// equally likely to roll. That assumption is almost certainly wrong in
// detail (real PoE2 weighting is not uniform), but it's a transparent,
// reproducible estimate rather than a fabricated number -- and the UI
// always shows the pool size + the assumption alongside the percentage,
// never just the number alone.

export interface ProbabilityEstimate {
  probability: number; // 0..1
  poolSize: number;
}

// How many distinct mod families of this kind are known for this item
// class, optionally narrowed to ones sharing at least one tag with
// `homogenisingTags` (mirroring Omen of Homogenising Exaltation's real
// effect: only mods of a type already on the item can roll).
export function poolSizeFor(itemClass: string, kind: ModKind, homogenisingTags?: string[]): number {
  const pool = MODS.filter((m) => m.itemClass === itemClass && m.kind === kind);
  if (homogenisingTags && homogenisingTags.length > 0) {
    const tagSet = new Set(homogenisingTags);
    const narrowed = pool.filter((m) => m.tags.some((tag) => tagSet.has(tag)));
    return narrowed.length;
  }
  return pool.length;
}

export interface ProbabilityRange {
  best: ProbabilityEstimate; // if homogenising genuinely restricts the roll to the narrowed pool
  worst: ProbabilityEstimate; // the same roll if it doesn't -- i.e. the full, unnarrowed pool
  isRange: boolean; // false when best === worst (nothing to show a range for)
}

// A single number here would claim more precision than this project
// actually has. Beyond the uniform-weight assumption above, a homogenising
// step has a second, structural uncertainty: whether our tag vocabulary
// (coarser than the game's real internal "mod groups") actually narrows the
// roll the way the game does. So instead of picking one side, this returns
// BOTH: the optimistic case (the narrowed, tag-matching pool really is what
// can roll) and the pessimistic case (treat it as a fully random roll
// across the whole unnarrowed pool for that item class/side). A plain,
// non-homogenising roll has no such ambiguity, so it comes back as a single
// value (isRange: false). Returns null only when the item class isn't in
// our sourced database at all for this kind (pool size 0) -- nothing to
// estimate from, not a 0% claim.
export function estimateRandomRollRange(
  itemClass: string,
  kind: ModKind,
  homogenisingTags?: string[]
): ProbabilityRange | null {
  const fullPoolSize = poolSizeFor(itemClass, kind);
  if (fullPoolSize === 0) return null;
  const worst: ProbabilityEstimate = { probability: 1 / fullPoolSize, poolSize: fullPoolSize };

  if (!homogenisingTags || homogenisingTags.length === 0) {
    return { best: worst, worst, isRange: false };
  }

  const narrowedPoolSize = poolSizeFor(itemClass, kind, homogenisingTags);
  if (narrowedPoolSize === 0 || narrowedPoolSize >= fullPoolSize) {
    // Narrowing didn't change anything we can stand behind -- no range to show.
    return { best: worst, worst, isRange: false };
  }

  const best: ProbabilityEstimate = { probability: 1 / narrowedPoolSize, poolSize: narrowedPoolSize };
  return { best, worst, isRange: true };
}

// Classifies an already-computed estimate into this project's existing
// low/medium/high risk vocabulary, so a step's risk badge can never
// contradict its own probability badge (e.g. "high risk" next to a visible
// "100%"). Takes the BEST-case (optimistic) figure deliberately: when a step
// shows 100% anywhere -- even as the top of a range -- its risk can't read
// "high", because the number on screen says otherwise. The worst-case bound
// still shows in the range itself when there is one; this only decides the
// badge colour, not the numbers. `fallback` is used when there's no
// estimate to classify from (a guaranteed step, or a kind/class with no
// known mods at all) -- in that case the caller's own heuristic (how many
// total targets are in the plan) still decides. The thresholds are a
// display choice, not a claim about the game: they only sort our own
// already-labelled estimate into a badge colour, nothing more.
export function riskFromProbability(fallback: RiskLevel, probability?: number): RiskLevel {
  if (typeof probability !== "number") return fallback;
  if (probability >= 0.34) return "low";
  if (probability >= 0.12) return "medium";
  return "high";
}

export interface OverallEstimate {
  low: number; // 0..1, product of each step's pessimistic (worst-case) odds
  high: number; // 0..1, product of each step's optimistic (best-case) odds
  isRange: boolean; // false when low === high (no step carried a range)
  complete: boolean; // false if a random-roll step had no estimate to include
}

// Chains each step's own (already-labelled-as-approximate) odds into one
// figure: the estimated chance that every random-roll step in this plan
// hits its target mod on its FIRST attempt, in order. This is not "the
// chance you eventually finish the craft" -- a missed Exalted Orb can
// usually be re-attempted (at the cost of more currency, or an Annul if the
// slot is now occupied by the wrong mod) -- it's the odds of the plan
// going exactly as written without any detours. Returns null when no step
// in the plan carries an estimate at all (nothing to chain).
export function estimateOverallSuccessProbability(steps: StrategyStep[]): OverallEstimate | null {
  const withEstimate = steps.filter((s) => typeof s.estimatedProbability === "number");
  if (withEstimate.length === 0) return null;

  const low = withEstimate.reduce(
    (acc, s) => acc * (s.estimatedProbabilityWorstCase ?? (s.estimatedProbability as number)),
    1
  );
  const high = withEstimate.reduce((acc, s) => acc * (s.estimatedProbability as number), 1);

  // Every random-roll step in this project's generated plans uses
  // methodId "exalted" -- if one of those is missing an estimate (its pool
  // came back empty), the product above is a lower bound, not the real
  // total, so callers must flag that rather than present it as complete.
  const randomRollSteps = steps.filter((s) => s.methodId === "exalted");
  const complete = randomRollSteps.length === withEstimate.length;

  return { low, high, isRange: low !== high, complete };
}
