import { Zap } from 'lucide-react';
import type { AssessedLever } from '../../../domain/robustasso/action-plan';
import { EisenhowerGrid } from './EisenhowerGrid';
import { quadrants } from './quadrants';
import { SectionTitle } from './SectionTitle';

export const Priorisation = ({ levers }: { levers: AssessedLever[] }) => (
  <div className="break-before-page space-y-8">
    <SectionTitle
      title="Matrice de priorisation (Eisenhower)"
      badge="bg-red-100 text-red-600"
      icon={<Zap size={24} />}
    />
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-xs md:p-8">
        <EisenhowerGrid levers={levers} />
      </div>
    </div>

    <div className="flex flex-col items-center gap-3">
      <div className="flex w-full max-w-md flex-wrap items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-3">
        <span className="text-[9px] font-bold text-slate-400 uppercase">Couleur = quadrant :</span>
        <div className="flex flex-wrap items-center gap-4">
          {Object.values(quadrants).map((quadrant) => (
            <div key={quadrant.label} className="flex items-center gap-1.5">
              <div className={`h-2 w-2 rounded-full ${quadrant.dot}`} />
              <span className="text-[9px] font-bold text-slate-600">
                {quadrant.label} — {quadrant.action}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
      <h5 className="mb-4 text-sm font-bold tracking-wider text-[#1A2F2F] uppercase">
        Lexique des leviers positionnés
      </h5>
      <div className="grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2">
        {levers.map((lever) => (
          <div key={lever.id} className="flex items-start gap-3 text-sm leading-tight">
            <span className="w-4 shrink-0 font-bold text-[#1A2F2F]">{lever.number}.</span>
            <span className="text-slate-600">{lever.name}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
