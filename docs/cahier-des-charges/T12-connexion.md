# T12 — Connexion à l'administration

Sveltia écrit dans GitHub : chaque éditeur a besoin d'un compte GitHub avec droit d'écriture.

## Décision (14/12/2026)
Connexion par **jeton d'accès personnel**, pour commencer : aucun service à maintenir. Un bouton « Se connecter avec GitHub » (`sveltia-cms-auth` sur Cloudflare) pourra être ajouté plus tard.

## Contenu
- Jeton « fine-grained » limité au dépôt `website`, droit « Contents » en lecture et écriture, expiration d'un an.
- Guide illustré : créer, coller et renouveler le jeton (dans le DEX).

## Critères d'acceptation
- [ ] La personne non développeuse se connecte en suivant le guide

## En attente
Liste des éditeurs.

## Réalisé
- Guide de création, saisie et renouvellement du jeton dans `docs/DEX.md`.
- Reste à faire : captures d’écran du guide, liste des éditeurs, et connexion réelle par la personne concernée (après T02).
