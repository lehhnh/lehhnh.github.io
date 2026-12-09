import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const CATEGORIES = ['fullstack', 'testing', 'security'] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      /** Main area: decides the first coloured badge. */
      category: z.enum(CATEGORIES),
      /** Extra areas this project also counts for in the filter. */
      also: z.array(z.enum(CATEGORIES)).default([]),
      /** Tech tags shown under the summary. */
      tags: z.array(z.string()).default([]),
      /** Lower number = shown first. Leave gaps (10, 20, 30…) so you can slot projects in. */
      priority: z.number().default(99),
      /** Optional: highlight this project. */
      featured: z.boolean().default(false),
      /** true = hidden from the site (work in progress). */
      draft: z.boolean().default(false),
      /** false = no case study page, the card links to the repo/demo only. */
      caseStudy: z.boolean().default(true),
      repo: z.string().url().optional(),
      demo: z.string().url().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      role: z.string().optional(),
      year: z.string().optional(),
      stack: z.array(z.string()).default([]),
    }),
});

export const collections = { projects };
