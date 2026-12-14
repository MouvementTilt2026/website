# T06 — Pages et blocs

## Contenu
- Les 4 pages et les blocs réellement utilisés (21 types : carrousel, accordéons, frise, équipe, témoignages, vidéo…).
- Blocs réordonnables ; une nouvelle page créée dans l'administration apparaît à `/<slug>`.
- `/home` redirige vers `/`.

## Critères d'acceptation
- [x] Textes, images, liens et ordre identiques à la référence
- [x] Ajouter et déplacer un bloc fonctionne sans code

## Décision (14/12/2026)
Les 21 types de blocs utilisés sont repris ; « image + texte » (`section-img-txt`) ne l’est pas.

## Réalisé
- 21 blocs dans `src/components/blocks/`, `/home` redirige vers `/`.
- Hauteur des 4 pages identique à la référence aux largeurs 390 et 1440 px.
- Vidéos chargées au clic depuis `youtube-nocookie.com`, avec les commandes du lecteur.
- Accordéons, « Tout voir » et frise utilisables au clavier ; contenu lisible sans JavaScript.
