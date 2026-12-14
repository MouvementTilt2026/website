# Dossier d'exploitation

> Complété au fil des tickets. Tant que la bascule (T19) n'est pas faite, la production est l'ancien site (voir le kit de transmission).

## Services et responsables

| Service | Rôle | Compte | Échéance |
|---|---|---|---|
| GitHub | Code, contenu, build, hébergement | À créer (T02) | — |
| Gandi | Domaine et DNS | À confirmer | 18/08/2027 |

## Mise en ligne
- Tout commit sur `develop` publie la préproduction ; tout commit sur `main` publie la production (workflow « Deploy », onglet *Actions*). Compter quelques minutes.
- Mettre en production : pull request `develop` → `main`, « Create a merge commit ».
- En cas d'échec, **le site reste dans sa version précédente**. GitHub envoie un e-mail à l'auteur.
- Version en ligne : `/version.json` sur `staging.mouvement-tilt.com` et `mouvement-tilt.com`.

## Revenir en arrière
```bash
git switch develop
git revert <commit>
git push
```
Puis mettre en production.
Depuis le site GitHub : ouvrir la pull request fusionnée, bouton *Revert*.

## Surveillance hebdomadaire
| Quoi | Où |
|---|---|
| Vulnérabilités | workflow « Security », alertes Dependabot |
| Performance, accessibilité, liens morts | workflow « Live site quality » |
| Mises à jour | pull requests Dependabot : fusionner si la CI est verte |

GitHub désactive les tâches planifiées d'un dépôt public sans activité depuis 60 jours : les réactiver dans *Actions*.

## Incidents

| Symptôme | Que faire |
|---|---|
| La modification n'apparaît pas | Onglet *Actions* ; puis recharger en vidant le cache |
| La mise en production échoue sur `content` | Champ invalide : le message cite le fichier et le champ |
| `npm audit` échoue sans changement de code | Nouvelle vulnérabilité : mettre à jour la dépendance |
| Site injoignable | https://www.githubstatus.com, puis les DNS chez Gandi |
| Connexion à l'administration impossible | Vérifier les droits sur le dépôt et le jeton ou la session GitHub |

## Sauvegarde
Le dépôt git contient tout (code, contenu, images). Tout clone est une sauvegarde complète.
