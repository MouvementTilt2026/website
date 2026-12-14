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

## Réalisé
- CSP sur `/admin` (envoi d’image et conversion webp vérifiés avec), banques d’images externes désactivées, modules de Sveltia hébergés quand c’est possible. Domaines tiers listés dans le DAT.
- Revue de sécurité du code : aucune faille relevée (texte mis en forme échappé, liens filtrés, saisies Robust’Asso revalidées à la lecture).
- **Mentions légales et politique de confidentialité : absentes**, comme sur l’ancien site (seuls le nom et le SIREN figurent en pied de page). Textes à fournir par le mouvement : éditeur, adresse, directeur de la publication, hébergeur (GitHub), données conservées dans le navigateur (Robust’Asso), liens vers Typeform.
- Reste à faire : droits sur le dépôt et double authentification (après T02).
