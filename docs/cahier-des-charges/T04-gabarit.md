# T04 — Gabarit commun et identité graphique

## Contenu
- Bibliothèque de composants réutilisables (`components/ui`) : boutons, liens, cartes, sections, titres ; jetons Tailwind (couleurs, polices, espacements) relevés sur la référence.
- En-tête, menu (ordinateur et mobile), fil d'Ariane, pied de page, bandeau.
- Polices auto-hébergées, couleurs, illustrations SVG, favicons.
- Passage de Tailwind 3 à 4 en conservant le rendu.
- Animations (aujourd'hui Framer Motion) : même effet, coupées si le visiteur le demande.

## Critères d'acceptation
- [x] Superposition aux captures de T03 sans écart visible, aux trois largeurs (en-tête, pied de page, bandeau)
- [x] Menu utilisable au clavier
- [x] Aucun composant dupliqué ; styles en Tailwind uniquement

## Réalisé
- En-tête, menus, pied de page, bandeau animé, polices, couleurs, favicons.
- Pages provisoires (titre seul) pour les adresses du menu, remplacées par T06 à T08.
- Fil d’Ariane : le composant existait dans l’ancien code mais n’était affiché nulle part, il n’est pas repris.
- Cartes, titres de section et étiquettes : créés avec les blocs qui les utilisent (T06, T08).
- Écarts invisibles : menu utilisable au clavier, ouverture dans un nouvel onglet annoncée, animations coupées à la demande.
