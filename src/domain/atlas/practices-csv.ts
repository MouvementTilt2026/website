import type { AtlasAssociation, Practice } from './association';

const header = [
  'Association',
  'Ville',
  'Secteurs',
  'Pratique',
  'Dimension',
  'Thematique',
  'Levier(s)',
  'Description',
];

const toRow = (association: AtlasAssociation, practice: Practice) => [
  association.name,
  association.city,
  association.sectors.join(' | '),
  practice.title,
  practice.dimensions.join(' ; '),
  practice.theme,
  practice.levers.join(' ; '),
  practice.text,
];

// A cell starting with these characters is run as a formula by spreadsheet software.
const neutralize = (cell: string) => (/^[=+\-@\t\r]/.test(cell) ? `'${cell}` : cell);
const quote = (cell: string) => `"${neutralize(cell).replace(/"/g, '""')}"`;

export const buildPracticesCsv = (associations: AtlasAssociation[]) => {
  const rows = associations.flatMap((association) =>
    association.practices.map((practice) => toRow(association, practice)),
  );
  const lines = [header, ...rows].map((row) => row.map(quote).join(','));
  return `\uFEFF${lines.join('\r\n')}`;
};
