import { BarChart3, ShieldCheck, Zap } from 'lucide-react';
import {
  criticalityLevel,
  grossBarLevel,
  grossLevel,
  levelLabels,
  maturityLabels,
  maturityLevel,
  overall,
  type MaturityLevel,
  type ThemeStatistics,
} from '../../../domain/robustasso/scoring';
import { levelColors, maturityColors } from '../ui/colors';
import { ThemeChart } from './ThemeChart';

const maturityAdvice: Record<MaturityLevel, string> = {
  secured: 'Processus solides et proactifs face aux risques identifiés.',
  controlled: 'Processus stables mais certains axes nécessitent un renforcement.',
  vulnerable: 'Fragilités significatives. Des actions correctives sont recommandées.',
  critical: 'Vulnérabilité critique. Une action immédiate est nécessaire.',
};

export const ThemeCharts = ({ statistics }: { statistics: ThemeStatistics[] }) => {
  const hasData = statistics.length > 0;
  const gross = grossLevel(overall(statistics, 'gross'));
  const maturity = maturityLevel(overall(statistics, 'maturity'));
  const criticality = criticalityLevel(overall(statistics, 'criticality'));
  return (
    <>
      <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        <ThemeChart
          title="Évaluation du risque brut (G × F)"
          icon={<Zap size={20} className="text-[#D09639]" />}
          subtitle="Score = Gravité × Fréquence (sans pondération maturité)"
          series="Risque brut (G×F)"
          data={statistics.map((entry) => ({
            theme: entry.theme,
            value: entry.gross,
            fill: levelColors[grossBarLevel(entry.gross)],
          }))}
          verdict={
            hasData
              ? {
                  color: levelColors[gross],
                  heading: 'Risque brut global',
                  label: levelLabels[gross],
                  text: "Moyenne du score G × F sur l'ensemble des thématiques évaluées.",
                }
              : undefined
          }
        />
        <ThemeChart
          title="Maturité moyenne par thématique"
          icon={<ShieldCheck size={20} className="text-[#9DB280]" />}
          subtitle="Niveau moyen de maturité (1 = critique, 4 = sécurisé)"
          series="Maturité moyenne"
          scale
          data={statistics.map((entry) => ({
            theme: entry.theme,
            value: entry.maturity,
            fill: maturityColors[maturityLevel(entry.maturity)],
          }))}
          verdict={
            hasData
              ? {
                  color: maturityColors[maturity],
                  heading: 'Maturité globale',
                  label: maturityLabels[maturity],
                  text: maturityAdvice[maturity],
                }
              : undefined
          }
        />
      </div>
      <div className="mb-16">
        <ThemeChart
          title="Criticité moyenne par thématique"
          icon={<BarChart3 size={20} className="text-[#BC5B2E]" />}
          subtitle="Score = (Gravité × Fréquence) / Maturité"
          series="Criticité (G×F/M)"
          data={statistics.map((entry) => ({
            theme: entry.theme,
            value: entry.criticality,
            fill: levelColors[criticalityLevel(entry.criticality)],
          }))}
          verdict={
            hasData
              ? {
                  color: levelColors[criticality],
                  heading: 'Criticité globale',
                  label: levelLabels[criticality],
                  text: "Moyenne du score de criticité (G × F / M) sur l'ensemble des thématiques.",
                }
              : undefined
          }
        />
      </div>
    </>
  );
};
