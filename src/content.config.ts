import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const metricSchema = z.object({
  value: z.string(),
  label: z.string(),
  measured: z.string(),
  sub: z.string().optional(),
});

const linkSchema = z.object({
  label: z.string(),
  href: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    domain: z.enum(['signal', 'vision', 'language', 'systems', 'optimization']),
    eyebrow: z.string(),
    summary: z.string(),
    role: z.string().optional(),
    timeline: z.string().optional(),
    stack: z.string().optional(),
    award: z.string().optional(),
    links: z.array(linkSchema).optional().default([]),
    metrics: z.array(metricSchema),
    problem: z.string(),
    built: z.string(),
    changed: z.string(),
    takeaway: z.string().optional(),
    nextSlug: z.string().optional(),
    nextTitle: z.string().optional(),
  }),
});

export const collections = { projects };
