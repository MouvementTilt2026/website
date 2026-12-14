import { riskThemes, type Risk, type RiskAssessment, type RiskTheme } from './risk';

export type Level = 'low' | 'moderate' | 'high' | 'critical';

export type MaturityLevel = 'critical' | 'vulnerable' | 'controlled' | 'secured';

export const levelLabels: Record<Level, string> = {
  low: 'Faible',
  moderate: 'Modéré',
  high: 'Élevé',
  critical: 'Critique',
};

export const maturityLabels: Record<MaturityLevel, string> = {
  critical: 'Critique',
  vulnerable: 'Vulnérable',
  controlled: 'Sous contrôle',
  secured: 'Sécurisé',
};

export const round = (value: number) => Math.round(value * 10) / 10;

export const grossScore = ({ probability, impact }: RiskAssessment) => probability * impact;

export const criticalityScore = (assessment: RiskAssessment) =>
  grossScore(assessment) / assessment.maturity;

export const criticalityLevel = (score: number): Level => {
  if (score > 10) return 'critical';
  if (score > 6) return 'high';
  return score > 2 ? 'moderate' : 'low';
};

export const grossBarLevel = (score: number): Level => {
  if (score > 12) return 'critical';
  if (score > 8) return 'high';
  return score > 4 ? 'moderate' : 'low';
};

export const grossLevel = (score: number): Level => {
  if (score >= 12) return 'critical';
  if (score >= 8) return 'high';
  return score >= 4 ? 'moderate' : 'low';
};

export const maturityLevel = (maturity: number): MaturityLevel => {
  if (maturity >= 3.5) return 'secured';
  if (maturity >= 2.5) return 'controlled';
  return maturity >= 1.5 ? 'vulnerable' : 'critical';
};

export type AssessedRisk = Risk & { number: number; assessment: RiskAssessment };

export const assessRisks = (
  catalog: Risk[],
  assessments: Record<string, RiskAssessment>,
): AssessedRisk[] =>
  catalog.flatMap((risk, index) => {
    const assessment = assessments[risk.id];
    return assessment ? [{ ...risk, number: index + 1, assessment }] : [];
  });

export const isPositioned = ({ assessment }: AssessedRisk) =>
  assessment.probability !== 1 || assessment.impact !== 1;

export const rankRisks = (risks: AssessedRisk[], count = 10) =>
  risks
    .filter(isPositioned)
    .sort((a, b) => criticalityScore(b.assessment) - criticalityScore(a.assessment))
    .slice(0, count);

export interface ThemeStatistics {
  theme: RiskTheme;
  criticality: number;
  gross: number;
  maturity: number;
}

export const average = (values: number[]) =>
  values.reduce((sum, value) => sum + value, 0) / values.length;

export const themeStatistics = (risks: AssessedRisk[]): ThemeStatistics[] =>
  riskThemes.flatMap((theme) => {
    const assessments = risks.filter((risk) => risk.theme === theme).map((risk) => risk.assessment);
    if (assessments.length === 0) return [];
    const mean = (value: (assessment: RiskAssessment) => number) =>
      round(average(assessments.map(value)));
    return [
      {
        theme,
        criticality: mean(criticalityScore),
        gross: mean(grossScore),
        maturity: mean((assessment) => assessment.maturity),
      },
    ];
  });

export const overall = (
  statistics: ThemeStatistics[],
  key: 'criticality' | 'gross' | 'maturity',
) => (statistics.length === 0 ? 0 : round(average(statistics.map((entry) => entry[key]))));
