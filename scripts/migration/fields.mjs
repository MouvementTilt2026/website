import { basename } from 'node:path';
import { altTexts } from './alt-texts.mjs';
import { toMarkdown } from './markdown.mjs';
import { compact, normalizeUrl, pathOf } from './values.mjs';

export const createFields = (media) => {
  const image = (file) => (file ? media.register(file) : undefined);
  const picture = (name, file) => {
    const path = image(file);
    const alt = path && (file.alternativeText || altTexts[basename(path)]);
    return compact({ [name]: path, [`${name}Alt`]: alt || undefined });
  };
  const richText = (blocks) => toMarkdown(blocks, image);

  const link = (button) => {
    if (!button) return undefined;
    const href = button.pageLink ? pathOf(button.pageLink) : normalizeUrl(button.url);
    return compact({ label: button.title?.trim(), href, style: button.layout });
  };

  return { image, picture, poster: media.registerPoster, richText, link };
};
