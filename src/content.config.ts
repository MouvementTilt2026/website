import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import * as collection from './infrastructure/content/schemas/collections';

const folder = (name: string) => glob({ pattern: '*.json', base: `./src/content/${name}` });

export const collections = {
  pages: defineCollection({ loader: folder('pages'), schema: collection.page }),
  posts: defineCollection({ loader: folder('posts'), schema: collection.post }),
  toolTeam: defineCollection({ loader: folder('tool-team'), schema: collection.toolTeamMember }),
  atlasContributors: defineCollection({
    loader: folder('atlas-contributors'),
    schema: collection.atlasContributor,
  }),
  members: defineCollection({
    // Keeps the capital letters of the addresses of the previous site.
    loader: glob({
      pattern: '*.json',
      base: './src/content/members',
      generateId: ({ entry }) => entry.replace(/\.json$/, ''),
    }),
    schema: collection.member,
  }),
  associations: defineCollection({
    loader: folder('associations'),
    schema: collection.association,
  }),
  atlas: defineCollection({ loader: folder('atlas'), schema: collection.atlasAssociation }),
  memberTags: defineCollection({ loader: folder('member-tags'), schema: collection.memberTag }),
  postTags: defineCollection({ loader: folder('post-tags'), schema: collection.tag }),
  resourceTags: defineCollection({ loader: folder('resource-tags'), schema: collection.tag }),
  resources: defineCollection({ loader: folder('resources'), schema: collection.resource }),
};
