import { getCollection, type CollectionEntry } from 'astro:content';
import type { AtlasAssociation } from '../../domain/atlas/association';

export const getAtlasAssociations = async (): Promise<AtlasAssociation[]> => {
  const entries = await getCollection('atlas');
  const position = ({ data }: CollectionEntry<'atlas'>) => data.order ?? entries.length;
  return entries
    .sort((a, b) => position(a) - position(b))
    .map(({ id, data }) => ({ ...data, slug: id }));
};
