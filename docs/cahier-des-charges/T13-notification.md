# T13 — Notification de mise en ligne

## Contenu
Bandeau dans `/admin` après une publication :
- « Mise en ligne en cours… »
- « ✔ En ligne » avec l'heure, quand `version.json` correspond au dernier commit
- « ✖ La mise en ligne a échoué », avec un lien vers le détail ; l'ancienne version reste en ligne

Complété par l'e-mail de GitHub en cas d'échec.

## Critères d'acceptation
- [x] Les trois états sont vérifiés, et annoncés aux lecteurs d'écran

## Décision (14/12/2026)
Le message dans l’administration suffit, avec l’e-mail automatique de GitHub en cas d’échec. Aucun e-mail de succès.

## Réalisé
- Bandeau dans `/admin`, annoncé aux lecteurs d’écran ; les trois états sont testés avec une réponse GitHub simulée (`tests/e2e/admin.spec.ts`).
- À revoir sur le dépôt réel une fois créé (T02).
