import { getImage } from 'astro:assets';
import type { ImageAsset } from '../../domain/blocks/page-block';
import { withBase } from '../../domain/url/with-base';

export const getShareImageUrl = async (site: URL, image?: ImageAsset): Promise<string> => {
  const path = image
    ? (await getImage({ src: image, width: Math.min(image.width, 1200), format: 'jpeg' })).src
    : withBase(import.meta.env.BASE_URL, '/share.png');
  return new URL(path, site).href;
};
