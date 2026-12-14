// Auto-héberge Sveltia CMS (pas de CDN tiers, version figée par package-lock).
import { copyFileSync } from 'node:fs';

copyFileSync('node_modules/@sveltia/cms/dist/sveltia-cms.js', 'public/admin/sveltia-cms.js');
