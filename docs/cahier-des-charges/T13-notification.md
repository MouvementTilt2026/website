# T13 — Notification de mise en ligne

## Contenu
Bandeau dans `/admin` après une publication :
- « Publication en préproduction en cours… » puis « ✔ En préproduction »
- « ✔ En production » avec l'heure, ou « Modifications en attente de mise en production » (comparaison des `version.json` avec `develop` et `main`)
- « ✖ La mise en ligne a échoué », avec un lien vers le détail ; l'ancienne version reste en ligne

Complété par l'e-mail de GitHub en cas d'échec.

## Point à décider
La mise en production passe par une pull request `develop` → `main` sur GitHub. Faut-il un bouton « Mettre en production » dans l'administration (recommandé pour une personne non technique) ?

## Critères d'acceptation
- [ ] Les trois états sont vérifiés, et annoncés aux lecteurs d'écran

## À valider
Bandeau et e-mail d'échec suffisent-ils, ou faut-il un message (e-mail, Slack…) à chaque succès ?
