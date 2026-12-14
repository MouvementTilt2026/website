import type { AtlasAssociation, Practice } from './association';
import { budgetBucket, employeeBucket } from './facets';

export type FilterName =
  'territory' | 'sector' | 'employees' | 'budget' | 'theme' | 'dimension' | 'lever';

export interface Filterable {
  text: string;
  facets: Partial<Record<FilterName, readonly string[]>>;
}

export interface Criteria {
  query: string;
  selected: Partial<Record<FilterName, ReadonlySet<string>>>;
}

export const normalizeText = (value: string) =>
  value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export const matches = ({ text, facets }: Filterable, { query, selected }: Criteria) => {
  const passes = ([name, values]: [string, ReadonlySet<string>]) =>
    values.size === 0 || (facets[name as FilterName] ?? []).some((value) => values.has(value));
  return (
    Object.entries(selected).every(passes) && normalizeText(text).includes(normalizeText(query))
  );
};

export const toFilterableAssociation = (association: AtlasAssociation): Filterable => {
  const { name, tagline, city, sectors, description } = association;
  return {
    text: [name, tagline, city, sectors.join(' '), description].join(' '),
    facets: {
      territory: association.territories,
      sector: sectors,
      employees: [employeeBucket(association.employees)],
      budget: [budgetBucket(association.budget)],
    },
  };
};

export const toFilterablePractice = (practice: Practice, associationName: string): Filterable => ({
  text: [practice.title, practice.text, associationName].join(' '),
  facets: {
    theme: [practice.theme],
    dimension: practice.dimensions,
    lever: practice.levers,
  },
});

export const listSectors = (associations: AtlasAssociation[]) =>
  [...new Set(associations.flatMap((association) => association.sectors))].sort((a, b) =>
    a.localeCompare(b, 'fr'),
  );
