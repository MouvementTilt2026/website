import type { Lever, LeverAssessment } from './lever';

export type Quadrant = 'urgentImportant' | 'important' | 'urgent' | 'neither';

export type AssessedLever = Lever & { number: number; assessment: LeverAssessment };

export const quadrantOf = ({ importance, urgency }: LeverAssessment): Quadrant => {
  if (importance >= 3) return urgency >= 3 ? 'urgentImportant' : 'important';
  return urgency >= 3 ? 'urgent' : 'neither';
};

export const priorityScore = ({ importance, urgency }: LeverAssessment) => importance * urgency;

export const assessLevers = (
  catalog: Lever[],
  assessments: Record<string, LeverAssessment>,
): AssessedLever[] =>
  catalog.flatMap((lever, index) => {
    const assessment = assessments[lever.id];
    return assessment ? [{ ...lever, number: index + 1, assessment }] : [];
  });

export const positionedLevers = (levers: AssessedLever[]) =>
  levers.filter(({ assessment }) => assessment.importance > 1 || assessment.urgency > 1);

export const priorityLevers = (levers: AssessedLever[]) =>
  positionedLevers(levers).filter(({ assessment }) => priorityScore(assessment) >= 4);
