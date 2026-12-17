# POE 2 Currency Tracker

Site bilingue (FR/EN) de suivi des prix des currencies de Path of Exile 2 : page
d'accueil, convertisseur en direct, base de données filtrable, et historique
de prix par currency.

*(English summary below each section.)*

## 1. Ce qui est réellement connecté, et ce qui ne l'est pas

Avant de coder quoi que ce soit, j'ai vérifié l'accès réel aux données
(section 4 et 11 de ton brief). Résumé :

- **Pas d'endpoint public GGG "prêt à l'emploi"** pour les prix du trade2.
  L'API officielle *Currency Exchange* (`service:cxapi`) existe mais est
  pensée pour OAuth 2.1 (il faut enregistrer une application auprès de GGG),
  avec des rate limits dynamiques et non documentées précisément.
- **poe.ninja** publie une API PoE2 publique (pas d'auth) qui agrège déjà ces
  données à partir du marché d'échange officiel, avec rafraîchissement
  ~horaire. C'est la source utilisée ici par défaut : `GET
  https://poe.ninja/poe2/api/economy/exchange/current/overview?league=...&type=Currency`.
  Elle n'a **aucune garantie de stabilité** officielle (ce n'est pas un
  produit, juste l'API qui fait tourner leur site), donc le code met en cache
  (SQLite + fichier JSON) et ne retape jamais le endpoint à chaque clic.
- **Aucun prix n'est inventé.** Si poe.ninja est injoignable et qu'aucun
  cache n'existe encore, l'interface affiche clairement "pas de données
  disponibles" avec la source et l'heure de dernière synchro — jamais un
  chiffre fictif.
- Passer un jour à l'API officielle OAuth de GGG est possible plus tard (le
  code est isolé dans `lib/poeninja.ts` / `lib/currency-service.ts`), mais
  cela demande que tu crées toi-même une application sur
  https://www.pathofexile.com/developer.

*(EN: No ready-made public GGG price endpoint exists for trade2 without
registering an OAuth app. poe.ninja's public PoE2 API already aggregates that
official exchange data and is what this app uses by default, with disk +
SQLite caching so it never over-polls. If poe.ninja is unreachable and no
cache exists yet, the UI says so plainly instead of showing invented
numbers.)*

## 2. Ce qui est livré dans cette passe

- Accueil, Échange de Devises (convertisseur bidirectionnel avec inversion et
  copie du taux), Base de Données (table triable/filtrable par catégorie +
  recherche), page détail par currency avec graphique d'historique.
- FR/EN sur toute l'interface, changement de langue instantané, détecté
  automatiquement au premier chargement puis mémorisé.
- Thème sombre / or / rouge sombre, responsive.
- Toutes les currencies renvoyées par poe.ninja s'affichent automatiquement
  (nouvelles currencies ajoutées par le jeu = pas de code à changer) ; seules
  le nom français, la catégorie et la description sont enrichis localement
  pour une trentaine de currencies courantes (`lib/data/currency-i18n.ts`) —
  les autres s'affichent sous leur nom anglais avec la catégorie "Other" en
  attendant d'être traduites.
- Historique : chaque appel réussi à poe.ninja enregistre un instantané en
  base SQLite. Le graphique se remplit donc progressivement à mesure que le
  site tourne (voir section 5 pour accélérer ça en prod).

**Non inclus dans cette passe** (c'est un chantier séparé, voir ton deuxième
fichier sur l'assistant de craft) : l'Assistant de Crafting complet avec
reconnaissance d'affixes par capture d'écran. Dis-moi si tu veux qu'on
l'attaque ensuite.

## 3. Lancer le site en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000. La base SQLite et le cache JSON se créent
automatiquement dans `data/` (ignoré par git) au premier appel réussi à
poe.ninja.

> Remarque : dans l'environnement où ce projet a été généré, l'accès réseau
> sortant est restreint à quelques domaines (npm, GitHub...) et
> `poe.ninja`/`fonts.googleapis.com` n'étaient pas joignables. Le site gère ça
> proprement (polices de secours, message "pas de données"), mais tu dois le
> lancer sur ta propre machine, avec un accès internet normal, pour voir les
> vrais prix en direct.

## 4. Déploiement

Le plus simple : [Vercel](https://vercel.com) (créé par la même équipe que
Next.js).

1. Pousser ce dossier sur un repo GitHub.
2. Sur vercel.com → "New Project" → importer le repo → Deploy.
3. SQLite fonctionne pour un usage perso/petit trafic, mais sur Vercel le
   système de fichiers est éphémère (le cache/historique repart de zéro à
   chaque déploiement, et peut être perdu entre les invocations serverless).
   Pour un historique durable en production, remplace `lib/db.ts` par une
   base hébergée (Vercel Postgres, Neon, Turso...) — la surface de l'API
   (`recordSnapshots`, `getHistory`, `setSyncMeta`) est volontairement petite
   pour rendre ce changement simple.

## 5. Avoir un historique de prix qui se remplit même sans visiteurs

Actuellement, un instantané est enregistré seulement quand quelqu'un charge
une page (et que le cache mémoire de 5 minutes a expiré). Pour un historique
régulier même site vide, ajoute une tâche planifiée (cron) qui appelle
`GET /api/currencies` toutes les 15–30 minutes, par exemple avec [Vercel
Cron](https://vercel.com/docs/cron-jobs) ou un simple
`curl` dans une tâche planifiée externe.

## 6. Prochaine étape naturelle : enrichir plus de currencies

`lib/data/currency-i18n.ts` ne couvre qu'une partie des currencies connues.
Ajouter une entrée pour une currency manquante suffit à lui donner un nom
français, une catégorie et une description — aucune autre modification de
code n'est nécessaire.

## 7. Stack technique

- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- SQLite (`better-sqlite3`) pour l'historique de prix et le statut de sync
- Recharts pour les graphiques
- i18n maison (FR/EN) sans dépendance externe
- Aucune clé API requise pour la configuration par défaut (poe.ninja public)
