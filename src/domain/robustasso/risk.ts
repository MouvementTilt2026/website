export const riskThemes = [
  'Environnementaux',
  'Financement, Approvisionnement & Distribution',
  'Réglementaires',
  'Ressources Humaines',
  'Image & Controverses',
  'Technologiques',
  'Demande (Bénéficiaires)',
] as const;

export type RiskTheme = (typeof riskThemes)[number];

export interface Risk {
  id: string;
  theme: RiskTheme;
  name: string;
  description: string;
}

export const ratings = [1, 2, 3, 4] as const;

export type Rating = (typeof ratings)[number];

export interface RiskAssessment {
  probability: Rating;
  impact: Rating;
  maturity: Rating;
}

export const unassessedRisk: RiskAssessment = { probability: 1, impact: 1, maturity: 1 };
