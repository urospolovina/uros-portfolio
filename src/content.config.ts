import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection, reference } from 'astro:content';
import { projectOrder } from './data/profile';

/** Case studies: src/content/projects/<locale>/<project>.md */
const projects = defineCollection({
  loader: glob({ pattern: '{en,sr}/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Page title and description for search results. */
    seoTitle: z.string().max(65),
    seoDescription: z.string().min(70).max(165),
    /** One sentence shown in project lists and at the top of the page. */
    summary: z.string(),
    category: z.string(),
    role: z.string(),
    period: z.string().optional(),
    status: z.string().optional(),
    technologies: z.array(z.string()),
    website: z.url().optional(),
    related: z.array(z.enum(projectOrder)).min(1),
  }),
});

/**
 * Articles: src/content/insights/<locale>/<slug>.md
 * /insights/ is built, linked and added to the sitemap once a locale has a published article.
 */
const insights = defineCollection({
  loader: glob({ pattern: '{en,sr}/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string().max(65),
    description: z.string().min(70).max(165),
    author: z.string().default('Uros Polovina'),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    categories: z.array(z.string()).default([]),
    /** Only for articles first published elsewhere. */
    canonical: z.url().optional(),
    /** Path under public/, 1200 by 630 pixels. */
    socialImage: z.string().startsWith('/').optional(),
    draft: z.boolean().default(true),
    related: z.array(reference('insights')).default([]),
    /** The same article in the other language, as '<locale>/<slug>'. */
    translation: reference('insights').optional(),
  }),
});

export const collections = { projects, insights };
