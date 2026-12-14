import { copyFileSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import sharp from 'sharp';
import { uniqueSlug } from './slug.mjs';

const MAX_SIZE = 2560;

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

  const convert = async ([source, target]) => {
    const from = join(sourceDir, source);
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

  return { register, write };
};
