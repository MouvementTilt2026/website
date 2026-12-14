export const slugify = (value) =>
  value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ø/gi, 'o')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const uniqueSlug = (value, taken) => {
  const stem = slugify(value) || 'element';
  let slug = stem;
  for (let index = 2; taken.has(slug); index += 1) slug = `${stem}-${index}`;
  taken.add(slug);
  return slug;
};
