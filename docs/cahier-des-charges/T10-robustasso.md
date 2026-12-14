# T10 — Robust'Asso

## Contenu
- `/robustasso/` : évaluation, matrice des risques, plan d'action, suites, impression PDF, export Excel.
- Réorganisation en clean architecture (scores dans `domain/`), code et commentaires en anglais.
- Application React intégrée à Astro ; suppression des composants et librairies inutilisés.
- `xlsx` publié sur npm (0.18.5) est vulnérable et abandonné sur ce canal : le remplacer par une librairie maintenue, à fichier exporté équivalent.
- React, Tailwind, graphiques : versions à jour.

## Point d'attention
Les évaluations sont enregistrées dans le navigateur, **par nom de domaine**. Au changement d'adresse, les saisies faites sur `robustasso.mouvement-tilt.com` ne suivent pas. Options : prévenir les utilisateurs d'exporter avant (recommandé), ou développer un transfert automatique.

## Critères d'acceptation
- [ ] Mêmes scores et mêmes classements (tests unitaires)
- [ ] Impression A4 et export Excel équivalents

## À valider
Traitement des évaluations déjà saisies ?
