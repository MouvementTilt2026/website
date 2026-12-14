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
- Administration : http://localhost:4321/admin/index.html, puis « Work with Local Repository » et choisir le dossier `website` (Chrome ou Edge). Les modifications restent sur l'ordinateur. Développer à partir de la branche `develop`.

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

Deux environnements, une branche chacun :

| Branche | Environnement | Adresse | Publication |
|---|---|---|---|
| `develop` (principale) | Préproduction, non indexée | https://staging.mouvement-tilt.com | à chaque push |
| `main` | Production | https://mouvement-tilt.com | pull request `develop` → `main` |

Tout changement arrive d'abord sur `develop`. Après vérification sur la préproduction, on met en production en ouvrant sur GitHub une pull request `develop` → `main`, fusionnée avec « Create a merge commit » (pas de squash).

La mise en place est détaillée dans les tickets [T02](docs/cahier-des-charges/T02-github.md) et [T19](docs/cahier-des-charges/T19-bascule.md).

GitHub Pages ne publie qu'un site par dépôt : la préproduction utilise un second dépôt public, `website-staging`, qui ne contient que le site construit.

1. Créer les dépôts `website` et `website-staging` dans l'organisation, pousser `develop` et `main`, définir `develop` comme branche par défaut.
2. Créer une clé de déploiement dédiée : `ssh-keygen -t ed25519 -N '' -f staging_key`.
   - `website-staging` → *Settings → Deploy keys* : ajouter `staging_key.pub` avec droit d'écriture.
   - `website` → *Settings → Secrets and variables → Actions* : secret `STAGING_DEPLOY_KEY` (contenu de `staging_key`), puis supprimer les deux fichiers.
3. Variables de `website` :

| Variable | Rôle | Exemple |
|---|---|---|
| `STAGING_REPOSITORY` | Dépôt de préproduction | `<org>/website-staging` |
| `AUDIT_URL` | Site audité chaque semaine, après la bascule | `https://mouvement-tilt.com` |

4. `website` → *Settings → Pages → Source* : **GitHub Actions**. *Settings → Environments → github-pages* : autoriser la branche `main`.
5. `website-staging` → *Settings → Pages* : branche `gh-pages`, domaine `staging.mouvement-tilt.com`, HTTPS forcé (après le premier déploiement).
6. Chez Gandi : `staging` CNAME `<org>.github.io.`
7. Dans `public/admin/config.yml`, renseigner `backend.repo`.
8. *Settings → Rules* : sur `develop` et `main`, interdire la réécriture d'historique et la suppression ; sur `main`, exiger une pull request.

Le seul secret est la clé de déploiement de la préproduction.

## Travailler avec Claude

Ouvrir le dépôt dans Claude Code et demander en français, par exemple : « Ajoute un article avec ce texte et cette image ». Claude suit [CLAUDE.md](CLAUDE.md) et les skills de [.claude/skills](.claude/skills).
