import type { Association, ImageAsset, Picture } from '../blocks/page-block';

export interface MemberTag {
  slug: string;
  name: string;
  kind: 'rank' | 'group' | 'other';
  description?: string | undefined;
  icon?: ImageAsset | undefined;
}

export type Member = Picture<'logo'> & {
  slug: string;
  name: string;
  summary?: string | undefined;
  website?: string | undefined;
  tiltText?: string | undefined;
  joinedYear: string;
  tags: MemberTag[];
  associations: Association[];
};

export const tagsOfKind = (member: Member, kind: MemberTag['kind']): MemberTag[] =>
  member.tags.filter((tag) => tag.kind === kind);
