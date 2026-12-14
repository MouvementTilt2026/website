import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un schéma par type de contenu : une saisie invalide fait échouer le build,
// la version en ligne reste alors inchangée.
const reglages = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/reglages' }),
  schema: z.object({
    nom: z.string().min(1),
    description: z.string().min(50).max(160),
  }),
});

export const collections = { reglages };
