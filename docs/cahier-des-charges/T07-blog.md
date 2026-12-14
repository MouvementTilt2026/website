# T07 — Actualités

## Contenu
- Liste, filtre par thématique, pagination par 9, article, articles liés, bandeau de bas d'article.
- Adresses identiques. Filtre et pagination sans serveur.

## Critères d'acceptation
- [x] Tous les articles publiés présents, mise en forme identique
- [x] Filtre et pagination utilisables au clavier, et les articles restent accessibles sans JavaScript

## Réalisé
- Liste, filtre `?tag=`, pagination `?page=`, article et bandeau de bas d’article. Sans JavaScript, tous les articles sont listés.
- « Articles liés » : le composant existait dans l’ancien code mais n’était affiché nulle part, il n’est pas repris.
- Deux articles débordent en largeur sur mobile (390 px), comme sur le site actuel : voir T14.
