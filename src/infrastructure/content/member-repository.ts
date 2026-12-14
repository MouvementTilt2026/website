import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { Member, MemberTag } from '../../domain/members/member';

const toTag = ({ id, data }: CollectionEntry<'memberTags'>): MemberTag => ({
  slug: id,
  name: data.name,
  kind: data.kind,
  description: data.description,
  icon: data.icon,
});

export const getMemberTag = async (slug: string): Promise<MemberTag> => {
  const entry = await getEntry('memberTags', slug);
  if (!entry) throw new Error(`Unknown member tag: ${slug}`);
  return toTag(entry);
};

const toMember = async ({ id, data }: CollectionEntry<'members'>): Promise<Member> => {
  const tags = await Promise.all(data.tags.map((reference) => getMemberTag(reference.id)));
  const associations = await Promise.all(
    data.associations.map(async (reference) => {
      const entry = await getEntry(reference);
      if (!entry) throw new Error(`Unknown association: ${reference.id}`);
      return entry.data;
    }),
  );
  return { ...data, slug: id, tags, associations };
};

export const getMembers = async (): Promise<Member[]> => {
  const entries = await getCollection('members');
  const position = ({ data }: CollectionEntry<'members'>) => data.order ?? entries.length;
  return Promise.all(entries.sort((a, b) => position(a) - position(b)).map(toMember));
};
