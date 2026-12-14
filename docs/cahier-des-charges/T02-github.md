# T02 — GitHub et publication

**Objectif** : dépôt en ligne, publication automatique, adresse de recette avant la bascule.

## Décisions (14/12/2026)
- Dépôt public.
- Une seule branche, `main` : c'est la production. Pas de préproduction séparée.
- Recette avant la bascule sur `<org>.github.io/website/`, non indexée.

## Contenu
- Organisation GitHub au nom de Tilt, double authentification exigée.
- Dépôt `website`, réglages détaillés dans le README.
- Protection de `main` : pas de réécriture ni de suppression. L'éditeur doit pouvoir y publier depuis `/admin`.
- Alertes Dependabot et détection de secrets activées.

## Points d'attention
- Dépôt public : code, contenu et brouillons sont visibles de tous.
- La police **ES Rebond Grotesque** est commerciale : elle reste hors du dépôt, fournie par le secret `ES_REBOND_FONT_BASE64` (voir le README). La licence doit couvrir l’usage web.
- Après la bascule, une publication est directement en production : les vérifications se font en local, et la CI bloque un contenu invalide.

## Critères d'acceptation
- [ ] Un push sur `main` publie le site
- [ ] Workflows verts

## En attente
Nom de l'organisation et création du dépôt (fournis plus tard).
