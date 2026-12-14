# T16 — Sécurité

## Contenu
- CSP au plus juste, y compris pour `/admin` ; liste des domaines tiers dans le DAT.
- Vidéos chargées au clic en `youtube-nocookie` (aperçu identique).
- Revue de sécurité (`/security-review`), droits GitHub, double authentification.
- Vérifier la présence des mentions légales et de la politique de confidentialité.

## Limite
GitHub Pages n'autorise pas les en-têtes HTTP (voir DAT §6).

## Décision (14/12/2026)
La limite de GitHub Pages sur les en-têtes HTTP est acceptée, sans Cloudflare.
