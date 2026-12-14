import type { ImageAsset } from '../blocks/page-block';

export interface TextSeo {
  title?: string | undefined;
  description?: string | undefined;
}

export interface PageSeo extends TextSeo {
  image?: ImageAsset | undefined;
}
