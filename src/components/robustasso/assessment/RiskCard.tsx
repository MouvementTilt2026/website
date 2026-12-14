import { Globe } from 'lucide-react';
import { impactScale, maturityScale, probabilityScale } from '../../../domain/robustasso/levels';
import type { Risk, RiskAssessment } from '../../../domain/robustasso/risk';
import {
  criticalityLevel,
  criticalityScore,
  levelLabels,
  round,
} from '../../../domain/robustasso/scoring';
import { levelColors, themeColors } from '../ui/colors';
import { LevelInput } from './LevelInput';

interface RiskCardProps {
  risk: Risk;
  number: number;
  assessment: RiskAssessment;
  compact: boolean;
  onChange: (assessment: RiskAssessment) => void;
}

const inputs = [
  {
    key: 'probability',
    label: 'FRÉQUENCE (F)',
    scale: probabilityScale,
    accent: 'accent-[#D09639]',
    selected: 'bg-[#D09639]',
  },
  {
    key: 'impact',
    label: 'GRAVITÉ (G)',
    scale: impactScale,
    accent: 'accent-[#BC5B2E]',
    selected: 'bg-[#BC5B2E]',
  },
  {
    key: 'maturity',
    label: 'MATURITÉ (M)',
    scale: maturityScale,
    accent: 'accent-[#9DB280]',
    selected: 'bg-[#9DB280]',
  },
] as const;

export const RiskCard = ({ risk, number, assessment, compact, onChange }: RiskCardProps) => {
  const score = round(criticalityScore(assessment));
  const level = criticalityLevel(score);
  const color = themeColors[risk.theme];
  return (
    <div
      className={`overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xs transition-shadow hover:shadow-md ${compact ? 'print-risk-card' : ''}`}
    >
      <div className="p-4 md:p-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1A2F2F] text-xs font-bold text-white">
                {number}
              </span>
              <span
                className="flex items-center gap-1.5 rounded-lg border px-3 py-1 text-[10px] font-bold tracking-wider text-[#1A2F2F] uppercase"
                style={{ backgroundColor: `${color}30`, borderColor: `${color}50` }}
              >
                <Globe size={12} /> {risk.theme}
              </span>
            </div>
            <h3 className="text-lg font-bold text-[#1A2F2F] md:text-2xl">{risk.name}</h3>
            <p className="text-sm leading-relaxed text-slate-500">{risk.description}</p>
          </div>
        </div>

        <div className="space-y-10">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-10">
            {inputs.map(({ key, ...input }) => (
              <LevelInput
                key={key}
                {...input}
                riskName={risk.name}
                value={assessment[key]}
                onChange={(value) => onChange({ ...assessment, [key]: value })}
              />
            ))}
          </div>

          <div className="flex flex-col items-center border-t border-slate-50 pt-6">
            <div className="flex w-full flex-col items-center justify-between gap-4 rounded-2xl border border-[#9DB280]/20 bg-[#E1E4D1]/50 p-4 inset-shadow-sm sm:flex-row md:p-6">
              <div className="flex flex-col items-center sm:items-start">
                <span className="mb-1 text-[10px] font-bold tracking-widest text-[#1A2F2F]/40 uppercase">
                  Score de criticité (G × F) / M
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-[#1A2F2F]">{score}</span>
                  <span className="text-xs font-bold text-slate-400">/ 16</span>
                </div>
              </div>
              <div
                className="rounded-full px-6 py-2 text-[10px] font-black tracking-wider text-white uppercase shadow-xs"
                style={{ backgroundColor: levelColors[level] }}
              >
                {levelLabels[level]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
