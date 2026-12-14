import { describe, expect, it } from 'vitest';
import { buildWorkbook } from '../../../src/application/robustasso/workbooks';
import {
  assessLevers,
  priorityLevers,
  quadrantOf,
} from '../../../src/domain/robustasso/action-plan';
import { restoreEvaluation } from '../../../src/domain/robustasso/evaluation';
import { leverCatalog } from '../../../src/domain/robustasso/lever-catalog';
import { riskCatalog } from '../../../src/domain/robustasso/risk-catalog';
import {
  assessRisks,
  criticalityLevel,
  grossLevel,
  maturityLevel,
  overall,
  rankRisks,
  themeStatistics,
} from '../../../src/domain/robustasso/scoring';
import { decodeTransfer, encodeTransfer } from '../../../src/domain/robustasso/transfer';

const evaluation = restoreEvaluation(
  {
    'env-1': { probability: 4, impact: 4, maturity: 1 },
    'env-2': { probability: 3, impact: 3, maturity: 2 },
    'env-3': { probability: 1, impact: 1, maturity: 1 },
  },
  { 'lev-1': { status: 'start', importance: 4, urgency: 3 } },
);
const risks = assessRisks(riskCatalog, evaluation.risks);

describe('risk scoring', () => {
  it('has the 35 risks and 45 levers of the former tool', () => {
    expect([riskCatalog.length, leverCatalog.length]).toEqual([35, 45]);
  });

  it.each([
    [2, 'low'],
    [2.1, 'moderate'],
    [6.1, 'high'],
    [10.1, 'critical'],
  ])('rates a criticality of %d as %s', (score, level) => {
    expect(criticalityLevel(score)).toBe(level);
  });

  it('keeps inclusive thresholds for the gross risk and the maturity', () => {
    expect([grossLevel(4), grossLevel(12)]).toEqual(['moderate', 'critical']);
    expect([maturityLevel(1.5), maturityLevel(3.5)]).toEqual(['vulnerable', 'secured']);
  });

  it('ranks by criticality and ignores risks left at 1 × 1', () => {
    expect(rankRisks(risks).map((risk) => [risk.id, risk.number])).toEqual([
      ['env-1', 1],
      ['env-2', 2],
    ]);
  });

  it('averages each theme, then the themes', () => {
    const statistics = themeStatistics(risks);
    expect(statistics).toHaveLength(7);
    expect(statistics[0]!.criticality).toBeGreaterThan(statistics[1]!.criticality);
    expect(overall(statistics, 'maturity')).toBeCloseTo(1, 0);
  });
});

describe('action plan', () => {
  it('places levers in the Eisenhower quadrants', () => {
    const quadrant = (importance: 1 | 3, urgency: 1 | 3) =>
      quadrantOf({ status: 'none', importance, urgency });
    expect([quadrant(3, 3), quadrant(3, 1), quadrant(1, 3), quadrant(1, 1)]).toEqual([
      'urgentImportant',
      'important',
      'urgent',
      'neither',
    ]);
  });

  it('keeps levers scoring 4 or more', () => {
    const levers = assessLevers(leverCatalog, evaluation.levers);
    expect(priorityLevers(levers).map((lever) => lever.id)).toEqual(['lev-1']);
  });
});

describe('workbooks', () => {
  it('lists the dashboard sheets with the ten highest scores', () => {
    const [all, top, themes] = buildWorkbook('dashboard', evaluation).sheets;
    expect(all!.rows).toHaveLength(35);
    expect(top!.rows).toHaveLength(10);
    expect(top!.rows[0]).toMatchObject({ Priorité: 1, 'N°': 1, Score: 16, Niveau: 'Critique' });
    expect(themes!.rows).toHaveLength(7);
  });

  it('describes every risk and lever', () => {
    expect(buildWorkbook('risks', evaluation).sheets[0]!.rows[1]).toMatchObject({
      'Score de criticité': 4.5,
      'Niveau de risque': 'Modéré',
      'Niveau de maturité': 'Vulnérable',
    });
    expect(buildWorkbook('levers', evaluation).sheets[0]!.rows[0]).toMatchObject({
      'État des lieux': 'Action à faire',
      'Score (I × U)': 12,
    });
  });
});

describe('saved and transferred inputs', () => {
  it('replaces invalid values and ignores unknown entries', () => {
    const { risks: restored } = restoreEvaluation({ 'env-1': { probability: 9 }, other: {} }, 'x');
    expect(restored['env-1']).toEqual({ probability: 1, impact: 1, maturity: 1 });
    expect(Object.keys(restored)).toHaveLength(35);
  });

  it('survives the trip through the address fragment', () => {
    expect(decodeTransfer(encodeTransfer(evaluation))).toEqual(evaluation);
  });

  it.each(['', '#autre', '#transfer=%%%', '#transfer=bm9u'])('rejects %s', (hash) => {
    expect(decodeTransfer(hash)).toBeUndefined();
  });
});
