import type { ImageAsset } from '../blocks/page-block';

export const territories = ['Local', 'National', 'International'] as const;
export const themes = [
  'Modèle socio-économique',
  'Gouvernance',
  'Pratiques managériales',
  'Pratiques opérationnelles & technologiques',
] as const;
export const dimensions = ['Social', 'Environnement', 'Économique'] as const;
export const levers = [
  'Décider avec les personnes concernées',
  'Densifier avant de croître',
  "S'attaquer aux causes, pas qu'aux symptômes",
  "S'allier plutôt que se faire concurrence",
  'Essaimer, transmettre et partager',
  'Consolider son modèle économique et savoir montrer sa valeur',
  'Aligner ses pratiques internes et ses valeurs',
  "Tisser ensemble l'écologique et le social",
] as const;

export type Territory = (typeof territories)[number];
export type Theme = (typeof themes)[number];
export type Dimension = (typeof dimensions)[number];
export type Lever = (typeof levers)[number];

export interface Practice {
  title: string;
  theme: Theme;
  dimensions: Dimension[];
  levers: Lever[];
  text: string;
}

export interface AtlasAssociation {
  slug: string;
  name: string;
  tagline: string;
  sectors: string[];
  territories: Territory[];
  territoryLabel: string;
  city: string;
  latitude: number;
  longitude: number;
  created: number;
  employees: number;
  employeesLabel: string;
  budget: number;
  budgetLabel: string;
  volunteers: string;
  beneficiaries: string;
  financing: string;
  description: string;
  stakes: string;
  strength: string;
  obstacle: string;
  website?: string | undefined;
  email?: string | undefined;
  logo: ImageAsset;
  logoAlt?: string | undefined;
  sheet?: string | undefined;
  practices: Practice[];
}
