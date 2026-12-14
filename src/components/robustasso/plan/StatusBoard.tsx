import { CheckCircle2, Kanban, MinusCircle, PlayCircle, XCircle } from 'lucide-react';
import type { AssessedLever } from '../../../domain/robustasso/action-plan';
import { leverStatusLabels } from '../../../domain/robustasso/lever';
import { SectionTitle } from './SectionTitle';

const columns = [
  {
    status: 'keep',
    box: 'border-emerald-200 bg-emerald-50/30',
    icon: CheckCircle2,
    color: 'text-emerald-500',
  },
  { status: 'stop', box: 'border-red-200 bg-red-50/30', icon: XCircle, color: 'text-red-500' },
  {
    status: 'start',
    box: 'border-blue-200 bg-blue-50/30',
    icon: PlayCircle,
    color: 'text-blue-500',
  },
  {
    status: 'na',
    box: 'border-slate-200 bg-slate-50/30',
    icon: MinusCircle,
    color: 'text-slate-400',
  },
] as const;

export const StatusBoard = ({ levers }: { levers: AssessedLever[] }) => (
  <div className="break-before-page space-y-8">
    <SectionTitle
      title="État des lieux"
      badge="bg-emerald-100 text-emerald-600"
      icon={<Kanban size={24} />}
    />
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
      {columns.map(({ status, box, icon: Icon, color }) => {
        const members = levers.filter((lever) => lever.assessment.status === status);
        return (
          <div
            key={status}
            className={`flex min-h-[200px] flex-col overflow-hidden rounded-3xl border ${box}`}
          >
            <div className="flex items-center gap-2 border-b border-inherit p-4">
              <Icon className={color} size={18} />
              <h5 className="text-xs leading-tight font-bold text-[#1A2F2F]">
                {leverStatusLabels[status]}
              </h5>
            </div>
            <div className="custom-scrollbar flex-1 space-y-2 overflow-y-auto p-3">
              {members.map((lever) => (
                <div
                  key={lever.id}
                  className="rounded-xl border border-slate-100 bg-white p-3 shadow-xs"
                >
                  <div className="mb-1 flex gap-2">
                    <span className="text-[10px] font-bold text-slate-300">{lever.number}.</span>
                    <div className="text-[11px] font-bold text-[#1A2F2F]">{lever.name}</div>
                  </div>
                  <div className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">
                    {lever.category}
                  </div>
                </div>
              ))}
              {members.length === 0 && (
                <div className="flex h-full items-center justify-center p-4 text-center text-[10px] text-slate-400 italic">
                  Aucun levier dans cette catégorie
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
