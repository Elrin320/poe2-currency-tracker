export type Locale = "fr" | "en";

export interface Dictionary {
  siteName: string;
  nav: { home: string; exchange: string; database: string; craft: string };
  home: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    topCurrencies: string;
    lastUpdate: string;
    source: string;
    ctaExchange: string;
    ctaDatabase: string;
    heroTicker: string;
  };
  exchange: {
    title: string;
    from: string;
    to: string;
    amount: string;
    swap: string;
    rate: string;
    total: string;
    copy: string;
    copied: string;
    noData: string;
    quickTo: string;
    equivalentValues: string;
  };
  database: {
    title: string;
    filterCategory: string;
    all: string;
    name: string;
    category: string;
    price: string;
    updated: string;
    search: string;
    viewHistory: string;
    equivalent: string;
  };
  history: {
    title: string;
    day: string;
    week: string;
    month: string;
    noHistory: string;
  };
  status: { live: string; stale: string; error: string };
  footer: { disclaimer: string };
  craft: {
    title: string;
    subtitle: string;
    versionNote: string;
    versionNoteLabel: string;
    ctaPlanner: string;
    ctaGuides: string;
    plannerTitle: string;
    plannerIntro: string;
    chooseBase: string;
    chooseAffixes: string;
    buildPlan: string;
    guidesTitle: string;
    guidesIntro: string;
    noStrategy: string;
    noStrategyHint: string;
    generatedPlanTitle: string;
    step: string;
    risk: { low: string; medium: string; high: string };
    alternative: string;
    estimatedCost: string;
    untrackedCurrencies: string;
    confidence: { official: string; community: string; uncertain: string };
    backToGuides: string;
    backToCraft: string;
    tier: { economic: string; balanced: string; "god-roll": string };
    targets: string;
    requirements: string;
    referenceTitle: string;
    referenceIntro: string;
    alloysTitle: string;
    fluxesTitle: string;
    acquisition: string;
    slot: string;
    convertsFrom: string;
    convertsTo: string;
    suggestionsTitle: string;
    suggestionsIntro: string;
    probability: {
      badge: string;
      basis: string;
      basisSuffix: string;
      overallLabel: string;
      overallCaveat: string;
      overallPartial: string;
      guaranteedBadge: string;
      guaranteedCaveat: string;
      rangeBasisBest: string;
      rangeBasisBestSuffix: string;
      rangeBasisWorst: string;
      rangeBasisWorstSuffix: string;
    };
    progress: {
      stepsLabel: string; // rendered as "{done} / {total} {stepsLabel}"
      reset: string;
      markDone: string;
      remainingOdds: string;
      remainingCost: string;
      allDone: string;
    };
    search: {
      chooseClass: string;
      searchLabel: string;
      searchPlaceholder: string;
      noResults: string;
      addTarget: string;
      remove: string;
      selectedTargets: string;
      customStatButton: string;
      customStatPlaceholder: string;
      customStatAdd: string;
      customStatWarning: string;
      prefixLabel: string;
      suffixLabel: string;
      relatedGuidesTitle: string;
      relatedGuidesIntro: string;
      noTargetsYet: string;
      ilvlLabel: string;
      ilvlHint: string;
      requiresIlvl: string;
      unknownLevel: string;
      ilvlWarningBanner: string;
    };
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  fr: {
    siteName: "POE 2 Currency Tracker",
    nav: {
      home: "Accueil",
      exchange: "Échange de Devises",
      database: "Base de Données",
      craft: "Assistant de Craft",
    },
    home: {
      title: "POE 2 Currency Tracker",
      subtitle:
        "Suivez en direct les prix de toutes les currencies de Path of Exile 2, convertissez-les instantanément et consultez leur évolution.",
      searchPlaceholder: "Rechercher une currency…",
      topCurrencies: "Meilleures Currencies du Moment",
      lastUpdate: "Dernière actualisation",
      source: "Source",
      ctaExchange: "Ouvrir le convertisseur",
      ctaDatabase: "Voir toutes les currencies",
      heroTicker: "Cours du moment",
    },
    exchange: {
      title: "Échange de Devises",
      from: "De",
      to: "Vers",
      amount: "Quantité",
      swap: "Inverser",
      rate: "Taux de conversion",
      total: "Valeur totale",
      copy: "Copier le taux",
      copied: "Copié !",
      noData: "Pas encore de données de prix disponibles.",
      quickTo: "Conversion rapide",
      equivalentValues: "Équivalences",
    },
    database: {
      title: "Base de Données des Currencies",
      filterCategory: "Catégorie",
      all: "Toutes",
      name: "Nom",
      category: "Catégorie",
      price: "Prix",
      updated: "Mis à jour",
      search: "Rechercher par nom…",
      viewHistory: "Voir l'historique",
      equivalent: "Équiv.",
    },
    history: {
      title: "Historique des prix",
      day: "24 heures",
      week: "7 jours",
      month: "30 jours",
      noHistory:
        "Pas encore assez de relevés pour afficher un historique. Revenez après quelques synchronisations.",
    },
    status: {
      live: "Données en direct (poe.ninja)",
      stale: "Données en cache (dernière synchro réussie)",
      error: "Erreur de connexion",
    },
    footer: {
      disclaimer:
        "Site communautaire non affilié à Grinding Gear Games. Les prix proviennent de poe.ninja et reflètent le marché d'échange officiel de Path of Exile 2.",
    },
    craft: {
      title: "Assistant de Craft",
      subtitle:
        "Un plan de craft pas-à-pas vers l'objet visé, basé sur les vraies mécaniques de Path of Exile 2 1.0 -- jamais sur des probabilités inventées.",
      versionNote:
        "Contenu vérifié contre les notes de patch officielles de la version 1.0.0 « Conquerors of Wraeclast ». Chaque mécanique affiche son niveau de confiance.",
      versionNoteLabel: "Note de vérification",
      ctaPlanner: "Ouvrir le planificateur",
      ctaGuides: "Parcourir les guides",
      plannerTitle: "Planificateur de Craft",
      plannerIntro: "Choisissez une base d'objet et les affixes visés : le planificateur propose une séquence de craft réelle, avec coût et risque.",
      chooseBase: "1. Choisir une base d'objet",
      chooseAffixes: "2. Choisir les affixes visés",
      buildPlan: "Générer le plan",
      guidesTitle: "Bibliothèque de Guides",
      guidesIntro: "Des stratégies de craft rédigées à l'avance pour des archétypes d'objets courants.",
      noStrategy: "Aucun guide ne correspond encore exactement à cette combinaison.",
      noStrategyHint: "Un plan a été généré à partir des principes de craft généraux -- voir ci-dessous.",
      generatedPlanTitle: "Plan généré",
      step: "Étape",
      risk: { low: "Risque faible", medium: "Risque moyen", high: "Risque élevé" },
      alternative: "Alternative",
      estimatedCost: "Coût estimé",
      untrackedCurrencies: "Currencies sans prix suivi pour le moment",
      confidence: {
        official: "Vérifié — notes de patch officielles",
        community: "Confirmé par plusieurs sources communautaires",
        uncertain: "Incertain — à vérifier en jeu",
      },
      backToGuides: "Retour aux guides",
      backToCraft: "Retour à l'Assistant de Craft",
      tier: { economic: "Économique", balanced: "Équilibré", "god-roll": "God Roll" },
      targets: "Affixes visés",
      requirements: "Prérequis",
      referenceTitle: "Référence des mécaniques avancées",
      referenceIntro: "Alliages et Flux : des mécaniques réelles de la 1.0, avec un niveau de confiance honnête sur chaque donnée.",
      alloysTitle: "Alliages",
      fluxesTitle: "Flux",
      acquisition: "Acquisition",
      slot: "Emplacement",
      convertsFrom: "Convertit",
      convertsTo: "en",
      suggestionsTitle: "Mécaniques alternatives à considérer",
      suggestionsIntro: "Ces options peuvent couvrir un ou plusieurs de vos affixes visés, mais leurs données exactes sont moins vérifiées que les étapes du plan ci-dessus.",
      probability: {
        badge: "estimation",
        basis: "Hypothèse simplificatrice : poids égal entre les",
        basisSuffix: "mods connus de ce type pour cette classe d'objet -- les poids réels du jeu ne sont pas vérifiés et peuvent être très différents.",
        overallLabel: "Chance de réussite estimée (du premier coup)",
        overallCaveat: "Cumul des étapes aléatoires ci-dessous sous l'hypothèse de poids égal -- ce n'est pas la probabilité réelle du jeu. Un coup raté se retente généralement (pour de la currency en plus), ce chiffre n'est donc pas « l'objet est inatteignable » mais « ça se passe comme prévu dès le premier essai ».",
        overallPartial: "Estimation partielle : certaines étapes n'ont pas pu être chiffrées et ne sont pas incluses dans ce total.",
        guaranteedBadge: "garanti",
        guaranteedCaveat: "Pas un tirage au hasard : ce type d'action verrouille le résultat voulu dès qu'elle réussit -- sous réserve que la currency nécessaire (Essence correspondante, mod déjà présent...) soit disponible.",
        rangeBasisBest: "Borne haute : si l'Augure restreint vraiment le tirage aux",
        rangeBasisBestSuffix: "mods partageant déjà un tag présent sur l'objet.",
        rangeBasisWorst: "Borne basse : sinon, le tirage se fait dans tout le pool du type, soit",
        rangeBasisWorstSuffix: "mods.",
      },
      progress: {
        stepsLabel: "étapes terminées",
        reset: "Réinitialiser la progression",
        markDone: "Marquer comme terminée",
        remainingOdds: "Chance de réussite restante (à partir d'ici)",
        remainingCost: "Currency restante estimée",
        allDone: "Toutes les étapes sont marquées comme terminées.",
      },
      search: {
        chooseClass: "1. Choisir une classe d'objet",
        searchLabel: "2. Rechercher les stats souhaitées",
        searchPlaceholder: "Rechercher un mod (ex: « vie », « résistance au feu », « vitesse d'attaque »)…",
        noResults: "Aucun mod réel ne correspond à cette recherche pour cette classe d'objet.",
        addTarget: "Ajouter",
        remove: "Retirer",
        selectedTargets: "3. Stats visées",
        customStatButton: "Je ne trouve pas ma stat — l'ajouter en texte libre",
        customStatPlaceholder: "Décrivez la stat exacte souhaitée…",
        customStatAdd: "Ajouter cette stat (non vérifiée)",
        customStatWarning: "Cette stat n'a pas été trouvée dans la base de données réelle des mods -- elle sera traitée avec un niveau de confiance « incertain » et une approche générique dans le plan généré.",
        prefixLabel: "Préfixe",
        suffixLabel: "Suffixe",
        relatedGuidesTitle: "Guides existants proches de votre recherche",
        relatedGuidesIntro: "Ces guides rédigés à l'avance couvrent des stats proches de celles que vous avez choisies -- ils sont plus fiables qu'un plan généré.",
        noTargetsYet: "Ajoutez au moins une stat visée pour générer un plan.",
        ilvlLabel: "Niveau d'objet (ilvl)",
        ilvlHint: "Détermine quels paliers d'affixes sont accessibles. Au-delà du niveau 82, notre base de données n'a pas de palier documenté -- tout y est considéré comme disponible par manque de donnée, pas par certitude.",
        requiresIlvl: "Nécessite ilvl",
        unknownLevel: "Niveau requis inconnu",
        ilvlWarningBanner: "Certaines stats choisies nécessitent un niveau d'objet supérieur à celui indiqué ci-dessus -- vérifiez le niveau de votre base avant de lancer le craft.",
      },
    },
  },
  en: {
    siteName: "POE 2 Currency Tracker",
    nav: {
      home: "Home",
      exchange: "Currency Exchange",
      database: "Database",
      craft: "Crafting Assistant",
    },
    home: {
      title: "POE 2 Currency Tracker",
      subtitle:
        "Live prices for every Path of Exile 2 currency, instant conversion, and price history at a glance.",
      searchPlaceholder: "Search a currency…",
      topCurrencies: "Top Currencies Right Now",
      lastUpdate: "Last update",
      source: "Source",
      ctaExchange: "Open the converter",
      ctaDatabase: "Browse all currencies",
      heroTicker: "Current rate",
    },
    exchange: {
      title: "Currency Exchange",
      from: "From",
      to: "To",
      amount: "Amount",
      swap: "Swap",
      rate: "Conversion rate",
      total: "Total value",
      copy: "Copy rate",
      copied: "Copied!",
      noData: "No price data available yet.",
      quickTo: "Quick convert",
      equivalentValues: "Equivalent values",
    },
    database: {
      title: "Currency Database",
      filterCategory: "Category",
      all: "All",
      name: "Name",
      category: "Category",
      price: "Price",
      updated: "Updated",
      search: "Search by name…",
      viewHistory: "View history",
      equivalent: "Equiv.",
    },
    history: {
      title: "Price history",
      day: "24 hours",
      week: "7 days",
      month: "30 days",
      noHistory: "Not enough recorded snapshots yet for a history chart. Check back after a few syncs.",
    },
    status: {
      live: "Live data (poe.ninja)",
      stale: "Cached data (last successful sync)",
      error: "Connection error",
    },
    footer: {
      disclaimer:
        "Community site, not affiliated with Grinding Gear Games. Prices come from poe.ninja and reflect Path of Exile 2's official exchange market.",
    },
    craft: {
      title: "Crafting Assistant",
      subtitle:
        "A step-by-step crafting plan toward your target item, grounded in real Path of Exile 2 1.0 mechanics -- never invented probabilities.",
      versionNote:
        "Content verified against the official 1.0.0 \"Conquerors of Wraeclast\" patch notes. Every mechanic shows its confidence level.",
      versionNoteLabel: "Verification note",
      ctaPlanner: "Open the planner",
      ctaGuides: "Browse guides",
      plannerTitle: "Crafting Planner",
      plannerIntro: "Pick an item base and your target affixes: the planner proposes a real crafting sequence, with cost and risk.",
      chooseBase: "1. Choose an item base",
      chooseAffixes: "2. Choose target affixes",
      buildPlan: "Build the plan",
      guidesTitle: "Guide Library",
      guidesIntro: "Pre-written crafting strategies for common item archetypes.",
      noStrategy: "No guide matches this exact combination yet.",
      noStrategyHint: "A plan was generated from general crafting principles -- see below.",
      generatedPlanTitle: "Generated plan",
      step: "Step",
      risk: { low: "Low risk", medium: "Medium risk", high: "High risk" },
      alternative: "Alternative",
      estimatedCost: "Estimated cost",
      untrackedCurrencies: "Currencies without tracked pricing yet",
      confidence: {
        official: "Verified — official patch notes",
        community: "Confirmed by multiple community sources",
        uncertain: "Uncertain — verify in-game",
      },
      backToGuides: "Back to guides",
      backToCraft: "Back to Crafting Assistant",
      tier: { economic: "Economic", balanced: "Balanced", "god-roll": "God Roll" },
      targets: "Target affixes",
      requirements: "Requirements",
      referenceTitle: "Advanced Mechanics Reference",
      referenceIntro: "Alloys and Fluxes: real 1.0 mechanics, each with an honest confidence level on the data.",
      alloysTitle: "Alloys",
      fluxesTitle: "Fluxes",
      acquisition: "Acquisition",
      slot: "Slot",
      convertsFrom: "Converts",
      convertsTo: "into",
      suggestionsTitle: "Alternative Mechanics to Consider",
      suggestionsIntro: "These options may cover one or more of your target affixes, but their exact data is less verified than the plan steps above.",
      probability: {
        badge: "estimate",
        basis: "Simplifying assumption: equal weight across the",
        basisSuffix: "known mods of this type for this item class -- the game's real weights aren't verified and may differ significantly.",
        overallLabel: "Estimated odds of success (first try)",
        overallCaveat: "The product of the random steps below, under the equal-weight assumption -- not the game's real probability. A missed roll can usually be retried (for more currency), so this isn't \"the item is unreachable,\" it's \"everything lands exactly as planned on the first attempt.\"",
        overallPartial: "Partial estimate: some steps couldn't be scored and aren't included in this total.",
        guaranteedBadge: "guaranteed",
        guaranteedCaveat: "Not a dice roll: this kind of action locks in the intended outcome as soon as it succeeds -- provided the currency it needs (a matching Essence, a mod already present...) is actually available.",
        rangeBasisBest: "High end: if the Omen really does restrict the roll to the",
        rangeBasisBestSuffix: "mods already sharing a tag on the item.",
        rangeBasisWorst: "Low end: if it doesn't, the roll is across the whole pool for this type, i.e.",
        rangeBasisWorstSuffix: "mods.",
      },
      progress: {
        stepsLabel: "steps done",
        reset: "Reset progress",
        markDone: "Mark as done",
        remainingOdds: "Remaining odds of success (from here)",
        remainingCost: "Estimated remaining cost",
        allDone: "Every step is marked done.",
      },
      search: {
        chooseClass: "1. Choose an item class",
        searchLabel: "2. Search for the stats you want",
        searchPlaceholder: "Search for a mod (e.g. \"life\", \"fire resistance\", \"attack speed\")…",
        noResults: "No real mod matches this search for this item class.",
        addTarget: "Add",
        remove: "Remove",
        selectedTargets: "3. Target stats",
        customStatButton: "Can't find my stat — add it as free text",
        customStatPlaceholder: "Describe the exact stat you want…",
        customStatAdd: "Add this stat (unverified)",
        customStatWarning: "This stat wasn't found in the real mod database -- it will be treated with an \"uncertain\" confidence level and a generic approach in the generated plan.",
        prefixLabel: "Prefix",
        suffixLabel: "Suffix",
        relatedGuidesTitle: "Existing guides close to your search",
        relatedGuidesIntro: "These pre-written guides cover stats close to the ones you picked -- they're more reliable than a generated plan.",
        noTargetsYet: "Add at least one target stat to generate a plan.",
        ilvlLabel: "Item level (ilvl)",
        ilvlHint: "Determines which affix tiers are reachable. Past level 82 our database has no documented tier -- everything there is treated as available for lack of data, not as a certainty.",
        requiresIlvl: "Requires ilvl",
        unknownLevel: "Required level unknown",
        ilvlWarningBanner: "Some chosen stats need a higher item level than the one set above -- double-check your base's level before crafting.",
      },
    },
  },
};
