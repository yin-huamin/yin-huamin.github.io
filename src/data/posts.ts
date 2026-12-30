/**
 * 博客列表的单一数据源：合并两类文章，按日期倒序。
 *
 * 1) 普通博客：`03_blog/<slug>/index.md`（Astro content collection，见 content.config.ts）
 * 2) 整页 HTML 博客：`03_blog/<slug>/index.html` + `meta.json`（title / date / summary）
 *    这类文章原样输出，不经过 Markdown 渲染（例如 尹氏春秋溯源）。
 */
import type { Lang } from './site';

export type BlogPost = {
  lang: Lang;
  slug: string;
  title: string;
  date: Date;
  summary?: string;
};

type MetaModule = {
  default: { title: string; date: string; summary?: string };
};

export async function getBlogPosts(): Promise<BlogPost[]> {
  const { getCollection } = await import('astro:content');

  const entries = await getCollection('blog', ({ data }) => !data.draft);
  const mdPosts: BlogPost[] = entries.map((post) => ({
    // glob pattern 是 `*/index.md`，id 形如 `fitness-plan/index`
    slug: post.id.split('/')[0],
    lang: post.data.lang,
    title: post.data.title,
    date: post.data.date,
    summary: post.data.summary,
  }));

  const metaModules = import.meta.glob('/03_blog/*/meta.json', { eager: true }) as Record<string, MetaModule>;
  const htmlPosts = Object.entries(metaModules).map<BlogPost>(([path, mod]) => {
    const slug = path.split('/')[2];
    const meta = mod.default;
    return { slug, lang: 'zh', title: meta.title, date: new Date(meta.date), summary: meta.summary };
  });

  return [...mdPosts, ...htmlPosts].sort((a, b) => b.date.valueOf() - a.date.valueOf());
}
