import { useState } from 'react';
import {
  leverStatuses,
  leverStatusLabels,
  type LeverAssessment,
  type LeverStatus,
} from '../../../domain/robustasso/lever';
import { ratings, type Rating } from '../../../domain/robustasso/risk';
import type { AssessedLever } from '../../../domain/robustasso/action-plan';

const LeverDetails = ({ details }: { details: string }) => {
  const [isExpanded, setExpanded] = useState(false);
  return (
    <div className="text-[11px] leading-relaxed text-slate-500">
      <span className={isExpanded ? '' : 'line-clamp-2'}>{details}</span>
      {details.length > 120 && (
        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={() => setExpanded(!isExpanded)}
          className="ml-1 font-bold text-[#9DB280] hover:underline"
        >
          {isExpanded ? 'Réduire' : 'Lire plus'}
        </button>
      )}
    </div>
  );
};

const RatingPicker = (props: {
  label: string;
  leverName: string;
  value: Rating;
  selected: string;
  onChange: (value: Rating) => void;
}) => {
  const { label, leverName, value, selected, onChange } = props;
  return (
    <div>
      <span className="mb-2 block text-[10px] font-bold tracking-widest text-slate-400 uppercase">
        {label}
      </span>
      <div className="flex items-center gap-1">
        {ratings.map((rating) => (
          <button
            type="button"
            key={rating}
            aria-pressed={value === rating}
            aria-label={`${label} ${rating} : ${leverName}`}
            onClick={() => onChange(rating)}
            className={`h-8 w-8 rounded-md text-xs font-bold transition-all ${
              value === rating
                ? `text-white ${selected}`
                : 'border border-slate-200 bg-white text-slate-400 hover:bg-slate-100'
            }`}
          >
            {rating}
          </button>
        ))}
      </div>
    </div>
  );
};

const choices: { value: LeverStatus; label: string }[] = leverStatuses.map((value) => ({
  value,
  label: value === 'none' ? 'Choisir un état...' : leverStatusLabels[value],
}));

interface LeverRowProps {
  lever: AssessedLever;
  onChange: (assessment: LeverAssessment) => void;
}

export const LeverRow = ({ lever, onChange }: LeverRowProps) => {
  const { assessment } = lever;
  return (
    <div className="space-y-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 md:p-6">
      <div className="flex gap-3">
        <span className="mt-1 shrink-0 text-xs font-bold text-slate-300">{lever.number}.</span>
        <div className="flex-1">
          <div className="mb-1 text-sm font-bold text-[#1A2F2F]">{lever.name}</div>
          <LeverDetails details={lever.details} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label>
          <span className="mb-2 block text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            État des lieux
          </span>
          <select
            value={assessment.status}
            aria-label={`État des lieux : ${lever.name}`}
            onChange={(event) =>
              onChange({ ...assessment, status: event.target.value as LeverStatus })
            }
            className="w-full rounded-lg border border-slate-200 bg-white p-2.5 text-xs font-bold text-[#1A2F2F]"
          >
            {choices.map((choice) => (
              <option key={choice.value} value={choice.value}>
                {choice.label}
              </option>
            ))}
          </select>
        </label>
        <RatingPicker
          label="Importance"
          leverName={lever.name}
          value={assessment.importance}
          selected="bg-[#1A2F2F]"
          onChange={(importance) => onChange({ ...assessment, importance })}
        />
        <RatingPicker
          label="Urgence"
          leverName={lever.name}
          value={assessment.urgency}
          selected="bg-[#BC5B2E]"
          onChange={(urgency) => onChange({ ...assessment, urgency })}
        />
      </div>
    </div>
  );
};
