import { AlertTriangle, CheckCircle2, Search } from 'lucide-react';
import { Disclosure } from '../ui/Disclosure';

export const ProsCons = () => (
  <Disclosure
    className="mb-6 overflow-hidden rounded-2xl border border-slate-100 bg-white"
    header={
      <div className="flex items-center gap-3">
        <Search className="text-[#5A7878]" size={24} />
        <h3 className="text-lg font-bold text-[#1A2F2F] md:text-xl">
          Connaître les avantages et limites de cet outil
        </h3>
      </div>
    }
  >
    <div className="px-5 pb-6 md:px-6">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h4 className="flex items-center gap-2 text-base font-bold text-[#335353]">
            <CheckCircle2 size={20} /> Avantages
          </h4>
          <ul className="space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#9DB280]" /> Accessibilité et
              fluidité d'utilisation de l'outil
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#9DB280]" /> Vision
              transversale et systémique, alliant risques et solutions d'actions
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#9DB280]" /> Support de
              discussion pour vos instances et avec vos partenaires
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="flex items-center gap-2 text-base font-bold text-[#BC5B2E]">
            <AlertTriangle size={20} /> Limites
          </h4>
          <ul className="space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-[#BC5B2E]" /> Subjectivité
              inhérente à l'auto-évaluation et vision à un instant t, d'où la présence de la date
              sur les PDF
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-[#BC5B2E]" /> Ne remplace pas
              un audit expert approfondi et un accompagnement spécifique
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-[#BC5B2E]" /> Nécessite une
              connaissance et/ou une transparence interne
            </li>
          </ul>
        </div>
      </div>
    </div>
  </Disclosure>
);
