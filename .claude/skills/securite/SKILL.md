---
name: securite
description: Règles de sécurité du site statique. À lire avant d'ajouter une dépendance, un script ou service tiers, une vidéo intégrée, du HTML venant du contenu, ou de toucher à la CI.
---

# Sécurité

- Le dépôt est public et le site statique : **aucun secret** dans le code, le contenu ou le build.
- Pas de `set:html` ni `innerHTML` avec une valeur non assainie (contenu éditorial et fragments d'URL compris).
- Pas de script, police ou CSS chargés depuis un CDN : installer via npm et auto-héberger.
- Tout domaine tiers (vidéo, formulaire) : demander l'accord, l'ajouter à la CSP (`astro.config.mjs`), au plus juste, et le noter dans `docs/DAT.md`. Vidéos en `youtube-nocookie`, chargées au clic.
- Lien externe en nouvel onglet : `rel="noopener noreferrer"`.
- Dépendance nouvelle : la justifier, vérifier qu'elle est maintenue, `npm view <paquet> version`, puis `npm run audit:deps`.
- GitHub Actions : épinglées par SHA, `permissions` minimales, jamais de valeur utilisateur interpolée dans `run:` (passer par `env:`).
- Avant une livraison de code sensible : `/security-review`.
