import { copyFileSync, cpSync } from 'node:fs';

const source = 'node_modules/@sveltia/cms/dist';

copyFileSync(`${source}/sveltia-cms.js`, 'public/admin/sveltia-cms.js');
cpSync(`${source}/chunks`, 'public/admin/chunks', {
  recursive: true,
  filter: (path) => !path.endsWith('.map'),
});
