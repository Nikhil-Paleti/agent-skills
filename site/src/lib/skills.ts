import { getCollection, type CollectionEntry } from "astro:content";
import { CREDITS, type Credit } from "./credits";

export const REPO = "https://github.com/Nikhil-Paleti/agent-skills";
export const BRANCH = "master";

// Folder names shown as group titles. Unlisted folders are title-cased.
const GROUP_TITLES: Record<string, string> = {
  pstack: "From pstack",
  google: "From Google",
};

// Names used by the site's own pages, so no skill can have them.
const RESERVED = ["fields"];

// Groups listed first, in this order. Others follow alphabetically.
const GROUP_ORDER = ["learning", "projects", "testing", "pstack"];

export type Skill = {
  entry: CollectionEntry<"skills">;
  name: string;
  description: string;
  /** Folder path under skills/, such as "pstack" or "pstack/principles". */
  group: string;
  groupTitle: string;
  /** Path from the repo root, such as "skills/pstack/bro/SKILL.md". */
  path: string;
  githubUrl: string;
  manualOnly: boolean;
  credit?: Credit;
};

function titleCase(word: string): string {
  return word.replace(/[-_]+/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}

export function groupTitle(group: string): string {
  return group
    .split("/")
    .map((part) => GROUP_TITLES[part] ?? titleCase(part))
    .join(" / ");
}

function groupRank(group: string): [number, string] {
  const top = group.split("/")[0];
  const i = GROUP_ORDER.indexOf(top);
  return [i === -1 ? GROUP_ORDER.length : i, group];
}

export async function getSkills(): Promise<Skill[]> {
  const entries = await getCollection("skills");
  const skills = entries.map((entry): Skill => {
    // id is "<group...>/<folder>/SKILL.md"
    const parts = entry.id.split("/");
    const group = parts.slice(0, -2).join("/") || "other";
    const path = `skills/${entry.id}`;
    const credit = CREDITS[entry.data.name];
    return {
      entry,
      name: entry.data.name,
      description: entry.data.description,
      group,
      groupTitle: groupTitle(group),
      path,
      githubUrl: `${REPO}/blob/${BRANCH}/${path}`,
      manualOnly: entry.data["disable-model-invocation"] === true,
      credit,
    };
  });

  for (const name of Object.keys(CREDITS)) {
    if (!skills.some((s) => s.name === name)) throw new Error(`credits.ts names "${name}", but no skill has that name`);
  }

  const seen = new Map<string, string>();
  for (const s of skills) {
    if (RESERVED.includes(s.name)) throw new Error(`Skill name "${s.name}" is taken by a site page: ${s.path}`);
    const other = seen.get(s.name);
    if (other) throw new Error(`Duplicate skill name "${s.name}": ${other} and ${s.path}`);
    seen.set(s.name, s.path);
  }
  return skills;
}

/** Skills grouped by folder, groups in a fixed order, skills by name. */
export function byGroup(skills: Skill[]): { group: string; title: string; skills: Skill[] }[] {
  const groups = new Map<string, Skill[]>();
  for (const s of skills) groups.set(s.group, [...(groups.get(s.group) ?? []), s]);
  return [...groups.entries()]
    .sort(([a], [b]) => {
      const [ra, na] = groupRank(a);
      const [rb, nb] = groupRank(b);
      return ra - rb || na.localeCompare(nb);
    })
    .map(([group, list]) => ({
      group,
      title: groupTitle(group),
      skills: list.sort((a, b) => a.name.localeCompare(b.name)),
    }));
}
