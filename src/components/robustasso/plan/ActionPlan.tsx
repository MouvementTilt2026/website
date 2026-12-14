import { Info, Kanban, Lightbulb, Printer } from 'lucide-react';
import { useState } from 'react';
import {
  assessLevers,
  positionedLevers,
  priorityLevers,
} from '../../../domain/robustasso/action-plan';
import { unassessedLever, type LeverAssessment } from '../../../domain/robustasso/lever';
import { leverCatalog } from '../../../domain/robustasso/lever-catalog';
import { ExcelButton, NextButton, PdfButton } from '../ui/buttons';
import { LeverCategories } from './LeverCategories';
import { Priorisation } from './Priorisation';
import { PriorityCards } from './PriorityCards';
import { StatusBoard } from './StatusBoard';

interface ActionPlanProps {
  assessments: Record<string, LeverAssessment>;
  onChange?: (id: string, assessment: LeverAssessment) => void;
  onExport?: () => void;
  onNext?: () => void;
}

const useOpenCategories = () => {
  const [openCategories, setOpen] = useState<Set<string>>(new Set());
  const toggle = (category: string) =>
    setOpen((previous) => {
      const next = new Set(previous);
      if (!next.delete(category)) next.add(category);
      return next;
    });
  const openAll = () => setOpen(new Set(leverCatalog.map((lever) => lever.category)));
  return { openCategories, toggle, openAll };
};

export const ActionPlan = ({ assessments, onChange, onExport, onNext }: ActionPlanProps) => {
  const { openCategories, toggle, openAll } = useOpenCategories();
  const assessed = assessLevers(leverCatalog, assessments);
  const rows = assessLevers(
    leverCatalog,
    Object.fromEntries(
      leverCatalog.map((lever) => [lever.id, assessments[lever.id] ?? unassessedLever]),
    ),
  );
  const print = () => {
    openAll();
    setTimeout(() => window.print(), 300);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 pb-20">
      <div className="no-print flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="mb-2 flex items-center gap-3 text-2xl font-bold text-[#1A2F2F] md:text-3xl">
            <Kanban className="text-[#9DB280]" size={32} /> Étape 2 : évaluation des leviers
            d'action
          </h2>
          <p className="text-sm text-slate-500 md:text-lg">
            Évaluez et priorisez vos actions pour une transition robuste.
          </p>
        </div>
        {onExport && (
          <div className="flex items-center gap-2">
            <PdfButton onClick={print}>
              <Printer size={20} />
            </PdfButton>
            <ExcelButton onClick={onExport} />
          </div>
        )}
      </div>

      <div className="no-print space-y-4">
        <div className="rounded-2xl border border-[#9DB280]/20 bg-[#E1E4D1]/30 p-4 md:p-6">
          <div className="flex items-start gap-3">
            <Info className="mt-1 shrink-0 text-[#9DB280]" size={20} />
            <p className="text-sm leading-relaxed text-slate-600">
              Évaluez chaque levier d'action ci-dessous, puis retrouvez les{' '}
              <strong>grilles d'analyse visuelle</strong> (état des lieux, plan d'action et matrice
              d'Eisenhower) en bas de cette page.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-[#C3FD97]/30 bg-[#C3FD97]/20 p-4 md:p-6">
          <div className="flex items-start gap-3">
            <Lightbulb className="mt-1 shrink-0 text-[#D09639]" size={20} />
            <p className="text-sm leading-relaxed text-slate-600">
              Chaque levier d'action est proposé avec <strong>un exemple concret</strong> pour vous
              aider à mieux comprendre comment le mettre en œuvre dans votre association.
            </p>
          </div>
        </div>
      </div>

      <LeverCategories
        levers={rows}
        openCategories={openCategories}
        onToggle={toggle}
        onChange={(id, assessment) => onChange?.(id, assessment)}
      />

      <div className="space-y-16 pt-8">
        <div className="no-print text-center">
          <h3 className="mb-2 text-2xl font-bold text-[#1A2F2F] md:text-3xl">
            Étape 2 : analyse visuelle des leviers d'action
          </h3>
          <p className="text-slate-500">
            Visualisez votre stratégie d'action à travers deux matrices complémentaires.
          </p>
        </div>
        <StatusBoard levers={assessed} />
        <Priorisation levers={positionedLevers(assessed)} />
        <PriorityCards levers={priorityLevers(assessed)} />
      </div>

      <div className="no-print pt-12">
        <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-[#1A2F2F] p-8 text-white md:flex-row">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#C3FD97]">
              <Info className="text-[#1A2F2F]" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-bold">Diagnostic terminé</h4>
              <p className="text-sm text-slate-400">
                Vous avez complété l'ensemble des étapes : bravo pour ce temps accordé aux enjeux
                socio-environnementaux !
              </p>
            </div>
          </div>
          {onNext && (
            <NextButton onClick={onNext} className="bg-[#C3FD97] text-[#1A2F2F] hover:bg-[#B2DFB6]">
              Voir les prochaines étapes
            </NextButton>
          )}
        </div>
      </div>
    </div>
  );
};
