# T13 — Notification de mise en ligne

## Contenu
Bandeau dans `/admin` après une publication :
- « Mise en ligne en cours… »
- « ✔ En ligne » avec l'heure, quand `version.json` correspond au dernier commit
- « ✖ La mise en ligne a échoué », avec un lien vers le détail ; l'ancienne version reste en ligne

Complété par l'e-mail de GitHub en cas d'échec.

## Critères d'acceptation
- [ ] Les trois états sont vérifiés, et annoncés aux lecteurs d'écran

## À valider
Bandeau et e-mail d'échec suffisent-ils, ou faut-il un message (e-mail, Slack…) à chaque succès ?
