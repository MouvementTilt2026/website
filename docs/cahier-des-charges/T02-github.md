# T02 — GitHub et préproduction

**Objectif** : dépôt en ligne, publication automatique, adresse de recette avant la bascule.

## Contenu
- Organisation GitHub au nom de Tilt, double authentification exigée.
- Dépôt `website`, Pages en mode GitHub Actions, variables (voir README).
- Protection de `main` : pas de réécriture ni de suppression. L'éditeur doit pouvoir y publier depuis `/admin`.
- Alertes Dependabot et détection de secrets activées.
- Préproduction non indexée (`NOINDEX=true`).

## Points d'attention
- GitHub Pages gratuit impose un **dépôt public** : code, contenu et brouillons sont visibles de tous.
- La police **ES Rebond Grotesque** est commerciale : vérifier que la licence autorise sa présence dans un dépôt public.

## À valider
1. Nom de l'organisation, et dépôt public (recommandé) ou offre payante pour un dépôt privé ?
2. Adresse de préproduction : `nouveau.mouvement-tilt.com` (recommandé, rendu identique à la production) ou `<org>.github.io/website` ?
