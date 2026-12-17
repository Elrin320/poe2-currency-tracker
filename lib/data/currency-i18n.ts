// Local enrichment layer: French name, category and short description for
// known Path of Exile 2 currencies. This is community-standard terminology
// (the same vocabulary GGG's own French client and the wiki use) -- NOT
// price data. Prices always come live from poe.ninja (lib/poeninja.ts).
//
// Any currency poe.ninja returns that isn't in this dictionary yet still
// shows up (under its English name, category "Other"), so new items added
// by game updates are never silently dropped -- they just lack a FR
// translation until someone adds one here.

export interface CurrencyEnrichment {
  nameFr: string;
  category: string;
  categoryFr: string;
  descriptionEn: string;
  descriptionFr: string;
}

type Dict = Record<string, CurrencyEnrichment>;

const entry = (
  nameFr: string,
  category: string,
  categoryFr: string,
  descriptionEn: string,
  descriptionFr: string
): CurrencyEnrichment => ({ nameFr, category, categoryFr, descriptionEn, descriptionFr });

// Keyed by poe.ninja's English display name, lower-cased, trimmed.
export const CURRENCY_I18N: Dict = {
  "divine orb": entry(
    "Orbe Divine",
    "Basic Currency",
    "Monnaie de base",
    "Rerolls the numeric values of modifiers on an item.",
    "Relance les valeurs numériques des modificateurs d'un objet."
  ),
  "exalted orb": entry(
    "Orbe Exalté",
    "Basic Currency",
    "Monnaie de base",
    "Adds a new modifier to a rare item.",
    "Ajoute un nouveau modificateur à un objet rare."
  ),
  "chaos orb": entry(
    "Orbe Chaotique",
    "Basic Currency",
    "Monnaie de base",
    "Rerolls all modifiers on a rare item.",
    "Relance tous les modificateurs d'un objet rare."
  ),
  "regal orb": entry(
    "Orbe Royale",
    "Basic Currency",
    "Monnaie de base",
    "Upgrades a magic item to rare, adding a new modifier.",
    "Fait passer un objet magique à rare en ajoutant un nouveau modificateur."
  ),
  "vaal orb": entry(
    "Orbe Vaal",
    "Basic Currency",
    "Monnaie de base",
    "Corrupts an item, with unpredictable results.",
    "Corrompt un objet, avec des résultats imprévisibles."
  ),
  "orb of alchemy": entry(
    "Orbe d'Alchimie",
    "Basic Currency",
    "Monnaie de base",
    "Upgrades a normal item to rare.",
    "Fait passer un objet normal à rare."
  ),
  "orb of annulment": entry(
    "Orbe d'Annulation",
    "Basic Currency",
    "Monnaie de base",
    "Removes a random modifier from an item.",
    "Retire un modificateur aléatoire d'un objet."
  ),
  "orb of chance": entry(
    "Orbe de la Chance",
    "Basic Currency",
    "Monnaie de base",
    "Upgrades a normal item to a random rarity.",
    "Fait passer un objet normal à une rareté aléatoire."
  ),
  "orb of transmutation": entry(
    "Orbe de Transmutation",
    "Basic Currency",
    "Monnaie de base",
    "Upgrades a normal item to magic.",
    "Fait passer un objet normal à magique."
  ),
  "orb of augmentation": entry(
    "Orbe d'Augmentation",
    "Basic Currency",
    "Monnaie de base",
    "Adds a new modifier to a magic item.",
    "Ajoute un nouveau modificateur à un objet magique."
  ),
  "orb of scouring": entry(
    "Orbe de Nettoyage",
    "Basic Currency",
    "Monnaie de base",
    "Removes all modifiers from an item.",
    "Retire tous les modificateurs d'un objet."
  ),
  "armourer's scrap": entry(
    "Ferraille d'Armurier",
    "Basic Currency",
    "Monnaie de base",
    "Improves the quality of an armour.",
    "Améliore la qualité d'une armure."
  ),
  "blacksmith's whetstone": entry(
    "Pierre à Aiguiser de Forgeron",
    "Basic Currency",
    "Monnaie de base",
    "Improves the quality of a weapon.",
    "Améliore la qualité d'une arme."
  ),
  "gemcutter's prism": entry(
    "Prisme du Tailleur de Gemmes",
    "Basic Currency",
    "Monnaie de base",
    "Improves the quality of a skill gem.",
    "Améliore la qualité d'une gemme de compétence."
  ),
  "artificer's shard": entry(
    "Éclat de l'Artificier",
    "Shards",
    "Éclats",
    "A shard that combines into an Artificer's Orb.",
    "Un éclat qui se combine en Orbe de l'Artificier."
  ),
  "artificer's orb": entry(
    "Orbe de l'Artificier",
    "Basic Currency",
    "Monnaie de base",
    "Used to upgrade waystones and towers.",
    "Utilisée pour améliorer les pierres de voie et les tours."
  ),
  "mirror of kalandra": entry(
    "Miroir de Kalandra",
    "Basic Currency",
    "Monnaie de base",
    "Creates a mirrored copy of an item.",
    "Crée une copie miroir d'un objet."
  ),
  "mirror shard": entry(
    "Éclat de Miroir",
    "Shards",
    "Éclats",
    "A shard that combines into a Mirror of Kalandra.",
    "Un éclat qui se combine en Miroir de Kalandra."
  ),
  "orb of regret": entry(
    "Orbe de Regret",
    "Basic Currency",
    "Monnaie de base",
    "Removes a random passive skill point allocation.",
    "Retire un point de compétence passive alloué au hasard."
  ),
  "greater orb of alchemy": entry(
    "Orbe d'Alchimie Supérieure",
    "Basic Currency",
    "Monnaie de base",
    "A higher-tier Orb of Alchemy.",
    "Une version supérieure de l'Orbe d'Alchimie."
  ),
  "perfect orb of alchemy": entry(
    "Orbe d'Alchimie Parfaite",
    "Basic Currency",
    "Monnaie de base",
    "The highest-tier Orb of Alchemy.",
    "La version la plus élevée de l'Orbe d'Alchimie."
  ),
  "greater orb of annulment": entry(
    "Orbe d'Annulation Supérieure",
    "Basic Currency",
    "Monnaie de base",
    "A higher-tier Orb of Annulment.",
    "Une version supérieure de l'Orbe d'Annulation."
  ),
  "perfect orb of annulment": entry(
    "Orbe d'Annulation Parfaite",
    "Basic Currency",
    "Monnaie de base",
    "The highest-tier Orb of Annulment.",
    "La version la plus élevée de l'Orbe d'Annulation."
  ),
  "greater exalted orb": entry(
    "Orbe Exalté Supérieur",
    "Basic Currency",
    "Monnaie de base",
    "A higher-tier Exalted Orb.",
    "Une version supérieure de l'Orbe Exalté."
  ),
  "perfect exalted orb": entry(
    "Orbe Exalté Parfait",
    "Basic Currency",
    "Monnaie de base",
    "The highest-tier Exalted Orb.",
    "La version la plus élevée de l'Orbe Exalté."
  ),
  "orb of binding": entry(
    "Orbe de Liaison",
    "Basic Currency",
    "Monnaie de base",
    "Used in rune-crafting mechanics.",
    "Utilisée dans les mécaniques de runes."
  ),
  "orb of horizons": entry(
    "Orbe des Horizons",
    "Basic Currency",
    "Monnaie de base",
    "Rerolls a waystone's layout.",
    "Relance la disposition d'une pierre de voie."
  ),
  "orb of unmaking": entry(
    "Orbe de Défaçon",
    "Basic Currency",
    "Monnaie de base",
    "Removes a rune or soul core from an item.",
    "Retire une rune ou un noyau d'âme d'un objet."
  ),
  "tempering orb": entry(
    "Orbe de Trempe",
    "Basic Currency",
    "Monnaie de base",
    "Locks a random modifier on an item.",
    "Verrouille un modificateur aléatoire sur un objet."
  ),
  "orb of fusion": entry(
    "Orbe de Fusion",
    "Basic Currency",
    "Monnaie de base",
    "Rerolls the sockets on an item.",
    "Relance les emplacements d'un objet."
  ),
  "orb of soul fragments": entry(
    "Orbe de Fragments d'Âme",
    "Basic Currency",
    "Monnaie de base",
    "A fragment used in endgame rituals.",
    "Un fragment utilisé dans les rituels de fin de jeu."
  ),
};

export function enrichCurrency(englishName: string): CurrencyEnrichment {
  const key = englishName.trim().toLowerCase();
  return (
    CURRENCY_I18N[key] ?? {
      nameFr: englishName, // no translation yet: fall back to the English/original name
      category: "Other",
      categoryFr: "Autre",
      descriptionEn: "",
      descriptionFr: "",
    }
  );
}
