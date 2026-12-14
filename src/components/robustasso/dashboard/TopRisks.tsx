import { Target } from 'lucide-react';
import {
  criticalityLevel,
  criticalityScore,
  levelLabels,
  round,
  type AssessedRisk,
  type Level,
} from '../../../domain/robustasso/scoring';

const badges: Record<Level, string> = {
  critical: 'bg-[#BC5B2E] text-white',
  high: 'bg-[#E18392] text-white',
  moderate: 'bg-[#D09639] text-white',
  low: 'bg-[#B2DFB6] text-[#1A2F2F]',
};

export const TopRisks = ({ risks }: { risks: AssessedRisk[] }) => (
  <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8">
    <h3 className="mb-2 flex items-center gap-3 text-2xl font-bold text-[#1A2F2F]">
      <Target className="text-[#BC5B2E]" /> Top 10 des priorités (criticité)
    </h3>
    <p className="mb-8 text-xs text-slate-500">Criticité = (Gravité × Fréquence) / Maturité</p>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {risks.map((risk, index) => {
        const score = round(criticalityScore(risk.assessment));
        const level = criticalityLevel(score);
        return (
          <div
            key={risk.id}
            className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs transition-all hover:shadow-md"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1A2F2F] text-xs font-bold text-white">
              {index + 1}
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="mb-1 truncate text-sm leading-tight font-bold text-[#1A2F2F]">
                {risk.name}
              </h4>
              <div className="flex items-center gap-3 text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                <span className="truncate">{risk.theme}</span>
                <span className="h-1 w-1 shrink-0 rounded-full bg-slate-200" />
                <span className="shrink-0">Score: {score}</span>
              </div>
            </div>
            <div
              className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-black uppercase ${badges[level]}`}
            >
              {levelLabels[level]}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
