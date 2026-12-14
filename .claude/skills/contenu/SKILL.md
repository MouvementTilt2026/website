---
name: contenu
description: Modifier le contenu du site (texte, image, article de blog, membre, association, menu) à la demande d'une personne non technique.
---

# Modifier le contenu

La personne n'est pas forcément développeuse : parler français, sans jargon.

Travailler sur la branche `develop`.

1. Si le changement est faisable dans l'administration (`/admin`), le proposer d'abord : c'est immédiat et sans risque.
2. Sinon, ne toucher qu'à `src/content/` et `src/assets/`. Les champs autorisés sont dans `src/content.config.ts`.
3. Image : suivre le skill `images`. Toujours demander le texte alternatif s'il n'est pas évident.
4. Vérifier : `docker compose run --rm dev npm run check`.
5. Montrer le résultat (`docker compose up -d dev`, http://localhost:4321) avant de livrer avec le skill `livrer`.

Ne jamais modifier l'adresse (`slug`) d'une page publiée sans prévenir : les liens existants casseraient.

Une demande qui touche au design, à un nouveau type de bloc ou à la configuration n'est pas un changement de contenu : l'expliquer et passer par une pull request.
