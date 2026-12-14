import type { Quadrant } from '../../../domain/robustasso/action-plan';

export const quadrants: Record<
  Quadrant,
  { label: string; action: string; dot: string; cell: string }
> = {
  urgentImportant: {
    label: 'Urgent & Important',
    action: 'À faire immédiatement',
    dot: 'bg-[#ef4444]',
    cell: 'bg-red-50/50',
  },
  important: {
    label: 'Important, non Urgent',
    action: 'À planifier',
    dot: 'bg-[#3b82f6]',
    cell: 'bg-blue-50/50',
  },
  urgent: {
    label: 'Urgent, non Important',
    action: 'À déléguer ou automatiser',
    dot: 'bg-[#f97316]',
    cell: 'bg-orange-50/50',
  },
  neither: {
    label: 'Ni Urgent, ni Important',
    action: 'À éliminer ou archiver',
    dot: 'bg-[#94a3b8]',
    cell: 'bg-slate-50/50',
  },
};
