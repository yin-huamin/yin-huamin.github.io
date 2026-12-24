import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  // 每篇博客一个文件夹：03_blog/<slug>/index.md（整页 HTML 的博客没有 index.md，见 src/data/posts.ts）
  loader: glob({ pattern: '*/index.md', base: './03_blog' }),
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

export const collections = { blog };
