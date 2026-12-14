import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { PageBlock } from '../../domain/blocks/page-block';

export interface Page {
  slug: string;
  title: string;
  seo: CollectionEntry<'pages'>['data']['seo'];
  blocks: PageBlock[];
}

type StoredBlock = CollectionEntry<'pages'>['data']['blocks'][number];

const resolveBlock = async (block: StoredBlock): Promise<PageBlock> => {
  if (block.type !== 'companies') return block;
  const associations = await Promise.all(
    block.associations.map(async (reference) => {
      const entry = await getEntry(reference);
      if (!entry) throw new Error(`Unknown association: ${reference.id}`);
      return entry.data;
    }),
  );
  return { ...block, associations };
};

const toPage = async ({ id, data }: CollectionEntry<'pages'>): Promise<Page> => ({
  slug: id,
  title: data.title,
  seo: data.seo,
  blocks: await Promise.all(data.blocks.map(resolveBlock)),
});

export const getPages = async (): Promise<Page[]> =>
  Promise.all((await getCollection('pages')).map(toPage));
