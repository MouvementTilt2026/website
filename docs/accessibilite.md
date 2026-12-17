# Accessibilité : écarts liés au design

Le design est repris à l'identique. Les points ci-dessous demandent de le modifier : **rien n'est changé sans votre accord**. Les corrections sans effet visuel sont faites directement.

| N° | Où | Constat (contraste : minimum demandé 4,5) | Proposition | Décision |
|---|---|---|---|---|
| 1 | Atlas, thème clair, vue « Pratiques » : « voir plus » et « Voir l'association » | vert kaki `#9db280` sur blanc : 2,3 | texte en `#5a736b` (déjà utilisé sur ce thème) | à prendre |
| 2 | Atlas, « Ressources » : ligne « Communiqué de presse — Bientôt disponible » | ligne estompée : 3,96 en thème sombre, 2,84 en thème clair | ne plus estomper la ligne, garder la mention « Bientôt disponible » | à prendre |
| 3 | Atlas, thème clair, en-tête d'une fiche : phrase d'accroche | gris vert estompé : 3,49 | retirer l'estompage sur ce thème | à prendre |
| 4 | Robust’Asso : textes gris clair (libellés, notes, menu latéral) | contraste insuffisant à plusieurs endroits | foncer d’un cran les gris et les textes blancs estompés du menu | à prendre |
| 5 | Articles, sur petit écran | la ligne « date et thématiques » faisait déborder la page | retour à la ligne sur cette ligne | **appliquée** |
| 6 | Atlas, écrans de moins de 380 pixels | débordement : onglets et boutons de téléchargement | texte des onglets resserré, boutons sur deux lignes | **appliquée** |
| 7 | Menu sur ordinateur | un sous-menu ouvert au survol ne se fermait pas avec Échap | le fermer avec Échap | **appliquée** |
| 8 | Tout le site | ni plan du site ni recherche | page « Plan du site » liée en pied de page | **appliquée** |

Les tests automatiques de l'Atlas et de Robust’Asso ignorent la règle de contraste tant que ces décisions ne sont pas prises.

## Audit interne (décembre 2026)

Sur chaque type de page : axe (toutes règles), parcours au clavier, largeur de 320 pixels, niveaux de titres, animations avec « réduire les animations ». **Non fait** : audit des 106 critères du RGAA, essais avec un lecteur d’écran, zoom à 200 % et espacement du texte vérifiés à la main. La page `/accessibilite` se limite à une note : site partiellement accessible, engagement d’amélioration et contact (aucune déclaration RGAA, l’association n’y étant pas soumise).

Corrigé sans effet visuel : niveaux de titres des articles, position du clavier entre les étapes de Robust’Asso, touche Échap sur son menu mobile.

## Documents PDF (diagnostic)

Sur les 21 documents de l’Atlas, seule la synthèse de l’enquête est balisée et déclare sa langue. Les 20 autres (fiches, rapport, présentation) sont illisibles ou mal lus avec un lecteur d’écran. Les corriger demande les fichiers sources, à réexporter en « PDF balisé ».
