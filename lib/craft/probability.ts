import { MODS } from "./data/mods";
import type { ModKind } from "./types";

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
// effect: only mods of a type already on the item can roll). Falls back to
// the full pool if the narrowed one would be empty (our tag vocabulary is
// coarser than the game's real "mod groups", so a 0-result narrowing is a
// sign the tag match missed, not that nothing of that type exists).
export function poolSizeFor(itemClass: string, kind: ModKind, homogenisingTags?: string[]): number {
  const pool = MODS.filter((m) => m.itemClass === itemClass && m.kind === kind);
  if (homogenisingTags && homogenisingTags.length > 0) {
    const tagSet = new Set(homogenisingTags);
    const narrowed = pool.filter((m) => m.tags.some((tag) => tagSet.has(tag)));
    if (narrowed.length > 0) return narrowed.length;
  }
  return pool.length;
}

// Estimated odds of a single random-roll action (one Exalted Orb, one
// Regal Orb, one side of a Chaos Orb reroll) landing on one specific mod
// family, as "1 in (pool size)". Returns null when the item class isn't in
// our sourced database at all (pool size 0) -- genuinely nothing to
// estimate from, not a 0% claim.
export function estimateRandomRollProbability(
  itemClass: string,
  kind: ModKind,
  homogenisingTags?: string[]
): ProbabilityEstimate | null {
  const poolSize = poolSizeFor(itemClass, kind, homogenisingTags);
  if (poolSize === 0) return null;
  return { probability: 1 / poolSize, poolSize };
}
