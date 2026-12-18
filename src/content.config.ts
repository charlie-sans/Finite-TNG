import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Breakthroughs are detailed, living writeups of current research —
// unlike Publications (short product-idea announcements that link to
// a PDF), a breakthrough is a long-form document that gets updated
// as the research progresses.
//
// Add one by dropping a .md file into src/content/breakthroughs/.
// Frontmatter fields:
//   title      - headline shown on the homepage teaser and detail page
//   summary    - 2-3 sentence abstract for the homepage teaser
//   status     - "In progress" | "Active" | "Concluded"
//   updated    - last-updated date (YYYY-MM-DD)
//   tags       - optional research-area labels
//   references - optional supporting artifacts: [{ label, url }]
//   draft      - true hides the entry from the homepage and routing
const breakthroughs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/breakthroughs' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['In progress', 'Active', 'Concluded']),
    updated: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    references: z.array(z.object({
      label: z.string(),
      url: z.string(),
    })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { breakthroughs };
