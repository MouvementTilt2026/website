import { reference } from 'astro:content';
import { z } from 'astro/zod';
import {
  describedPicture,
  href,
  link,
  optionalPicture,
  optionalText,
  picture,
  text,
  type ImageField,
} from './fields';

const block = <Type extends string, Shape extends z.ZodRawShape>(type: Type, shape: Shape) =>
  z.strictObject({ type: z.literal(type), ...shape });

const card = <Shape extends z.ZodRawShape>(image: ImageField, shape: Shape) =>
  z.strictObject({
    title: optionalText,
    subtitle: optionalText,
    text: optionalText,
    ...optionalPicture(image, 'icon'),
    ...shape,
  });

const heading = { title: optionalText, subtitle: optionalText };

export const callToAction = (dark: z.ZodType<boolean>) => ({
  title: text,
  text: optionalText,
  dark,
  decorationColor: z.enum(['normal', 'kaki']).optional(),
  buttons: z.array(link).min(1),
});

const heroBlocks = (image: ImageField) => [
  block('hero', { ...heading, text: optionalText, ...optionalPicture(image, 'image') }),
  block('hero2', {
    ...heading,
    text: optionalText,
    button: link.optional(),
    ...describedPicture(image, 'image'),
    ...describedPicture(image, 'secondImage'),
  }),
  block('heroDiscover', {
    ...heading,
    ...picture(image, 'cover'),
    cards: z.array(card(image, {})),
  }),
  block('heroMovement', {
    ...heading,
    text: optionalText,
    listTitle: optionalText,
    ...picture(image, 'cover'),
    cards: z.array(card(image, {})),
  }),
];

const cardBlocks = (image: ImageField) => [
  block('accordion', { title: text, cards: z.array(card(image, {})) }),
  block('offers', {
    ...heading,
    decoration: z.enum(['leafs', 'path']).optional(),
    cards: z.array(
      card(image, {
        tag: optionalText,
        button: link.optional(),
        ...optionalPicture(image, 'illustration'),
      }),
    ),
  }),
  block('cards', {
    ...heading,
    dark: z.boolean(),
    showDecoration: z.boolean(),
    cards: z.array(card(image, optionalPicture(image, 'image'))),
  }),
  block('richCards', { title: text, cards: z.array(card(image, {})) }),
  block('verticalList', {
    title: text,
    cards: z.array(card(image, {})),
    ...describedPicture(image, 'image'),
  }),
  block('horizontalList', { ...heading, cards: z.array(card(image, {})) }),
  block('columnList', { title: text, cards: z.array(card(image, {})) }),
];

const peopleBlocks = (image: ImageField) => [
  block('team', {
    groups: z.array(
      z.strictObject({
        title: text,
        people: z.array(
          z.strictObject({
            name: text,
            organization: optionalText,
            role: optionalText,
            ...optionalPicture(image, 'photo'),
          }),
        ),
      }),
    ),
  }),
  block('testimonials', {
    title: text,
    testimonials: z.array(
      z.strictObject({
        quote: text,
        author: text,
        organization: optionalText,
        ...picture(image, 'photo'),
        ...picture(image, 'logo'),
      }),
    ),
  }),
  block('partners', {
    title: text,
    partners: z.array(z.strictObject({ name: text, text, url: href, ...picture(image, 'logo') })),
  }),
  block('logos', {
    ...heading,
    dark: z.boolean(),
    logos: z.array(z.strictObject({ name: text, url: href, ...picture(image, 'logo') })),
  }),
  block('companies', {
    title: text,
    text: optionalText,
    associations: z.array(reference('associations')),
  }),
];

const storyBlocks = (image: ImageField) => [
  block('callToAction', callToAction(z.boolean())),
  block('linkBanner', {
    ...heading,
    links: z.array(z.strictObject({ label: text, href, ...picture(image, 'icon') })),
  }),
  block('manifesto', {
    title: text,
    text,
    button: link,
    ...picture(image, 'image'),
  }),
  block('timeline', {
    title: text,
    entries: z.array(
      z.strictObject({
        year: text,
        title: text,
        text: optionalText,
        ...describedPicture(image, 'image'),
      }),
    ),
  }),
  block('video', {
    poster: image().optional(),
    title: text,
    text: optionalText,
    url: href,
    decoration: z.enum(['leafs', 'path']).optional(),
  }),
];

export const pageBlocks = (image: ImageField) => {
  const [first, ...others] = [
    ...heroBlocks(image),
    ...cardBlocks(image),
    ...peopleBlocks(image),
    ...storyBlocks(image),
  ];
  return z.discriminatedUnion('type', [first!, ...others]);
};
