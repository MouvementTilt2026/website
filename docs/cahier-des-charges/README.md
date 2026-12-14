# Cahier des charges

## Objectif
Reproduire **à l'identique** https://mouvement-tilt.com, l'Atlas et Robust'Asso dans un site statique unique (Astro + Sveltia, GitHub Pages), administrable par une personne non développeuse.

## Hors périmètre
`ressources.mouvement-tilt.com` (Super.so), `tilters.mouvement-tilt.com` (application avec serveur), LearnWorlds, refonte graphique, prévisualisation dans l'administration, stockage S3.

## Tickets

Statuts : ✅ validé · 🟡 à valider · 🔨 en cours · ✔️ livré

| # | Ticket | Lot | Dépend de | Statut |
|---|---|---|---|---|
| [T01](T01-socle.md) | Socle du dépôt | Fondations | — | ✅ validé, livré |
| [T02](T02-github.md) | GitHub et publication | Fondations | T01 | ✅ validé, en attente du dépôt |
| [T03](T03-reference.md) | Figer la référence (contenu, captures, fichiers) | Fondations | — | ✔️ livré |
| [T04](T04-gabarit.md) | Gabarit commun et identité graphique | Vitrine | T03 | ✔️ livré |
| [T05](T05-contenu.md) | Modèle de contenu et migration | Vitrine | T03 | ✔️ livré |
| [T06](T06-pages.md) | Pages et blocs | Vitrine | T04, T05 | ✔️ livré |
| [T07](T07-blog.md) | Actualités | Vitrine | T06 | ✔️ livré |
| [T08](T08-membres.md) | Membres et ressources | Vitrine | T06 | ✔️ livré |
| [T09](T09-atlas.md) | Atlas des pratiques | Applications | T04 | ✔️ livré |
| [T10](T10-robustasso.md) | Robust'Asso | Applications | T04 | ✔️ livré |
| [T11](T11-sveltia.md) | Administration : contenus et menu | Administration | T05 | ✔️ livré, à valider par l’éditeur |
| [T12](T12-connexion.md) | Connexion à l'administration | Administration | T02 | 🟡 en partie |
| [T13](T13-notification.md) | Notification de mise en ligne | Administration | T02, T11 | ✔️ livré |
| [T14](T14-accessibilite.md) | Accessibilité RGAA | Qualité | T06–T10 | 🟡 en partie |
| [T15](T15-seo.md) | Référencement | Qualité | T06–T10 | ✅ validé |
| [T16](T16-securite.md) | Sécurité | Qualité | T06–T11 | 🟡 en partie |
| [T17](T17-tests.md) | Tests et performance | Qualité | T06–T10 | ✔️ livré |
| [T18](T18-conformite.md) | Recette de conformité | Production | T06–T17 | 🟡 en partie |
| [T19](T19-bascule.md) | Bascule en production | Production | T18 | ✅ validé |
| [T20](T20-passation.md) | Passation et fermeture des anciens services | Production | T19 | ✅ validé |

Accessibilité, SEO, sécurité et tests s'appliquent **dès** les tickets de reprise ; T14 à T17 sont les passes de vérification d'ensemble.

## Ordre proposé
T02 et T03 d'abord (T03 est urgent : la référence peut changer ou disparaître), puis T04 → T08, T11 → T13, T09, T10, et la qualité avant la recette.
