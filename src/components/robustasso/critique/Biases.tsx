import { ChevronDown, ChevronUp, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import { Disclosure } from '../ui/Disclosure';
import { biases } from './bias-list';

export const Biases = () => {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <Disclosure
      className="mb-6 overflow-hidden rounded-2xl border border-slate-100 bg-white"
      header={
        <div className="flex items-center gap-3">
          <Lightbulb className="text-[#D09639]" size={24} />
          <h3 className="text-lg font-bold text-[#1A2F2F] md:text-xl">
            Comment prendre en compte nos biais cognitifs ?
          </h3>
        </div>
      }
    >
      <div className="space-y-4 px-5 pb-6 md:px-6">
        {biases.map((bias) => (
          <div
            key={bias.title}
            className="overflow-hidden rounded-xl border border-slate-100 bg-slate-50"
          >
            <button
              type="button"
              aria-expanded={expanded === bias.title}
              onClick={() => setExpanded(expanded === bias.title ? null : bias.title)}
              className="flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-slate-100/50"
            >
              <div className="mt-0.5">{bias.icon}</div>
              <div className="flex-1">
                <h4 className="mb-1 text-sm font-bold text-[#1A2F2F] md:text-base">{bias.title}</h4>
                <p className="text-xs text-slate-500 md:text-sm">{bias.desc}</p>
              </div>
              <div className="mt-1 text-slate-400">
                {expanded === bias.title ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
            </button>
            {expanded === bias.title && (
              <div className="px-11 pb-4">
                <p className="rounded-lg border border-[#9DB280]/20 bg-[#9DB280]/10 p-3 text-xs font-medium text-[#335353] md:text-sm">
                  {bias.advice}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </Disclosure>
  );
};
