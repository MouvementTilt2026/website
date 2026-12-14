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
Le message affiché dans l'administration suffit-il, ou faut-il aussi un e-mail quand la mise en ligne réussit ?
