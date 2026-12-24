import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// 整页 HTML 博客：03_blog/<slug>/index.html（不经过 Markdown 渲染）
export const BLOG_DIR = join(process.cwd(), '03_blog');

export function getHtmlPostSlugs(): string[] {
  return readdirSync(BLOG_DIR).filter((name) => {
    const dir = join(BLOG_DIR, name);
    return statSync(dir).isDirectory() && existsSync(join(dir, 'index.html'));
  });
}

export function readHtmlPost(slug: string): string {
  return readFileSync(join(BLOG_DIR, slug, 'index.html'), 'utf8');
}
