import { ChevronDown, Info } from 'lucide-react';
import type { AssessedRisk } from '../../../domain/robustasso/scoring';

interface GuideProps {
  groups: { title: string; subtitle?: string; risks: AssessedRisk[] }[];
  isOpen: boolean;
  onToggle: () => void;
}

const HowToRead = () => (
  <div className="space-y-4 text-sm leading-relaxed text-slate-600">
    <p>
      La matrice croise la <strong>Gravité</strong> (axe vertical) et la <strong>Fréquence</strong>{' '}
      (axe horizontal).
    </p>
    <p>
      Chaque point représente un risque identifié. Sa <strong>couleur</strong> indique sa criticité
      finale (G × F / M) :
    </p>
    <ul className="list-disc space-y-1 pl-5">
      <li>
        <span className="font-bold text-[#9DB280]">Vert</span> : faible (≤ 2). Risque maîtrisé.
      </li>
      <li>
        <span className="font-bold text-[#D09639]">Orange</span> : modéré (&gt; 2 à 6). Risque à
        surveiller.
      </li>
      <li>
        <span className="font-bold text-[#E18392]">Rose</span> : élevé (&gt; 6 à 10). Action
        nécessaire.
      </li>
      <li>
        <span className="font-bold text-[#BC5B2E]">Rouge</span> : critique (&gt; 10). Priorité
        absolue.
      </li>
    </ul>
    <p>
      La <strong>taille du point</strong> reflète votre maturité : plus le point est gros, moins
      vous êtes mature face à ce risque (1 = critique, 4 = sécurisé).
    </p>
  </div>
);

export const Guide = ({ groups, isOpen, onToggle }: GuideProps) => (
  <div className="mb-16">
    <div className="overflow-hidden rounded-3xl border border-[#9DB280]/20 bg-[#E1E4D1]/30">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="no-print flex w-full items-center justify-between p-6 text-left"
      >
        <h3 className="flex items-center gap-2 text-base font-bold text-[#1A2F2F]">
          <Info size={18} className="text-[#9DB280]" /> À lire : Comprendre les matrices et lexique
          des risques positionnés
        </h3>
        <ChevronDown
          size={20}
          className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div className={`${isOpen ? 'block' : 'hidden'} px-6 pb-6 print:block!`}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <h4 className="mb-3 flex items-center gap-2 text-sm font-bold tracking-wider text-[#1A2F2F] uppercase">
              Comprendre la matrice
            </h4>
            <HowToRead />
          </div>
          <div>
            <h4 className="mb-3 text-sm font-bold tracking-wider text-[#1A2F2F] uppercase">
              Lexique des risques positionnés
            </h4>
            <div className="space-y-6">
              {groups.map((group) => (
                <div key={group.title}>
                  <h5 className="mb-2 text-xs font-bold tracking-widest text-[#9DB280] uppercase">
                    {group.title}
                  </h5>
                  {group.subtitle && (
                    <p className="mb-2 text-[10px] text-slate-400">{group.subtitle}</p>
                  )}
                  <div className="space-y-1">
                    {group.risks.map((risk) => (
                      <div
                        key={risk.id}
                        className="flex items-start gap-2 border-b border-slate-200/50 py-1 text-sm leading-tight last:border-0"
                      >
                        <span className="w-5 shrink-0 font-bold text-[#1A2F2F]">
                          {risk.number}.
                        </span>
                        <span className="text-slate-600">{risk.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="hidden p-6 print:block">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#1A2F2F]">
          <Info size={18} className="text-[#9DB280]" /> Comprendre les matrices et lexique des
          risques positionnés
        </h3>
      </div>
    </div>
  </div>
);
