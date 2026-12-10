import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const atlas = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/atlas' }),
  schema: z.object({
    title: z.string(),
    problem: z.string(),
    archetype: z.enum([
      'Dev Tools',
      'SaaS Product',
      'Quant & Telemetry',
      'AI Agent',
      'Enterprise Workflow',
    ]),
    difficulty: z.enum(['Foundation', 'Intermediate', 'Advanced']),
    sliceId: z.enum([
      'command-palette',
      'empty-state',
      'dense-table',
      'ai-steering',
      'destructive-guard',
      'progressive-form',
      'inline-diff',
      'pricing-matrix',
    ]),
    keyRule: z.string(),
    antiPattern: z.string(),
    order: z.number(),
  }),
});

export const collections = { atlas };
