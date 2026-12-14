import { ratings } from '../../../domain/robustasso/risk';
import { criticalityScore, round, type AssessedRisk } from '../../../domain/robustasso/scoring';

const background = (product: number) => {
  if (product >= 12) return 'bg-[#CF3266]/30';
  if (product >= 8) return 'bg-[#F7BD61]/30';
  return product >= 4 ? 'bg-[#C9DCB0]/30' : 'bg-[#DEF6E1]/30';
};

const Dot = ({ risk }: { risk: AssessedRisk }) => {
  const { impact, probability, maturity } = risk.assessment;
  const size = 16 + (5 - maturity) * 5;
  return (
    <div
      className="group relative m-0.5 flex shrink-0 cursor-help items-center justify-center rounded-full border-2 border-white/90 bg-[#6b7280] text-[8px] font-bold text-white shadow-md transition-all hover:z-50 hover:scale-125"
      style={{ width: size, height: size }}
    >
      {risk.number}
      <div className="absolute bottom-full left-1/2 z-[9999] mb-3 hidden w-48 -translate-x-1/2 rounded-xl bg-[#1A2F2F] p-3 text-[10px] text-white shadow-2xl ring-1 ring-white/20 group-hover:block">
        <div className="mb-2 border-b border-white/10 pb-2 leading-tight font-bold">
          {risk.name}
        </div>
        <div className="flex items-center justify-between">
          <span className="opacity-70">
            G:{impact} F:{probability} M:{maturity}
          </span>
          <span className="rounded-md bg-white/10 px-2 py-0.5 font-bold">
            Score: {round(criticalityScore(risk.assessment))}
          </span>
        </div>
      </div>
    </div>
  );
};

export const RiskMatrixGrid = ({ risks }: { risks: AssessedRisk[] }) => (
  <div className="mx-auto w-full max-w-md">
    <div className="relative grid aspect-square grid-cols-[30px_1fr] grid-rows-[1fr_30px] gap-1">
      <div className="absolute top-1/2 -left-10 hidden -translate-y-1/2 -rotate-90 text-[9px] font-bold tracking-widest whitespace-nowrap text-slate-400 uppercase md:block">
        Gravité
      </div>
      <div className="flex flex-col items-end justify-around pr-2 text-[10px] font-bold text-slate-500">
        <span>4</span>
        <span>3</span>
        <span>2</span>
        <span>1</span>
      </div>
      <div className="grid grid-cols-4 grid-rows-4 rounded-tr-xl border-b-2 border-l-2 border-[#1A2F2F]">
        {[...ratings].reverse().flatMap((impact) =>
          ratings.map((probability) => (
            <div
              key={`${impact}-${probability}`}
              className={`flex flex-wrap items-center justify-center border border-white/40 p-0.5 transition-colors ${background(impact * probability)}`}
            >
              {risks
                .filter(
                  ({ assessment }) =>
                    assessment.impact === impact && assessment.probability === probability,
                )
                .map((risk) => (
                  <Dot key={risk.id} risk={risk} />
                ))}
            </div>
          )),
        )}
      </div>
      <div />
      <div className="flex items-start justify-around pt-2 text-[10px] font-bold text-slate-500">
        <span>1</span>
        <span>2</span>
        <span>3</span>
        <span>4</span>
      </div>
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[9px] font-bold tracking-widest whitespace-nowrap text-slate-400 uppercase">
        Fréquence
      </div>
    </div>
  </div>
);
