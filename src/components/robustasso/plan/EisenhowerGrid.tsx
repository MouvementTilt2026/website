import {
  priorityScore,
  quadrantOf,
  type AssessedLever,
} from '../../../domain/robustasso/action-plan';
import { ratings } from '../../../domain/robustasso/risk';
import { quadrants } from './quadrants';

const axis = 'text-[9px] font-bold tracking-widest whitespace-nowrap text-slate-400 uppercase';

const Dot = ({ lever }: { lever: AssessedLever }) => {
  const { importance, urgency } = lever.assessment;
  return (
    <div
      className={`group relative m-0.5 flex h-[22px] w-[22px] shrink-0 cursor-help items-center justify-center rounded-full border-2 border-white/90 text-[8px] font-bold text-white shadow-md transition-all hover:z-50 hover:scale-125 ${quadrants[quadrantOf(lever.assessment)].dot}`}
    >
      {lever.number}
      <div className="absolute bottom-full left-1/2 z-[9999] mb-3 hidden w-48 -translate-x-1/2 rounded-xl bg-[#1A2F2F] p-3 text-[10px] text-white shadow-2xl ring-1 ring-white/20 group-hover:block">
        <div className="mb-2 border-b border-white/10 pb-2 leading-tight font-bold">
          {lever.name}
        </div>
        <div className="flex items-center justify-between">
          <span className="opacity-70">
            I:{importance} U:{urgency}
          </span>
          <span className="rounded-md bg-white/10 px-2 py-0.5 font-bold">
            Score: {priorityScore(lever.assessment)}
          </span>
        </div>
      </div>
    </div>
  );
};

export const EisenhowerGrid = ({ levers }: { levers: AssessedLever[] }) => (
  <div className="mx-auto w-full max-w-lg">
    <div className="mb-2 text-center text-[10px] font-black tracking-widest text-slate-400 uppercase">
      Urgence →
    </div>
    <div className="relative grid aspect-square grid-cols-[30px_1fr] grid-rows-[1fr_30px] gap-1">
      <div
        className={`absolute top-1/2 -left-10 hidden -translate-y-1/2 -rotate-90 md:block ${axis}`}
      >
        Importance
      </div>
      <div className="flex flex-col items-end justify-around pr-2 text-[10px] font-bold text-slate-500">
        <span>4</span>
        <span>3</span>
        <span>2</span>
        <span>1</span>
      </div>
      <div className="grid grid-cols-4 grid-rows-4 rounded-tr-xl border-b-2 border-l-2 border-[#1A2F2F]">
        {[...ratings].reverse().flatMap((importance) =>
          ratings.map((urgency) => (
            <div
              key={`${importance}-${urgency}`}
              className={`flex flex-wrap items-center justify-center border border-white/40 p-0.5 transition-colors ${quadrants[quadrantOf({ status: 'none', importance, urgency })].cell}`}
            >
              {levers
                .filter(
                  ({ assessment }) =>
                    assessment.importance === importance && assessment.urgency === urgency,
                )
                .map((lever) => (
                  <Dot key={lever.id} lever={lever} />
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
      <div className={`absolute -bottom-8 left-1/2 -translate-x-1/2 ${axis}`}>Urgence →</div>
    </div>
  </div>
);
