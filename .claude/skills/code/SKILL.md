---
name: code
description: Conventions de code du projet (clean code, clean architecture, anglais, composants réutilisables, Tailwind). À lire avant de créer ou modifier du code dans src, tests, scripts ou la configuration.
---

# Écrire le code

## Langue
- Code en anglais : noms de fichiers, variables, fonctions, types, clés de contenu, messages d'erreur, noms de tests et de jobs CI.
- En français : textes affichés au visiteur, libellés de l'administration, adresses publiques, documentation, commits.

## Commentaires
Aucun. Renommer ou découper jusqu'à ce que le code se lise seul.
Seule exception : une raison qu'on ne peut pas déduire du code (contrainte externe, contournement), en anglais, en une ligne.

## Aucune personne nommée
Jamais de nom de personne (ni prénom, ni adresse e-mail ou profil personnel) dans le code : identifiants, noms de fichiers, commentaires, tests, données en dur. Désigner un rôle (« la personne qui édite le site »). Un nom affiché sur le site vient de `src/content/` ou de l'administration.

## Couches (`src/`)
| Dossier | Contenu | Peut importer |
|---|---|---|
| `domain/` | Types et règles métier, fonctions pures | rien d'autre |
| `application/` | Cas d'usage (créé au premier besoin) | `domain` |
| `infrastructure/` | Lecture du contenu, environnement | `domain`, `application` |
| `components/`, `layouts/`, `pages/` | Affichage | composants : `domain` seulement ; pages et gabarits : tout |

`npm run lint` vérifie ces frontières. Le contenu se lit par un dépôt de `infrastructure/content/`, jamais par `astro:content` dans une page.
La logique sort des composants : elle va dans `domain/` ou `application/`, où elle se teste.

## Clean code
Une responsabilité par fichier, noms explicites, fonctions courtes, retours anticipés, pas de duplication, pas de code mort ni d'abstraction « au cas où ».

## Composants
- Chercher dans `src/components/` avant d'en créer un.
- `components/ui/` : briques génériques (bouton, carte, lien, accordéon…). `components/blocks/` : blocs de page. `components/<domaine>/` : le reste.
- Données par les props, typées ; contenu libre par `<slot />`. Une variante est une prop, pas une copie.

## Styles
- Tailwind uniquement : ni `<style>`, ni `style=""` (la CSP les bloque).
- Couleurs, polices, espacements propres au site : jetons `@theme` dans `src/styles/global.css`, pas de valeurs arbitraires répétées.
- Des classes répétées deviennent un composant, pas un `@apply`.
