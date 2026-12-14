import type { probabilityScale } from '../../../domain/robustasso/levels';
import { ratings, type Rating } from '../../../domain/robustasso/risk';

interface LevelInputProps {
  label: string;
  riskName: string;
  scale: typeof probabilityScale;
  value: Rating;
  accent: string;
  selected: string;
  onChange: (value: Rating) => void;
}

export const LevelInput = (props: LevelInputProps) => {
  const { label, riskName, scale, value, accent, selected, onChange } = props;
  return (
    <div className="space-y-3 md:space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase md:text-xs">
          {label}
        </span>
        <span className="text-sm font-bold text-[#1A2F2F]">
          {value} ({scale[value].label})
        </span>
      </div>
      <div className="relative pt-2">
        <input
          type="range"
          min="1"
          max="4"
          step="1"
          value={value}
          aria-label={`${label} : ${riskName}`}
          aria-valuetext={scale[value].label}
          onChange={(event) => onChange(Number(event.target.value) as Rating)}
          className={`h-3 w-full cursor-pointer touch-none appearance-none rounded-lg bg-slate-100 ${accent}`}
        />
        <div className="mt-2 flex justify-between px-1">
          {ratings.map((rating) => (
            <button
              type="button"
              key={rating}
              aria-pressed={value === rating}
              aria-label={`${label} ${rating} : ${riskName}`}
              onClick={() => onChange(rating)}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                value === rating
                  ? `scale-110 text-white ${selected}`
                  : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
              }`}
            >
              {rating}
            </button>
          ))}
        </div>
        <p className="mt-3 min-h-10 text-xs leading-relaxed text-slate-600 italic">
          {scale[value].short}
        </p>
      </div>
    </div>
  );
};
