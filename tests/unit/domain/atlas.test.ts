import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { AtlasAssociation } from '../../../src/domain/atlas/association';
import { budgetBucket, employeeBucket } from '../../../src/domain/atlas/facets';
import {
  matches,
  toFilterableAssociation,
  toFilterablePractice,
} from '../../../src/domain/atlas/filtering';
import { locateFromMap, projectOnMap } from '../../../src/domain/atlas/map-projection';
import { buildPracticesCsv } from '../../../src/domain/atlas/practices-csv';
import { parseRoute } from '../../../src/domain/atlas/route';

const directory = 'src/content/atlas';
const read = (file: string) => {
  const data = JSON.parse(readFileSync(`${directory}/${file}`, 'utf8'));
  const practices = data.practices.map((practice: object) => ({ levers: [], ...practice }));
  return { ...data, slug: file.replace('.json', ''), practices };
};
const associations: AtlasAssociation[] = readdirSync(directory)
  .map(read)
  .sort((a, b) => a.order - b.order);

const names = (query: string, selected = {}) =>
  associations
    .filter((entry) => matches(toFilterableAssociation(entry), { query, selected }))
    .map((entry) => entry.slug);

describe('atlas buckets', () => {
  it.each([
    [9, '<10'],
    [10, '10-50'],
    [50, '10-50'],
    [51, '>50'],
  ])('puts %i employees in %s', (employees, bucket) => {
    expect(employeeBucket(employees)).toBe(bucket);
  });

  it.each([
    [499_999, '<500k'],
    [500_000, '500k-1M'],
    [1_000_000, '1-2M'],
    [2_000_000, '>2M'],
  ])('puts a budget of %i in %s', (budget, bucket) => {
    expect(budgetBucket(budget)).toBe(bucket);
  });
});

describe('atlas filters', () => {
  it('searches without accents nor case', () => {
    expect(names('beauvois-en-cambresis')).toEqual(['escale-coop']);
  });

  it('combines filters with AND, and values of one filter with OR', () => {
    const sector = new Set(['Santé', 'Culture et patrimoine']);
    expect(names('', { sector })).toEqual(['le-jardin', 'reseau-momartre']);
    expect(names('', { sector, budget: new Set(['>2M']) })).toEqual(['reseau-momartre']);
  });

  it('filters practices on their theme', () => {
    const [first] = associations;
    const practice = toFilterablePractice(first!.practices[0]!, first!.name);
    const selected = { theme: new Set(['Gouvernance']) };
    expect(matches(practice, { query: 'escale', selected })).toBe(true);
  });
});

describe('atlas CSV export', () => {
  const lines = buildPracticesCsv(associations).split('\r\n');

  it('has a byte order mark, a header and one line per practice', () => {
    expect(lines[0]).toBe(
      '\uFEFF"Association","Ville","Secteurs","Pratique","Dimension","Thematique","Levier(s)","Description"',
    );
    expect(lines).toHaveLength(55);
  });

  it('doubles quotes and neutralizes formulas', () => {
    const [first] = associations;
    const csv = buildPracticesCsv([{ ...first!, name: '=1+1', city: 'a "b"' }]);
    expect(csv).toContain(`"'=1+1","a ""b"""`);
  });
});

describe('atlas map and links', () => {
  it('keeps a point where it was placed', () => {
    const { latitude, longitude } = locateFromMap(361.1, 71.6);
    expect(projectOnMap(latitude, longitude)).toEqual({ x: 361.1, y: 71.6 });
  });

  it.each([
    ['#/asso/halage', { association: 'halage' }],
    ['#/pratiques', { view: 'practices' }],
    ['#/inconnu', { view: 'associations' }],
    ['', { view: 'associations' }],
  ])('reads the address %s', (hash, route) => {
    expect(parseRoute(hash)).toEqual(route);
  });
});
