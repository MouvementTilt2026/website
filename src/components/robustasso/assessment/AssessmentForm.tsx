import { Download } from 'lucide-react';
import { useState } from 'react';
import {
  riskThemes,
  unassessedRisk,
  type Risk,
  type RiskAssessment,
} from '../../../domain/robustasso/risk';
import { riskCatalog } from '../../../domain/robustasso/risk-catalog';
import { ExcelButton, NextButton, PdfButton } from '../ui/buttons';
import { CategoryTabs } from './CategoryTabs';
import { RiskCard } from './RiskCard';
import { Lexicon } from './Lexicon';
import { PrintableRisks } from './PrintableRisks';
import { usePrintAll } from './use-print-all';

interface AssessmentFormProps {
  assessments: Record<string, RiskAssessment>;
  onChange: (id: string, assessment: RiskAssessment) => void;
  onExport: () => void;
  onDone: () => void;
}

export const AssessmentForm = ({
  assessments,
  onChange,
  onExport,
  onDone,
}: AssessmentFormProps) => {
  const [theme, setTheme] = useState<(typeof riskThemes)[number]>(riskThemes[0]);
  const [isLexiconOpen, setLexiconOpen] = useState(false);
  const { isPrinting, print } = usePrintAll(() => setLexiconOpen(true));
  const next = riskThemes[riskThemes.indexOf(theme) + 1];

  const renderRisk = (risk: Risk) => (
    <RiskCard
      key={risk.id}
      risk={risk}
      number={riskCatalog.indexOf(risk) + 1}
      assessment={assessments[risk.id] ?? unassessedRisk}
      compact={isPrinting}
      onChange={(assessment) => onChange(risk.id, assessment)}
    />
  );

  const goOn = () => {
    if (!next) return onDone();
    setTheme(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xs">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="mb-2 text-2xl font-bold text-[#1A2F2F] md:text-3xl">
              Étape 1 : évaluation des risques
            </h2>
            <p className="text-sm text-slate-500 md:text-base">
              Évaluez chaque risque selon sa fréquence, sa gravité et votre niveau de maturité.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <PdfButton onClick={print}>
              <Download size={18} />
            </PdfButton>
            <ExcelButton onClick={onExport} />
          </div>
        </div>
        <CategoryTabs current={theme} onSelect={setTheme} />
      </div>

      <Lexicon
        isOpen={isLexiconOpen}
        isPrinting={isPrinting}
        onToggle={() => setLexiconOpen(!isLexiconOpen)}
      />

      <div className="mx-auto max-w-3xl space-y-6">
        {isPrinting ? (
          <PrintableRisks renderRisk={renderRisk} />
        ) : (
          riskCatalog.filter((risk) => risk.theme === theme).map(renderRisk)
        )}
      </div>

      <div className="mx-auto flex max-w-3xl justify-end pt-4 pb-8">
        <NextButton onClick={goOn} className="bg-[#1A2F2F] text-white hover:bg-[#2A4F4F]">
          {next ? `Continuer : ${next}` : 'Voir les tableaux de bord'}
        </NextButton>
      </div>
    </div>
  );
};
