export interface BlogPage {
  title: string;
  text: string;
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
}
