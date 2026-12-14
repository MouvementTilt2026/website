import { uniqueSlug } from './slug.mjs';
import { compact, normalizeUrl } from './values.mjs';

const indexBy = (items, key) => {
  const taken = new Set();
  const slugs = new Map(items.map((item) => [key(item), uniqueSlug(item.name, taken)]));
  return (item) => {
    const slug = slugs.get(key(item));
    if (!slug) throw new Error(`Unknown reference: ${item.name}`);
    return slug;
  };
};

export const createReferences = (source) => ({
  associationSlug: indexBy(source.associations, (item) => item.name),
  memberTagSlug: indexBy(source.memberTags, (item) => item.name),
  resourceTagSlug: indexBy(source.resourceTags, (item) => item.name),
});

export const mapCollections = (source, { picture, richText }, references) => {
  const { associationSlug, memberTagSlug, resourceTagSlug } = references;

  return {
    associations: source.associations
      .toSorted((a, b) => a.name.localeCompare(b.name, 'fr'))
      .map((item, index) => [
        associationSlug(item),
        compact({
          name: item.name,
          order: index + 1,
          summary: item.shortDescription,
          website: normalizeUrl(item.website),
          ...picture('image', item.image),
        }),
      ]),
    'member-tags': source.memberTags.map((item, order) => [
      memberTagSlug(item),
      compact({
        name: item.name,
        kind: item.type,
        description: item.description,
        order,
        ...picture('icon', item.icon),
      }),
    ]),
    members: source.members.map((item, order) => [
      item.slug,
      compact({
        name: item.name,
        summary: item.shortDescription,
        website: normalizeUrl(item.website),
        tiltText: richText(item.tiltText),
        joinedYear: item.joinedDate,
        order,
        ...picture('logo', item.image),
        tags: item.tag_members?.map(memberTagSlug),
        associations: item.associations?.map(associationSlug),
      }),
    ]),
    'post-tags': source.postTags.map((item, order) => [
      item.slug,
      compact({ name: item.name, order, ...picture('icon', item.icon) }),
    ]),
    'resource-tags': source.resourceTags.map((item, order) => [
      resourceTagSlug(item),
      compact({ name: item.name, order, ...picture('icon', item.icon) }),
    ]),
    resources: source.resources.map((item, order) => [
      item.slug.toLowerCase(),
      compact({
        name: item.name,
        pageTitle: item.pageTitle,
        summary: item.shortDescription,
        seoText: richText(item.seoText),
        mainLevel: item.mainLevel,
        order,
        links: item.resource?.map((link) =>
          compact({
            name: link.name,
            source: link.source?.trim(),
            description: richText(link.description),
            url: normalizeUrl(link.url),
            tags: link.tag_resources?.map(resourceTagSlug),
          }),
        ),
      }),
    ]),
  };
};
