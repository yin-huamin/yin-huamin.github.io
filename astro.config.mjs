import { defineConfig } from 'astro/config';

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
