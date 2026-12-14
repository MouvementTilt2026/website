import { Download, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';
import type { RiskAssessment } from '../../../domain/robustasso/risk';
import { riskCatalog } from '../../../domain/robustasso/risk-catalog';
import {
  assessRisks,
  isPositioned,
  rankRisks,
  themeStatistics,
} from '../../../domain/robustasso/scoring';
import { ExcelButton, NextButton, PdfButton } from '../ui/buttons';
import { Guide } from './Guide';
import { Legends } from './Legends';
import { RiskMatrixGrid } from './RiskMatrixGrid';
import { ThemeCharts } from './ThemeCharts';
import { TopRisks } from './TopRisks';

interface DashboardProps {
  assessments: Record<string, RiskAssessment>;
  onExport?: () => void;
  onNext?: () => void;
}

const systemicSubtitle =
  'Financement, Réglementaires, RH, Image & Controverses, Technologiques, Bénéficiaires';

export const Dashboard = ({ assessments, onExport, onNext }: DashboardProps) => {
  const [isGuideOpen, setGuideOpen] = useState(false);
  const risks = assessRisks(riskCatalog, assessments);
  const environmental = risks.filter((risk) => risk.theme === 'Environnementaux');
  const systemic = risks.filter((risk) => risk.theme !== 'Environnementaux');
  const print = () => {
    setGuideOpen(true);
    setTimeout(() => window.print(), 300);
  };
  const matrices = [
    { title: 'Matrice 1 : Risques environnementaux', risks: environmental },
    { title: 'Matrice 2 : Chocs systémiques', subtitle: `(${systemicSubtitle})`, risks: systemic },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-12">
      <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xs md:p-10">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <h2 className="flex items-center gap-3 text-2xl font-bold text-[#1A2F2F] md:text-3xl">
            <LayoutDashboard className="text-[#9DB280]" /> Tableau de bord des risques
          </h2>
          {onExport && (
            <div className="flex items-center gap-2">
              <PdfButton onClick={print}>
                <Download size={18} />
              </PdfButton>
              <ExcelButton onClick={onExport} />
            </div>
          )}
        </div>

        <Guide
          isOpen={isGuideOpen}
          onToggle={() => setGuideOpen(!isGuideOpen)}
          groups={[
            { title: 'Risques environnementaux', risks: environmental },
            {
              title: 'Chocs systémiques',
              subtitle: 'Financement, Réglementaires, RH, Image, Technologiques, Bénéficiaires',
              risks: systemic,
            },
          ]}
        />

        <div className="mb-16 space-y-16">
          {matrices.map((matrix) => (
            <div key={matrix.title} className="break-inside-avoid space-y-6">
              <div className="text-center">
                <h3 className="mb-1 text-lg font-bold text-[#1A2F2F] md:text-xl">{matrix.title}</h3>
                {matrix.subtitle && <p className="text-sm text-slate-500">{matrix.subtitle}</p>}
              </div>
              <RiskMatrixGrid risks={matrix.risks.filter(isPositioned)} />
            </div>
          ))}
          <Legends />
        </div>

        <ThemeCharts statistics={themeStatistics(risks)} />
        <TopRisks risks={rankRisks(risks)} />

        <div className="mt-12 flex flex-col items-center justify-between gap-8 rounded-3xl bg-[#1A2F2F] p-8 text-white md:flex-row">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">Prêt pour l'étape suivante ?</h3>
            <p className="text-slate-400">
              Passez maintenant à l'évaluation de vos leviers d'action pour construire votre plan de
              transition.
            </p>
          </div>
          {onNext && (
            <NextButton onClick={onNext} className="bg-[#C3FD97] text-[#1A2F2F] hover:bg-[#B2DFB6]">
              Voir les leviers d'action
            </NextButton>
          )}
        </div>
      </div>
    </div>
  );
};
