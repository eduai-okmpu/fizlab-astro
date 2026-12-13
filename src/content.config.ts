import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per lab: src/content/labs/<slug>.md
// The file name (slug) is the lab's stable address: /kk/lab/<slug>/ and /en/lab/<slug>/
const labs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/labs' }),
  schema: z.object({
    id: z.string(),                       // human code, e.g. "11.3B-2"
    grade: z.number().int().min(7).max(11),
    module: z.string(),                   // curriculum module code, e.g. "11.3B"
    moduleOrder: z.number().int().positive(),
    moduleKk: z.string(),
    moduleEn: z.string(),
    position: z.number().int().positive(),   // place inside the module
    order: z.number().int().positive(),      // place in the whole curriculum
    type: z.enum(['lab', 'practical', 'virtual', 'research']),
    titleKk: z.string(),
    titleEn: z.string(),
    simulation: z.string().optional(),       // name of a matching simulation, if any
    officialNo: z.number().int().positive().optional(),
    status: z.enum(['planned', 'prototype', 'ready']).default('planned'),
    prototypeUrl: z.string().url().optional(),
  }),
});

export const collections = { labs };
