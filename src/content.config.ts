import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Insights articles: src/content/insights/<locale>/<file>.md
 * `translationKey` links the three language versions of the same article.
 */
const insights = defineCollection({
  loader: glob({ base: './src/content/insights', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(10),
    description: z.string().min(50).max(170),
    locale: z.enum(['en', 'es', 'pt']),
    translationKey: z.string(),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    category: z.enum([
      'business-analysis',
      'digital-transformation',
      'custom-software',
      'business-intelligence',
      'artificial-intelligence',
      'automation',
    ]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    author: z.literal('Valorem Systems'),
  }),
});

export const collections = { insights };
