import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// Every SKILL.md under ../skills, at any depth. The id is the file's path
// relative to skills/, such as "pstack/bro/SKILL.md".
const skills = defineCollection({
  loader: glob({
    pattern: "**/SKILL.md",
    base: "../skills",
    generateId: ({ entry }) => entry,
  }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    "disable-model-invocation": z.boolean().optional(),
    compatibility: z.string().max(500).optional(),
    metadata: z
      .looseObject({
        source: z.url().optional(),
        author: z.string().optional(),
        license: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { skills };
