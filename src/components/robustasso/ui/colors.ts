import type { RiskTheme } from '../../../domain/robustasso/risk';
import type { Level, MaturityLevel } from '../../../domain/robustasso/scoring';

export const levelColors: Record<Level, string> = {
  low: '#9DB280',
  moderate: '#D09639',
  high: '#E18392',
  critical: '#BC5B2E',
};

export const maturityColors: Record<MaturityLevel, string> = {
  secured: '#9DB280',
  controlled: '#D09639',
  vulnerable: '#E18392',
  critical: '#BC5B2E',
};

export const themeColors: Record<RiskTheme, string> = {
  Environnementaux: '#C3FD97',
  'Financement, Approvisionnement & Distribution': '#D09639',
  Réglementaires: '#BC5B2E',
  'Ressources Humaines': '#B2DFB6',
  'Image & Controverses': '#E18392',
  Technologiques: '#1A2F2F',
  'Demande (Bénéficiaires)': '#E1E4D1',
};
