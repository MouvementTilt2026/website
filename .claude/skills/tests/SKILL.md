---
name: tests
description: Stratégie de tests du projet - quoi tester, à quel niveau, et comment lancer le minimum utile. À lire avant d'écrire ou de lancer des tests.
---

# Tester juste

Pas d'objectif de couverture. Tester ce qui casserait sans qu'on le voie.

| Niveau | Dossier | Pour quoi |
|---|---|---|
| Unitaire | `tests/unit` | Logique pure : calculs et matrice Robust'Asso, filtres et export Atlas, pagination, SEO |
| Intégration | `tests/integration` | Règles valables pour toutes les pages construites (SEO, liens, images) |
| Parcours | `tests/e2e` | Quelques parcours critiques, et axe sur une page par gabarit |

Ne pas tester : rendu d'un composant sans logique, textes du contenu, bibliothèques tierces.

## Lancer le moins possible
1. Pendant le travail : `npm test -- chemin/du/test` (quelques secondes).
2. Avant de livrer, une fois : `npm run check`.
3. Parcours : seulement si l'interaction a changé, et ciblés : `npm run test:e2e -- -g "nom" --project=desktop`.
4. La CI lance tout : ne pas rejouer la suite complète « par sécurité ».

Les commandes se lancent dans Docker : `docker compose run --rm dev <commande>` (parcours : `docker compose --profile test run --rm e2e npx playwright test …`, après un build).

Un bug corrigé reçoit un test qui l'aurait attrapé, au niveau le plus bas possible.
