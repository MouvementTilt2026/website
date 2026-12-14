import type { Rating } from './risk';

type Scale = Record<Rating, { label: string; short: string; detail: string; example?: string }>;

export const impactScale: Scale = {
  1: {
    label: 'Mineur',
    short: 'Impact négligeable sans conséquence sur la mission.',
    detail: "L'impact est négligeable et sans conséquence sur la mission.",
    example: 'Ajustement minime et local.',
  },
  2: {
    label: 'Moyen',
    short: 'Gêne le fonctionnement, mais ne bloque pas la mission.',
    detail: "L'impact gêne le bon fonctionnement, mais ne bloque pas la mission.",
    example: 'Retard ou insatisfaction mineure. Coûts faibles.',
  },
  3: {
    label: 'Sérieux',
    short: 'Met en péril une activité clé.',
    detail: "L'impact met en péril une activité clé.",
    example: "Perte d'un financeur moyen. Baisse de participation.",
  },
  4: {
    label: 'Critique',
    short: 'Menace la pérennité, la légalité ou la crédibilité.',
    detail: "L'impact menace la pérennité, la légalité ou la crédibilité.",
  },
};

export const probabilityScale: Scale = {
  1: {
    label: 'Très improbable',
    short: 'Jamais survenu, difficile à imaginer.',
    detail: "Risque qui n'est jamais survenu et difficile à imaginer.",
    example: "Moins d'une fois tous les 5 ans.",
  },
  2: {
    label: 'Peu probable',
    short: 'Théoriquement possible, déjà réfléchi.',
    detail: 'Risque théoriquement possible, déjà réfléchi.',
    example: "Moins d'une fois tous les 2-3 ans.",
  },
  3: {
    label: 'Probable',
    short: 'Déjà survenu ou observé ailleurs.',
    detail: 'Risque déjà survenu ou observé chez des structures similaires.',
    example: 'Peut survenir 1 fois par an.',
  },
  4: {
    label: 'Très fréquent',
    short: 'Quasi-systématique ou récurrent.',
    detail: 'Risque quasi-systématique (récurrent non résolu).',
    example: 'Survient plusieurs fois par an.',
  },
};

export const maturityScale: Scale = {
  1: {
    label: 'Critique',
    short: 'Aucune action. Risque maximal ou subi.',
    detail: 'Aucune action. Risque maximal ou subi.',
    example: 'Absence de process, de budget ou de responsable.',
  },
  2: {
    label: 'Vulnérable',
    short: 'Actions informelles, dépendance humaine. Risque latent.',
    detail: 'Actions informelles, dépendance humaine. Risque latent.',
    example: 'Mémos internes, tableurs non mis à jour.',
  },
  3: {
    label: 'Sous Contrôle',
    short: 'Processus stables et documentés. Risque maîtrisé.',
    detail: 'Processus stables et documentés. Risque maîtrisé.',
    example: 'Procédures écrites, fiches de postes, etc.',
  },
  4: {
    label: 'Sécurisé',
    short: 'Actions proactives, contrôle total, amélioration continue.',
    detail: 'Actions proactives, contrôle total, amélioration continue.',
    example: "Tableaux de bord, rapports d'audit, plans mis à jour.",
  },
};
