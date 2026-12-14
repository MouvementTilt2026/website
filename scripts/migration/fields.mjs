import { toMarkdown } from './markdown.mjs';
import { compact, normalizeUrl, pathOf } from './values.mjs';

export const createFields = (media) => {
  const image = (file) => (file ? media.register(file) : undefined);
  const alt = (file) => file?.alternativeText || undefined;
  const picture = (name, file) =>
    compact({ [name]: image(file), [`${name}Alt`]: file ? alt(file) : undefined });
  const richText = (blocks) => toMarkdown(blocks, image);

  const link = (button) => {
    if (!button) return undefined;
    const href = button.pageLink ? pathOf(button.pageLink) : normalizeUrl(button.url);
    return compact({ label: button.title?.trim(), href, style: button.layout });
  };

  return { image, picture, richText, link };
};
