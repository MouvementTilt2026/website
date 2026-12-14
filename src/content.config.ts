import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const settings = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/settings' }),
  schema: z.object({
    name: z.string().min(1),
    description: z.string().min(50).max(160),
  }),
});

export const collections = { settings };
