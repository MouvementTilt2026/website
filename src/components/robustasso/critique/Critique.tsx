import { ArrowRight, Brain, CheckCircle2, Clock, Database, ShieldCheck, Users } from 'lucide-react';
import { Biases } from './Biases';
import { ProsCons } from './ProsCons';
import { ScopeSelector } from './ScopeSelector';

export const Critique = ({ onNext }: { onNext: () => void }) => (
  <div className="animate-in fade-in slide-in-from-bottom-4 mx-auto max-w-5xl space-y-8 duration-500">
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xs md:p-10">
      <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold text-[#1A2F2F] md:text-3xl">
        <Brain className="text-[#335353]" /> Avant de commencer
      </h2>

      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="space-y-4 rounded-2xl border border-[#B2DFB6]/30 bg-[#B2DFB6]/10 p-6">
          <Users className="text-[#335353]" size={28} />
          <h3 className="text-base font-bold text-[#1A2F2F]">Intelligence collective</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            Nous recommandons vivement de réaliser ce diagnostic en équipe (salariés, bénévoles, CA)
            pour croiser les regards.
          </p>
        </div>
        <div className="space-y-4 rounded-2xl border border-[#B2DFB6]/30 bg-[#B2DFB6]/10 p-6">
          <Clock className="text-[#335353]" size={28} />
          <h3 className="text-base font-bold text-[#1A2F2F]">Temps dédié</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            Prévoyez environ 45 à 60 minutes de réflexion posée pour obtenir des résultats
            pertinents et exploitables.
          </p>
        </div>
        <div className="space-y-4 rounded-2xl border border-[#B2DFB6]/30 bg-[#B2DFB6]/10 p-6">
          <Database className="text-[#335353]" size={28} />
          <h3 className="text-base font-bold text-[#1A2F2F]">Accès à l'information</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            Munissez-vous de vos documents stratégiques, financiers et RH pour étayer vos réponses.
          </p>
        </div>
      </div>

      <ScopeSelector />
      <Biases />
      <ProsCons />

      <div className="space-y-6">
        <div className="space-y-4 rounded-2xl border border-[#B2DFB6]/40 bg-[#B2DFB6]/20 p-6 md:p-8">
          <h3 className="flex items-center gap-2 text-lg font-bold text-[#1A2F2F] md:text-xl">
            <ShieldCheck className="text-[#335353]" /> Démarche éthique et RGPD
          </h3>
          <p className="text-sm text-[#1A2F2F] md:text-base">
            Robust'Asso est conçu pour être{' '}
            <span className="font-bold text-[#335353]">100% anonyme</span>.
          </p>
          <ul className="space-y-3 text-sm text-[#1A2F2F]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="shrink-0 text-[#335353]" size={16} />
              <span>Aucune donnée n'est sauvegardée sur nos serveurs.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="shrink-0 text-[#335353]" size={16} />
              <span>L'accès est libre et sans restriction de compte.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="shrink-0 text-[#335353]" size={16} />
              <span>
                Vos résultats sont uniquement disponibles via le PDF que vous téléchargez.
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 rounded-xl bg-[#1A2F2F] px-8 py-4 text-base font-bold text-white transition-all hover:bg-[#2A4F4F]"
        >
          J'ai compris, passer à l'étape 1 <ArrowRight size={18} />
        </button>
      </div>
    </div>
  </div>
);
