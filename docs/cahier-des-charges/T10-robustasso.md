# T10 — Robust'Asso

## Contenu
- `/robustasso/` : évaluation, matrice des risques, plan d'action, suites, impression PDF, export Excel.
- Réorganisation en clean architecture (scores dans `domain/`), code et commentaires en anglais.
- Application React intégrée à Astro ; suppression des composants et librairies inutilisés.
- `xlsx` publié sur npm (0.18.5) est vulnérable et abandonné sur ce canal : le remplacer par une librairie maintenue, à fichier exporté équivalent.
- React, Tailwind, graphiques : versions à jour.

## Point d'attention
Les évaluations sont enregistrées dans le navigateur, **par nom de domaine**. Au changement d'adresse, les saisies faites sur `robustasso.mouvement-tilt.com` ne suivent pas. L'application exporte en Excel mais ne sait pas réimporter.

## Critères d'acceptation
- [x] Mêmes scores et mêmes classements (tests unitaires)
- [x] Impression A4 et export Excel équivalents

## Décision (14/12/2026)
Transfert automatique : la page de l’ancienne adresse lit les évaluations et les transmet à la nouvelle dans le fragment `#` de l’adresse, jamais envoyé à un serveur. La nouvelle application les valide et ne les importe que si elle n’a encore aucune saisie (ticket T19 pour la page de redirection).

## Réalisé
- `/robustasso/` porté en React 19 à jour, réorganisé en couches ; composants et librairies inutilisés supprimés.
- Comparé à l’ancienne version avec les mêmes saisies : trois fichiers Excel au contenu identique, mêmes nombres de pages A4 (21, 9, 18).
- `xlsx` remplacé par `write-excel-file`.
- Différences voulues : la page ne déborde plus sur mobile (l’ancienne coupait le contenu) ; le pied des PDF indique la nouvelle adresse.
- Transfert des saisies : reçu par la nouvelle application ; la page de l’ancienne adresse reste à faire (T19).
