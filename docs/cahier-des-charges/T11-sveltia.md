# T11 — Administration : contenus et menu

## Contenu
Tout ce qui est éditable dans Strapi, en français, avec une aide sur chaque champ. Menu proposé, du plus fréquent au plus rare :

1. **Actualités** : articles, thématiques
2. **Pages** : les pages et leurs blocs
3. **Membres** : membres, associations soutenues, catégories
4. **Atlas** (si T09 validé)
5. **Textes de rubriques** : blog, bas d'article, page membres
6. **Navigation** : menu, pied de page, bandeau
7. **Ressources** (non publiées)
8. **Réglages** : référencement, partage

Images converties en webp à l'envoi ; texte alternatif obligatoire. Brouillon possible (article non publié).

## Critères d'acceptation
- [ ] Parcours « publier un article » réalisé par la personne non développeuse sans aide
- [x] Aucun champ Strapi manquant

## Décision (14/12/2026)
Ordre du menu validé.

## Réalisé
- Menu dans l’ordre validé, une aide sur chaque champ.
- Bloc « Aperçu dans Google et les réseaux sociaux » (ex-« Référencement », toujours visible, facultatif) ajouté aux articles et aux pages de rubrique ; « Sous-rubriques » et « Page des ressources » ajoutés. Les valeurs de ces deux derniers n’étaient pas dans l’export de l’ancien site : à ressaisir si besoin (pages non publiées).
- Champs de référencement de l’ancien outil non repris (mots-clés, robots, adresse canonique, données structurées, Open Graph) : le site les produit lui-même ou les moteurs les ignorent.
- Texte alternatif obligatoire sur les images porteuses d’information (vignette et images d’article, photos des blocs) ; facultatif et laissé vide sur les images décoratives, comme le demande le RGAA.
- Descriptions des images existantes rédigées dans `scripts/migration/alt-texts.mjs` : à relire.
- Reste à faire : le parcours « publier un article » par la personne qui gérera le site, une fois le dépôt GitHub créé.
