# Site Mouvement Tilt

Site statique (Astro + Sveltia CMS), hébergé sur GitHub Pages. Reprise à l'identique de https://mouvement-tilt.com (site vitrine, Atlas, Robust'Asso).

## Interlocuteur
Souvent une personne **non développeuse** : répondre en français simple, proposer une solution plutôt qu'un choix technique, montrer le résultat en local avant de livrer.

## Règles
- Design identique à l'existant : aucune modification visuelle non demandée.
- Clean code et clean architecture (`domain` → `application` → `infrastructure` → affichage).
- Code en anglais, **sans commentaire** sauf raison non déductible du code. Textes affichés et documentation en français.
- Composants réutilisables dans `src/components/`, styles en Tailwind uniquement.
- `main` = production. Pousser seulement avec accord ; le code passe par une pull request.
- Avant de pousser, vérifier la CI : le dernier run de `main` doit être vert (sinon comprendre l'échec d'abord), et `npm run check` doit passer en local. Après le push, vérifier que la CI de la branche passe.
- Dépôt public : aucun secret.
- Ne pas déduire : pour toute question sur un outil ou une librairie (Sveltia, Astro…), chercher l'information fiable (documentation officielle, types, code source) avant d'affirmer, et citer la source.
- Documentation mise à jour avec chaque développement (skill `livrer`).
- Nouvelle librairie : dernière version stable (`npm view`), exceptions notées dans `docs/DAT.md`.
- Commits co-signés `Co-Authored-By: Claude`, sans adresse e-mail.

## Commandes (dans Docker)
```bash
docker compose up -d dev                       # http://localhost:4321  (admin : /admin/index.html)
docker compose run --rm dev npm test           # tests unitaires
docker compose run --rm dev npm run check      # tout sauf les parcours
docker compose --profile test run --rm e2e     # parcours + accessibilité
```
Après un changement de `package.json`, relancer `dev` (il refait `npm ci`).

## Où chercher
| Quoi | Où |
|---|---|
| Contenu éditable | `src/content/`, schémas dans `src/content.config.ts` |
| Pages, gabarits | `src/pages/`, `src/layouts/` |
| Composants réutilisables | `src/components/` |
| Règles métier, accès au contenu | `src/domain/`, `src/infrastructure/` |
| Administration | `public/admin/config.yml` |
| Cahier des charges | `docs/cahier-des-charges/` (lire seulement le ticket en cours) |

Pendant la reprise, hors du dépôt et en lecture seule :
- `../reference/2026-12-14/` : contenu, médias, captures et textes du site à reproduire (voir T03).
- `../CODES SOURCE/` : code des anciennes applications (`Site vitrine/1-code-source/`, `robust-asso/`, `Code Atlas/` ; l'Atlas à jour est dans la référence).

Tout champ ajouté au schéma doit l'être aussi dans `public/admin/config.yml`, et inversement.

## Économie
Lire les fichiers utiles seulement, lancer le test ciblé avant `check`, pas de sous-agents sauf demande.

## Skills
`code` (avant toute modification de code), `contenu`, `images`, `rgaa`, `seo`, `securite`, `tests`, `livrer`.
