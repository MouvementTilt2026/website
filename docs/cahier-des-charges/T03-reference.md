# T03 — Figer la référence

**Objectif** : disposer d'une copie datée de ce qui doit être reproduit.

## Constats (14/12/2026)
- L'export Strapi du 10/10 est **périmé** : 7 articles dans l'export, 6 en ligne, dont `coalitions-philanthropiques` absent de l'export.
- L'Atlas en ligne est **plus récent** que la source livrée (liens directs vers les fiches, bouton « Copier le lien »).
- Les PDF et le zip de l'Atlas ne sont pas dans la source, mais sont téléchargeables en ligne.
- Robust'Asso en ligne : à comparer à la source.

## Décisions (14/12/2026)
Les modifications de contenu sont gelées jusqu'à la bascule.

## Réalisé
Dossier `reference/2026-12-14/`, **à côté du dépôt** (non versionné, 74 Mo : à sauvegarder).

| Sous-dossier | Contenu |
|---|---|
| `content/`, `media/` | Export Strapi du contenu publié, 176 médias |
| `atlas/` | Page, logos, 17 fiches PDF, 5 documents |
| `robustasso/` | Application construite telle qu'en ligne |
| `screenshots/` | 31 pages en 390, 768 et 1440 px |
| `site/` | Sitemap, robots.txt, et par page : titre, description, texte, liens, images |

Deux articles dépubliés (appels à manifestation d’intérêt 2026) sont repris de l’export du 10/10 dans `content/posts-drafts.json`.

Volumes : 4 pages, 6 articles, 17 membres, 31 associations, 13 ressources.

Le contenu des pages est complet (identique aux profondeurs 10 et 12). Dans le menu, seules les pages liées, recopiées en boucle par Strapi, sont tronquées : la migration ne garde que leur adresse.

## Constats pour les tickets suivants
- Sans description : `/les-membres`, `/nous-decouvrir`, `/se-mettre-en-mouvement`, `/accompagnement-tilt`, Atlas (T15).
- `/nous-decouvrir` n'a pas de `h1` ; l'Atlas en a deux, Robust'Asso trois (T14).
- Images sans texte alternatif sur presque toutes les pages, à trier entre décoratives et informatives (T14).
- L'Atlas a un thème clair et un thème sombre (T09).

## Reste à faire
Captures des états ouverts (menu mobile, accordéons, fiches Atlas, onglets Robust'Asso), au début de T04, T09 et T10.

## Critères d'acceptation
- [x] Liste des pages et des écarts validée (31 pages ; `/home` redirigé)
- [x] Captures archivées hors du site publié
