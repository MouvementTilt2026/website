# Recette de conformité (T18, en local)

Comparaison du site construit avec la référence du 14/12/2026 : 31 pages, aux largeurs 1440, 768 et 390 pixels. **La recette sur l'adresse en ligne reste à faire** (après T02).

## Résultat
- Les 31 pages répondent.
- Tous les textes de la référence sont présents.
- Aucune image cassée.
- Exports Excel et CSV identiques à l'ancien site (contrôlés aux tickets T09 et T10) ; filtres, téléchargements et vidéos couverts par les parcours automatiques.

## Défauts trouvés et corrigés pendant la recette
| Défaut | Effet |
|---|---|
| Listes commençant par une tabulation affichées comme du code | quatre pages illisibles et beaucoup trop larges |
| Vidéo d'un article affichée sous forme de code HTML | vidéo absente |
| Vidéos sans image d'aperçu | rectangle noir |

## Écarts restants, à accepter
| Écart | Raison |
|---|---|
| Pages plus hautes d'environ 20 pixels | liens « Accessibilité » et « Plan du site » en pied de page (décidés) |
| Lecteur vidéo : bouton de lecture du site au lieu de celui de YouTube | rien n'est chargé depuis YouTube avant le clic |
| Traits décoratifs absents de la liste des images | dessinés directement dans la page |
| Le lien « Accueil » mène à `/` au lieu de `/home` | `/home` redirige |
| Liens sans `https://` complétés | ils ne fonctionnaient pas |
| Menu « Atlas » ouvert dans le même onglet, à `/atlas/` | l'Atlas fait partie du site |
| Titre d'onglet ajouté à trois pages qui n'en avaient pas ; descriptions complétées | référencement (T15) |
| Robust'Asso un peu plus long, sans débordement sur mobile | l'ancien débordait |

Les captures ne sont pas comparées pixel à pixel : les hauteurs, les textes, les liens et les images le sont, avec un contrôle visuel des pages qui différaient.

## À relire par le mouvement
- Textes alternatifs des images (`scripts/migration/alt-texts.mjs`).
- Trois descriptions de pages (`scripts/migration/editorial.mjs`).
- Page « Accessibilité ».

**Depuis la comparaison** : page « Plan du site » ajoutée et débordements sur petit écran corrigés.
