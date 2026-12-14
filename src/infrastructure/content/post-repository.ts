import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { Post, PostTag } from '../../domain/blog/post';

export const getPostTags = async (): Promise<PostTag[]> => {
  const entries = await getCollection('postTags');
  return entries
    .sort((first, second) => first.data.order - second.data.order)
    .map(({ id, data }) => ({ slug: id, name: data.name, icon: data.icon }));
};

const toPost = async ({ id, data }: CollectionEntry<'posts'>): Promise<Post> => {
  const tags = await Promise.all(
    data.tags.map(async (reference) => {
      const entry = await getEntry(reference);
      if (!entry) throw new Error(`Unknown post tag: ${reference.id}`);
      return { slug: entry.id, name: entry.data.name, icon: entry.data.icon };
    }),
  );
  return { ...data, slug: id, tags };
};

export const getPublishedPosts = async (): Promise<Post[]> => {
  const entries = await getCollection('posts', ({ data }) => !data.draft);
  const posts = await Promise.all(entries.map(toPost));
  return posts.sort((first, second) => second.createdAt.getTime() - first.createdAt.getTime());
};
