# T01 — Socle du dépôt

**Objectif** : un dépôt prêt pour développer avec Claude.

## Livré
- Dépôt git, branche `main`.
- Squelette Astro 7 + Sveltia, page provisoire, 404, sitemap, robots.txt, `version.json`, CSP.
- Docker Compose : `dev`, `preview`, `e2e`.
- Tests unitaires, d'intégration, parcours et axe.
- Workflows CI, mise en production, sécurité, qualité ; Dependabot.
- `CLAUDE.md`, skills, co-signature sans adresse Anthropic.
- README, DAT, DEX.
- Règles de code : clean architecture contrôlée par ESLint, anglais, composants réutilisables, Tailwind.

## Critères d'acceptation
- [x] `docker compose up -d dev` sert le site et l'administration
- [x] `npm run check` et les parcours passent en local
- [ ] Workflows verts sur GitHub (T02)
