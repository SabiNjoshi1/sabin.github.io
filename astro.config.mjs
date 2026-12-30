import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://sabin.is-a.dev',
  // Default 'directory' format → clean URLs: /posts/my-post/
  // (old /posts/my-post.html links keep working via auto-generated redirect stubs)
  integrations: [sitemap()],
  markdown: {
    // New markdown posts get syntax highlighting close to the legacy palette
    shikiConfig: { theme: 'one-dark-pro' },
  },
});