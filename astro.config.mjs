import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import rehypeFigures from './src/plugins/rehype-figures.mjs'





export default defineConfig({
  // Your public URL. Used for canonical links and social previews — change it before deploying.
  site: 'http://localhost:3000',

  vite: {
    css: {
      preprocessorOptions: {
        // Hide Sass deprecation warnings coming from Bulma's own source files.
        scss: {
          quietDeps: true,
        },
      },
    },
  },

  markdown: {
    processor: unified({
      rehypePlugins: [rehypeFigures]
    })
  }
});
