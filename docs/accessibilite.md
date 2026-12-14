# Accessibilité : écarts liés au design

Le design est repris à l'identique. Les points ci-dessous demandent de le modifier : **rien n'est changé sans votre accord**. Les corrections sans effet visuel sont faites directement.

| N° | Où | Constat (contraste : minimum demandé 4,5) | Proposition | Décision |
|---|---|---|---|---|
| 1 | Atlas, thème clair, vue « Pratiques » : « voir plus » et « Voir l'association » | vert kaki `#9db280` sur blanc : 2,3 | texte en `#5a736b` (déjà utilisé sur ce thème) | à prendre |
| 2 | Atlas, « Ressources » : ligne « Communiqué de presse — Bientôt disponible » | ligne estompée : 3,96 en thème sombre, 2,84 en thème clair | ne plus estomper la ligne, garder la mention « Bientôt disponible » | à prendre |
| 3 | Atlas, thème clair, en-tête d'une fiche : phrase d'accroche | gris vert estompé : 3,49 | retirer l'estompage sur ce thème | à prendre |
| 4 | Robust’Asso : textes gris clair (libellés, notes, menu latéral) | contraste insuffisant à plusieurs endroits | foncer d’un cran les gris et les textes blancs estompés du menu | à prendre |
| 5 | Deux articles, sur mobile | les liens « sans retour à la ligne » font déborder la page | autoriser le retour à la ligne dans les articles | à prendre |
| 6 | Atlas, écrans de 320 pixels | léger débordement horizontal (onglets, étiquettes) | autoriser le retour à la ligne sur ces éléments | à prendre |
| 7 | Menu sur ordinateur | un sous-menu ouvert au survol de la souris ne se ferme pas avec Échap | le fermer avec Échap (change le comportement) | à prendre |
| 8 | Tout le site | ni plan du site ni recherche (le RGAA demande deux moyens de navigation) | ajouter une page « Plan du site » liée en pied de page | à prendre |

Les tests automatiques de l'Atlas et de Robust’Asso ignorent la règle de contraste tant que ces décisions ne sont pas prises.

## Audit interne (décembre 2026)

Sur chaque type de page : axe (toutes règles), parcours au clavier, largeur de 320 pixels, niveaux de titres, animations avec « réduire les animations ». **Non fait** : audit des 106 critères du RGAA, essais avec un lecteur d’écran, zoom à 200 % et espacement du texte vérifiés à la main. La page `/accessibilite` annonce donc « non conforme ».

Corrigé sans effet visuel : niveaux de titres des articles, position du clavier entre les étapes de Robust’Asso, touche Échap sur son menu mobile.

## Documents PDF (diagnostic)

Sur les 21 documents de l’Atlas, seule la synthèse de l’enquête est balisée et déclare sa langue. Les 20 autres (fiches, rapport, présentation) sont illisibles ou mal lus avec un lecteur d’écran. Les corriger demande les fichiers sources, à réexporter en « PDF balisé ».
