# Dossier d'architecture technique

## 1. Contexte
Le site actuel repose sur six services (Next.js/Vercel, Strapi/Railway, PostgreSQL, S3, ImageKit, Gandi), et deux applications annexes sur Netlify (Atlas, Robust'Asso). La cible est un **site statique** unique : GitHub et Gandi.

## 2. Vue d'ensemble

```
Éditeur ──► /admin (Sveltia, dans le navigateur) ──► commit sur GitHub (main)
Claude  ──► pull request ──► CI ──► fusion sur main
                                        │
                        GitHub Actions : vérifications puis build Astro
                                        │
Visiteur ◄── mouvement-tilt.com ◄── GitHub Pages (fichiers statiques)
```

## 3. Composants

| Composant | Choix | Raison |
|---|---|---|
| Générateur | Astro 7 | HTML statique, JavaScript seulement où nécessaire |
| Styles | Tailwind CSS 4 | Le site d'origine utilise Tailwind |
| Contenu | Fichiers dans `src/content/`, schémas Zod | Versionné ; une saisie invalide bloque la mise en ligne |
| Administration | Sveltia CMS, auto-hébergé | Formulaires sans serveur |
| Polices Poppins et Space Grotesk | `@fontsource/*`, auto-hébergées | Aucun appel à Google ; Space Grotesk sert aux titres de l’Atlas, comme sur l’ancien |
| Texte enrichi | Markdown, rendu par `marked` au build | Lisible et modifiable dans l’administration |
| Images | `src/assets/`, converties en webp (Sveltia à l'envoi, Astro au build) | Pas de S3 ni d'ImageKit |
| Hébergement | GitHub Pages | Gratuit pour un dépôt public |
| Développement | Docker Compose, Node 26 LTS | Même environnement partout |

## 4. Architecture du code

Clean architecture, dépendances orientées vers le domaine :

```
pages / layouts ──► infrastructure ──► application ──► domain
      │                                                  ▲
      └──► components ───────────────────────────────────┘
```

| Dossier de `src/` | Rôle |
|---|---|
| `domain/` | Types et règles métier, sans dépendance |
| `application/` | Cas d'usage (créé au premier besoin) |
| `infrastructure/` | Contenu Astro, variables d'environnement |
| `components/` | Bibliothèque réutilisable : `ui/` (briques), `blocks/` (blocs de page), puis par domaine |
| `layouts/`, `pages/` | Gabarits et routes |

`content.config.ts` (schémas) reste à la racine de `src/`, imposé par Astro. ESLint bloque les imports qui franchissent ces frontières. Design en Tailwind, jetons dans `src/styles/global.css`. Code en anglais.

### Contenu

| Dossier de `src/content/` | Contenu |
|---|---|
| `pages/` | Une page par fichier, composée de blocs (`type`) |
| `posts/` | Actualités, blocs de texte et d’image ; `draft` (obligatoire, activé par défaut dans l’administration) masque l’article |
| `members/`, `associations/`, `resources/` | Une fiche par fichier |
| `member-tags/`, `post-tags/`, `resource-tags/` | Catégories |
| `settings/` | Réglages, menu, pied de page, bandeau, textes de rubriques |

Les collections sont validées par `content.config.ts`, les réglages par `infrastructure/content/settings-repository.ts`. Les champs sont décrits deux fois, à tenir alignés : `infrastructure/content/schemas/` et `public/admin/config.yml`. Les images sont dans `src/assets/uploads/`.

**Police ES Rebond Grotesque** : commerciale, elle n’est pas dans le dépôt. `scripts/install-font.mjs` la recrée au build depuis le secret GitHub `ES_REBOND_FONT_BASE64`. Le site publié sert ce fichier aux visiteurs : la licence doit couvrir l’usage web.

**Personnes affichées** : l’équipe de Robust’Asso (`src/content/tool-team/`) et la démarche de l’Atlas (`settings/atlas-approach.json`) sont du contenu, modifiable dans `/admin`. Aucune personne n’est nommée dans les commentaires ni dans la documentation.

## 5. Adresses cibles

| Adresse | Contenu |
|---|---|
| `/`, `/nous-decouvrir`, `/se-mettre-en-mouvement`, `/accompagnement-tilt` | Pages composées de blocs |
| `/blog`, `/blog/<slug>` | Actualités |
| `/les-membres`, `/les-membres/<slug>` | Membres |
| `/atlas/` | Atlas (aujourd'hui `atlas.mouvement-tilt.com`) |
| `/robustasso/` | Robust'Asso (aujourd'hui `robustasso.mouvement-tilt.com`) |
| `/admin/index.html` | Administration |
| `/version.json` | Commit et date de la version en ligne |

Hors périmètre, restent des liens externes : `ressources.`, `tilters.`, LearnWorlds.

## 6. Sécurité

**Domaines tiers autorisés**

| Domaine | Où | Pourquoi |
|---|---|---|
| `www.youtube-nocookie.com` | Site | Vidéos, seulement après un clic |
| `api.github.com`, `*.githubusercontent.com` | `/admin` | Lire et écrire le contenu, état de la mise en ligne |
| `unpkg.com` | `/admin` | Traductions et modules que Sveltia charge à la demande (conversion d’image, etc.) |
| `cdn.jsdelivr.net` | `/admin` | Polices de Sveltia |
| `www.githubstatus.com` | `/admin` | Signaler une panne de GitHub |

Le site public ne charge rien d’ailleurs. `/admin` dépend de `unpkg.com` pour exécuter du code : un risque propre à Sveltia, accepté tant que ces modules ne sont pas tous hébergeables. Le jeton de connexion est gardé par le navigateur pour l’adresse du site : d’où une CSP sans script en ligne sur le site public.

Les fichiers SVG envoyés par un éditeur sont publiés tels quels : n’envoyer que des SVG de confiance.

- Aucun serveur applicatif, base de données ni secret en production. Le seul secret de la CI est la police (§ 3).
- CSP posée en `<meta>` : par Astro (`astro.config.mjs`) pour le site, à la main dans `public/admin/index.html` pour l’administration.
- **Limite de GitHub Pages** : pas d'en-têtes HTTP personnalisés. `frame-ancestors`, `X-Frame-Options`, `Permissions-Policy` ne peuvent pas être posés. Les obtenir demanderait un intermédiaire (ex. Cloudflare).
- Écriture du contenu : droits GitHub. La double authentification est à exiger sur l'organisation.
- Connexion à `/admin` par jeton personnel limité au dépôt (guide dans le DEX).
- Bandeau de mise en ligne (`public/admin/deploy-banner.js`) : lit `version.json` et, sans authentification, l’API GitHub (`api.github.com`, 60 appels par heure et par adresse).
- CI : actions épinglées par SHA, permissions minimales, `npm audit`, recherche de secrets, CodeQL, Dependabot.

## 7. Qualité

| Contrôle | Quand |
|---|---|
| ESLint (dont accessibilité), Prettier, types | Chaque pull request et mise en ligne |
| Tests unitaires et d'intégration, validation HTML | idem |
| Parcours et axe (WCAG 2.1 AA), ordinateur et mobile | Pull requests seulement : une publication depuis `/admin` n’attend pas et ne dépend pas d’eux |
| Sécurité | idem, et chaque lundi |
| Lighthouse et liens externes sur le site en ligne | Chaque lundi |

Le contenu (`src/content/`) est exclu de Prettier : l’administration l’écrit à sa façon. Certains parcours citent des contenus réels : si l’un d’eux disparaît, adapter le test dans la pull request.

## 8. Versions : exceptions à « la dernière version »

| Librairie | Retenue | Dernière | Raison |
|---|---|---|---|
| TypeScript | 6.0 | 7.0 | Non supporté par `@astrojs/check` et `typescript-eslint` |
| Règles d'accessibilité ESLint | `eslint-plugin-jsx-a11y-x` | `eslint-plugin-jsx-a11y` | L'original ne supporte pas ESLint 10 |

Alerte connue (14/12/2026) : 5 vulnérabilités *modérées* via `svgo` (dépendance d'Astro et de Sveltia), utilisé au build et dans l'administration sur les fichiers de l'équipe. Pas de correctif en amont ; la CI bloque à partir du niveau *élevé*.

## 9. Décisions

| Décision | Choix |
|---|---|
| Back-office Strapi | Supprimé, contenu dans le dépôt |
| Images | Dans le dépôt, sans S3 (à revoir si le dépôt dépasse environ 1 Go) |
| Prévisualisation en ligne | Aucune : vérification en local ou après publication |
| Apparence de l’administration | `public/admin/theme.css` : couleurs de `global.css` appliquées aux variables du CMS ; à vérifier à l’œil après une montée de version de Sveltia |
| Ressources (non publiées) | Conservées dans `src/content/`, absentes de l’administration ; à réintroduire dans `public/admin/config.yml` avec leur future page |

## Atlas des pratiques (`/atlas/`)

Page statique unique : fiches, pratiques, ressources et démarche sont dans le HTML ; le script ne fait que filtrer, afficher et suivre l’adresse (`#/asso/<slug>`, `#/pratiques`…).

- Règles : `src/domain/atlas/` (filtres, recherche, CSV, adresses, carte). Composants : `src/components/atlas/`.
- Associations et pratiques : `src/content/atlas/`, éditables dans l’administration. Le point sur la carte vient de la latitude et de la longitude.
- Documents à télécharger : `public/atlas/`, remplacés à la main en gardant le même nom de fichier.
- Le CSV (`/atlas/Pratiques-Tilt.csv`) est produit à la construction du site ; les cellules commençant par `=`, `+`, `-` ou `@` sont neutralisées (formules de tableur).

## Robust’Asso (`/robustasso/`)

Application React montée par `src/pages/robustasso/_app/` (hors routage), qui assemble les trois couches :

- règles : `src/domain/robustasso/` (catalogues de 35 risques et 45 leviers, scores, plan d’action, reprise des saisies) ;
- contenu des fichiers Excel : `src/application/robustasso/` ;
- navigateur (stockage local, écriture Excel) : `src/infrastructure/robustasso/` ;
- écrans : `src/components/robustasso/`.

Les réponses restent dans le navigateur, sous les mêmes clés qu’avant. Au changement d’adresse, l’ancienne page les transmet dans le fragment `#transfer=…` (jamais envoyé à un serveur) ; elles sont validées, puis importées seulement si le navigateur n’a encore aucune saisie.

| Librairie | Rôle | Remarque |
|---|---|---|
| React, Recharts, lucide-react | écrans, graphiques, icônes | chargés par cette seule page |
| `write-excel-file` | export Excel | remplace `xlsx` 0.18.5, vulnérable |
