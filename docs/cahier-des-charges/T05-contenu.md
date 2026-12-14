# T05 — Modèle de contenu et migration

## Contenu
- Un schéma par type Strapi : pages, articles, membres, associations, thématiques, catégories, ressources, menu et pied de page, textes de rubriques, métadonnées SEO.
- Script de migration depuis l'export (rejouable jusqu'à la bascule, puis supprimé).
- Images : rapatriées, converties en webp, noms lisibles ; SVG conservés.
- Texte enrichi Strapi converti en Markdown.

## Décision (14/12/2026)
Les deux articles dépubliés sont migrés **en brouillon** : éditables, absents du site et du sitemap. Le dépôt étant public, leur texte y reste lisible.

## Critères d'acceptation
- [x] Même nombre d'éléments par type qu'à la source
- [x] Aucune image manquante, aucune adresse S3 ou ImageKit restante
- [x] Le build échoue sur un contenu invalide, avec un message compréhensible

## Réalisé
4 pages, 6 articles et 2 brouillons, 17 membres, 31 associations, 13 rubriques de ressources, 178 images.

Seule correction apportée au contenu : les adresses web sans `https://` ou précédées d’une espace, qui menaient à des liens cassés.

L’export Strapi ne conserve pas l’ordre des blocs affiché en ligne : il est rétabli par `scripts/migration/page-order.mjs`, relevé sur le site. Un bloc vide, invisible en ligne, est écarté.
