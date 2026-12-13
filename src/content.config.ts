import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const topics = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    art: z.string(),
    photo: z.string().optional(),
    order: z.number(),
    popular: z.array(z.string()).default([]),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    summary: z.string(),
    office: z.string().optional(),
    hours: z.string().optional(),
    duration: z.string().optional(),
    fee: z.string().optional(),
    status: z.string().optional(),
    alert: z.string().optional(),
    bring: z.array(z.string()).default([]),
    official_source: z.string().url().optional(),
    reviewed_at: z.coerce.date(),
    owner_role: z.string(),
    sample: z.boolean().default(false),
  }),
});

export const collections = { topics, guides };
