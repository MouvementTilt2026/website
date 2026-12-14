import { getEntry } from 'astro:content';
import type { SiteSettings } from '../../domain/settings/site-settings';

export async function getSiteSettings(): Promise<SiteSettings> {
  const entry = await getEntry('settings', 'site');
  if (!entry) throw new Error('Missing content file: src/content/settings/site.json');
  return entry.data;
}
