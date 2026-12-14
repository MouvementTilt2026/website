import { z } from 'astro/zod';
import { postPageCallToAction } from './collections';
import { href, link, optionalText, text, textSeo } from './fields';

const menuLink = z.strictObject({ label: text, href });

export const site = z.strictObject({
  name: text,
  description: z.string().min(50).max(160),
});

export const navigation = z.strictObject({
  entries: z.array(
    z.strictObject({
      label: text,
      href: href.optional(),
      links: z.array(menuLink).optional(),
    }),
  ),
});

export const footer = z.strictObject({
  headline: text,
  legal: text,
  socials: z.array(
    z.strictObject({ network: z.enum(['linkedin', 'instagram', 'youtube', 'x']), url: href }),
  ),
  columns: z.array(z.strictObject({ links: z.array(menuLink) })).length(2),
});

export const banner = z.strictObject({ title: text, accent: optionalText, button: link });

export const membersPage = z.strictObject({
  title: text,
  text,
  budgetTitle: optionalText,
  budgetLink: href.optional(),
  percentage: z.number().min(0).max(100),
  rankTitle: text,
  ranks: z.array(text).min(1),
  associationTitle: text,
  associationText: text,
  seo: textSeo,
});

export const blogPage = z.strictObject({ title: text, text, seo: textSeo });

export const resourcesPage = z.strictObject({ title: text, text: optionalText, seo: textSeo });

export const atlasApproach = z.strictObject({ story: z.array(text).min(1) });

export const accessibility = z.strictObject({ title: text, text, seo: textSeo });

export const postPage = z.strictObject({ callToAction: postPageCallToAction });
