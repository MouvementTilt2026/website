import { getCollection } from 'astro:content';

export const getSecondaryPages = () => getCollection('pages', ({ id }) => id !== 'home');
