---
name: rgaa
description: Règles d'accessibilité RGAA 4.1 à appliquer quand on crée ou modifie un composant, une page, un formulaire, une animation ou un contenu.
---

# Accessibilité (RGAA 4.1, niveau AA)

## En écrivant le code
- HTML natif avant ARIA : `button` pour agir, `a` pour naviguer, `nav`, `main`, `header`, `footer`.
- Un seul `h1`, niveaux de titres sans saut.
- Image : `alt` descriptif ; décorative : `alt=""` (SVG : `aria-hidden="true"`).
- Champ de formulaire : `label` visible relié, erreurs en texte et annoncées.
- Tout au clavier, focus visible, ordre logique. Modale : focus piégé, Échap, retour au déclencheur.
- Menu, onglets, accordéon, carrousel : suivre le motif WAI-ARIA correspondant.
- Contraste 4,5:1 (3:1 pour grand texte et composants). La couleur n'est jamais la seule information.
- Animations coupées sous `prefers-reduced-motion`; rien ne défile seul sans bouton pause.
- Lien dont l'intitulé se comprend seul ; nouvel onglet annoncé ; fichier : format et poids.
- Vidéo : titre sur l'`iframe`, sous-titres ou transcription.

## Vérifier
- Automatique : `docker compose --profile test run --rm e2e` (axe). Ajouter un gabarit nouveau à la liste de `tests/e2e/accessibility.spec.ts`.
- L'automatique ne couvre qu'une partie du RGAA : contrôler aussi au clavier, au zoom 200 % et en 320 px de large.

## Design
Le design doit rester identique à l'existant. Une correction **visible** (couleur, taille, texte ajouté) se propose à la personne et se note dans `docs/accessibilite.md` ; une correction invisible s'applique directement.
