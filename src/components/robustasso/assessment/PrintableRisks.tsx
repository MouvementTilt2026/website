import type { ReactNode } from 'react';
import { riskThemes, type Risk } from '../../../domain/robustasso/risk';
import { riskCatalog } from '../../../domain/robustasso/risk-catalog';

const perPage = 4;

const paginate = (risks: Risk[]) =>
  Array.from({ length: Math.ceil(risks.length / perPage) }, (_, index) =>
    risks.slice(index * perPage, (index + 1) * perPage),
  );

export const PrintableRisks = ({ renderRisk }: { renderRisk: (risk: Risk) => ReactNode }) =>
  riskThemes.map((theme, themeIndex) => {
    const pages = paginate(riskCatalog.filter((risk) => risk.theme === theme));
    return (
      <div key={theme}>
        {pages.map((page, pageIndex) => (
          <div
            key={page[0]!.id}
            className={themeIndex > 0 || pageIndex > 0 ? 'print-category-break' : ''}
          >
            <h3 className="mb-3 border-b-2 border-[#BC5B2E] pt-2 pb-[0.3rem] text-xl font-bold text-[#1A2F2F]">
              {theme} {pages.length > 1 ? `(${pageIndex + 1}/${pages.length})` : ''}
            </h3>
            {page.map(renderRisk)}
          </div>
        ))}
      </div>
    );
  });
