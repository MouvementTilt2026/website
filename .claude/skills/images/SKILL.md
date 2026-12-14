---
name: images
description: Ajouter ou modifier une image du site - format webp, poids, dimensions et texte alternatif.
---

# Images

- Source dans `src/assets/` (jamais dans `public/`, sauf favicons et image de partage).
- Affichage avec `<Image>` ou `<Picture>` d'`astro:assets` : conversion webp, `width`/`height` et tailles adaptées à l'écran.
- Image principale visible au chargement : `loading="eager"` et `fetchpriority="high"` ; les autres en différé.
- SVG conservés en SVG.
- Source : 2560 px de large au plus. Les envois par `/admin` sont convertis automatiquement ; une image ajoutée à la main doit être convertie en webp avant d'être commitée.
- `alt` obligatoire (vide si décorative). Exceptions au webp : favicons, icône iOS et image Open Graph.
