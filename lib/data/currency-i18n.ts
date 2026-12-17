// Local enrichment layer: proper display name (EN/FR), category and a short
// description for Path of Exile 2 currencies. This is community-standard
// terminology -- NOT price data. Prices always come live from poe.ninja
// (lib/poeninja.ts).
//
// IMPORTANT, learned from real poe.ninja responses: its `core.items`
// metadata (which should carry a human-readable `name` per currency) is
// missing for a large share of currencies -- they only have a raw, stable
// `id` such as "alch", "architects-orb", "crystallised-corruption". So this
// dictionary is keyed by that `id` (always present and stable across a
// league), not by whatever name poe.ninja may or may not supply.
//
// Coverage has two tiers:
//  1. BY_ID: hand-written entries for currencies whose official name/lore
//     we're confident about -- full English + French name.
//  2. A pattern-based fallback (humanizeId / translateTokens) for any other
//     id: it never shows the raw slug, but its French rendering is a
//     best-effort word-by-word translation, not a vetted official name.

export interface CurrencyEnrichment {
  nameEn: string;
  nameFr: string;
  category: string;
  categoryFr: string;
  descriptionEn: string;
  descriptionFr: string;
}

type PartialEntry = Pick<CurrencyEnrichment, "nameEn" | "nameFr"> &
  Partial<Pick<CurrencyEnrichment, "descriptionEn" | "descriptionFr">> & {
    category?: string;
    categoryFr?: string;
  };

function entry(e: PartialEntry): CurrencyEnrichment {
  return {
    nameEn: e.nameEn,
    nameFr: e.nameFr,
    category: e.category ?? "Basic Currency",
    categoryFr: e.categoryFr ?? "Monnaie de base",
    descriptionEn: e.descriptionEn ?? "",
    descriptionFr: e.descriptionFr ?? "",
  };
}

// Keyed by poe.ninja's stable `id` field.
const BY_ID: Record<string, CurrencyEnrichment> = {
  divine: entry({
    nameEn: "Divine Orb",
    nameFr: "Orbe Divine",
    descriptionEn: "Rerolls the numeric values of modifiers on an item.",
    descriptionFr: "Relance les valeurs numériques des modificateurs d'un objet.",
  }),
  exalted: entry({
    nameEn: "Exalted Orb",
    nameFr: "Orbe Exalté",
    descriptionEn: "Adds a new modifier to a rare item.",
    descriptionFr: "Ajoute un nouveau modificateur à un objet rare.",
  }),
  chaos: entry({
    nameEn: "Chaos Orb",
    nameFr: "Orbe Chaotique",
    descriptionEn: "Rerolls all modifiers on a rare item.",
    descriptionFr: "Relance tous les modificateurs d'un objet rare.",
  }),
  regal: entry({
    nameEn: "Regal Orb",
    nameFr: "Orbe Royale",
    descriptionEn: "Upgrades a magic item to rare, adding a new modifier.",
    descriptionFr: "Fait passer un objet magique à rare en ajoutant un nouveau modificateur.",
  }),
  vaal: entry({
    nameEn: "Vaal Orb",
    nameFr: "Orbe Vaal",
    descriptionEn: "Corrupts an item, with unpredictable results.",
    descriptionFr: "Corrompt un objet, avec des résultats imprévisibles.",
  }),
  alch: entry({
    nameEn: "Orb of Alchemy",
    nameFr: "Orbe d'Alchimie",
    descriptionEn: "Upgrades a normal item to rare.",
    descriptionFr: "Fait passer un objet normal à rare.",
  }),
  annul: entry({
    nameEn: "Orb of Annulment",
    nameFr: "Orbe d'Annulation",
    descriptionEn: "Removes a random modifier from an item.",
    descriptionFr: "Retire un modificateur aléatoire d'un objet.",
  }),
  chance: entry({
    nameEn: "Orb of Chance",
    nameFr: "Orbe de la Chance",
    descriptionEn: "Upgrades a normal item to a random rarity.",
    descriptionFr: "Fait passer un objet normal à une rareté aléatoire.",
  }),
  "chance-shard": entry({
    nameEn: "Chance Shard",
    nameFr: "Éclat de Chance",
    category: "Shards",
    categoryFr: "Éclats",
    descriptionEn: "A shard that combines into an Orb of Chance.",
    descriptionFr: "Un éclat qui se combine en Orbe de la Chance.",
  }),
  transmutation: entry({
    nameEn: "Orb of Transmutation",
    nameFr: "Orbe de Transmutation",
    descriptionEn: "Upgrades a normal item to magic.",
    descriptionFr: "Fait passer un objet normal à magique.",
  }),
  aug: entry({
    nameEn: "Orb of Augmentation",
    nameFr: "Orbe d'Augmentation",
    descriptionEn: "Adds a new modifier to a magic item.",
    descriptionFr: "Ajoute un nouveau modificateur à un objet magique.",
  }),
  scour: entry({
    nameEn: "Orb of Scouring",
    nameFr: "Orbe de Nettoyage",
    descriptionEn: "Removes all modifiers from an item.",
    descriptionFr: "Retire tous les modificateurs d'un objet.",
  }),
  scrap: entry({
    nameEn: "Armourer's Scrap",
    nameFr: "Ferraille d'Armurier",
    descriptionEn: "Improves the quality of an armour.",
    descriptionFr: "Améliore la qualité d'une armure.",
  }),
  whetstone: entry({
    nameEn: "Blacksmith's Whetstone",
    nameFr: "Pierre à Aiguiser de Forgeron",
    descriptionEn: "Improves the quality of a weapon.",
    descriptionFr: "Améliore la qualité d'une arme.",
  }),
  gcp: entry({
    nameEn: "Gemcutter's Prism",
    nameFr: "Prisme du Tailleur de Gemmes",
    descriptionEn: "Improves the quality of a skill gem.",
    descriptionFr: "Améliore la qualité d'une gemme de compétence.",
  }),
  "artificers-shard": entry({
    nameEn: "Artificer's Shard",
    nameFr: "Éclat de l'Artificier",
    category: "Shards",
    categoryFr: "Éclats",
    descriptionEn: "A shard that combines into an Artificer's Orb.",
    descriptionFr: "Un éclat qui se combine en Orbe de l'Artificier.",
  }),
  artificers: entry({
    nameEn: "Artificer's Orb",
    nameFr: "Orbe de l'Artificier",
    descriptionEn: "Used to upgrade waystones and towers.",
    descriptionFr: "Utilisée pour améliorer les pierres de voie et les tours.",
  }),
  mirror: entry({
    nameEn: "Mirror of Kalandra",
    nameFr: "Miroir de Kalandra",
    descriptionEn: "Creates a mirrored copy of an item.",
    descriptionFr: "Crée une copie miroir d'un objet.",
  }),
  "mirror-shard": entry({
    nameEn: "Mirror Shard",
    nameFr: "Éclat de Miroir",
    category: "Shards",
    categoryFr: "Éclats",
    descriptionEn: "A shard that combines into a Mirror of Kalandra.",
    descriptionFr: "Un éclat qui se combine en Miroir de Kalandra.",
  }),
  regret: entry({
    nameEn: "Orb of Regret",
    nameFr: "Orbe de Regret",
    descriptionEn: "Removes a random passive skill point allocation.",
    descriptionFr: "Retire un point de compétence passive alloué au hasard.",
  }),
  "greater-regal-orb": entry({
    nameEn: "Greater Regal Orb",
    nameFr: "Orbe Royale Supérieure",
    descriptionEn: "A higher-tier Regal Orb.",
    descriptionFr: "Une version supérieure de l'Orbe Royale.",
  }),
  "perfect-regal-orb": entry({
    nameEn: "Perfect Regal Orb",
    nameFr: "Orbe Royale Parfaite",
    descriptionEn: "The highest-tier Regal Orb.",
    descriptionFr: "La version la plus élevée de l'Orbe Royale.",
  }),
  "greater-exalted-orb": entry({
    nameEn: "Greater Exalted Orb",
    nameFr: "Orbe Exalté Supérieur",
    descriptionEn: "A higher-tier Exalted Orb.",
    descriptionFr: "Une version supérieure de l'Orbe Exalté.",
  }),
  "perfect-exalted-orb": entry({
    nameEn: "Perfect Exalted Orb",
    nameFr: "Orbe Exalté Parfait",
    descriptionEn: "The highest-tier Exalted Orb.",
    descriptionFr: "La version la plus élevée de l'Orbe Exalté.",
  }),
  "greater-chaos-orb": entry({
    nameEn: "Greater Chaos Orb",
    nameFr: "Orbe Chaotique Supérieure",
    descriptionEn: "A higher-tier Chaos Orb.",
    descriptionFr: "Une version supérieure de l'Orbe Chaotique.",
  }),
  "perfect-chaos-orb": entry({
    nameEn: "Perfect Chaos Orb",
    nameFr: "Orbe Chaotique Parfaite",
    descriptionEn: "The highest-tier Chaos Orb.",
    descriptionFr: "La version la plus élevée de l'Orbe Chaotique.",
  }),
  "greater-orb-of-augmentation": entry({
    nameEn: "Greater Orb of Augmentation",
    nameFr: "Orbe d'Augmentation Supérieure",
    descriptionEn: "A higher-tier Orb of Augmentation.",
    descriptionFr: "Une version supérieure de l'Orbe d'Augmentation.",
  }),
  "greater-orb-of-transmutation": entry({
    nameEn: "Greater Orb of Transmutation",
    nameFr: "Orbe de Transmutation Supérieure",
    descriptionEn: "A higher-tier Orb of Transmutation.",
    descriptionFr: "Une version supérieure de l'Orbe de Transmutation.",
  }),
};

// ---------------------------------------------------------------------------
// Fallback for any id not explicitly listed above: never show the raw slug,
// and translate what we reasonably can token-by-token. This is a best-effort
// rendering, not a guaranteed official name -- unmatched tokens are left in
// English and the category stays "Other" unless a clear signal (e.g.
// "shard") says otherwise.
// ---------------------------------------------------------------------------

// token -> [English, French]. Possessive agent-noun tokens (ids ending in
// "s" that represent a profession/character) are handled separately below.
// Core nouns: the thing itself. French gender noted in a comment since it
// decides which tier adjective form reads naturally.
const CORE_MAP: Record<string, [string, string]> = {
  orb: ["Orb", "Orbe"], // feminine, per GGG's own FR localization ("une Orbe")
  shard: ["Shard", "Éclat"], // masculine
  key: ["Key", "Clé"], // feminine
  lock: ["Lock", "Verrou"], // masculine
  core: ["Core", "Noyau"], // masculine
  infuser: ["Infuser", "Infuseur"], // masculine
  bauble: ["Bauble", "Babiole"], // feminine
  etcher: ["Etcher", "Graveur"], // masculine
};

// Tier/quality adjectives: [EN, FR-masculine, FR-feminine].
const TIER_MAP: Record<string, [string, string, string]> = {
  greater: ["Greater", "Supérieur", "Supérieure"],
  lesser: ["Lesser", "Mineur", "Mineure"],
  perfect: ["Perfect", "Parfait", "Parfaite"],
  ancient: ["Ancient", "Ancien", "Ancienne"],
};

// Possessive agent nouns: id token (singular, trailing "s" stripped) -> [EN
// possessive, FR "de/du/de l'" phrase].
const AGENT_MAP: Record<string, [string, string]> = {
  architects: ["Architect's", "de l'Architecte"],
  artificers: ["Artificer's", "de l'Artificier"],
  jewellers: ["Jeweller's", "du Bijoutier"],
  arcanists: ["Arcanist's", "des Arcanistes"],
  armourers: ["Armourer's", "de l'Armurier"],
  blacksmiths: ["Blacksmith's", "du Forgeron"],
  hinekoras: ["Hinekora's", "de Hinekora"],
};

// Everything else we can at least translate, appended after the core
// noun/tier/agent in whatever order it appeared (adjective-ish words).
const OTHER_MAP: Record<string, [string, string]> = {
  // French already gets "de" from a neighboring word (e.g. "de Sacrifice"),
  // so drop it there to avoid doubling up ("de de Sacrifice").
  of: ["of", ""],
  vaal: ["Vaal", "Vaal"],
  cultivation: ["Cultivation", "de Culture"],
  siphoner: ["Siphoner", "Siphon"],
  cryptic: ["Cryptic", "Cryptique"],
  destabiliser: ["Destabiliser", "Déstabilisateur"],
  destabilizer: ["Destabilizer", "Déstabilisateur"],
  crystallised: ["Crystallised", "Cristallisée"],
  crystallized: ["Crystallized", "Cristallisée"],
  corruption: ["Corruption", "de Corruption"],
  fracturing: ["Fracturing", "Fracturante"],
  sacrifice: ["Sacrifice", "de Sacrifice"],
  kopecs: ["Kopeck", "Kopeck"],
};

function titleCase(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function humanize(id: string): { nameEn: string; nameFr: string; category: string } {
  const tokens = id.split("-").filter(Boolean).map((t) => t.toLowerCase());

  let core: [string, string] | null = null;
  let coreIsFeminine = false;
  let tier: [string, string, string] | null = null;
  let agent: [string, string] | null = null;
  const enTrailers: string[] = [];
  const frTrailers: string[] = [];
  let looksLikeShard = false;
  let looksLikeOrb = false;

  for (const lower of tokens) {
    if (lower === "shard") looksLikeShard = true;
    if (lower === "orb") looksLikeOrb = true;

    if (!core && CORE_MAP[lower]) {
      core = CORE_MAP[lower];
      coreIsFeminine = lower === "orb" || lower === "key" || lower === "bauble";
      continue;
    }
    if (!tier && TIER_MAP[lower]) {
      tier = TIER_MAP[lower];
      continue;
    }
    if (!agent && AGENT_MAP[lower]) {
      agent = AGENT_MAP[lower];
      continue;
    }
    if (OTHER_MAP[lower]) {
      enTrailers.push(OTHER_MAP[lower][0]);
      frTrailers.push(OTHER_MAP[lower][1]);
      continue;
    }
    // Unknown token: keep it, just title-cased, in both languages.
    enTrailers.push(titleCase(lower));
    frTrailers.push(titleCase(lower));
  }

  // English keeps the original id's word order (tier, agent, core -- e.g.
  // "Greater Jeweller's Orb"), since that already reads naturally and
  // matches how GGG names these in English.
  const enParts = [
    tier?.[0],
    agent?.[0],
    core?.[0],
    ...enTrailers,
  ].filter((p): p is string => Boolean(p));

  // French reads noun-first: [Core] [tier, gender-matched] [de l'Agent] [...].
  const frParts = [
    core?.[1],
    tier ? (coreIsFeminine ? tier[2] : tier[1]) : undefined,
    agent?.[1],
    ...frTrailers,
  ].filter((p): p is string => Boolean(p));

  return {
    nameEn: enParts.join(" "),
    nameFr: frParts.join(" "),
    category: looksLikeShard ? "Shards" : looksLikeOrb ? "Basic Currency" : "Other",
  };
}

export function enrichCurrency(id: string, fallbackName?: string): CurrencyEnrichment {
  const known = BY_ID[id];
  if (known) return known;

  const { nameEn, nameFr, category } = humanize(id);
  return {
    // Prefer poe.ninja's own name if it supplied one and our humanizer
    // didn't recognize the id at all -- otherwise our cleaned-up version
    // (no raw hyphens) is more readable.
    nameEn: nameEn || fallbackName || id,
    nameFr,
    category,
    categoryFr: category === "Shards" ? "Éclats" : category === "Basic Currency" ? "Monnaie de base" : "Autre",
    descriptionEn: "",
    descriptionFr: "",
  };
}
