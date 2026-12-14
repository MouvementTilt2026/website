# T17 — Tests et performance

## Critique, donc testé
| Parcours ou logique | Niveau |
|---|---|
| Scores, matrice et export Robust'Asso | Unitaire |
| Filtres, recherche, CSV de l'Atlas | Unitaire et un parcours |
| Navigation, menu mobile | Parcours |
| Actualités : filtre, pagination | Unitaire et un parcours |
| Liens, images, métadonnées | Intégration |
| Accessibilité | axe, une page par gabarit |

Pas de seuil de couverture. Objectif de durée : CI sous 5 minutes.

## Performance
Lighthouse ≥ 85 sur mobile, et pas moins bon que le site actuel.

## Réalisé
- Tests en place pour chaque ligne du tableau. La pagination des actualités est couverte en unitaire seulement : six articles publiés pour neuf par page, aucun parcours possible.
- Les parcours ne tournent que sur les pull requests, pour qu’une publication depuis `/admin` reste rapide et ne soit pas bloquée par eux.
- Lighthouse mobile en local (site actuel entre parenthèses) :

| Page | Performance | Accessibilité | Référencement |
|---|---|---|---|
| Accueil | 100 (94) | 100 (87) | 100 (92) |
| Blog | 100 (89) | 100 (87) | 100 (85) |
| Membres | 100 (100) | 100 (88) | 100 (77) |
| Article | 100 (100) | 100 (87) | 100 (85) |
| Atlas | 100 (87) | 100 (98) | 100 (91) |
| Robust’Asso | 99 (96) | 96 (90) | 100 (100) |

- Reste à faire : durée de la CI et Lighthouse sur le site publié (après T02).
