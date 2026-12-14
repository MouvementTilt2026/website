# Site Mouvement Tilt

Site statique de https://mouvement-tilt.com : site vitrine, Atlas des pratiques inspirantes et Robust'Asso, sur un seul nom de domaine.

**Technologies** : Astro, Sveltia CMS, Tailwind CSS, hébergement GitHub Pages.

> **État au 14/12/2026** : le socle est en place, la reprise du site n'a pas commencé. Voir le [cahier des charges](docs/cahier-des-charges/README.md). La production actuelle reste l'ancien site.

## Documentation

| Document | Contenu |
|---|---|
| Ce fichier | Installer en local et en production |
| [docs/DAT.md](docs/DAT.md) | Architecture |
| [docs/DEX.md](docs/DEX.md) | Exploitation et incidents |
| [docs/cahier-des-charges/](docs/cahier-des-charges/README.md) | Ce qui reste à faire, par tickets |
| [docs/accessibilite.md](docs/accessibilite.md) | Suivi RGAA |

## Installation locale

Prérequis : Git et Docker (avec Docker Compose). Rien d'autre à installer.

```bash
git clone <adresse-du-depot> website
cd website
git config core.hooksPath .githooks
docker compose up -d dev
```

- Site : http://localhost:4321
- Administration : http://localhost:4321/admin/index.html, puis « Work with Local Repository » et choisir le dossier `website` (Chrome ou Edge). Les modifications restent sur l'ordinateur.

| Besoin | Commande |
|---|---|
| Journaux | `docker compose logs -f dev` |
| Arrêter | `docker compose down` |
| Voir le site comme en production (port 4322) | `docker compose --profile preview up preview` |
| Vérifier (lint, types, tests, build, HTML) | `docker compose run --rm dev npm run check` |
| Parcours et accessibilité | `docker compose --profile test run --rm e2e` |
| Reformater | `docker compose run --rm dev npm run format` |
| Ajouter une librairie | `docker compose run --rm dev npm install <paquet>` puis `docker compose restart dev` |

Si l'identifiant de l'utilisateur de la machine n'est pas 1000 (Linux), les fichiers créés par Docker peuvent avoir un autre propriétaire.

## Mise en production

La mise en place est détaillée dans les tickets [T02](docs/cahier-des-charges/T02-github.md) et [T19](docs/cahier-des-charges/T19-bascule.md).

1. Créer le dépôt dans l'organisation GitHub et y pousser la branche `main`.
2. *Settings → Pages → Source* : **GitHub Actions**.
3. *Settings → Secrets and variables → Actions → Variables* :

| Variable | Rôle | Exemple |
|---|---|---|
| `SITE_URL` | Adresse publique | `https://mouvement-tilt.com` |
| `BASE_PATH` | Sous-chemin, seulement sans domaine propre | `/website/` |
| `NOINDEX` | `true` sur l’adresse de recette | `false` |

4. Dans `public/admin/config.yml`, renseigner `backend.repo`.
5. *Settings → Rules* : sur `main`, interdire la réécriture d'historique et la suppression.
6. Pousser sur `main` : la CI vérifie, puis publie.

Avant la bascule du domaine, le site est consultable sur `https://<org>.github.io/website/` avec `SITE_URL=https://<org>.github.io`, `BASE_PATH=/website/` et `NOINDEX=true` : c'est l'adresse de recette. À la bascule, mettre `SITE_URL` sur le domaine et supprimer les deux autres variables.

Un seul secret, dans *Settings → Secrets and variables → Actions → Secrets* : `ES_REBOND_FONT_BASE64`, la police commerciale encodée, absente du dépôt. Sans elle, la mise en ligne échoue.

```bash
base64 -w0 src/assets/fonts/esrebondgrotesque.woff | gh secret set ES_REBOND_FONT_BASE64
```

Sur un nouveau poste, copier le fichier de la police dans `src/assets/fonts/` ; sans lui, les titres s’affichent avec une police de remplacement.

## Travailler avec Claude

Ouvrir le dépôt dans Claude Code et demander en français, par exemple : « Ajoute un article avec ce texte et cette image ». Claude suit [CLAUDE.md](CLAUDE.md) et les skills de [.claude/skills](.claude/skills).

## Migration depuis l’ancien site
Jusqu’à la bascule, le contenu peut être régénéré depuis la référence figée. La commande **écrase** `src/content/` (sauf `settings/site.json`) et `src/assets/uploads/`.

```bash
docker compose run --rm -v "$PWD/../reference:/reference:ro" dev sh -c "node scripts/migrate-strapi.mjs /reference/2026-12-14 && npx prettier --write src/content"
```

L’Atlas se réimporte à part, avec `node scripts/migrate-atlas.mjs /reference/2026-12-14` à la place du script ci-dessus. Il écrase `src/content/atlas/` et `public/atlas/`.

Les scripts (`scripts/migrate-strapi.mjs`, `scripts/migrate-atlas.mjs`, `scripts/migration/`) seront supprimés après la bascule.
