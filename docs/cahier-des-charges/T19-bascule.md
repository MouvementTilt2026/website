# T19 — Bascule en production

## Contenu
- Domaine personnalisé sur GitHub Pages (domaine vérifié dans l'organisation), HTTPS forcé.
- DNS Gandi, TTL abaissé la veille :
  - `@` A : `185.199.108.153`, `.109.153`, `.110.153`, `.111.153` (et AAAA `2606:50c0:8000::153` à `8003::153`)
  - `www` CNAME : `<org>.github.io.`
- **Ne pas toucher** : MX, SPF, DKIM, DMARC, `ressources`, `tilters`, `webmail`.
- `atlas.` et `robustasso.` : rediriger vers `/atlas/` et `/robustasso/` en conservant la fin de l'adresse (`#/asso/…`). GitHub Pages n'accepte qu'un domaine par dépôt : garder sur Netlify une redirection 301 pour `atlas.`, et pour `robustasso.` une page qui transfère les évaluations enregistrées puis redirige (T10).
- Variables GitHub : `SITE_URL` sur le domaine, suppression de `BASE_PATH` et `NOINDEX`.
- Retour arrière : remettre les anciens enregistrements (anciens services maintenus 4 semaines).

## Critères d'acceptation
- [ ] Site, redirections et messagerie vérifiés après propagation

## Décision (14/12/2026)
Les accès Gandi et Netlify sont détenus par le pilote du projet. Date de bascule non fixée.
