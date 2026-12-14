# T09 — Atlas des pratiques

## Contenu
- `/atlas/` : thèmes clair et sombre, carte, filtres, recherche, fiches, export CSV, téléchargements (PDF, zip), liens directs `#/asso/<slug>`.
- Découpage du fichier unique : données, règles (`domain/atlas`) et composants ; polices auto-hébergées.
- Aucune valeur saisie insérée en HTML sans échappement.

## Critères d'acceptation
- [x] Mêmes filtres, mêmes résultats, même CSV
- [x] Carte et fiches utilisables au clavier et au lecteur d'écran (alternative en liste)

## Décision (14/12/2026)
Les 17 associations et 56 pratiques sont éditables dans l’administration. Les fiches PDF restent des fichiers remplacés à la main.

## Réalisé
- `/atlas/` reproduit à l’identique (captures comparées, ordinateur et mobile) ; CSV identique octet par octet à l’ancien.
- 17 associations et **54** pratiques (le ticket en annonçait 56 : le fichier actuel en contient 54).
- Adresses directes conservées ; fiches en fenêtres natives, utilisables au clavier ; la liste des associations double la carte.
- Le menu du site mène à `/atlas/` (même onglet).
- Contrastes insuffisants hérités de l’ancien : à décider, voir `docs/accessibilite.md`.
