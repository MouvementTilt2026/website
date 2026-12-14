import type { Dimension, Theme } from '../../domain/atlas/association';

export const themeBackground: Record<Theme, string> = {
  'Modèle socio-économique': 'bg-jaune',
  Gouvernance: 'bg-vert',
  'Pratiques managériales': 'bg-kaki-clair',
  'Pratiques opérationnelles & technologiques': 'bg-vert-clair',
};

export const themeBorder: Record<Theme, string> = {
  'Modèle socio-économique': 'border-l-jaune!',
  Gouvernance: 'border-l-vert!',
  'Pratiques managériales': 'border-l-kaki-clair!',
  'Pratiques opérationnelles & technologiques': 'border-l-vert-clair!',
};

export const dimensionBackground: Record<Dimension, string> = {
  Social: 'bg-kaki-clair',
  Environnement: 'bg-vert',
  Économique: 'bg-jaune',
};
