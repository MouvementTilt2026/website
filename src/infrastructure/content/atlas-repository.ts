import { getCollection, type CollectionEntry } from 'astro:content';
import type { Contributor } from '../../domain/atlas/approach';
import type { AtlasAssociation } from '../../domain/atlas/association';

export const getAtlasAssociations = async (): Promise<AtlasAssociation[]> => {
  const entries = await getCollection('atlas');
  const position = ({ data }: CollectionEntry<'atlas'>) => data.order ?? entries.length;
  return entries
    .sort((a, b) => position(a) - position(b))
    .map(({ id, data }) => ({ ...data, slug: id }));
};

export const getAtlasContributors = async (): Promise<Contributor[]> => {
  const entries = await getCollection('atlasContributors');
  return entries
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ id, data }) => ({ ...data, slug: id }));
};
