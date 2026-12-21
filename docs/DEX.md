# Dossier d'exploitation

> Complété au fil des tickets. Tant que la bascule (T19) n'est pas faite, la production est l'ancien site (voir le kit de transmission).

## Services et responsables

| Service | Rôle | Compte | Échéance |
|---|---|---|---|
| GitHub | Code, contenu, build, hébergement | À créer (T02) | — |
| Gandi | Domaine et DNS | À confirmer | 18/08/2027 |

## Mise en ligne
- Tout commit sur `main` lance « Deploy » (onglet *Actions*). Compter quelques minutes.
- En cas d'échec, **le site reste dans sa version précédente**. GitHub envoie un e-mail à l'auteur.
- Version en ligne : `https://<site>/version.json`.

Dans `/admin`, un bandeau en bas à droite suit la mise en ligne : « en cours », « En ligne » avec l’heure, ou « a échoué » avec un lien vers le détail. Il se rafraîchit toutes les 30 à 60 secondes.

L’administration n’affiche pas d’aperçu : le rendu se vérifie sur le site une fois en ligne. Pour préparer un article sans le montrer, laisser « Brouillon » activé ; pour le publier, le désactiver puis enregistrer. La liste des actualités indique le statut de chaque article (colonne « Statut »). Le bloc « Aperçu dans Google et les réseaux sociaux » est facultatif : sans saisie, le site reprend le titre, le résumé et la vignette de l’article. L’adresse (slug) d’une actualité se choisit à la création (panneau « Slug » de l’éditeur, pré-rempli avec le titre) puis ne se modifie plus : la changer casserait les liens existants. Les fichiers envoyés (images) sont renommés sans accents ni espaces.

## Se connecter à l’administration

Il faut un compte GitHub, avec la double authentification, et un droit d’écriture sur le dépôt `website` (accordé par un responsable de l’organisation).

### Créer son jeton (une fois par an)
1. Se connecter à GitHub, puis ouvrir https://github.com/settings/personal-access-tokens/new.
2. **Token name** : `Administration du site`.
3. **Resource owner** : l’organisation du mouvement, pas son compte personnel.
4. **Expiration** : un an (*Custom*, puis la date).
5. **Repository access** : *Only select repositories*, puis `website` uniquement.
6. **Permissions** → *Repository permissions* → **Contents** : *Read and write*. Ne rien ajouter d’autre.
7. *Generate token*, puis **copier le jeton** : il ne sera plus affiché.

Si GitHub indique que le jeton attend une validation, un responsable de l’organisation doit l’approuver.

### Coller le jeton
1. Ouvrir `https://<site>/admin/index.html`.
2. *Se connecter avec un jeton d’accès*, coller, valider. Le navigateur garde la connexion.

### Renouveler ou retirer
- GitHub envoie un e-mail avant l’expiration : créer un nouveau jeton, se déconnecter de l’administration, coller le nouveau.
- Ordinateur perdu ou jeton divulgué : le supprimer dans https://github.com/settings/personal-access-tokens.
- Ne jamais envoyer un jeton par e-mail ou messagerie ; un gestionnaire de mots de passe convient pour le conserver.
- Départ d’une personne : retirer son accès au dépôt.

## Ranger les contenus
- Membres, associations, types de membres, fiches de l’Atlas, équipe Robust’Asso, thèmes d’actualité : ouvrir la rubrique, cliquer « Réorganiser », glisser les lignes (ou utiliser les flèches), puis « Terminé ». L’ordre affiché est celui du site, sauf pour les associations : sur la page d’un membre, leur ordre se règle dans la fiche de ce membre.
- Une nouvelle fiche se place en fin de liste.
- Les actualités se classent par leur « date de création », la plus récente en premier : changer la date pour déplacer un article.

## Revenir en arrière
```bash
git revert <commit>   # annule sans réécrire l'historique
git push
```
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
| La mise en production échoue après une publication | Ouvrir « Voir le détail » : lien interne vers une page absente, ou champ invalide ; corriger dans `/admin` |
| `npm audit` échoue sans changement de code | Nouvelle vulnérabilité : mettre à jour la dépendance |
| Site injoignable | https://www.githubstatus.com, puis les DNS chez Gandi |
| Connexion à l'administration impossible | Vérifier les droits sur le dépôt et le jeton ou la session GitHub |

## Sauvegarde
Le dépôt git contient tout (code, contenu, images). Tout clone est une sauvegarde complète.
