import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file in src/content/posts/ = one blog post at /blog/<file-name>/.
// Frontmatter is validated at build time, so a typo fails the build instead of rendering a broken page.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(200), // used on cards and as the meta description
      date: z.coerce.date(), // "2026-10-17"
      updated: z.coerce.date().optional(),
      author: z.string().optional(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(), // path relative to the .md file
      coverAlt: z.string().default(''),
      draft: z.boolean().default(false), // only visible in `astro dev`
    }),
});

export const collections = { posts };
