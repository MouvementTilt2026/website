import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import { impactScale, maturityScale, probabilityScale } from '../../../domain/robustasso/levels';
import { ratings } from '../../../domain/robustasso/risk';
import { Methodology } from './Methodology';

const columns = [
  {
    title: 'Gravité (G)',
    question: "Quel est l'impact potentiel du risque sur l'organisation ?",
    scale: impactScale,
    heading: 'text-[#BC5B2E]',
    badge: 'bg-[#BC5B2E]/10',
  },
  {
    title: 'Fréquence (F)',
    question: 'Quelle est la probabilité que le risque se produise ?',
    scale: probabilityScale,
    heading: 'text-[#D09639]',
    badge: 'bg-[#D09639]/10',
  },
  {
    title: 'Maturité (M)',
    question: 'Quel est votre niveau de maturité face à ce risque ?',
    scale: maturityScale,
    heading: 'text-[#9DB280]',
    badge: 'bg-[#9DB280]/10',
  },
];

interface LexiconProps {
  isOpen: boolean;
  isPrinting: boolean;
  onToggle: () => void;
}

export const Lexicon = ({ isOpen, isPrinting, onToggle }: LexiconProps) => (
  <div
    className={`overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xs ${isPrinting ? 'print-lexique-compact' : ''}`}
  >
    <button
      type="button"
      aria-expanded={isOpen}
      onClick={onToggle}
      className="flex w-full items-center justify-between gap-3 p-6 transition-colors hover:bg-slate-50 md:p-8"
    >
      <div className="flex items-center gap-3">
        <Info className="shrink-0 text-[#BC5B2E]" size={24} />
        <h3 className="text-left text-xl font-bold text-[#1A2F2F]">
          À lire : lexique d'évaluation et méthodologie
        </h3>
      </div>
      {isOpen ? (
        <ChevronUp size={24} className="text-slate-400" />
      ) : (
        <ChevronDown size={24} className="text-slate-400" />
      )}
    </button>

    {isOpen && (
      <div className="space-y-8 px-6 pb-6 md:px-8 md:pb-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {columns.map((column, index) => (
            <div key={column.title} className="space-y-4">
              <h4 className={`flex items-center gap-2 text-base font-bold ${column.heading}`}>
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${column.badge}`}
                >
                  {index + 1}
                </span>
                {column.title}
              </h4>
              <p className="text-sm text-slate-500 italic">{column.question}</p>
              <div className="space-y-2">
                {ratings.map((rating) => {
                  const { label, detail, example } = column.scale[rating];
                  return (
                    <div key={rating} className="rounded-xl border border-slate-100 bg-white p-3">
                      <span className="text-sm font-bold text-[#1A2F2F]">
                        {rating} ({label})
                      </span>
                      <p className="text-sm leading-tight text-slate-600">{detail}</p>
                      {example && (
                        <p className="mt-1 text-xs text-slate-400 italic">Ex: {example}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <Methodology />
      </div>
    )}
  </div>
);
