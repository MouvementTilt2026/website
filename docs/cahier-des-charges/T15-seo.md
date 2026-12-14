# T15 — Référencement

## Contenu
- Titres et descriptions repris de la référence, champs manquants complétés.
- Canonical, Open Graph, image de partage par page, JSON-LD, sitemap, robots.txt.
- Redirections des anciennes adresses.
- Après bascule : Search Console (la vérification DNS existe déjà) et envoi du sitemap.

## Critères d'acceptation
- [x] Toutes les adresses du sitemap actuel répondent
- [ ] Lighthouse SEO ≥ 95

## Décision (14/12/2026)
Aucune mesure d’audience pour l’instant.

## Réalisé
- Titres repris de la référence ; descriptions des trois pages qui n’en avaient pas rédigées dans `scripts/migration/editorial.mjs` (à relire). Les articles utilisent leur résumé, plus utile que l’ancienne description (le titre répété).
- Canonical, Open Graph avec image par page (`public/share.png` par défaut), JSON-LD (organisation, articles, fil d’Ariane), sitemap, robots.txt.
- Toutes les adresses de l’ancien sitemap répondent, majuscule de `/les-membres/Decathlon` comprise. `/home` redirige vers `/`.
- Reste après la bascule : Search Console.
