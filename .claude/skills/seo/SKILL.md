---
name: seo
description: Règles de référencement à appliquer quand on ajoute ou modifie une page, un gabarit, une adresse ou des métadonnées.
---

# Référencement

- Chaque page passe par `src/layouts/Base.astro` : titre unique, description 50-160 caractères, canonical, Open Graph.
- Un seul `h1` ; titres et liens explicites.
- Les adresses publiées ne changent pas. Sinon : page de redirection à l'ancienne adresse (GitHub Pages n'a pas de 301) et mise à jour des liens.
- Données structurées JSON-LD : `Organization` (accueil), `Article` (blog), `BreadcrumbList`.
- Contenu principal présent dans le HTML construit, pas seulement injecté en JavaScript.
- Sitemap et robots.txt sont générés : ne pas les écrire à la main. Exclure du sitemap les pages non publiées.
- Contrôle : `npm run test:integration`, et le workflow « Qualité du site en ligne ».
