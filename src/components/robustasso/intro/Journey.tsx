import type { Step } from '../steps';

const steps: { step: string; bold: string; rest: string; id: Step }[] = [
  {
    step: '1',
    bold: "Pré-requis à l'analyse",
    rest: ' via l\'onglet "Avant de commencer"',
    id: 'critique',
  },
  {
    step: '2',
    bold: 'Evaluation des risques',
    rest: ' socio-environnementaux et de la maturité de votre organisation',
    id: 'risks',
  },
  {
    step: '3',
    bold: 'Tableau de bord',
    rest: " d'analyse de vos risques et de votre maturité",
    id: 'risk_dashboard',
  },
  {
    step: '4',
    bold: 'Evaluation des leviers',
    rest: " d'action et matrices de priorisation",
    id: 'kanban',
  },
  { step: '5', bold: 'Valorisation et suite', rest: ' de votre analyse', id: 'next_steps' },
];

export const Journey = ({ onStart }: { onStart: (step: Step) => void }) => (
  <div className="rounded-2xl border border-[#B2DFB6]/30 bg-[#B2DFB6]/10 p-6 md:p-8">
    <h2 className="mb-3 text-xl font-bold text-[#1A2F2F] md:text-2xl">Les étapes du parcours</h2>
    <p className="mb-6 text-sm leading-relaxed text-slate-600">
      Ce diagnostic a été pensé comme un parcours progressif pour vous guider de l'analyse des
      risques à l'action. Vous pouvez toutefois{' '}
      <strong>accéder directement à une étape spécifique</strong> ci-dessus pour approfondir une
      évaluation particulière.
    </p>
    <div className="grid grid-cols-1 gap-3">
      {steps.map((item) => (
        <button
          type="button"
          key={item.id}
          onClick={() => onStart(item.id)}
          className="group flex w-full items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 text-left shadow-xs transition-all hover:border-[#9DB280] hover:shadow-md"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1A2F2F] font-bold text-white transition-colors group-hover:bg-[#9DB280]">
            {item.step}
          </div>
          <span className="text-sm leading-tight text-[#1A2F2F]">
            <span className="font-bold">{item.bold}</span>
            {item.rest}
          </span>
        </button>
      ))}
    </div>
  </div>
);
