import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import sharp from 'sharp';
import { uniqueSlug } from './slug.mjs';

const MAX_SIZE = 2560;
const POSTERS = 'scripts/migration/posters';
const YOUTUBE_ID = /(?:youtu\.be\/|watch\?v=|embed\/)([\w-]{11})/;

export const createMediaLibrary = ({ sourceDir, targetDir, publicPath }) => {
  const taken = new Set();
  const files = new Map();

  const register = (media) => {
    const source = media.url.split('/').pop();
    if (!files.has(source)) {
      const extension = extname(source);
      const stem = source.slice(0, -extension.length).replace(/_[0-9a-f]{10}$/, '');
      const targetExtension = extension === '.svg' ? '.svg' : '.webp';
      files.set(source, `${uniqueSlug(stem, taken)}${targetExtension}`);
    }
    return `${publicPath}/${files.get(source)}`;
  };

  const registerPoster = (url) => {
    const id = YOUTUBE_ID.exec(url)?.[1];
    const source = id && resolve(POSTERS, `${id}.webp`);
    if (!source || !existsSync(source)) return undefined;
    files.set(source, `video-${id.toLowerCase()}.webp`);
    return `${publicPath}/${files.get(source)}`;
  };

  const convert = async ([source, target]) => {
    const from = resolve(sourceDir, source);
    const to = join(targetDir, target);
    if (target.endsWith('.svg')) return copyFileSync(from, to);
    await sharp(from, { animated: true })
      .rotate()
      .resize({ width: MAX_SIZE, height: MAX_SIZE, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(to);
  };

  const write = async () => {
    mkdirSync(targetDir, { recursive: true });
    await Promise.all([...files].map(convert));
    return files.size;
  };

  return { register, registerPoster, write };
};
