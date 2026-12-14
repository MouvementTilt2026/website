import type { SchemaContext } from 'astro:content';
import { z } from 'astro/zod';

export type ImageField = SchemaContext['image'];

export const text = z.string().min(1);
export const optionalText = text.optional();
export const href = z.string().regex(/^(\/|#|https?:\/\/|mailto:)/, 'Adresse de lien invalide');

export const link = z.strictObject({
  label: text,
  href,
  style: z.enum(['fullAcide', 'fullDark', 'fullLight', 'fullPaleGreen', 'borderAcide']).optional(),
});

export const picture = <Name extends string>(image: ImageField, name: Name) => ({
  ...({ [name]: image() } as Record<Name, ReturnType<ImageField>>),
  ...({ [`${name}Alt`]: optionalText } as Record<`${Name}Alt`, typeof optionalText>),
});

export const optionalPicture = <Name extends string>(image: ImageField, name: Name) => ({
  ...({ [name]: image().optional() } as Record<Name, z.ZodOptional<ReturnType<ImageField>>>),
  ...({ [`${name}Alt`]: optionalText } as Record<`${Name}Alt`, typeof optionalText>),
});
