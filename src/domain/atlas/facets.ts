export const employeeBuckets = ['<10', '10-50', '>50'] as const;
export const budgetBuckets = ['<500k', '500k-1M', '1-2M', '>2M'] as const;

export type EmployeeBucket = (typeof employeeBuckets)[number];
export type BudgetBucket = (typeof budgetBuckets)[number];

export const employeeBucketLabels: Record<EmployeeBucket, { long: string; short: string }> = {
  '<10': { long: 'Moins de 10 salariés', short: '< 10' },
  '10-50': { long: 'Entre 10 et 50 salariés', short: '10–50' },
  '>50': { long: 'Plus de 50 salariés', short: '> 50' },
};

export const budgetBucketLabels: Record<BudgetBucket, { long: string; short: string }> = {
  '<500k': { long: 'Moins de 500 k€', short: '< 500 k€' },
  '500k-1M': { long: '500 k€ – 1 M€', short: '500 k€–1 M€' },
  '1-2M': { long: '1 – 2 M€', short: '1–2 M€' },
  '>2M': { long: 'Plus de 2 M€', short: '> 2 M€' },
};

export const employeeBucket = (employees: number): EmployeeBucket => {
  if (employees < 10) return '<10';
  return employees <= 50 ? '10-50' : '>50';
};

export const budgetBucket = (budget: number): BudgetBucket => {
  if (budget < 500_000) return '<500k';
  if (budget < 1_000_000) return '500k-1M';
  return budget < 2_000_000 ? '1-2M' : '>2M';
};
