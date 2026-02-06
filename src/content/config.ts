import { defineCollection, z } from 'astro:content';

// 1. Define the Blog Schema (kept your custom categories!)
const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  author: z.string().default('FastAiFlow'),
  category: z.enum([
    'ai-agents-business',
    'ai-productivity-tools', 
    'ai-marketing-sales',
    'ai-implementation',
    'hands-on-workflows'
  ]),
  tags: z.array(z.string()).optional(),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
});

// 2. Define a simple Docs Schema (replaces Starlight's schema)
const simpleDocsSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
});

export const collections = {
  blog: defineCollection({ type: 'content', schema: blogSchema }),
  // Replaced docsSchema() with simpleDocsSchema
  docs: defineCollection({ type: 'content', schema: simpleDocsSchema }),
};