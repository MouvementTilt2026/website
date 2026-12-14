import { reference, type SchemaContext } from 'astro:content';
import { z } from 'astro/zod';
import { callToAction, pageBlocks } from './blocks';
import { href, optionalPicture, optionalText, picture, text } from './fields';

const order = z.number().int().nonnegative();

export const page = ({ image }: SchemaContext) =>
  z.strictObject({
    title: text,
    seo: z
      .strictObject({
        title: optionalText,
        description: optionalText,
        ...optionalPicture(image, 'image'),
      })
      .optional(),
    blocks: z.array(pageBlocks(image)),
  });

export const post = ({ image }: SchemaContext) =>
  z.strictObject({
    title: text,
    summary: optionalText,
    createdAt: z.coerce.date(),
    publishedAt: z.coerce.date(),
    draft: z.boolean().default(false),
    ...picture(image, 'thumbnail'),
    tags: z.array(reference('postTags')).default([]),
    blocks: z.array(
      z.discriminatedUnion('type', [
        z.strictObject({ type: z.literal('text'), text }),
        z.strictObject({
          type: z.literal('image'),
          caption: optionalText,
          ...optionalPicture(image, 'image'),
        }),
      ]),
    ),
  });

export const member = ({ image }: SchemaContext) =>
  z.strictObject({
    name: text,
    summary: optionalText,
    website: href.optional(),
    tiltText: optionalText,
    joinedYear: z.string().regex(/^\d{4}$/, 'Année sur quatre chiffres'),
    order: order.optional(),
    ...picture(image, 'logo'),
    tags: z.array(reference('memberTags')).default([]),
    associations: z.array(reference('associations')).default([]),
  });

export const association = ({ image }: SchemaContext) =>
  z.strictObject({
    name: text,
    summary: optionalText,
    website: href.optional(),
    ...optionalPicture(image, 'image'),
  });

export const memberTag = ({ image }: SchemaContext) =>
  z.strictObject({
    name: text,
    kind: z.enum(['rank', 'group', 'other']),
    description: optionalText,
    order,
    ...optionalPicture(image, 'icon'),
  });

export const tag = ({ image }: SchemaContext) =>
  z.strictObject({ name: text, order, ...optionalPicture(image, 'icon') });

export const resource = z.strictObject({
  name: text,
  pageTitle: optionalText,
  summary: optionalText,
  seoText: optionalText,
  mainLevel: z.boolean(),
  order,
  links: z
    .array(
      z.strictObject({
        name: text,
        source: optionalText,
        description: optionalText,
        url: href.optional(),
        tags: z.array(reference('resourceTags')).default([]),
      }),
    )
    .default([]),
});

export const postPageCallToAction = z.strictObject(callToAction(z.boolean()));
