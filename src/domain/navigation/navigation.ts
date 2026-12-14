export interface NavigationLink {
  label: string;
  href: string;
}

export interface MenuEntry {
  label: string;
  href?: string | undefined;
  links?: NavigationLink[] | undefined;
}

export type SocialNetwork = 'linkedin' | 'instagram' | 'youtube' | 'x';

export interface Social {
  network: SocialNetwork;
  url: string;
}

export interface FooterContent {
  headline: string;
  legal: string;
  socials: Social[];
  columns: { links: NavigationLink[] }[];
}
