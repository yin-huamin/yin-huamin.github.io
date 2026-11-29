import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['zh', 'en']),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    legacyUrl: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const handbook = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/handbook' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    summary: z.string().optional(),
  }),
});

export const collections = { blog, handbook };
