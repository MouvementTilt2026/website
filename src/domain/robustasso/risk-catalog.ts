import type { Risk } from './risk';

export const riskCatalog: Risk[] = [
  // Environnementaux
  {
    id: 'env-1',
    theme: 'Environnementaux',
    name: 'Hausse de la température globale',
    description:
      'Augmentation continue de la moyenne mondiale perturbant les écosystèmes et les cycles agricoles.',
  },
  {
    id: 'env-2',
    theme: 'Environnementaux',
    name: 'Vagues de chaleur humide',
    description:
      'Atteinte des seuils de tolérance humaine rendant les activités extérieures impossibles ou mortelles.',
  },
  {
    id: 'env-3',
    theme: 'Environnementaux',
    name: 'Froid extrême',
    description:
      'Épisodes de gel tardif ou records de froid fragilisant les infrastructures et les populations précaires.',
  },
  {
    id: 'env-4',
    theme: 'Environnementaux',
    name: 'Sécheresses extrêmes',
    description:
      "Raréfaction critique de la ressource en eau impactant l'hygiène, l'agriculture et la biodiversité.",
  },
  {
    id: 'env-5',
    theme: 'Environnementaux',
    name: 'Pluies extrêmes',
    description:
      'Épisodes méditerranéens ou pluies diluviennes provoquant des inondations éclair et le lessivage des sols.',
  },
  {
    id: 'env-6',
    theme: 'Environnementaux',
    name: 'Glissements de terrain',
    description:
      'Instabilité des sols suite à des épisodes climatiques extrêmes, menaçant les bâtiments et les accès.',
  },
  {
    id: 'env-7',
    theme: 'Environnementaux',
    name: 'Incendies & Mégafeux',
    description:
      "Multiplication des feux de forêt incontrôlables menaçant les zones habitées et la qualité de l'air.",
  },
  {
    id: 'env-8',
    theme: 'Environnementaux',
    name: 'Tempêtes & Ouragans',
    description:
      'Intensification des vents violents causant des dommages structurels majeurs aux infrastructures associatives.',
  },
  {
    id: 'env-9',
    theme: 'Environnementaux',
    name: 'Vagues de chaleur marine',
    description:
      "Surchauffe des océans entraînant l'effondrement des stocks de poissons et des écosystèmes côtiers.",
  },
  {
    id: 'env-10',
    theme: 'Environnementaux',
    name: 'Montée du niveau de la mer',
    description:
      'Submersion progressive ou érosion côtière forçant le déplacement des activités situées sur le littoral.',
  },
  {
    id: 'env-11',
    theme: 'Environnementaux',
    name: 'Agents pathogènes',
    description:
      'Émergence de nouvelles maladies ou zoonoses facilitée par les déséquilibres écologiques.',
  },
  {
    id: 'env-12',
    theme: 'Environnementaux',
    name: "Retrait-gonflement d'argile",
    description:
      'Mouvements de terrain liés à la sécheresse provoquant des fissures structurelles graves sur les bâtiments.',
  },

  // Financement, Approvisionnement & Distribution
  {
    id: 'fin-1',
    theme: 'Financement, Approvisionnement & Distribution',
    name: "Fin de l'énergie bon marché",
    description:
      'Tensions géopolitiques et raréfaction des ressources entraînant une hausse des prix forte et durable.',
  },
  {
    id: 'fin-2',
    theme: 'Financement, Approvisionnement & Distribution',
    name: "Restrictions sur l'eau",
    description:
      "Quotas restreignant la consommation par secteur, provoquant des pénuries et l'arrêt d'activités.",
  },
  {
    id: 'fin-3',
    theme: 'Financement, Approvisionnement & Distribution',
    name: 'Situation de monopole',
    description:
      'Un fournisseur/financeur modifie soudainement ses tarifs ou conditions, mettant fin à la collaboration.',
  },
  {
    id: 'fin-4',
    theme: 'Financement, Approvisionnement & Distribution',
    name: 'Baisse de volumétrie des dons',
    description:
      "Émergence de plateformes de vente/don en ligne entraînant une rupture d'approvisionnement pour l'association.",
  },
  {
    id: 'fin-5',
    theme: 'Financement, Approvisionnement & Distribution',
    name: 'Baisse de la qualité des dons',
    description:
      'Marché envahi par des produits de faible qualité (ex: fast fashion) augmentant les coûts de gestion.',
  },
  {
    id: 'fin-6',
    theme: 'Financement, Approvisionnement & Distribution',
    name: 'Extinction du vivant',
    description:
      "Accélération de l'extinction des insectes et animaux affectant la chaîne d'approvisionnement ou les missions.",
  },
  {
    id: 'fin-7',
    theme: 'Financement, Approvisionnement & Distribution',
    name: "Transports mis à l'arrêt",
    description:
      'Évènements météo extrêmes empêchant les bénévoles, salariés et bénéficiaires de se déplacer.',
  },

  // Réglementaires
  {
    id: 'reg-1',
    theme: 'Réglementaires',
    name: 'Modification de la fiscalité',
    description:
      'Changement de réglementation sur les dons privés conduisant à une baisse drastique des financements.',
  },
  {
    id: 'reg-2',
    theme: 'Réglementaires',
    name: 'Coupure des financements publics',
    description:
      "Baisse structurelle des subventions et réorientation du budget de l'État vers les activités productives.",
  },
  {
    id: 'reg-3',
    theme: 'Réglementaires',
    name: 'Nouvel impôt sur les assos',
    description:
      "Soumission du monde associatif à la taxe d'apprentissage, à l'impôt sur le revenu et à la TVA.",
  },
  {
    id: 'reg-4',
    theme: 'Réglementaires',
    name: 'Trumpisation du pouvoir',
    description:
      'Arrivée au pouvoir de populistes, climatosceptiques et milliardaires libertariens.',
  },

  // Ressources Humaines
  {
    id: 'rh-1',
    theme: 'Ressources Humaines',
    name: 'Baisse du bénévolat',
    description:
      'Épidémies ou météo limitant les déplacements et dégradant la motivation (risques de burn-out).',
  },
  {
    id: 'rh-2',
    theme: 'Ressources Humaines',
    name: 'Conditions de travail & Santé',
    description:
      'Aggravation de la santé physique et mentale des salariés face aux crises, affectant le recrutement.',
  },
  {
    id: 'rh-3',
    theme: 'Ressources Humaines',
    name: "Défiance et perte d'adhésion",
    description:
      "Questionnement des collaborateurs sur l'engagement écologique de l'association, entraînant des démissions.",
  },
  {
    id: 'rh-4',
    theme: 'Ressources Humaines',
    name: "Déqualification par l'IA",
    description:
      'Risque de perte de savoir-faire et dépendance à une IA à faible éthique affectant la qualité des missions.',
  },

  // Image & Controverses
  {
    id: 'img-1',
    theme: 'Image & Controverses',
    name: 'Scandale chez un partenaire',
    description:
      "Mise en cause suite aux révélations sur les pratiques d'un financeur (greenwashing, abus de faiblesse).",
  },
  {
    id: 'img-2',
    theme: 'Image & Controverses',
    name: 'Attaque pour vos pratiques',
    description:
      "Accusation de green/social washing par un lanceur d'alerte, entraînant le retrait des partenaires.",
  },

  // Technologiques
  {
    id: 'tech-1',
    theme: 'Technologiques',
    name: "Infrastructures hors d'usage",
    description:
      'Inondations et chaleurs rendant le matériel inutilisable (ex: destruction de data centers).',
  },
  {
    id: 'tech-2',
    theme: 'Technologiques',
    name: 'Cyber-attaque',
    description:
      "Infiltration par e-mail frauduleux pour bloquer l'activité, supprimer ou diffuser des données sensibles.",
  },
  {
    id: 'tech-3',
    theme: 'Technologiques',
    name: 'Panne informatique mondiale',
    description:
      "Paralysie totale d'Internet ou des services informatiques pour une durée de quelques heures à plusieurs mois.",
  },

  // Demande (Bénéficiaires)
  {
    id: 'ben-1',
    theme: 'Demande (Bénéficiaires)',
    name: 'Explosion du nombre de bénéficiaires',
    description:
      "Précarisation de la société (conflits, climat, pouvoir d'achat) dépassant la capacité de l'association.",
  },
  {
    id: 'ben-2',
    theme: 'Demande (Bénéficiaires)',
    name: 'Précarisation des bénéficiaires',
    description:
      "Impact majeur du dérèglement climatique sur les plus vulnérables, forçant l'association à revoir sa mission.",
  },
  {
    id: 'ben-3',
    theme: 'Demande (Bénéficiaires)',
    name: 'Fracture numérique & IA',
    description:
      "L'IA accentue les inégalités et exclut une partie de la population faute de compétences ou d'accès.",
  },
];
