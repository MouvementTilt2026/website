import { AlertTriangle, Download, Info } from 'lucide-react';

export const Methodology = () => (
  <>
    <div className="border-t border-slate-100 pt-6">
      <div className="rounded-2xl border border-[#9DB280]/20 bg-[#E1E4D1]/30 p-4 md:p-6">
        <h4 className="mb-4 font-bold text-[#1A2F2F]">Calcul de la criticité : C = (G × F) / M</h4>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          <div className="rounded-xl border border-green-100 bg-white p-4 shadow-xs">
            <span className="mb-1 block text-[10px] font-bold text-slate-400 uppercase">
              0,25 à 2
            </span>
            <span className="mb-1 block font-bold text-green-600">Faible</span>
            <p className="text-[10px] text-slate-500">Risque maîtrisé.</p>
          </div>
          <div className="rounded-xl border border-orange-100 bg-white p-4 shadow-xs">
            <span className="mb-1 block text-[10px] font-bold text-slate-400 uppercase">
              &gt; 2 à 6
            </span>
            <span className="mb-1 block font-bold text-[#D09639]">Modéré</span>
            <p className="text-[10px] text-slate-500">Risque à surveiller.</p>
          </div>
          <div className="rounded-xl border border-pink-100 bg-white p-4 shadow-xs">
            <span className="mb-1 block text-[10px] font-bold text-slate-400 uppercase">
              &gt; 6 à 10
            </span>
            <span className="mb-1 block font-bold text-[#E18392]">Élevé</span>
            <p className="text-[10px] text-slate-500">Action nécessaire.</p>
          </div>
          <div className="rounded-xl border border-red-100 bg-white p-4 shadow-xs">
            <span className="mb-1 block text-[10px] font-bold text-slate-400 uppercase">
              &gt; 10 à 16
            </span>
            <span className="mb-1 block font-bold text-[#BC5B2E]">Critique</span>
            <p className="text-[10px] text-slate-500">Priorité absolue.</p>
          </div>
        </div>
        <p className="mt-4 text-[10px] text-slate-400 italic">
          Plage de criticité : le score se situe entre 0,25 (risque minimal) et 16 (risque maximal).
        </p>
      </div>
    </div>

    <div className="flex items-start gap-3 rounded-2xl border border-[#D09639]/30 bg-[#D09639]/10 p-4 md:p-6">
      <AlertTriangle className="mt-0.5 shrink-0 text-[#D09639]" size={20} />
      <div className="space-y-1">
        <p className="text-sm font-bold text-[#1A2F2F]">
          Attention : si vous n'évaluez pas certains risques, ils apparaîtront par défaut en 1 et
          ils seront quand même présents dans les tableaux de bord.
        </p>
        <p className="text-sm text-slate-600">
          → Nous vous conseillons d'analyser tous les risques afin d'avoir une évaluation globale et
          des tableaux de bord pertinents.
        </p>
      </div>
    </div>

    <div className="flex items-start gap-3 rounded-2xl border border-[#335353]/20 bg-[#335353]/10 p-4 md:p-6">
      <Download className="mt-0.5 shrink-0 text-[#335353]" size={20} />
      <div className="space-y-1">
        <p className="text-sm font-bold text-[#1A2F2F]">Méthodologie PDF</p>
        <p className="text-sm text-slate-600">
          Vous pouvez enregistrer un PDF par onglet de risque, le bouton "télécharger le PDF" étant
          associé à la page affichée sur votre écran.
        </p>
      </div>
    </div>

    <div className="flex items-start gap-3 rounded-2xl border border-[#1A2F2F]/10 bg-[#1A2F2F]/5 p-4 md:p-6">
      <Info className="mt-0.5 shrink-0 text-[#1A2F2F]" size={20} />
      <div className="space-y-2">
        <p className="text-sm font-bold text-[#1A2F2F]">Conseils :</p>
        <ol className="list-inside list-decimal space-y-1 text-sm text-slate-600">
          <li>
            Identifiez le périmètre de votre évaluation (échelle territoriale, niveau d'activité,
            etc.)
          </li>
          <li>
            Faites cette évaluation sur ordinateur pour visualiser facilement les échelles de
            risques.
          </li>
          <li>Évaluez à plusieurs afin de croiser les regards.</li>
        </ol>
      </div>
    </div>
  </>
);
