import { Briefcase, ChevronDown, ChevronUp, Landmark, Lightbulb } from 'lucide-react';
import type { AssessedLever } from '../../../domain/robustasso/action-plan';
import type { LeverAssessment } from '../../../domain/robustasso/lever';
import { LeverRow } from './LeverRow';

const icons: Record<string, typeof Lightbulb> = {
  'Modèle & gouvernance': Landmark,
  'Pratiques opérationnelles et managériales': Briefcase,
};
const iconColors: Record<string, string> = {
  'Modèle & gouvernance': 'text-[#BC5B2E]',
  'Pratiques opérationnelles et managériales': 'text-[#9DB280]',
};

interface LeverCategoriesProps {
  levers: AssessedLever[];
  openCategories: Set<string>;
  onToggle: (category: string) => void;
  onChange: (id: string, assessment: LeverAssessment) => void;
}

export const LeverCategories = (props: LeverCategoriesProps) => {
  const { levers, openCategories, onToggle, onChange } = props;
  const categories = [...new Set(levers.map((lever) => lever.category))];
  return (
    <div className="space-y-4">
      {categories.map((category) => {
        const members = levers.filter((lever) => lever.category === category);
        const isOpen = openCategories.has(category);
        const Icon = icons[category] ?? Lightbulb;
        const Chevron = isOpen ? ChevronUp : ChevronDown;
        return (
          <div
            key={category}
            className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xs"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => onToggle(category)}
              className="flex w-full items-center justify-between gap-3 p-5 transition-colors hover:bg-slate-50 md:p-6"
            >
              <div className="flex items-center gap-3">
                <Icon className={iconColors[category] ?? 'text-[#D09639]'} size={20} />
                <h3 className="text-base font-bold text-[#1A2F2F] md:text-lg">{category}</h3>
                <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-500">
                  {members.length} leviers
                </span>
              </div>
              <Chevron size={20} className="text-slate-400" />
            </button>
            {isOpen && (
              <div className="space-y-4 px-4 pb-6 md:px-6">
                {members.map((lever) => (
                  <LeverRow
                    key={lever.id}
                    lever={lever}
                    onChange={(assessment) => onChange(lever.id, assessment)}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
