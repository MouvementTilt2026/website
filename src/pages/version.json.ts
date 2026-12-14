import type { APIRoute } from 'astro';
import { getDeployedCommit } from '../infrastructure/config/environment';

export const GET: APIRoute = () =>
  Response.json({ commit: getDeployedCommit(), date: new Date().toISOString() });
