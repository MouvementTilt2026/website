import type { Rating } from './risk';

export interface Lever {
  id: string;
  theme: string;
  category: string;
  name: string;
  details: string;
  isCollective: boolean;
}

export const leverStatuses = ['none', 'keep', 'stop', 'start', 'na'] as const;

export type LeverStatus = (typeof leverStatuses)[number];

export interface LeverAssessment {
  status: LeverStatus;
  importance: Rating;
  urgency: Rating;
}

export const unassessedLever: LeverAssessment = { status: 'none', importance: 1, urgency: 1 };

export const leverStatusLabels: Record<LeverStatus, string> = {
  none: 'Non évalué',
  keep: 'Action réalisée et fonctionnelle',
  stop: 'Action réalisée mais non fonctionnelle',
  start: 'Action à faire',
  na: 'Non concerné par cette action',
};
