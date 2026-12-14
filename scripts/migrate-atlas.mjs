import { copyFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { locateFromMap } from '../src/domain/atlas/map-projection.ts';
import { compact, normalizeUrl } from './migration/values.mjs';

const source = join(process.argv[2] ?? '../reference/2026-12-14', 'atlas');
const contentDir = 'src/content/atlas';
const logosDir = 'src/assets/atlas/logos';
const publicDir = 'public/atlas';

const html = readFileSync(join(source, 'index.html'), 'utf8');
const constant = (name) => {
  const match = html.match(new RegExp(`^const ${name} = (.*);$`, 'm'));
  if (!match) throw new Error(`Missing constant in the Atlas: ${name}`);
  return JSON.parse(match[1]);
};

const associations = constant('ASSOCS');
const map = constant('MAP');

const toPractice = ({ title, theme, dim, lev, text }) =>
  compact({ title, theme, dimensions: [dim].flat(), levers: lev, text });

const toEntry = (association, order) => {
  const { slug, territory, actions, web, enjeux, force, frein, ...fields } = association;
  const position = map.points[slug];
  return compact({
    ...fields,
    order,
    territories: territory,
    stakes: enjeux,
    strength: force,
    obstacle: frein,
    website: normalizeUrl(web),
    ...locateFromMap(...position),
    logo: `/${logosDir}/${slug}.png`,
    logoAlt: fields.name,
    sheet: `/atlas/fiches/${slug}.pdf`,
    practices: actions.map(toPractice),
  });
};

for (const directory of [contentDir, logosDir, publicDir]) {
  rmSync(directory, { recursive: true, force: true });
  mkdirSync(directory, { recursive: true });
}
associations.forEach((association, order) => {
  const { slug } = association;
  writeFileSync(
    join(contentDir, `${slug}.json`),
    `${JSON.stringify(toEntry(association, order), null, 2)}\n`,
  );
  copyFileSync(join(source, 'assets/logos', `${slug}.png`), join(logosDir, `${slug}.png`));
});

cpSync(join(source, 'fiches'), join(publicDir, 'fiches'), { recursive: true });
for (const file of [
  'A-propos-du-projet-Tour-de-France.pdf',
  'Fiches-inspiration-Mouvement-Tilt.pdf',
  'Jeu-Tour-de-France.zip',
  'Rapport-enquete-Mouvement-Tilt.pdf',
  'Synthese-enquete-Mouvement-Tilt.pdf',
]) {
  copyFileSync(join(source, file), join(publicDir, file));
}
copyFileSync(join(source, 'assets/favicon.png'), join(publicDir, 'favicon.png'));
for (const logo of ['logo-tilt-light.png', 'logo-tilt-dark.png']) {
  copyFileSync(join(source, 'assets', logo), join('src/assets/atlas', logo));
}
writeFileSync(
  'src/assets/atlas/france.json',
  `${JSON.stringify({ width: map.viewW, height: map.viewH, paths: [map.france, map.corsica] }, null, 2)}\n`,
);
console.log(`atlas associations: ${associations.length}`);
