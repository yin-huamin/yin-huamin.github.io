import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import { BLOG_DIR, getHtmlPostSlugs } from '../../../../../data/htmlPosts';

// 整页 HTML 使用相对路径 assets/*.png，只发布配图，不复制文章目录里的附件。
export function getStaticPaths() {
  return getHtmlPostSlugs().flatMap((htmlpost) => {
    const dir = join(BLOG_DIR, htmlpost, 'assets');
    if (!existsSync(dir)) return [];
    return readdirSync(dir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith('.png'))
      .map(({ name }) => ({
        params: { htmlpost, file: name },
        props: { path: join(dir, name) },
      }));
  });
}

export const GET: APIRoute = ({ props }) =>
  new Response(readFileSync(props.path), { headers: { 'Content-Type': 'image/png' } });
