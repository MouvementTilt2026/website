# T02 — GitHub et préproduction

**Objectif** : dépôts en ligne, publication automatique, préproduction.

## Décisions (14/12/2026)
- Dépôt public.
- `develop`, branche principale, publie `staging.mouvement-tilt.com` ; `main` publie la production.

## Contenu
- Organisation GitHub au nom de Tilt, double authentification exigée.
- Dépôts `website` et `website-staging`, réglages détaillés dans le README.
- Enregistrement DNS `staging` chez Gandi.
- Alertes Dependabot et détection de secrets activées.

## Points d'attention
- Dépôt public : code, contenu et brouillons sont visibles de tous.
- La police **ES Rebond Grotesque** est commerciale : vérifier que la licence autorise sa présence dans un dépôt public.

## Critères d'acceptation
- [ ] Un push sur `develop` met à jour la préproduction, non indexée
- [ ] Une fusion sur `main` met à jour la production
- [ ] Workflows verts

## En attente
Nom de l'organisation et création des dépôts (fournis plus tard).
