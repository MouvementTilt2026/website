---
name: livrer
description: Terminer un développement ou une modification - vérifications, documentation à jour, commit et mise en ligne. À utiliser dès qu'un changement est prêt.
---

# Livrer

1. `docker compose run --rm dev npm run check` (et les parcours si l'interaction a changé, voir `tests`).
2. **Documentation**, dans le même commit :
   - installation, commandes → `README.md`
   - architecture, dépendance, service tiers → `docs/DAT.md`
   - exploitation, déploiement, incident → `docs/DEX.md`
   - ticket concerné → statut dans `docs/cahier-des-charges/README.md`
   Ne rien écrire si rien n'a changé pour le lecteur.
   **Ne jamais nommer une personne** dans la documentation, les tickets, les commentaires du code ou les messages de commit : écrire son rôle.
3. Commit en français, à l'impératif, co-signé `Co-Authored-By: Claude` sans adresse e-mail.
4. Demander l'accord avant de pousser : **`main` est la production**.
   - Contenu seul : sur `main` après accord.
   - Code ou configuration : branche puis pull request ; fusionner quand la CI est verte.
5. Après mise en ligne, vérifier `https://<site>/version.json` et la page modifiée.

Si un contrôle échoue : corriger la cause, ne pas désactiver le contrôle.
