# T05 — Modèle de contenu et migration

## Contenu
- Un schéma par type Strapi : pages, articles, membres, associations, thématiques, catégories, ressources, menu et pied de page, textes de rubriques, métadonnées SEO.
- Script de migration depuis l'export (rejouable jusqu'à la bascule, puis supprimé).
- Images : rapatriées, converties en webp, noms lisibles ; SVG conservés.
- Texte enrichi Strapi converti en Markdown.

## Critères d'acceptation
- [ ] Même nombre d'éléments par type qu'à la source
- [ ] Aucune image manquante, aucune adresse S3 ou ImageKit restante
- [ ] Le build échoue sur un contenu invalide, avec un message compréhensible
