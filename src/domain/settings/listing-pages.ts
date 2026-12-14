import type { TextSeo } from '../seo/seo';

export interface TextPage {
  title: string;
  text: string;
  seo?: TextSeo | undefined;
}

export interface BlogPage {
  title: string;
  text: string;
  seo?: TextSeo | undefined;
}

export interface ResourcesPage {
  title: string;
  text?: string | undefined;
  seo?: TextSeo | undefined;
}

export interface MembersPage {
  title: string;
  text: string;
  budgetTitle?: string | undefined;
  budgetLink?: string | undefined;
  percentage: number;
  rankTitle: string;
  ranks: string[];
  associationTitle: string;
  associationText: string;
  seo?: TextSeo | undefined;
}
