import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Written by scripts/posts.mjs from the Markdown files at the top of the repository. */
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      minutes: z.number(),
      date: z.coerce.date(),
      seoTitle: z.string().optional(),
      description: z.string().optional(),
      canonical: z.url().optional(),
      cover: image().optional(),
      labelled: z.boolean().optional(),
      share: image().optional(),
      lang: z.string().optional(),
    }),
});

export const collections = { posts };
