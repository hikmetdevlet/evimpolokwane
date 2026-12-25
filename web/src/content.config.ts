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

export const collections = { blog };
