import type { ButtonLink } from '../navigation/button';
import type { CallToActionContent } from './call-to-action';

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  format: 'png' | 'jpg' | 'jpeg' | 'tiff' | 'webp' | 'gif' | 'svg' | 'avif' | 'apng';
}

export type Picture<Name extends string> = Partial<Record<Name, ImageAsset | undefined>> &
  Partial<Record<`${Name}Alt`, string | undefined>>;

interface Heading {
  title?: string | undefined;
  subtitle?: string | undefined;
}

export type Card = Heading & { text?: string | undefined } & Picture<'icon'>;

export type Offer = Card &
  Picture<'illustration'> & { tag?: string | undefined; button?: ButtonLink | undefined };

export type IllustratedCard = Card & Picture<'image'>;

export type Person = Picture<'photo'> & {
  name: string;
  organization?: string | undefined;
  role?: string | undefined;
};

export interface TeamGroup {
  title: string;
  people: Person[];
}

export type Testimonial = Picture<'photo'> &
  Picture<'logo'> & { quote: string; author: string; organization?: string | undefined };

export type Partner = Picture<'logo'> & { name: string; text: string; url: string };

export type Logo = Picture<'logo'> & { name: string; url: string };

export type BannerLink = Picture<'icon'> & { label: string; href: string };

export type TimelineEntry = Picture<'image'> & {
  year: string;
  title: string;
  text?: string | undefined;
};

export interface Association extends Picture<'image'> {
  name: string;
  summary?: string | undefined;
  website?: string | undefined;
}

export type Decoration = 'leafs' | 'path';

export type HeroBlock = Heading & Picture<'image'> & { type: 'hero'; text?: string | undefined };

export type Hero2Block = Heading &
  Picture<'image'> &
  Picture<'secondImage'> & {
    type: 'hero2';
    text?: string | undefined;
    button?: ButtonLink | undefined;
  };

export type HeroDiscoverBlock = Heading &
  Picture<'cover'> & { type: 'heroDiscover'; cards: Card[] };

export type HeroMovementBlock = Heading &
  Picture<'cover'> & {
    type: 'heroMovement';
    text?: string | undefined;
    listTitle?: string | undefined;
    cards: Card[];
  };

export type OffersBlock = Heading & {
  type: 'offers';
  decoration?: Decoration | undefined;
  cards: Offer[];
};

export type CardsBlock = Heading & {
  type: 'cards';
  dark: boolean;
  showDecoration: boolean;
  cards: IllustratedCard[];
};

export type PageBlock =
  | HeroBlock
  | Hero2Block
  | HeroDiscoverBlock
  | HeroMovementBlock
  | OffersBlock
  | CardsBlock
  | { type: 'accordion'; title: string; cards: Card[] }
  | { type: 'richCards'; title: string; cards: Card[] }
  | ({ type: 'verticalList'; title: string; cards: Card[] } & Picture<'image'>)
  | (Heading & { type: 'horizontalList'; cards: Card[] })
  | { type: 'columnList'; title: string; cards: Card[] }
  | { type: 'team'; groups: TeamGroup[] }
  | { type: 'testimonials'; title: string; testimonials: Testimonial[] }
  | { type: 'partners'; title: string; partners: Partner[] }
  | (Heading & { type: 'logos'; dark: boolean; logos: Logo[] })
  | { type: 'companies'; title: string; text?: string | undefined; associations: Association[] }
  | (CallToActionContent & { type: 'callToAction' })
  | (Heading & { type: 'linkBanner'; links: BannerLink[] })
  | ({ type: 'manifesto'; title: string; text: string; button: ButtonLink } & Picture<'image'>)
  | { type: 'timeline'; title: string; entries: TimelineEntry[] }
  | {
      type: 'video';
      poster?: ImageAsset | undefined;
      title: string;
      text?: string | undefined;
      url: string;
      decoration?: Decoration | undefined;
    };

export type BlockOf<Type extends PageBlock['type']> = Extract<PageBlock, { type: Type }>;
