import { riskThemes, type RiskTheme } from '../../../domain/robustasso/risk';
import { riskCatalog } from '../../../domain/robustasso/risk-catalog';

interface CategoryTabsProps {
  current: RiskTheme;
  onSelect: (theme: RiskTheme) => void;
}

export const CategoryTabs = ({ current, onSelect }: CategoryTabsProps) => {
  const position = riskThemes.indexOf(current) + 1;
  return (
    <div className="group relative">
      <div className="flex [scrollbar-width:thin] [scrollbar-color:#BC5B2E20_transparent] items-center gap-2 overflow-x-auto scroll-smooth pb-4">
        {riskThemes.map((theme) => (
          <button
            type="button"
            key={theme}
            aria-pressed={current === theme}
            onClick={() => onSelect(theme)}
            className={`rounded-full border-2 px-4 py-2 text-xs font-bold whitespace-nowrap transition-all md:px-6 md:py-3 md:text-sm ${
              current === theme
                ? 'border-[#BC5B2E] bg-[#BC5B2E] text-white shadow-lg shadow-orange-100'
                : 'border-slate-100 bg-white text-slate-500 hover:border-slate-200'
            }`}
          >
            {theme} ({riskCatalog.filter((risk) => risk.theme === theme).length})
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-2 rounded-full bg-[#BC5B2E] transition-all duration-300"
            style={{ width: `${(position / riskThemes.length) * 100}%` }}
          />
        </div>
        <span className="shrink-0 text-xs font-bold text-slate-400">
          {position}/{riskThemes.length}
        </span>
      </div>
      <p className="mt-1 text-[10px] text-slate-400">Barre de progression</p>
    </div>
  );
};
