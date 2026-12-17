// Real game-art icon paths, keyed by poe.ninja's stable currency `id`.
//
// poe.ninja's own API always returns `icon: null` for PoE2 currency (verified
// against live responses), so we resolve icons ourselves from poe2db.tw — a
// community database that mirrors the game's own item-art files and exposes
// each item's internal "NoteCode" (which is exactly poe.ninja's `id`) next to
// its "Icon" art path. Paths below were read directly off poe2db.tw's item
// pages and cross-checked against its bulk Currency listing.
//
// We hotlink to poe2db.tw's CDN rather than bundling the art ourselves: it
// keeps the site from redistributing copyrighted game assets directly, and
// CurrencyIcon already has a built-in fallback (a generated badge) if an
// image ever 404s, so a path going stale degrades gracefully instead of
// breaking the page.
//
// Not every id below is necessarily present in today's league -- that's
// fine, an unused entry is simply never looked up. Conversely, any id we
// haven't mapped yet (a brand-new currency added in a future patch, for
// instance) automatically falls back to the generated badge until someone
// adds it here.

const ICON_PATHS: Record<string, string> = {
  // Core orbs
  divine: "Art/2DItems/Currency/CurrencyModValues",
  exalted: "Art/2DItems/Currency/CurrencyAddModToRare",
  "greater-exalted-orb": "Art/2DItems/Currency/CurrencyAddModToRare",
  "perfect-exalted-orb": "Art/2DItems/Currency/CurrencyAddModToRare",
  chaos: "Art/2DItems/Currency/CurrencyRerollRare",
  "greater-chaos-orb": "Art/2DItems/Currency/CurrencyRerollRare",
  "perfect-chaos-orb": "Art/2DItems/Currency/CurrencyRerollRare",
  regal: "Art/2DItems/Currency/CurrencyUpgradeMagicToRare",
  "greater-regal-orb": "Art/2DItems/Currency/CurrencyUpgradeMagicToRare",
  "perfect-regal-orb": "Art/2DItems/Currency/CurrencyUpgradeMagicToRare",
  "regal-shard": "Art/2DItems/Currency/CurrencyUpgradeMagicToRareShard",
  alch: "Art/2DItems/Currency/CurrencyUpgradeToRare",
  vaal: "Art/2DItems/Currency/CurrencyVaal",
  annul: "Art/2DItems/Currency/AnnullOrb",
  mirror: "Art/2DItems/Currency/CurrencyDuplicate",
  "mirror-shard": "Art/2DItems/Currency/CurrencyDuplicate",
  "fracturing-orb": "Art/2DItems/Currency/FracturingOrb",
  "hinekoras-lock": "Art/2DItems/Currency/HinekorasLock",

  // Transmutation / augmentation family
  transmutation: "Art/2DItems/Currency/CurrencyUpgradeToMagic",
  "greater-orb-of-transmutation": "Art/2DItems/Currency/CurrencyUpgradeToMagic",
  "perfect-orb-of-transmutation": "Art/2DItems/Currency/CurrencyUpgradeToMagic",
  "transmutation-shard": "Art/2DItems/Currency/CurrencyUpgradeToMagicShard",
  aug: "Art/2DItems/Currency/CurrencyAddModToMagic",
  "greater-orb-of-augmentation": "Art/2DItems/Currency/CurrencyAddModToMagic",
  "perfect-orb-of-augmentation": "Art/2DItems/Currency/CurrencyAddModToMagic",

  // Chance / jeweller family
  chance: "Art/2DItems/Currency/CurrencyUpgradeToUnique",
  "chance-shard": "Art/2DItems/Currency/CurrencyUpgradeToUniqueShard",
  "lesser-jewellers-orb": "Art/2DItems/Currency/CurrencyRerollSocketNumbers01",
  "greater-jewellers-orb": "Art/2DItems/Currency/CurrencyRerollSocketNumbers02",
  "perfect-jewellers-orb": "Art/2DItems/Currency/CurrencyRerollSocketNumbers03",

  // Quality currencies
  scrap: "Art/2DItems/Currency/CurrencyArmourQuality",
  whetstone: "Art/2DItems/Currency/CurrencyWeaponQuality",
  etcher: "Art/2DItems/Currency/CurrencyWeaponMagicQuality",
  gcp: "Art/2DItems/Currency/CurrencyGemQuality",
  bauble: "Art/2DItems/Currency/CurrencyFlaskQuality",

  // Sockets
  artificers: "Art/2DItems/Currency/CurrencyAddEquipmentSocket",
  "artificers-shard": "Art/2DItems/Currency/CurrencyAddEquipmentSocketShard",
  "architects-orb": "Art/2DItems/Currency/IncursionCraftingOrbs/IncursionGreaterVaalOrb",

  // Incursion / Vaal corruption-crafting family
  "ancient-infuser": "Art/2DItems/Currency/IncursionCraftingOrbs/IncursionAncientInfusion",
  "core-destabiliser": "Art/2DItems/Currency/IncursionCraftingOrbs/IncursionCoreDestabliser",
  "crystallised-corruption": "Art/2DItems/Currency/IncursionCraftingOrbs/IncursionCrystallisedCorruption",
  "vaal-arcanists-infuser": "Art/2DItems/Currency/IncursionCraftingOrbs/VaalArcanistsEtcher",
  "vaal-armourers-infuser": "Art/2DItems/Currency/IncursionCraftingOrbs/VaakArmourersScrap",
  "vaal-blacksmiths-infuser": "Art/2DItems/Currency/IncursionCraftingOrbs/VaalBlacksmithsWhetstone",
  "vaal-cultivation-orb": "Art/2DItems/Currency/IncursionCraftingOrbs/IncursionHistoricVaalOrb",
  "vaal-siphoner": "Art/2DItems/Currency/IncursionCraftingOrbs/IncursionVaalSiphoner",
  "kopecs-orb-of-sacrifice": "Art/2DItems/Currency/IncursionCraftingOrbs/IncursionCorruptionOrb2",

  // Keys
  "cryptic-key": "Art/2DItems/Currency/StrongboxSkeletonKey",
};

const CDN_BASE = "https://cdn.poe2db.tw/image/";

export function iconUrlFor(id: string): string | null {
  const path = ICON_PATHS[id];
  if (!path) return null;
  return `${CDN_BASE}${path}.webp`;
}
