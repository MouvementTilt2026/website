import { leverStatuses, unassessedLever, type LeverAssessment, type LeverStatus } from './lever';
import { leverCatalog } from './lever-catalog';
import { ratings, unassessedRisk, type Rating, type RiskAssessment } from './risk';
import { riskCatalog } from './risk-catalog';

export interface Evaluation {
  risks: Record<string, RiskAssessment>;
  levers: Record<string, LeverAssessment>;
}

const asRecord = (value: unknown): Record<string, unknown> =>
  typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {};

const rating = (value: unknown): Rating =>
  ratings.includes(value as Rating) ? (value as Rating) : 1;

const status = (value: unknown): LeverStatus =>
  leverStatuses.includes(value as LeverStatus) ? (value as LeverStatus) : 'none';

const toRisk = (value: unknown): RiskAssessment => {
  const { probability, impact, maturity } = asRecord(value);
  return { probability: rating(probability), impact: rating(impact), maturity: rating(maturity) };
};

const toLever = (value: unknown): LeverAssessment => {
  const { status: stored, importance, urgency } = asRecord(value);
  return { status: status(stored), importance: rating(importance), urgency: rating(urgency) };
};

const completeFrom = <Entry>(
  catalog: { id: string }[],
  stored: unknown,
  read: (value: unknown) => Entry,
  fallback: Entry,
) => {
  const entries = asRecord(stored);
  return Object.fromEntries(
    catalog.map(({ id }) => [id, Object.hasOwn(entries, id) ? read(entries[id]) : fallback]),
  );
};

export const restoreEvaluation = (risks: unknown, levers: unknown): Evaluation => ({
  risks: completeFrom(riskCatalog, risks, toRisk, unassessedRisk),
  levers: completeFrom(leverCatalog, levers, toLever, unassessedLever),
});
