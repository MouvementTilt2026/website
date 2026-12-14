import type { APIRoute } from 'astro';
import { buildPracticesCsv } from '../../domain/atlas/practices-csv';
import { getAtlasAssociations } from '../../infrastructure/content/atlas-repository';

export const GET: APIRoute = async () =>
  new Response(buildPracticesCsv(await getAtlasAssociations()), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8' },
  });
