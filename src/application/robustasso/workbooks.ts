import { leverStatusLabels, unassessedLever } from '../../domain/robustasso/lever';
import { leverCatalog } from '../../domain/robustasso/lever-catalog';
import { maturityScale } from '../../domain/robustasso/levels';
import { riskThemes, unassessedRisk, type Risk } from '../../domain/robustasso/risk';
import { riskCatalog } from '../../domain/robustasso/risk-catalog';
import {
  average,
  criticalityLevel,
  criticalityScore,
  levelLabels,
  round,
} from '../../domain/robustasso/scoring';
import type { Evaluation } from '../../domain/robustasso/evaluation';

export type CellValue = string | number;

export interface Sheet {
  name: string;
  columnWidths: number[];
  rows: Record<string, CellValue>[];
}

export interface Workbook {
  fileName: string;
  sheets: Sheet[];
}

export type WorkbookKind = 'risks' | 'dashboard' | 'levers';

const scoreOf = (risks: Evaluation['risks'], risk: Risk) => {
  const assessment = risks[risk.id] ?? unassessedRisk;
  const score = round(criticalityScore(assessment));
  return { assessment, score, level: levelLabels[criticalityLevel(score)] };
};

const riskRows = ({ risks }: Evaluation) =>
  riskCatalog.map((risk, index) => {
    const { assessment, score, level } = scoreOf(risks, risk);
    return {
      'N°': index + 1,
      Catégorie: risk.theme,
      Thématique: risk.theme,
      Risque: risk.name,
      Description: risk.description,
      'Fréquence (F)': assessment.probability,
      'Gravité (G)': assessment.impact,
      'Maturité (M)': assessment.maturity,
      'Niveau de maturité': maturityScale[assessment.maturity].label,
      'Score de criticité': score,
      'Niveau de risque': level,
    };
  });

const dashboardRows = ({ risks }: Evaluation) =>
  riskCatalog.map((risk, index) => {
    const { assessment, score, level } = scoreOf(risks, risk);
    return {
      'N°': index + 1,
      Catégorie: risk.theme,
      Risque: risk.name,
      Fréquence: assessment.probability,
      Gravité: assessment.impact,
      Maturité: assessment.maturity,
      Score: score,
      Niveau: level,
    };
  });

const themeRows = ({ risks }: Evaluation) =>
  riskThemes.map((theme) => {
    const scores = riskCatalog
      .filter((risk) => risk.theme === theme)
      .map((risk) => criticalityScore(risks[risk.id] ?? unassessedRisk));
    const mean = average(scores);
    return {
      Thématique: theme,
      'Nombre de risques': scores.length,
      'Score moyen': round(mean),
      'Niveau moyen': levelLabels[criticalityLevel(mean)],
    };
  });

const leverRows = ({ levers }: Evaluation) =>
  leverCatalog.map((lever, index) => {
    const { status, importance, urgency } = levers[lever.id] ?? unassessedLever;
    return {
      'N°': index + 1,
      Catégorie: lever.category,
      Thématique: lever.theme,
      Levier: lever.name,
      Détails: lever.details,
      'État des lieux': status === 'na' ? 'Non concerné' : leverStatusLabels[status],
      Importance: importance,
      Urgence: urgency,
      'Score (I × U)': importance * urgency,
      'Action collective': lever.isCollective ? 'Oui' : 'Non',
    };
  });

const builders: Record<WorkbookKind, (evaluation: Evaluation) => Workbook> = {
  risks: (evaluation) => ({
    fileName: 'RobustAsso_Evaluation_Risques.xlsx',
    sheets: [
      {
        name: 'Évaluation des risques',
        columnWidths: [5, 25, 20, 40, 50, 14, 12, 12, 18, 18, 16],
        rows: riskRows(evaluation),
      },
    ],
  }),
  dashboard: (evaluation) => {
    const rows = dashboardRows(evaluation);
    const top = [...rows].sort((a, b) => b.Score - a.Score).slice(0, 10);
    return {
      fileName: 'RobustAsso_Tableau_de_Bord.xlsx',
      sheets: [
        { name: 'Tous les risques', columnWidths: [5, 25, 40, 10, 10, 10, 8, 12], rows },
        {
          name: 'Top 10 priorités',
          columnWidths: [],
          rows: top.map((row, index) => ({ Priorité: index + 1, ...row })),
        },
        {
          name: 'Synthèse par thématique',
          columnWidths: [30, 18, 14, 14],
          rows: themeRows(evaluation),
        },
      ],
    };
  },
  levers: (evaluation) => ({
    fileName: 'RobustAsso_Leviers_Action.xlsx',
    sheets: [
      {
        name: "Leviers d'action",
        columnWidths: [5, 30, 20, 40, 60, 35, 12, 10, 14, 16],
        rows: leverRows(evaluation),
      },
    ],
  }),
};

export const buildWorkbook = (kind: WorkbookKind, evaluation: Evaluation) =>
  builders[kind](evaluation);
