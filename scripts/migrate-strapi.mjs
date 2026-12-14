import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createBlockMapper } from './migration/blocks.mjs';
import { createReferences, mapCollections } from './migration/collections.mjs';
import { mapPages, mapPosts, mapSettings } from './migration/editorial.mjs';
import { createFields } from './migration/fields.mjs';
import { createMediaLibrary } from './migration/media.mjs';

const reference = process.argv[2] ?? '../reference/2026-12-14';
const contentDir = 'src/content';
const uploadsDir = 'src/assets/uploads';

const read = (name) => {
  const json = JSON.parse(readFileSync(join(reference, 'content', `${name}.json`), 'utf8'));
  return json.data ?? json;
};

const source = {
  pages: read('pages'),
  posts: read('posts'),
  drafts: read('posts-drafts'),
  members: read('members'),
  associations: read('associations'),
  memberTags: read('tag-members'),
  postTags: read('tag-blogs'),
  resourceTags: read('tag-resources'),
  resources: read('resources'),
  config: read('config-general'),
  membersPage: read('members-page'),
  blogPage: read('blog-page'),
  postPage: read('post-page'),
};

const media = createMediaLibrary({
  sourceDir: join(reference, 'media'),
  targetDir: uploadsDir,
  publicPath: `/${uploadsDir}`,
});
const fields = createFields(media);
const references = createReferences(source);
const mapBlock = createBlockMapper(fields, references.associationSlug);

const collections = {
  pages: mapPages(source.pages, fields, mapBlock),
  posts: [...mapPosts(source.posts, fields, false), ...mapPosts(source.drafts, fields, true)],
  ...mapCollections(source, fields, references),
};

const writeJson = (path, data) => writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);

rmSync(uploadsDir, { recursive: true, force: true });
for (const [name, entries] of Object.entries(collections)) {
  const directory = join(contentDir, name);
  rmSync(directory, { recursive: true, force: true });
  mkdirSync(directory, { recursive: true });
  for (const [slug, data] of entries) writeJson(join(directory, `${slug}.json`), data);
  console.log(`${name}: ${entries.length}`);
}
for (const [name, data] of Object.entries(mapSettings(source, fields, references))) {
  writeJson(join(contentDir, 'settings', `${name}.json`), data);
}
console.log(`images: ${await media.write()}`);
