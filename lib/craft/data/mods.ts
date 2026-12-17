import type { Mod, ModKind } from "../types";

// A genuine, broad modifier (affix) database -- this is the "search engine
// for all the game's stats" the planner needed. Sourced from DaOpa's PoE2
// Database (gamingwithdaopa.ellatha.com), a community site that mirrors
// each item class's real modifier pool (prefix/suffix families, their
// stat text, tier counts and level ranges).
//
// Important honesty notes, carried over from this project's research
// methodology:
// - This is NOT datamined ground truth -- it's a community database, same
//   confidence tier as the rest of this project's non-patch-note data.
// - Several item classes' suffix tables came through with their tier/level
//   numbers run together by the page's own layout (acknowledged in the
//   source itself). Where a row's tier/level couldn't be read reliably,
//   `tiers`/`levelRange` are left undefined rather than guessed -- the
//   modifier's name and stat text are still accurate, just not its tiering.
// - This covers ONE representative, high-tier base per item class, not
//   every possible modifier interaction (desecrated/essence-only/corruption
//   -only modifiers, veiled mods, influence mods, etc. are out of scope
//   here -- those are handled by the dedicated mechanics in methods.ts).
// - "Rarity" isn't modelled here (unlike the curated Affix list) because
//   the source data doesn't reliably expose weights -- every mod is
//   presented as an equally valid search result, left to the player's own
//   judgement same as in-game trading/crafting tools would.

let counter = 0;
function mod(
  itemClass: string,
  kind: ModKind,
  name: string,
  statText: string,
  opts?: { tiers?: number; levelRange?: string }
): Mod {
  counter += 1;
  return {
    id: `mod-${counter}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
    itemClass,
    kind,
    name,
    statText,
    tiers: opts?.tiers,
    levelRange: opts?.levelRange,
    tags: deriveTags(statText),
    confidence: "community",
  };
}

const KEYWORD_TAGS: [RegExp, string][] = [
  [/maximum life/i, "life"],
  [/maximum mana/i, "mana"],
  [/energy shield/i, "energy-shield"],
  [/\barmour\b/i, "armour"],
  [/evasion/i, "evasion"],
  [/fire resistance/i, "fire-res"],
  [/cold resistance/i, "cold-res"],
  [/lightning resistance/i, "lightning-res"],
  [/chaos resistance/i, "chaos-res"],
  [/elemental resistances/i, "elemental-res"],
  [/spell damage/i, "spell-damage"],
  [/cast speed/i, "cast-speed"],
  [/attack speed/i, "attack-speed"],
  [/critical/i, "crit"],
  [/accuracy/i, "accuracy"],
  [/physical damage/i, "physical"],
  [/fire damage/i, "fire"],
  [/cold damage/i, "cold"],
  [/lightning damage/i, "lightning"],
  [/chaos damage/i, "chaos-damage"],
  [/movement speed/i, "movement-speed"],
  [/rarity of items/i, "rarity"],
  [/all attributes/i, "attributes"],
  [/\bstrength\b/i, "attributes"],
  [/\bdexterity\b/i, "attributes"],
  [/\bintelligence\b/i, "attributes"],
  [/\bspirit\b/i, "spirit"],
  [/stun/i, "stun"],
  [/armour break/i, "armour-break"],
  [/flask/i, "flask"],
  [/charm/i, "charm"],
  [/projectile/i, "projectile"],
  [/life regeneration/i, "life-regen"],
  [/mana regeneration/i, "mana-regen"],
  [/\bblock\b/i, "block"],
  [/thorns/i, "thorns"],
  [/bow skill/i, "bow-damage"],
  [/leech/i, "leech"],
  [/per enemy killed|per enemy hit/i, "on-kill"],
  [/light radius/i, "light-radius"],
  [/melee skill/i, "melee-skills"],
  [/projectile skill/i, "projectile-skills"],
  [/trap skill/i, "trap-skills"],
  [/minion skill/i, "minion-skills"],
  [/deflection/i, "deflection"],
];

export function deriveTags(statText: string): string[] {
  const tags = new Set<string>();
  for (const [pattern, tag] of KEYWORD_TAGS) {
    if (pattern.test(statText)) tags.add(tag);
  }
  return Array.from(tags);
}

export const MODS: Mod[] = [
  // --- Wands --------------------------------------------------------------
  mod("Wands", "prefix", "Blue", "+(150–164) to maximum Mana", { tiers: 11, levelRange: "1–70" }),
  mod("Wands", "prefix", "Runic", "(52–57)% more Spell Damage", { tiers: 8, levelRange: "1–80" }),
  mod("Wands", "prefix", "Lich's", "(25–28)% more Spell Damage, +(42–45) to maximum Mana", { tiers: 7, levelRange: "2–80" }),
  mod("Wands", "prefix", "Flamebound", "(28–30)% of Damage gained as extra Fire Damage", { tiers: 6, levelRange: "5–80" }),
  mod("Wands", "prefix", "Frostbound", "(28–30)% of Damage gained as extra Cold Damage", { tiers: 6, levelRange: "5–80" }),
  mod("Wands", "prefix", "Stormbound", "(28–30)% of Damage gained as extra Lightning Damage", { tiers: 6, levelRange: "5–80" }),
  mod("Wands", "prefix", "Annihilating", "+4 to Level of all Chaos Spell Skills", { tiers: 4, levelRange: "2–75" }),
  mod("Wands", "prefix", "Desolating", "+4 to Level of all Physical Spell Skills", { tiers: 4, levelRange: "2–75" }),
  mod("Wands", "prefix", "Glacial", "+4 to Level of all Cold Spell Skills", { tiers: 4, levelRange: "2–75" }),
  mod("Wands", "prefix", "Immolating", "+4 to Level of all Fire Spell Skills", { tiers: 4, levelRange: "2–75" }),
  mod("Wands", "prefix", "Storming", "+4 to Level of all Lightning Spell Skills", { tiers: 4, levelRange: "2–75" }),
  mod("Wands", "prefix", "Sorceror's", "+3 to Level of all Spell Skills", { tiers: 3, levelRange: "5–60" }),
  mod("Wands", "suffix", "of Legend", "Gain (69–84) Life per enemy killed", { tiers: 8, levelRange: "1–78" }),
  mod("Wands", "suffix", "of the Virtuoso", "+(31–33) to Intelligence", { tiers: 8, levelRange: "1–77" }),
  mod("Wands", "suffix", "of Finesse", "(28–30)% increased Cast Speed", { tiers: 8, levelRange: "1–74" }),
  mod("Wands", "suffix", "of Destruction", "(35–39)% increased Critical Spell Damage Bonus", { tiers: 7, levelRange: "1–80" }),
  mod("Wands", "suffix", "of Nirvana", "(60–69)% increased Mana Regeneration Rate", { tiers: 6, levelRange: "8–73" }),
  mod("Wands", "suffix", "of Conflagration", "(91–100)% increased Flammability Magnitude", { tiers: 6, levelRange: "1–79" }),
  mod("Wands", "suffix", "of Ruin", "(54–59)% increased Critical Hit Chance for Spells", { tiers: 5, levelRange: "15–75" }),
  mod("Wands", "suffix", "of the Arctic", "(71–80)% increased Freeze Buildup", { tiers: 5, levelRange: "1–59" }),
  mod("Wands", "suffix", "of the Proficient", "35% reduced Attribute Requirements", { tiers: 5, levelRange: "15–75" }),
  mod("Wands", "suffix", "of the Thunderbolt", "(91–100)% increased chance to Shock", { tiers: 5, levelRange: "24–60" }),
  mod("Wands", "suffix", "of the Hearth", "15% increased Light Radius and (18–22)% increased Mana Regeneration Rate", { tiers: 5, levelRange: "15–75" }),
  mod("Wands", "suffix", "of Abundance", "(16–20)% chance for Spell Skills to fire 2 additional Projectiles", { tiers: 3, levelRange: "8–30" }),
  mod("Wands", "suffix", "of Entropy", "(31–37)% increased Withered Magnitude", { tiers: 2, levelRange: "45–78" }),
  mod("Wands", "suffix", "of Hording", "+2 to maximum Elemental Infusions", { tiers: 2, levelRange: "50–78" }),
  mod("Wands", "suffix", "of Putrefaction", "(41–57)% increased Decay inflicted", { tiers: 2, levelRange: "65–79" }),
  mod("Wands", "suffix", "of the Storms", "(41–55)% increased Exposure Effect", { tiers: 2, levelRange: "45–75" }),
  mod("Wands", "suffix", "of Torment", "(19–25)% increased Curse Magnitudes", { tiers: 2, levelRange: "40–70" }),
  mod("Wands", "suffix", "of Power", "(30–50)% chance when gaining a Power Charge to gain another", { tiers: 2, levelRange: "45–75" }),
  mod("Wands", "suffix", "of Unmaking", "(60–73)% increased Critical Hit Chance for Spells", { tiers: 1, levelRange: "50" }),

  // --- Crossbows ------------------------------------------------------------
  mod("Crossbows", "prefix", "Crystalising", "Adds Cold Damage to Attacks", { tiers: 10, levelRange: "1–81" }),
  mod("Crossbows", "prefix", "Carbonising", "Adds Fire Damage to Attacks", { tiers: 9, levelRange: "1–81" }),
  mod("Crossbows", "prefix", "Flaring", "Adds Physical Damage to Attacks", { tiers: 9, levelRange: "1–75" }),
  mod("Crossbows", "prefix", "Valkyrie's", "+ to Accuracy Rating", { tiers: 9, levelRange: "8–82" }),
  mod("Crossbows", "prefix", "Vapourising", "Adds Lightning Damage to Attacks", { tiers: 9, levelRange: "8–81" }),
  mod("Crossbows", "prefix", "Dictator's", "increased Physical Damage and + to Accuracy Rating", { tiers: 8, levelRange: "8–81" }),
  mod("Crossbows", "prefix", "Merciless", "increased Physical Damage", { tiers: 8, levelRange: "1–82" }),
  mod("Crossbows", "prefix", "Devastating", "increased Elemental Damage with Attacks", { tiers: 5, levelRange: "4–81" }),
  mod("Crossbows", "prefix", "Amazon's", "+ to Accuracy Rating", { tiers: 1, levelRange: "76" }),
  mod("Crossbows", "prefix", "Blasting", "Adds Fire Damage to Attacks", { tiers: 1, levelRange: "65" }),
  mod("Crossbows", "prefix", "Humming", "Adds Lightning Damage to Attacks", { tiers: 1, levelRange: "1" }),
  mod("Crossbows", "prefix", "Infusing", "increased Elemental Damage with Attacks", { tiers: 1, levelRange: "16" }),
  mod("Crossbows", "suffix", "of Legend", "Gain Life per enemy killed", { tiers: 8, levelRange: "1–78" }),
  mod("Crossbows", "suffix", "of the Phantom", "+ to Dexterity", { tiers: 8, levelRange: "1–77" }),
  mod("Crossbows", "suffix", "of the Titan", "+ to Strength", { tiers: 8, levelRange: "1–74" }),
  mod("Crossbows", "suffix", "of Alacrity", "increased Grenade Skill Cooldown Recovery Rate", { tiers: 8, levelRange: "1–74" }),
  mod("Crossbows", "suffix", "of Destruction", "increased Critical Damage Bonus", { tiers: 6, levelRange: "4–81" }),
  mod("Crossbows", "suffix", "of Unmaking", "increased Critical Hit Chance", { tiers: 6, levelRange: "8–73" }),
  mod("Crossbows", "suffix", "of Acclaim", "increased Attack Speed", { tiers: 6, levelRange: "1–73" }),
  mod("Crossbows", "suffix", "of the Proficient", "reduced Attribute Requirements", { tiers: 5, levelRange: "1–37" }),
  mod("Crossbows", "suffix", "of Nourishment", "Gain Life per enemy hit with Attacks", { tiers: 5, levelRange: "24–60" }),
  mod("Crossbows", "suffix", "of the Desperate", "Leech Physical Attack Damage as Mana", { tiers: 4, levelRange: "8–40" }),
  mod("Crossbows", "suffix", "of the Sniper", "+ to Level of all Projectile Skills", { tiers: 4, levelRange: "21–65" }),
  mod("Crossbows", "suffix", "of the Vampire", "Leech Physical Attack Damage as Life", { tiers: 4, levelRange: "18–81" }),
  mod("Crossbows", "suffix", "of Amassing", "Grenade Skills have + to maximum number of additional uses", { tiers: 4, levelRange: "21–65" }),
  mod("Crossbows", "suffix", "of Radiance", "increased Light Radius and Accuracy Rating", { tiers: 3, levelRange: "65–81" }),
  mod("Crossbows", "suffix", "of Bombarding", "Grenade Skills fire additional Projectiles", { tiers: 3, levelRange: "8–30" }),
  mod("Crossbows", "suffix", "of Bursting", "+ to maximum number of loaded Bolts", { tiers: 2, levelRange: "72–81" }),
  mod("Crossbows", "suffix", "of Degeneration", "increased Damaging Ailment Magnitude", { tiers: 2, levelRange: "55–82" }),
  mod("Crossbows", "suffix", "of Unencumbrance", "reduced Movement Speed penalty from Skills", { tiers: 2, levelRange: "55–70" }),

  // --- One Hand Swords ------------------------------------------------------
  mod("One Hand Swords", "prefix", "Vapourising", "Adds Lightning Damage to Attacks", { tiers: 10, levelRange: "1–81" }),
  mod("One Hand Swords", "prefix", "Cremating", "Adds Fire Damage to Attacks", { tiers: 9, levelRange: "1–75" }),
  mod("One Hand Swords", "prefix", "Entombing", "Adds Cold Damage to Attacks", { tiers: 9, levelRange: "1–75" }),
  mod("One Hand Swords", "prefix", "Flaring", "Adds Physical Damage to Attacks", { tiers: 9, levelRange: "1–75" }),
  mod("One Hand Swords", "prefix", "Dictator's", "increased Physical Damage and + to Accuracy Rating", { tiers: 8, levelRange: "8–81" }),
  mod("One Hand Swords", "prefix", "Merciless", "increased Physical Damage", { tiers: 8, levelRange: "1–82" }),
  mod("One Hand Swords", "prefix", "Ranger's", "+ to Accuracy Rating", { tiers: 8, levelRange: "8–67" }),
  mod("One Hand Swords", "prefix", "Overpowering", "increased Elemental Damage with Attacks", { tiers: 5, levelRange: "4–60" }),
  mod("One Hand Swords", "prefix", "Amazon's", "+ to Accuracy Rating", { tiers: 1, levelRange: "76" }),
  mod("One Hand Swords", "prefix", "Carbonising", "Adds Fire Damage to Attacks", { tiers: 1, levelRange: "81" }),
  mod("One Hand Swords", "prefix", "Crystalising", "Adds Cold Damage to Attacks", { tiers: 1, levelRange: "81" }),
  mod("One Hand Swords", "prefix", "Devastating", "increased Elemental Damage with Attacks", { tiers: 1, levelRange: "81" }),
  mod("One Hand Swords", "suffix", "of Celebration", "increased Attack Speed", { levelRange: "78–81" }),
  mod("One Hand Swords", "suffix", "of Legend", "Gain Life per enemy killed", { levelRange: "77–81" }),
  mod("One Hand Swords", "suffix", "of the Phantom", "+ to Dexterity", { levelRange: "77–81" }),
  mod("One Hand Swords", "suffix", "of the Titan", "+ to Strength", { levelRange: "74–81" }),
  mod("One Hand Swords", "suffix", "of Destruction", "increased Critical Damage Bonus", { levelRange: "74–81" }),
  mod("One Hand Swords", "suffix", "of the Champion", "increased Stun Buildup", { levelRange: "68–73" }),
  mod("One Hand Swords", "suffix", "of Unmaking", "increased Critical Hit Chance", { levelRange: "65–74" }),
  mod("One Hand Swords", "suffix", "of the Proficient", "reduced Attribute Requirements", { levelRange: "61–73" }),
  mod("One Hand Swords", "suffix", "of Nourishment", "Gain Life per enemy hit with Attacks", { levelRange: "52–60" }),
  mod("One Hand Swords", "suffix", "of the Desperate", "Leech Physical Attack Damage as Mana", { levelRange: "40–48" }),
  mod("One Hand Swords", "suffix", "of the Vampire", "Leech Physical Attack Damage as Life", { levelRange: "42–65" }),
  mod("One Hand Swords", "suffix", "of War", "+ to Level of all Melee Skills", { levelRange: "42–65" }),
  mod("One Hand Swords", "suffix", "of Radiance", "increased Light Radius and Accuracy Rating", { levelRange: "41–81" }),
  mod("One Hand Swords", "suffix", "of Berserking", "+ to maximum Rage", { levelRange: "30–38" }),
  mod("One Hand Swords", "suffix", "of Degeneration", "increased Damaging Ailment Magnitude", { levelRange: "25–75" }),
  mod("One Hand Swords", "suffix", "of Shattering", "increased Armour Break effect", { levelRange: "25–70" }),
  mod("One Hand Swords", "suffix", "of Frenzy", "chance to gain an additional Frenzy Charge", { levelRange: "24–75" }),

  // --- Two Hand Maces ---------------------------------------------------------
  mod("Two Hand Maces", "prefix", "Crystalising", "Adds Cold Damage to Attacks", { tiers: 10, levelRange: "1–81" }),
  mod("Two Hand Maces", "prefix", "Carbonising", "Adds Fire Damage to Attacks", { tiers: 9, levelRange: "1–81" }),
  mod("Two Hand Maces", "prefix", "Flaring", "Adds Physical Damage to Attacks", { tiers: 9, levelRange: "1–75" }),
  mod("Two Hand Maces", "prefix", "Vapourising", "Adds Lightning Damage to Attacks", { tiers: 9, levelRange: "8–81" }),
  mod("Two Hand Maces", "prefix", "Dictator's", "increased Physical Damage and + to Accuracy Rating", { tiers: 8, levelRange: "8–81" }),
  mod("Two Hand Maces", "prefix", "Merciless", "increased Physical Damage", { tiers: 8, levelRange: "1–82" }),
  mod("Two Hand Maces", "prefix", "Ranger's", "+ to Accuracy Rating", { tiers: 8, levelRange: "8–67" }),
  mod("Two Hand Maces", "prefix", "Devastating", "increased Elemental Damage with Attacks", { tiers: 5, levelRange: "4–81" }),
  mod("Two Hand Maces", "prefix", "Amazon's", "+ to Accuracy Rating", { tiers: 1, levelRange: "76" }),
  mod("Two Hand Maces", "prefix", "Blasting", "Adds Fire Damage to Attacks", { tiers: 1, levelRange: "65" }),
  mod("Two Hand Maces", "prefix", "Humming", "Adds Lightning Damage to Attacks", { tiers: 1, levelRange: "1" }),
  mod("Two Hand Maces", "prefix", "Infusing", "increased Elemental Damage with Attacks", { tiers: 1, levelRange: "16" }),
  mod("Two Hand Maces", "suffix", "of Celebration", "increased Attack Speed", { levelRange: "78–81" }),
  mod("Two Hand Maces", "suffix", "of Legend", "Gain Life per enemy killed", { levelRange: "77–81" }),
  mod("Two Hand Maces", "suffix", "of the Titan", "+ to Strength", { levelRange: "77–81" }),
  mod("Two Hand Maces", "suffix", "of Destruction", "increased Critical Damage Bonus", { levelRange: "74–81" }),
  mod("Two Hand Maces", "suffix", "of the Champion (Stun)", "increased Stun Buildup", { levelRange: "68–73" }),
  mod("Two Hand Maces", "suffix", "of Unmaking", "increased Critical Hit Chance", { levelRange: "65–74" }),
  mod("Two Hand Maces", "suffix", "of the Proficient", "reduced Attribute Requirements", { levelRange: "61–73" }),
  mod("Two Hand Maces", "suffix", "of Nourishment", "Gain Life per enemy hit with Attacks"),
  mod("Two Hand Maces", "suffix", "of the Desperate", "Leech Physical Attack Damage as Mana"),
  mod("Two Hand Maces", "suffix", "of the Vampire", "Leech Physical Attack Damage as Life"),
  mod("Two Hand Maces", "suffix", "of War", "+ to Level of all Melee Skills"),
  mod("Two Hand Maces", "suffix", "of Radiance", "increased Light Radius and Accuracy Rating"),
  mod("Two Hand Maces", "suffix", "of Berserking", "+ to maximum Rage", { levelRange: "30–38" }),
  mod("Two Hand Maces", "suffix", "of Shattering", "increased Armour Break effect"),
  mod("Two Hand Maces", "suffix", "of the Champion (Glory)", "Glory gained on enemy kill"),
  mod("Two Hand Maces", "suffix", "of the Earthquake", "chance for Slam Skills to cause an Aftershock"),
  mod("Two Hand Maces", "suffix", "of Earthshattering", "chance for Slam Skills to cause an additional Fissure"),
  mod("Two Hand Maces", "suffix", "of Endurance", "chance to gain an additional Endurance Charge", { levelRange: "55" }),
  mod("Two Hand Maces", "suffix", "of Roaring", "Warcries empower an additional attack", { levelRange: "50" }),

  // --- Body Armours -----------------------------------------------------------
  mod("Body Armours", "prefix", "Prime", "+(225–250) to maximum Life", { tiers: 13, levelRange: "1–80" }),
  mod("Body Armours", "prefix", "Resplendent", "+(91–96) to maximum Energy Shield", { tiers: 11, levelRange: "1–79" }),
  mod("Body Armours", "prefix", "Fugitive", "+(262–300) to Evasion Rating", { tiers: 9, levelRange: "1–79" }),
  mod("Body Armours", "prefix", "Impervious", "+(278–310) to Armour", { tiers: 9, levelRange: "1–79" }),
  mod("Body Armours", "prefix", "Ascendant", "(101–110)% increased Armour, Evasion and Energy Shield", { tiers: 8, levelRange: "2–75" }),
  mod("Body Armours", "prefix", "Illusion's", "(101–110)% increased Evasion Rating", { tiers: 8, levelRange: "2–75" }),
  mod("Body Armours", "prefix", "Interpermeated", "(101–110)% increased Armour and Energy Shield", { tiers: 8, levelRange: "2–75" }),
  mod("Body Armours", "prefix", "Queen's", "+(57–61) to Spirit", { tiers: 8, levelRange: "16–78" }),
  mod("Body Armours", "prefix", "Victor's", "(101–110)% increased Armour and Evasion", { tiers: 8, levelRange: "2–75" }),
  mod("Body Armours", "prefix", "Godly", "+(150–170) to Armour, +(43–48) to maximum Energy Shield", { tiers: 7, levelRange: "1–75" }),
  mod("Body Armours", "prefix", "Impregnable", "(92–100)% increased Armour", { tiers: 7, levelRange: "2–65" }),
  mod("Body Armours", "prefix", "Incorporeal", "(101–110)% increased Evasion and Energy Shield", { tiers: 7, levelRange: "2–75" }),
  mod("Body Armours", "prefix", "Jagged", "(101–151) to (152–220) Physical Thorns damage", { tiers: 7, levelRange: "1–74" }),
  mod("Body Armours", "prefix", "Unfaltering", "(101–110)% increased Energy Shield", { tiers: 7, levelRange: "2–75" }),
  mod("Body Armours", "prefix", "Versatile", "+(150–170) to Armour, +(142–161) to Evasion Rating", { tiers: 7, levelRange: "1–75" }),
  mod("Body Armours", "prefix", "Antelope's", "(39–42)% increased Evasion Rating, +(71–90) to Evasion Rating", { tiers: 6, levelRange: "8–78" }),
  mod("Body Armours", "prefix", "Centurion's", "(39–42)% increased Armour and Evasion, +Armour, +Evasion Rating", { tiers: 6, levelRange: "8–78" }),
  mod("Body Armours", "prefix", "Crocodile's", "(39–42)% increased Armour, +(42–49) to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Body Armours", "prefix", "Divine", "(39–42)% increased Energy Shield, +(26–30) to maximum Energy Shield", { tiers: 6, levelRange: "8–78" }),
  mod("Body Armours", "prefix", "Grand", "(39–42)% increased Armour and Energy Shield, +Armour, +maximum Energy Shield", { tiers: 6, levelRange: "8–78" }),
  mod("Body Armours", "prefix", "Hardened", "(39–42)% increased Armour, +(76–95) to Armour", { tiers: 6, levelRange: "8–78" }),
  mod("Body Armours", "prefix", "Maestro's", "(39–42)% increased Evasion and Energy Shield, +(42–49) to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Body Armours", "prefix", "Pope's", "(39–42)% increased Energy Shield, +(42–49) to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Body Armours", "prefix", "Predator's", "(39–42)% increased Armour and Evasion, +(42–49) to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Body Armours", "prefix", "Prophet's", "(39–42)% increased Armour and Energy Shield, +(42–49) to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Body Armours", "prefix", "Stag's", "(39–42)% increased Evasion Rating, +(42–49) to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Body Armours", "prefix", "Stalker's", "(39–42)% increased Evasion and Energy Shield, +Evasion Rating, +maximum Energy Shield", { tiers: 6, levelRange: "8–78" }),
  mod("Body Armours", "prefix", "Eidolon's", "+(95–119) to Evasion Rating, +(30–36) to maximum Energy Shield", { tiers: 5, levelRange: "1–60" }),
  mod("Body Armours", "suffix", "of Ephij", "+(41–45)% to Lightning Resistance"),
  mod("Body Armours", "suffix", "of Haast", "+(41–45)% to Cold Resistance"),
  mod("Body Armours", "suffix", "of Resurgence", "(23.1–29) Life Regeneration per second"),
  mod("Body Armours", "suffix", "of the Phantom", "+(31–33) to Dexterity"),
  mod("Body Armours", "suffix", "of the Titan", "+(31–33) to Strength"),
  mod("Body Armours", "suffix", "of the Virtuoso", "+(31–33) to Intelligence"),
  mod("Body Armours", "suffix", "of Tzteosh", "+(41–45)% to Fire Resistance"),
  mod("Body Armours", "suffix", "of Bameth", "+(24–27)% to Chaos Resistance"),
  mod("Body Armours", "suffix", "of Thermokryptance", "+(44–50)% of Armour also applies to Elemental Damage"),
  mod("Body Armours", "suffix", "of Warping", "Gain Deflection Rating equal to (24–26)% of Evasion Rating"),
  mod("Body Armours", "suffix", "of Dousing", "(56–60)% reduced Ignite Duration on you"),
  mod("Body Armours", "suffix", "of Staunching", "(56–60)% reduced Duration of Bleeding on you"),
  mod("Body Armours", "suffix", "of the Antidote", "(56–60)% reduced Poison Duration on you"),
  mod("Body Armours", "suffix", "of the Proficient", "35% reduced Attribute Requirements"),
  mod("Body Armours", "suffix", "of Suffusion", "(24–27)% increased Energy Shield Recharge Rate"),
  mod("Body Armours", "suffix", "of Ardour", "(20–23)% increased Energy Shield Recharge Rate"),
  mod("Body Armours", "suffix", "of Immortality", "(29.1–33) Life Regeneration per second"),
  mod("Body Armours", "suffix", "of Recuperation", "(18.1–23) Life Regeneration per second"),
  mod("Body Armours", "suffix", "of the Phoenix", "(33.1–36) Life Regeneration per second"),

  // --- Helmets ------------------------------------------------------------
  mod("Helmets", "prefix", "Fecund", "+ to maximum Life", { tiers: 10, levelRange: "1–65" }),
  mod("Helmets", "prefix", "Mazarine", "+ to maximum Mana", { tiers: 10, levelRange: "1–65" }),
  mod("Helmets", "prefix", "Amazon's", "+ to Accuracy Rating", { tiers: 9, levelRange: "1–76" }),
  mod("Helmets", "prefix", "Ascendant", "increased Armour, Evasion and Energy Shield", { tiers: 8, levelRange: "2–75" }),
  mod("Helmets", "prefix", "Dazzling", "+ to maximum Energy Shield", { tiers: 8, levelRange: "1–60" }),
  mod("Helmets", "prefix", "Elusory", "+ to Evasion Rating", { tiers: 7, levelRange: "1–60" }),
  mod("Helmets", "prefix", "Enveloped", "+ to Armour", { tiers: 7, levelRange: "1–60" }),
  mod("Helmets", "prefix", "Impregnable", "increased Armour", { tiers: 7, levelRange: "2–65" }),
  mod("Helmets", "prefix", "Inspired", "increased Armour and Energy Shield", { tiers: 7, levelRange: "2–65" }),
  mod("Helmets", "prefix", "Legend's", "increased Armour and Evasion", { tiers: 7, levelRange: "2–65" }),
  mod("Helmets", "prefix", "Mirage's", "increased Evasion Rating", { tiers: 7, levelRange: "2–65" }),
  mod("Helmets", "prefix", "Ancestral", "increased Armour and + to maximum Mana", { tiers: 6, levelRange: "8–78" }),
  mod("Helmets", "prefix", "Angel's", "increased Energy Shield and + to maximum Mana", { tiers: 6, levelRange: "8–78" }),
  mod("Helmets", "prefix", "Cerberus'", "increased Armour and Evasion, + to maximum Mana", { tiers: 6, levelRange: "8–78" }),
  mod("Helmets", "prefix", "Crocodile's", "increased Armour and + to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Helmets", "prefix", "Falcon's", "increased Evasion and Energy Shield, + to maximum Mana", { tiers: 6, levelRange: "8–78" }),
  mod("Helmets", "prefix", "Illusory", "increased Evasion and Energy Shield", { tiers: 6, levelRange: "2–65" }),
  mod("Helmets", "prefix", "Indomitable", "increased Energy Shield", { tiers: 6, levelRange: "2–60" }),
  mod("Helmets", "prefix", "Maestro's", "increased Evasion and Energy Shield, + to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Helmets", "prefix", "Pope's", "increased Energy Shield and + to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Helmets", "prefix", "Predator's", "increased Armour and Evasion, + to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Helmets", "prefix", "Prophet's", "increased Armour and Energy Shield, + to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Helmets", "prefix", "Stag's", "increased Evasion Rating and + to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Helmets", "prefix", "Wanderer's", "increased Evasion Rating and + to maximum Mana", { tiers: 6, levelRange: "8–78" }),
  mod("Helmets", "prefix", "Whale's", "increased Armour and Energy Shield, + to maximum Mana", { tiers: 6, levelRange: "8–78" }),
  mod("Helmets", "prefix", "Sturdy", "+ to Armour and Evasion Rating", { tiers: 5, levelRange: "1–54" }),
  mod("Helmets", "prefix", "Beatified", "+ to Armour and Energy Shield", { tiers: 4, levelRange: "1–54" }),
  mod("Helmets", "prefix", "Cherub's", "+ to Evasion Rating and Energy Shield", { tiers: 4, levelRange: "1–46" }),
  mod("Helmets", "prefix", "Hoarder's", "increased Rarity of Items found", { tiers: 3, levelRange: "10–47" }),
  mod("Helmets", "suffix", "of Ephij", "+% to Lightning Resistance"),
  mod("Helmets", "suffix", "of Haast", "+% to Cold Resistance"),
  mod("Helmets", "suffix", "of the Phantom", "+ to Dexterity"),
  mod("Helmets", "suffix", "of the Titan", "+ to Strength"),
  mod("Helmets", "suffix", "of Tzteosh", "+% to Fire Resistance"),
  mod("Helmets", "suffix", "of Convalescence", "Life Regeneration per second"),
  mod("Helmets", "suffix", "of Bameth", "+% to Chaos Resistance"),
  mod("Helmets", "suffix", "of Flexure", "Gain Deflection Rating equal to a % of Evasion Rating"),
  mod("Helmets", "suffix", "of Furring", "% of Armour also applies to Elemental Damage"),
  mod("Helmets", "suffix", "of Ruin", "increased Critical Hit Chance"),
  mod("Helmets", "suffix", "of the Proficient", "reduced Attribute Requirements"),
  mod("Helmets", "suffix", "of Archaeology", "increased Rarity of Items found"),
  mod("Helmets", "suffix", "of Radiance", "increased Light Radius and Accuracy Rating"),
  mod("Helmets", "suffix", "of the Despot", "unknown secondary effect (name only partly readable in source)"),
  mod("Helmets", "suffix", "of Buffering", "increased Energy Shield Recharge Rate"),
  mod("Helmets", "suffix", "of Recuperation", "Life Regeneration per second"),

  // --- Gloves --------------------------------------------------------------
  mod("Gloves", "prefix", "Amazon's", "+(451–550) to Accuracy Rating", { tiers: 9, levelRange: "1–76" }),
  mod("Gloves", "prefix", "Athlete's", "+(140–159) to maximum Life", { tiers: 9, levelRange: "1–60" }),
  mod("Gloves", "prefix", "Chalybeous", "+(105–124) to maximum Mana", { tiers: 9, levelRange: "1–60" }),
  mod("Gloves", "prefix", "Cremating", "Adds (25–29) to (37–45) Fire Damage to Attacks", { tiers: 9, levelRange: "1–75" }),
  mod("Gloves", "prefix", "Electrocuting", "Adds (1–4) to (60–71) Lightning Damage to Attacks", { tiers: 9, levelRange: "1–75" }),
  mod("Gloves", "prefix", "Entombing", "Adds (21–24) to (32–37) Cold Damage to Attacks", { tiers: 9, levelRange: "1–75" }),
  mod("Gloves", "prefix", "Flaring", "Adds (12–19) to (22–32) Physical Damage to Attacks", { tiers: 9, levelRange: "1–75" }),
  mod("Gloves", "prefix", "Ascendant", "(101–110)% increased Armour, Evasion and Energy Shield", { tiers: 8, levelRange: "2–75" }),
  mod("Gloves", "prefix", "Blazing", "+(48–60) to maximum Energy Shield", { tiers: 7, levelRange: "1–54" }),
  mod("Gloves", "prefix", "Impregnable", "(92–100)% increased Armour", { tiers: 7, levelRange: "2–65" }),
  mod("Gloves", "prefix", "Inspired", "(92–100)% increased Armour and Energy Shield", { tiers: 7, levelRange: "2–65" }),
  mod("Gloves", "prefix", "Legend's", "(92–100)% increased Armour and Evasion", { tiers: 7, levelRange: "2–65" }),
  mod("Gloves", "prefix", "Mirage's", "(92–100)% increased Evasion Rating", { tiers: 7, levelRange: "2–65" }),
  mod("Gloves", "prefix", "Carapaced", "+(128–159) to Armour", { tiers: 6, levelRange: "1–46" }),
  mod("Gloves", "prefix", "Crocodile's", "(39–42)% increased Armour, +(42–49) to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Gloves", "prefix", "Illusory", "(92–100)% increased Evasion and Energy Shield", { tiers: 6, levelRange: "2–65" }),
  mod("Gloves", "prefix", "Indomitable", "(80–91)% increased Energy Shield", { tiers: 6, levelRange: "2–60" }),
  mod("Gloves", "prefix", "Maestro's", "(39–42)% increased Evasion and Energy Shield, +(42–49) to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Gloves", "prefix", "Phased", "+(117–146) to Evasion Rating", { tiers: 6, levelRange: "1–46" }),
  mod("Gloves", "prefix", "Pope's", "(39–42)% increased Energy Shield, +(42–49) to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Gloves", "prefix", "Predator's", "(39–42)% increased Armour and Evasion, +(42–49) to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Gloves", "prefix", "Prophet's", "(39–42)% increased Armour and Energy Shield, +(42–49) to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Gloves", "prefix", "Stag's", "(39–42)% increased Evasion Rating, +(42–49) to maximum Life", { tiers: 6, levelRange: "8–78" }),
  mod("Gloves", "prefix", "Cherub's", "+(65–78) to Evasion Rating, +(22–25) to maximum Energy Shield", { tiers: 4, levelRange: "1–46" }),
  mod("Gloves", "prefix", "Durable", "+(72–85) to Armour, +(65–78) to Evasion Rating", { tiers: 4, levelRange: "1–46" }),
  mod("Gloves", "prefix", "Hallowed", "+(72–85) to Armour, +(22–25) to maximum Energy Shield", { tiers: 3, levelRange: "1–46" }),
  mod("Gloves", "prefix", "Anointed", "+(17–46) to Armour, +(9–15) to maximum Energy Shield", { tiers: 1, levelRange: "16" }),
  mod("Gloves", "prefix", "Encased", "+(160–190) to Armour", { tiers: 1, levelRange: "54" }),
  mod("Gloves", "prefix", "Evanescent", "(68–79)% increased Evasion and Energy Shield", { tiers: 1, levelRange: "54" }),
  mod("Gloves", "prefix", "Unassailable", "(92–100)% increased Energy Shield", { tiers: 1, levelRange: "65" }),
  mod("Gloves", "prefix", "Vaporous", "+(147–176) to Evasion Rating", { tiers: 1, levelRange: "54" }),
  mod("Gloves", "suffix", "of Assimilation", "Gain (36–45) Mana per enemy killed"),
  mod("Gloves", "suffix", "of Ephij", "+(41–45)% to Lightning Resistance"),
  mod("Gloves", "suffix", "of Haast", "+(41–45)% to Cold Resistance"),
  mod("Gloves", "suffix", "of Legend", "Gain (69–84) Life per enemy killed"),
  mod("Gloves", "suffix", "of the Titan", "+(31–33) to Strength"),
  mod("Gloves", "suffix", "of the Virtuoso", "+(31–33) to Intelligence"),
  mod("Gloves", "suffix", "of Tzteosh", "+(41–45)% to Fire Resistance"),
  mod("Gloves", "suffix", "of Bameth", "+(24–27)% to Chaos Resistance"),
  mod("Gloves", "suffix", "of Flexure", "Gain Deflection Rating equal to (21–23)% of Evasion Rating"),
  mod("Gloves", "suffix", "of Furring", "+(38–43)% of Armour also applies to Elemental Damage"),
  mod("Gloves", "suffix", "of Ruin", "(30–34)% increased Critical Hit Chance"),
  mod("Gloves", "suffix", "of the Proficient", "35% reduced Attribute Requirements"),
  mod("Gloves", "suffix", "of Nourishment", "Gain 5 Life per enemy hit with Attacks"),
  mod("Gloves", "suffix", "of Renown", "(14–16)% increased Attack Speed"),
  mod("Gloves", "suffix", "of the Desperate", "Leech (8–8.9)% of Physical Attack Damage as Mana"),
  mod("Gloves", "suffix", "of the Vampire", "Leech (9–9.9)% of Physical Attack Damage as Life"),
  mod("Gloves", "suffix", "of Archaeology", "(15–18)% increased Rarity of Items found"),
  mod("Gloves", "suffix", "of Dueling", "+2 to Level of all Melee Skills"),
  mod("Gloves", "suffix", "of Buffering", "(16–19)% increased Energy Shield Recharge Rate"),

  // --- Boots --------------------------------------------------------------
  mod("Boots", "prefix", "Athlete's", "+(140–159) to maximum Life", { tiers: 9, levelRange: "1–60" }),
  mod("Boots", "prefix", "Chalybeous", "+(105–124) to maximum Mana", { tiers: 9, levelRange: "1–60" }),
  mod("Boots", "prefix", "Ascendant", "(101–110)% increased Armour, Evasion and Energy Shield", { tiers: 8, levelRange: "2–75" }),
  mod("Boots", "prefix", "Blazing", "+(48–60) to maximum Energy Shield", { tiers: 7, levelRange: "1–54" }),
  mod("Boots", "prefix", "Impregnable", "(92–100)% increased Armour", { tiers: 7, levelRange: "2–65" }),
  mod("Boots", "prefix", "Inspired", "(92–100)% increased Armour and Energy Shield", { tiers: 7, levelRange: "2–65" }),
  mod("Boots", "prefix", "Legend's", "(92–100)% increased Armour and Evasion", { tiers: 7, levelRange: "2–65" }),
  mod("Boots", "prefix", "Mirage's", "(92–100)% increased Evasion Rating", { tiers: 7, levelRange: "2–65" }),
  mod("Boots", "prefix", "Carapaced", "+(128–159) to Armour", { tiers: 6, levelRange: "1–46" }),
  mod("Boots", "prefix", "Hellion's", "35% increased Movement Speed", { tiers: 6, levelRange: "1–82" }),
  mod("Boots", "prefix", "Hummingbird's", "(39–42)% increased Evasion Rating, +(95–136) to Stun Threshold", { tiers: 6, levelRange: "10–74" }),
  mod("Boots", "prefix", "Illusory", "(92–100)% increased Evasion and Energy Shield", { tiers: 6, levelRange: "2–65" }),
  mod("Boots", "prefix", "Indomitable", "(80–91)% increased Energy Shield", { tiers: 6, levelRange: "2–60" }),
  mod("Boots", "prefix", "Mammoth's", "(39–42)% increased Armour, +(95–136) to Stun Threshold", { tiers: 6, levelRange: "10–74" }),
  mod("Boots", "prefix", "Phased", "+(117–146) to Evasion Rating", { tiers: 6, levelRange: "1–46" }),
  mod("Boots", "prefix", "Sentinel's", "(39–42)% increased Armour and Energy Shield, +(95–136) to Stun Threshold", { tiers: 6, levelRange: "10–74" }),
  mod("Boots", "prefix", "Seraphim's", "(39–42)% increased Energy Shield, +(95–136) to Stun Threshold", { tiers: 6, levelRange: "10–74" }),
  mod("Boots", "prefix", "Trickster's", "(39–42)% increased Evasion and Energy Shield, +(95–136) to Stun Threshold", { tiers: 6, levelRange: "10–74" }),
  mod("Boots", "prefix", "Warlord's", "(39–42)% increased Armour and Evasion, +(95–136) to Stun Threshold", { tiers: 6, levelRange: "10–74" }),
  mod("Boots", "prefix", "Cherub's", "+(65–78) to Evasion Rating, +(22–25) to maximum Energy Shield", { tiers: 4, levelRange: "1–46" }),
  mod("Boots", "prefix", "Durable", "+(72–85) to Armour, +(65–78) to Evasion Rating", { tiers: 4, levelRange: "1–46" }),
  mod("Boots", "prefix", "Hallowed", "+(72–85) to Armour, +(22–25) to maximum Energy Shield", { tiers: 3, levelRange: "1–46" }),
  mod("Boots", "prefix", "Anointed", "+(17–46) to Armour, +(9–15) to maximum Energy Shield", { tiers: 1, levelRange: "16" }),
  mod("Boots", "prefix", "Encased", "+(160–190) to Armour", { tiers: 1, levelRange: "54" }),
  mod("Boots", "prefix", "Evanescent", "(68–79)% increased Evasion and Energy Shield", { tiers: 1, levelRange: "54" }),
  mod("Boots", "prefix", "Unassailable", "(92–100)% increased Energy Shield", { tiers: 1, levelRange: "65" }),
  mod("Boots", "prefix", "Vaporous", "+(147–176) to Evasion Rating", { tiers: 1, levelRange: "54" }),
  mod("Boots", "suffix", "of Ephij", "+(41–45)% to Lightning Resistance"),
  mod("Boots", "suffix", "of Haast", "+(41–45)% to Cold Resistance"),
  mod("Boots", "suffix", "of the Phantom", "+(31–33) to Dexterity"),
  mod("Boots", "suffix", "of the Titan", "+(31–33) to Strength"),
  mod("Boots", "suffix", "of the Virtuoso", "+(31–33) to Intelligence"),
  mod("Boots", "suffix", "of Tzteosh", "+(41–45)% to Fire Resistance"),
  mod("Boots", "suffix", "of Convalescence", "(13.1–18) Life Regeneration per second"),
  mod("Boots", "suffix", "of Bameth", "+(24–27)% to Chaos Resistance"),
  mod("Boots", "suffix", "of Flexure", "Gain Deflection Rating equal to (21–23)% of Evasion Rating"),
  mod("Boots", "suffix", "of Furring", "+(38–43)% of Armour also applies to Elemental Damage"),
  mod("Boots", "suffix", "of Grounding", "(56–60)% reduced Shock Duration on you"),
  mod("Boots", "suffix", "of Thawing", "(56–60)% reduced Freeze Duration on you"),
  mod("Boots", "suffix", "of the Proficient", "35% reduced Attribute Requirements"),
  mod("Boots", "suffix", "of the Reversal", "(56–60)% reduced Chill Duration on you"),
  mod("Boots", "suffix", "of Archaeology", "(15–18)% increased Rarity of Items found"),
  mod("Boots", "suffix", "of Buffering", "(16–19)% increased Energy Shield Recharge Rate"),
  mod("Boots", "suffix", "of Recuperation", "(18.1–23) Life Regeneration per second"),

  // --- Amulets --------------------------------------------------------------
  mod("Amulets", "prefix", "Ultramarine", "+(180–189) to maximum Mana", { tiers: 13, levelRange: "1–82" }),
  mod("Amulets", "prefix", "Incandescent", "+(80–89) to maximum Energy Shield", { tiers: 10, levelRange: "1–80" }),
  mod("Amulets", "prefix", "Athlete's", "+(140–159) to maximum Life", { tiers: 9, levelRange: "1–60" }),
  mod("Amulets", "prefix", "Ranger's", "+(347–450) to Accuracy Rating", { tiers: 8, levelRange: "1–67" }),
  mod("Amulets", "prefix", "Impregnable", "(45–50)% increased Armour", { tiers: 7, levelRange: "2–75" }),
  mod("Amulets", "prefix", "Mirage's", "(45–50)% increased Evasion Rating", { tiers: 7, levelRange: "2–77" }),
  mod("Amulets", "prefix", "Unassailable", "(45–50)% increased maximum Energy Shield", { tiers: 7, levelRange: "2–75" }),
  mod("Amulets", "prefix", "Incanter's", "(39–45)% increased Spell Damage", { tiers: 6, levelRange: "1–75" }),
  mod("Amulets", "prefix", "Countess'", "+(47–50) to Spirit", { tiers: 5, levelRange: "16–54" }),
  mod("Amulets", "prefix", "Confident", "(7–8)% increased maximum Life", { tiers: 3, levelRange: "33–75" }),
  mod("Amulets", "prefix", "Hoarder's", "(16–19)% increased Rarity of Items found", { tiers: 3, levelRange: "10–47" }),
  mod("Amulets", "prefix", "Mnemonic", "(7–8)% increased maximum Mana", { tiers: 3, levelRange: "33–75" }),
  mod("Amulets", "suffix", "of Haast", "+(41–45)% to Cold Resistance", { tiers: 8, levelRange: "1–82" }),
  mod("Amulets", "suffix", "of Resurgence", "(23.1–29) Life Regeneration per second", { tiers: 8, levelRange: "1–82" }),
  mod("Amulets", "suffix", "of the Multiverse", "+(21–22) to all Attributes", { tiers: 8, levelRange: "1–68" }),
  mod("Amulets", "suffix", "of the Phantom", "+(31–33) to Dexterity", { tiers: 8, levelRange: "1–75" }),
  mod("Amulets", "suffix", "of the Titan", "+(31–33) to Strength", { tiers: 8, levelRange: "1–74" }),
  mod("Amulets", "suffix", "of the Virtuoso", "+(31–33) to Intelligence", { tiers: 8, levelRange: "1–74" }),
  mod("Amulets", "suffix", "of Tzteosh", "+(41–45)% to Fire Resistance", { tiers: 8, levelRange: "1–74" }),
  mod("Amulets", "suffix", "of Bameth", "+(24–27)% to Chaos Resistance", { tiers: 6, levelRange: "1–82" }),
  mod("Amulets", "suffix", "of Destruction", "(35–39)% increased Critical Damage Bonus", { tiers: 6, levelRange: "16–81" }),
  mod("Amulets", "suffix", "of Nirvana", "(60–69)% increased Mana Regeneration Rate", { tiers: 6, levelRange: "8–74" }),
  mod("Amulets", "suffix", "of Prestidigitation", "(21–24)% increased Cast Speed", { tiers: 6, levelRange: "1–79" }),
  mod("Amulets", "suffix", "of the Span", "+(17–18)% to all Elemental Resistances", { tiers: 6, levelRange: "1–66" }),
  mod("Amulets", "suffix", "of Unmaking", "(35–40)% increased Critical Hit Chance", { tiers: 6, levelRange: "12–80" }),
  mod("Amulets", "suffix", "of Zen", "(22–24)% of Damage taken Recouped as Mana", { tiers: 5, levelRange: "5–72" }),
  mod("Amulets", "suffix", "of Archaeology", "(15–18)% increased Rarity of Items found", { tiers: 5, levelRange: "31–80" }),
  mod("Amulets", "suffix", "of Fleshbinding", "(22–24)% of Damage taken Recouped as Life", { tiers: 5, levelRange: "3–75" }),
  mod("Amulets", "suffix", "of Battle", "+3 to Level of all Melee Skills", { tiers: 3, levelRange: "3–40" }),
  mod("Amulets", "suffix", "of Sabotage", "+3 to Level of all Trap Skills", { tiers: 3, levelRange: "44–79" }),
  mod("Amulets", "suffix", "of the Overseer", "+3 to Level of all Minion Skills", { tiers: 3, levelRange: "5–75" }),
  mod("Amulets", "suffix", "of the Sharpshooter", "+3 to Level of all Projectile Skills", { tiers: 3, levelRange: "5–75" }),
  mod("Amulets", "suffix", "of the Sorcerer", "+3 to Level of all Spell Skills", { tiers: 3, levelRange: "5–75" }),
  mod("Amulets", "suffix", "of Immortality", "(29.1–33) Life Regeneration per second", { tiers: 3, levelRange: "10–75" }),
  mod("Amulets", "suffix", "of Mending", "(10–12)% of Damage taken Recouped as Life", { tiers: 1, levelRange: "75" }),
  mod("Amulets", "suffix", "of Recuperation", "(18.1–23) Life Regeneration per second", { tiers: 1, levelRange: "30" }),
  mod("Amulets", "suffix", "of Suturing", "(19–21)% of Damage taken Recouped as Life", { tiers: 1, levelRange: "58" }),
  mod("Amulets", "suffix", "of the Infinite", "+(23–24) to all Attributes", { tiers: 1, levelRange: "68" }),

  // --- Rings (category-level; precise tier/level table wasn't cleanly extractable) ---
  mod("Rings", "prefix", "maximum Mana", "+ to maximum Mana"),
  mod("Rings", "prefix", "Evasion Rating", "+ to Evasion Rating"),
  mod("Rings", "prefix", "Accuracy Rating", "+ to Accuracy Rating"),
  mod("Rings", "prefix", "maximum Life", "+ to maximum Life"),
  mod("Rings", "prefix", "added Physical Damage", "Adds Physical Damage to Attacks"),
  mod("Rings", "prefix", "added Fire Damage", "Adds Fire Damage to Attacks"),
  mod("Rings", "prefix", "added Cold Damage", "Adds Cold Damage to Attacks"),
  mod("Rings", "prefix", "added Lightning Damage", "Adds Lightning Damage to Attacks"),
  mod("Rings", "prefix", "increased Cold Damage", "increased Cold Damage"),
  mod("Rings", "prefix", "increased Fire Damage", "increased Fire Damage"),
  mod("Rings", "prefix", "increased Lightning Damage", "increased Lightning Damage"),
  mod("Rings", "prefix", "increased Chaos Damage", "increased Chaos Damage"),
  mod("Rings", "prefix", "Rarity of Items found", "increased Rarity of Items found"),
  mod("Rings", "suffix", "Fire Resistance", "+% to Fire Resistance"),
  mod("Rings", "suffix", "Cold Resistance", "+% to Cold Resistance"),
  mod("Rings", "suffix", "Lightning Resistance", "+% to Lightning Resistance"),
  mod("Rings", "suffix", "all Elemental Resistances", "+% to all Elemental Resistances"),
  mod("Rings", "suffix", "Chaos Resistance", "+% to Chaos Resistance"),
  mod("Rings", "suffix", "Strength", "+ to Strength"),
  mod("Rings", "suffix", "Dexterity", "+ to Dexterity"),
  mod("Rings", "suffix", "Intelligence", "+ to Intelligence"),
  mod("Rings", "suffix", "all Attributes", "+ to all Attributes"),
  mod("Rings", "suffix", "Life Regeneration", "Life Regeneration per second"),
  mod("Rings", "suffix", "Mana Regeneration", "increased Mana Regeneration Rate"),
  mod("Rings", "suffix", "Life Leech", "Leech Physical Attack Damage as Life"),
  mod("Rings", "suffix", "Mana Leech", "Leech Physical Attack Damage as Mana"),
  mod("Rings", "suffix", "Life on Kill", "Gain Life per enemy killed"),
  mod("Rings", "suffix", "Mana on Kill", "Gain Mana per enemy killed"),
  mod("Rings", "suffix", "Cast Speed", "increased Cast Speed"),
  mod("Rings", "suffix", "Rarity of Items found (suffix)", "increased Rarity of Items found"),

  // --- Belts --------------------------------------------------------------
  mod("Belts", "prefix", "Fecund", "+(160–179) to maximum Life", { tiers: 10, levelRange: "1–65" }),
  mod("Belts", "prefix", "Chalybeous", "+(105–124) to maximum Mana", { tiers: 9, levelRange: "1–60" }),
  mod("Belts", "prefix", "Unmoving", "+(312–351) to Armour", { tiers: 9, levelRange: "1–80" }),
  mod("Belts", "prefix", "Jagged", "(101–151) to (152–220) Physical Thorns damage", { tiers: 7, levelRange: "1–74" }),
  mod("Belts", "prefix", "Regenerating", "(35–40)% increased Flask Life Recovery rate", { tiers: 5, levelRange: "1–75" }),
  mod("Belts", "prefix", "Revolutionary", "(28–33)% increased Charm Effect Duration", { tiers: 5, levelRange: "8–75" }),
  mod("Belts", "prefix", "Sylvan", "Flasks gain (0.57–0.62) charges per second", { tiers: 5, levelRange: "1–75" }),
  mod("Belts", "prefix", "Inspiring", "(35–40)% increased Flask Mana Recovery rate", { tiers: 3, levelRange: "11–63" }),
  mod("Belts", "prefix", "Affecting", "(5–10)% increased Flask Mana Recovery rate", { tiers: 1, levelRange: "5" }),
  mod("Belts", "prefix", "Enveloped", "+(226–267) to Armour", { tiers: 1, levelRange: "65" }),
  mod("Belts", "prefix", "Exciting", "(23–28)% increased Flask Mana Recovery rate", { tiers: 1, levelRange: "36" }),
  mod("Belts", "prefix", "Heartening", "(17–22)% increased Flask Mana Recovery rate", { tiers: 1, levelRange: "26" }),
  mod("Belts", "prefix", "Renewing", "(17–22)% increased Flask Life Recovery rate", { tiers: 1, levelRange: "33" }),
  mod("Belts", "suffix", "of the Gods", "+(34–36) to Strength", { tiers: 10, levelRange: "1–72" }),
  mod("Belts", "suffix", "of Ephij", "+(41–45)% to Lightning Resistance", { tiers: 9, levelRange: "1–81" }),
  mod("Belts", "suffix", "of Haast", "+(41–45)% to Cold Resistance", { tiers: 8, levelRange: "1–82" }),
  mod("Belts", "suffix", "of Resurgence", "(23.1–29) Life Regeneration per second", { tiers: 8, levelRange: "1–68" }),
  mod("Belts", "suffix", "of Tzteosh", "+(41–45)% to Fire Resistance", { tiers: 8, levelRange: "1–82" }),
  mod("Belts", "suffix", "of Abundance", "(35–40)% increased Charm Charges gained", { tiers: 8, levelRange: "1–82" }),
  mod("Belts", "suffix", "of Bameth", "+(24–27)% to Chaos Resistance", { tiers: 6, levelRange: "2–81" }),
  mod("Belts", "suffix", "of Nourishing", "(23–25)% reduced Flask Charges used", { tiers: 6, levelRange: "16–81" }),
  mod("Belts", "suffix", "of Scarcity", "(23–25)% reduced Charm Charges used", { tiers: 6, levelRange: "3–81" }),
  mod("Belts", "suffix", "of Overflowing", "(35–40)% increased Flask Charges gained", { tiers: 6, levelRange: "3–81" }),
  mod("Belts", "suffix", "of Brimming", "(29–34)% increased Flask Charges gained", { tiers: 4, levelRange: "2–81" }),
  mod("Belts", "suffix", "of Recuperation", "(18.1–23) Life Regeneration per second", { tiers: 1, levelRange: "70" }),
  mod("Belts", "suffix", "of Replenishing", "(17–22)% increased Flask Charges gained", { tiers: 1, levelRange: "58" }),

  // --- Quivers --------------------------------------------------------------
  mod("Quivers", "prefix", "Amazon's", "+(451–550) to Accuracy Rating", { tiers: 9, levelRange: "1–76" }),
  mod("Quivers", "prefix", "Flaring", "Adds (12–19) to (22–32) Physical Damage to Attacks", { tiers: 9, levelRange: "1–75" }),
  mod("Quivers", "prefix", "Blasting", "Adds (20–24) to (33–36) Fire Damage to Attacks", { tiers: 8, levelRange: "1–65" }),
  mod("Quivers", "prefix", "Discharging", "Adds (1–3) to (48–59) Lightning Damage to Attacks", { tiers: 8, levelRange: "1–65" }),
  mod("Quivers", "prefix", "Polar", "Adds (16–20) to (25–31) Cold Damage to Attacks", { tiers: 8, levelRange: "1–65" }),
  mod("Quivers", "prefix", "Impaling", "(41–45)% increased Bow Skill Damage", { tiers: 6, levelRange: "1–81" }),
  mod("Quivers", "prefix", "Nimble", "(36–40)% increased Projectile Speed", { tiers: 5, levelRange: "14–82" }),
  mod("Quivers", "suffix", "of Destruction", "(35–39)% increased Critical Damage Bonus for Attack Damage", { tiers: 6, levelRange: "74–81" }),
  mod("Quivers", "suffix", "of Siphoning", "Gain (21–27) Mana per enemy killed", { tiers: 6, levelRange: "68–74" }),
  mod("Quivers", "suffix", "of Unmaking", "(35–38)% increased Critical Hit Chance for Attacks", { tiers: 6, levelRange: "56–61" }),
  mod("Quivers", "suffix", "of Valour", "Gain (41–53) Life per enemy killed", { tiers: 6, levelRange: "65–72" }),
  mod("Quivers", "suffix", "of Penetrating", "+(24–26)% chance to Pierce a target", { tiers: 5, levelRange: "55–61" }),
  mod("Quivers", "suffix", "of Renown", "(14–16)% increased Attack Speed", { tiers: 4, levelRange: "51–77" }),
  mod("Quivers", "suffix", "of Splintering", "chance for Bow Attacks to fire an additional Projectile", { tiers: 2, levelRange: "41–60" }),
  mod("Quivers", "suffix", "of the Archer", "+1 to Level of all Projectile Skills", { tiers: 2, levelRange: "46–80" }),

  // --- Bucklers (shields) -----------------------------------------------------
  mod("Bucklers", "prefix", "Vigorous", "+ to maximum Life", { tiers: 11, levelRange: "1–70" }),
  mod("Bucklers", "prefix", "Illusion's", "increased Evasion Rating", { tiers: 8, levelRange: "2–75" }),
  mod("Bucklers", "prefix", "Lissome", "+ to Evasion Rating", { tiers: 8, levelRange: "1–75" }),
  mod("Bucklers", "prefix", "Jagged", "Physical Thorns damage", { tiers: 7, levelRange: "1–74" }),
  mod("Bucklers", "prefix", "Hummingbird's", "increased Evasion Rating, + to Stun Threshold", { tiers: 6, levelRange: "10–74" }),
  mod("Bucklers", "prefix", "Adamant", "increased Block chance", { tiers: 3, levelRange: "1–65" }),
  mod("Bucklers", "prefix", "Adroit", "+ to Evasion Rating", { tiers: 1, levelRange: "65" }),
  mod("Bucklers", "prefix", "Vaporous", "+ to Evasion Rating", { tiers: 1, levelRange: "54" }),
  mod("Bucklers", "suffix", "of Ephij", "+% to Lightning Resistance", { tiers: 10, levelRange: "1–72" }),
  mod("Bucklers", "suffix", "of Haast", "+% to Cold Resistance", { tiers: 8, levelRange: "1–82" }),
  mod("Bucklers", "suffix", "of the Phantom", "+ to Dexterity", { tiers: 8, levelRange: "1–82" }),
  mod("Bucklers", "suffix", "of Tzteosh", "+% to Fire Resistance", { tiers: 8, levelRange: "1–74" }),
  mod("Bucklers", "suffix", "of Bameth", "+% to Chaos Resistance", { tiers: 8, levelRange: "1–82" }),
  mod("Bucklers", "suffix", "of Warping", "Gain Deflection Rating equal to a % of Evasion Rating", { tiers: 6, levelRange: "16–81" }),
  mod("Bucklers", "suffix", "of the Proficient", "reduced Attribute Requirements", { tiers: 6, levelRange: "1–81" }),
  mod("Bucklers", "suffix", "of the Mammoth", "+% to maximum Cold Resistance", { tiers: 5, levelRange: "24–60" }),
  mod("Bucklers", "suffix", "of Harmony", "+% to maximum Chaos Resistance", { tiers: 3, levelRange: "68–81" }),
  mod("Bucklers", "suffix", "of the Lightning Rod", "+% to maximum Lightning Resistance", { tiers: 3, levelRange: "75–81" }),
  mod("Bucklers", "suffix", "of the Solar Storm", "+% to maximum Fire Resistance", { tiers: 3, levelRange: "68–81" }),
  mod("Bucklers", "suffix", "of the Everlasting", "+% to all maximum Elemental Resistances", { tiers: 2, levelRange: "68–81" }),
  mod("Bucklers", "suffix", "of Concord", "+% to maximum Chaos Resistance", { tiers: 2, levelRange: "68–81" }),
  mod("Bucklers", "suffix", "of Shockproofing", "+% to maximum Lightning Resistance", { tiers: 1, levelRange: "75" }),
  mod("Bucklers", "suffix", "of the Molten Core", "+% to maximum Fire Resistance", { tiers: 1, levelRange: "75" }),
];

export function searchMods(query: string, itemClass?: string): Mod[] {
  const q = query.trim().toLowerCase();
  const pool = itemClass ? MODS.filter((m) => m.itemClass === itemClass) : MODS;
  if (!q) return pool;
  return pool.filter((m) => m.name.toLowerCase().includes(q) || m.statText.toLowerCase().includes(q));
}

export function findMod(id: string): Mod | undefined {
  return MODS.find((m) => m.id === id);
}

export function modsForItemClass(itemClass: string): Mod[] {
  return MODS.filter((m) => m.itemClass === itemClass);
}

export function allItemClasses(): string[] {
  return Array.from(new Set(MODS.map((m) => m.itemClass))).sort();
}

// The highest level any mod family in the sourced database reaches. Used as
// the planner's ilvl slider ceiling for *known* data -- real PoE2 item
// levels can go higher (endgame maps drop items well above this), but this
// database simply has no tier information past it, so filtering above this
// point would be guessing, not honesty.
export const MAX_KNOWN_LEVEL = 82;

export interface LevelRange {
  min: number;
  max: number;
}

// Parses a Mod's `levelRange` ("1–82" or a single tier like "76") into
// numbers. Returns null when the source data didn't have a clean range for
// this mod (see the file header -- several suffix tables came through
// garbled) -- callers must treat null as "unknown", never as "always
// available" or "never available".
export function parseLevelRange(levelRange?: string): LevelRange | null {
  if (!levelRange) return null;
  const parts = levelRange.split("–").map((p) => parseInt(p.trim(), 10));
  if (parts.some((n) => Number.isNaN(n))) return null;
  if (parts.length === 1) return { min: parts[0], max: parts[0] };
  return { min: parts[0], max: parts[parts.length - 1] };
}

// Whether this mod's family can appear at all on an item of the given ilvl
// -- i.e. ilvl is at least the family's lowest tier's required level. This
// does NOT tell you which tier you'd land on (we only have the family's
// overall level span, not a per-tier breakdown), so the UI must present
// this as "obtainable from this ilvl", not "this exact tier at this ilvl".
// Returns null (unknown) rather than guessing when the source data had no
// usable level range.
export function isAvailableAtIlvl(mod: Mod, ilvl: number): boolean | null {
  const range = parseLevelRange(mod.levelRange);
  if (!range) return null;
  return ilvl >= range.min;
}
