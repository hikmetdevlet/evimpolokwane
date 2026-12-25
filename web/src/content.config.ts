import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Yazma ekranı boş alanları '' ya da null olarak kaydedebilir; bunları "yok" sayıyoruz.
const empty = (value: unknown) => (value === '' || value === null ? undefined : value);

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.preprocess(empty, z.string().optional()),
      cover: z.preprocess(empty, image().optional()),
      coverAlt: z.preprocess(empty, z.string().optional()),
      draft: z.preprocess(empty, z.boolean().default(false)),
    }),
});

const activities = defineCollection({
  loader: glob({ base: './src/content/activities', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      area: z.enum(['think', 'values', 'play', 'kitchen', 'garden', 'create']),
      ageFrom: z.coerce.number().default(2),
      ageTo: z.coerce.number().default(5),
      time: z.preprocess(empty, z.string().optional()),
      needs: z.preprocess(empty, z.string().optional()),
      pdf: z.string(),
      preview: z.preprocess(empty, image().optional()),
      draft: z.preprocess(empty, z.boolean().default(false)),
    }),
});

export const collections = { blog, activities };
