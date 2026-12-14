import { getCollection } from 'astro:content';
import type { TeamMember } from '../../domain/robustasso/team';

export const getToolTeam = async (): Promise<TeamMember[]> => {
  const entries = await getCollection('toolTeam');
  return entries
    .sort((first, second) => first.data.order - second.data.order)
    .map(({ data: { photo, ...member } }) => ({ ...member, photo: photo.src }));
};
