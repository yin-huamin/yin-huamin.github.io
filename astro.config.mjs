import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Add loading="lazy" to every Markdown image (the legacy computer-systems post has 161 of them).
function rehypeLazyImages() {
  return (tree) => {
    const walk = (node) => {
      if (node.type === 'element' && node.tagName === 'img') {
        node.properties = { ...(node.properties || {}), loading: 'lazy', decoding: 'async' };
      }
      if (node.children) node.children.forEach(walk);
    };
    walk(tree);
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://yin-huamin.github.io',
  integrations: [
    sitemap({
      // old-URL redirect stubs are not real pages
      filter: (page) => !page.includes('/2023/'),
    }),
  ],
  markdown: {
    rehypePlugins: [rehypeLazyImages],
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
  devToolbar: {
    enabled: false,
  },
});
