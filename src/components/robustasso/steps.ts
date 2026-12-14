export type Step = 'intro' | 'critique' | 'risks' | 'risk_dashboard' | 'kanban' | 'next_steps';

export const stepTitles: Record<Step, string> = {
  intro: 'Présentation',
  critique: 'Avant de commencer',
  risks: 'Évaluation des risques',
  risk_dashboard: 'Tableau de bord',
  kanban: "Leviers d'action",
  next_steps: 'Et après ?',
};
