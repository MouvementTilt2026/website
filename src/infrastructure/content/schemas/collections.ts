import { reference, type SchemaContext } from 'astro:content';
import { z } from 'astro/zod';
import { dimensions, levers, territories, themes } from '../../../domain/atlas/association';
import { callToAction, pageBlocks } from './blocks';
import {
  describedPicture,
  href,
  optionalPicture,
  optionalText,
  picture,
  seo,
  text,
} from './fields';

const order = z.number().int().nonnegative();

export const page = ({ image }: SchemaContext) =>
  z.strictObject({
    title: text,
    seo: seo(image),
    blocks: z.array(pageBlocks(image)),
  });

export const post = ({ image }: SchemaContext) =>
  z.strictObject({
    title: text,
    summary: optionalText,
    createdAt: z.coerce.date(),
    publishedAt: z.coerce.date(),
    draft: z.boolean().default(false),
    ...describedPicture(image, 'thumbnail'),
    seo: seo(image),
    tags: z.array(reference('postTags')).default([]),
    blocks: z.array(
      z.discriminatedUnion('type', [
        z.strictObject({ type: z.literal('text'), text }),
        z.strictObject({
          type: z.literal('video'),
          title: text,
          url: href,
          poster: image().optional(),
        }),
        z.strictObject({
          type: z.literal('image'),
          caption: optionalText,
          ...describedPicture(image, 'image'),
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
    order: order.optional(),
    summary: optionalText,
    website: href.optional(),
    ...optionalPicture(image, 'image'),
  });

const count = z.number().int().nonnegative();

export const atlasAssociation = ({ image }: SchemaContext) =>
  z.strictObject({
    name: text,
    tagline: text,
    order: order.optional(),
    sectors: z.array(text).min(1),
    territories: z.array(z.enum(territories)).min(1),
    territoryLabel: text,
    city: text,
    latitude: z.number().min(41).max(52),
    longitude: z.number().min(-6).max(10),
    created: count,
    employees: count,
    employeesLabel: text,
    budget: count,
    budgetLabel: text,
    volunteers: text,
    beneficiaries: text,
    financing: text,
    description: text,
    stakes: text,
    strength: text,
    obstacle: text,
    website: href.optional(),
    email: z.email().optional(),
    ...picture(image, 'logo'),
    sheet: href.optional(),
    practices: z.array(
      z.strictObject({
        title: text,
        theme: z.enum(themes),
        dimensions: z.array(z.enum(dimensions)).min(1),
        levers: z.array(z.enum(levers)).default([]),
        text,
      }),
    ),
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
  children: z.array(reference('resources')).default([]),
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

export const toolTeamMember = ({ image }: SchemaContext) =>
  z.strictObject({
    name: text,
    role: text,
    linkedin: href,
    contactReason: text,
    photo: image(),
    photoCredit: optionalText,
    order,
  });

export const atlasContributor = z.strictObject({ name: text, role: text, bio: text, order });
