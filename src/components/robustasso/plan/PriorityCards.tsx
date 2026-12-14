import { CheckCircle2 } from 'lucide-react';
import { priorityScore, type AssessedLever } from '../../../domain/robustasso/action-plan';
import { SectionTitle } from './SectionTitle';

const figure = 'text-[9px] font-black text-slate-400 uppercase';

export const PriorityCards = ({ levers }: { levers: AssessedLever[] }) => (
  <div className="break-before-page space-y-8">
    <div className="flex flex-col gap-2">
      <SectionTitle
        title="Mon plan d'action"
        badge="bg-blue-100 text-blue-600"
        icon={<CheckCircle2 size={24} />}
      />
      <p className="px-4 text-sm text-slate-500 italic">
        Affichage des leviers prioritaires ayant un score (Importance × Urgence) supérieur ou égal à
        4.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {levers.map((lever) => (
        <div
          key={lever.id}
          className="flex flex-col gap-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-xs"
        >
          <div className="flex items-start justify-between">
            <span className="text-xs font-bold text-slate-300">{lever.number}.</span>
            <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-500 uppercase">
              {lever.category}
            </span>
          </div>
          <div className="flex-1">
            <div className="mb-2 text-sm font-bold text-[#1A2F2F]">{lever.name}</div>
            <p className="line-clamp-3 text-[10px] leading-relaxed text-slate-500">
              {lever.details}
            </p>
          </div>
          <div className="flex gap-4 border-t border-slate-50 pt-4">
            <div className="flex flex-col">
              <span className={figure}>Importance</span>
              <span className="text-xs font-bold">{lever.assessment.importance}</span>
            </div>
            <div className="flex flex-col">
              <span className={figure}>Urgence</span>
              <span className="text-xs font-bold text-[#BC5B2E]">{lever.assessment.urgency}</span>
            </div>
            <div className="ml-auto flex flex-col">
              <span className={figure}>Score</span>
              <span className="text-xs font-bold text-[#1A2F2F]">
                {priorityScore(lever.assessment)}
              </span>
            </div>
          </div>
        </div>
      ))}
      {levers.length === 0 && (
        <div className="col-span-full flex h-40 items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 text-sm font-bold text-slate-300 italic">
          Aucun levier n'atteint un score supérieur ou égal à 4 pour le moment.
        </div>
      )}
    </div>
  </div>
);
