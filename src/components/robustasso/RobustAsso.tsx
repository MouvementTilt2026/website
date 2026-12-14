import { useState } from 'react';
import type { WorkbookKind } from '../../application/robustasso/workbooks';
import type { Evaluation } from '../../domain/robustasso/evaluation';
import type { TeamMember } from '../../domain/robustasso/team';
import { AssessmentForm } from './assessment/AssessmentForm';
import { Critique } from './critique/Critique';
import { Dashboard } from './dashboard/Dashboard';
import { Intro } from './intro/Intro';
import type { AboutImages } from './intro/AboutTilt';
import { NextSteps } from './NextSteps';
import { PageFooter } from './PageFooter';
import { ActionPlan } from './plan/ActionPlan';
import { Sidebar } from './Sidebar';
import { stepTitles, type Step } from './steps';

export interface RobustAssoImages extends AboutImages {
  icon: string;
}

export interface RobustAssoProps {
  images: RobustAssoImages;
  team: TeamMember[];
  source: string;
  load: () => Evaluation;
  save: (evaluation: Evaluation) => void;
  exportWorkbook: (kind: WorkbookKind, evaluation: Evaluation) => void;
}

export const RobustAsso = ({
  images,
  team,
  source,
  load,
  save,
  exportWorkbook,
}: RobustAssoProps) => {
  const [step, setStep] = useState<Step>('intro');
  const [evaluation, setEvaluation] = useState(load);

  const change = <Area extends keyof Evaluation>(
    area: Area,
    id: string,
    value: Evaluation[Area][string],
  ) => {
    const next = { ...evaluation, [area]: { ...evaluation[area], [id]: value } };
    save(next);
    setEvaluation(next);
  };

  const goTo = (target: Step) => {
    setStep(target);
    window.scrollTo(0, 0);
    // The button that was used may disappear with its step, which would lose the keyboard position.
    document.getElementById('contenu')?.focus({ preventScroll: true });
  };

  const screens: Record<Step, () => React.JSX.Element> = {
    intro: () => <Intro images={images} team={team} onStart={goTo} />,
    critique: () => <Critique onNext={() => goTo('risks')} />,
    risks: () => (
      <AssessmentForm
        assessments={evaluation.risks}
        onChange={(id, assessment) => change('risks', id, assessment)}
        onExport={() => exportWorkbook('risks', evaluation)}
        onDone={() => goTo('risk_dashboard')}
      />
    ),
    risk_dashboard: () => (
      <Dashboard
        assessments={evaluation.risks}
        onExport={() => exportWorkbook('dashboard', evaluation)}
        onNext={() => goTo('kanban')}
      />
    ),
    kanban: () => (
      <ActionPlan
        assessments={evaluation.levers}
        onChange={(id, assessment) => change('levers', id, assessment)}
        onExport={() => exportWorkbook('levers', evaluation)}
        onNext={() => goTo('next_steps')}
      />
    ),
    next_steps: () => (
      <NextSteps
        printable={
          <>
            <div className="break-before-page">
              <Dashboard assessments={evaluation.risks} />
            </div>
            <div className="break-before-page">
              <ActionPlan assessments={evaluation.levers} />
            </div>
          </>
        }
      />
    ),
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar logo={images.icon} current={step} onSelect={goTo} />
      <main
        id="contenu"
        tabIndex={-1}
        className="relative min-h-screen min-w-0 flex-1 p-4 pt-16 pb-8 focus:outline-none md:ml-64 md:p-8"
      >
        {step !== 'intro' && <h1 className="sr-only">Robust'Asso : {stepTitles[step]}</h1>}
        <div className="mx-auto max-w-6xl">{screens[step]()}</div>
        <PageFooter source={source} />
      </main>
    </div>
  );
};
