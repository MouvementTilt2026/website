import type { APIRoute } from 'astro';

// Version réellement en ligne : lue par la notification de l'administration (T14).
export const GET: APIRoute = () =>
  Response.json({
    commit: process.env['GITHUB_SHA'] ?? 'local',
    date: new Date().toISOString(),
  });
