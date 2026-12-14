# T03 — Figer la référence

**Objectif** : disposer d'une copie datée de ce qui doit être reproduit.

## Constats (14/12/2026)
- L'export Strapi du 10/10 est **périmé** : 7 articles dans l'export, 6 en ligne, dont `coalitions-philanthropiques` absent de l'export.
- L'Atlas en ligne est **plus récent** que la source livrée (liens directs vers les fiches, bouton « Copier le lien »).
- Les PDF et le zip de l'Atlas ne sont pas dans la source, mais sont téléchargeables en ligne.
- Robust'Asso en ligne : à comparer à la source.

## Décisions (14/12/2026)
Les modifications de contenu sont gelées jusqu'à la bascule.

## Contenu
- Nouvel export du contenu Strapi et des images.
- Copie de l'Atlas en ligne : page, logos, 17 fiches PDF, 5 documents.
- Captures de toutes les pages (mobile, tablette, ordinateur), états ouverts compris (menu, fiches, onglets).
- Relevé des adresses, titres et descriptions.
- Demander à l'équipe de suspendre les modifications, ou de les lister, jusqu'à la bascule.

## Critères d'acceptation
- [ ] Liste des pages et des écarts validée
- [ ] Captures archivées hors du site publié

## À valider
Accès à fournir : un **jeton d'API Strapi en lecture seule** (hors du dépôt), ou le compte administrateur.
