import { defineConfig } from 'astro/config';

export default defineConfig({
  // Your public URL. Used for canonical links and social previews — change it before deploying.
  site: 'http://localhost:3000',

  vite: {
    css: {
      preprocessorOptions: {
        // Hide Sass deprecation warnings coming from Bulma's own source files.
        scss: { quietDeps: true },
      },
    },
  },
});
