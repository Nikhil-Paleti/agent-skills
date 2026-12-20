import { getCollection, type CollectionEntry } from "astro:content";
import { CREDITS, type Credit } from "./credits";
import { SKILL_TAGS, TAGS, type Tag } from "./tags";

export const REPO = "https://github.com/Nikhil-Paleti/agent-skills";
export const BRANCH = "master";

// Names used by the site's own pages, so no skill can have them.
const RESERVED = ["fields"];

export type Skill = {
  entry: CollectionEntry<"skills">;
  name: string;
  description: string;
  /** Path from the repo root, such as "skills/pstack/bro/SKILL.md". */
  path: string;
  githubUrl: string;
  manualOnly: boolean;
  /** What the skill needs to run, from the compatibility field. */
  compatibility?: string;
  /** What the skill is for, from tags.ts, in TAGS order. */
  tags: Tag[];
  credit?: Credit;
};

export async function getSkills(): Promise<Skill[]> {
  const entries = await getCollection("skills");
  const skills = entries.map((entry): Skill => {
    const name = entry.data.name;
    const path = `skills/${entry.id}`;
    const tags = SKILL_TAGS[name];
    if (!tags || tags.length === 0) {
      throw new Error(`Skill "${name}" (${path}) has no tags. Add it to site/src/lib/tags.ts.`);
    }
    for (const tag of tags) {
      if (!TAGS.includes(tag)) throw new Error(`Skill "${name}" has tag "${tag}", which isn't in TAGS in tags.ts`);
    }
    return {
      entry,
      name,
      description: entry.data.description,
      path,
      githubUrl: `${REPO}/blob/${BRANCH}/${path}`,
      manualOnly: entry.data["disable-model-invocation"] === true,
      compatibility: entry.data.compatibility,
      tags: TAGS.filter((t) => tags.includes(t)),
      credit: CREDITS[name],
    };
  });

  for (const name of Object.keys(CREDITS)) {
    if (!skills.some((s) => s.name === name)) throw new Error(`credits.ts names "${name}", but no skill has that name`);
  }
  for (const name of Object.keys(SKILL_TAGS)) {
    if (!skills.some((s) => s.name === name)) throw new Error(`tags.ts names "${name}", but no skill has that name`);
  }

  const seen = new Map<string, string>();
  for (const s of skills) {
    if (RESERVED.includes(s.name)) throw new Error(`Skill name "${s.name}" is taken by a site page: ${s.path}`);
    const other = seen.get(s.name);
    if (other) throw new Error(`Duplicate skill name "${s.name}": ${other} and ${s.path}`);
    seen.set(s.name, s.path);
  }
  return skills.sort((a, b) => a.name.localeCompare(b.name));
}

/** Tags in TAGS order with how many skills have each, leaving out unused ones. */
export function tagCounts(skills: Skill[]): { tag: Tag; count: number }[] {
  return TAGS.map((tag) => ({ tag, count: skills.filter((s) => s.tags.includes(tag)).length })).filter(
    (t) => t.count > 0,
  );
}
