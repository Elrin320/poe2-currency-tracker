export type Locale = "fr" | "en";

export interface Dictionary {
  siteName: string;
  nav: { home: string; exchange: string; database: string };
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
}

export const dictionaries: Record<Locale, Dictionary> = {
  fr: {
    siteName: "POE 2 Currency Tracker",
    nav: {
      home: "Accueil",
      exchange: "Échange de Devises",
      database: "Base de Données",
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
  },
  en: {
    siteName: "POE 2 Currency Tracker",
    nav: {
      home: "Home",
      exchange: "Currency Exchange",
      database: "Database",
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
  },
};
