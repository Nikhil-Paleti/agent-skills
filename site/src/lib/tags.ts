// Tags for skills, keyed by skill name. They say what a skill is for,
// so the site can list a skill under each use. They live here, not in each
// SKILL.md, so agents that load a skill never read them.
//
// Add a skill's tags in the same PR as the skill. A skill without tags still
// builds and shows under All. The build fails on a tag that isn't in TAGS and
// on a name here that no skill has.

/** Every tag, in the order chips and cards show them: specific uses first. */
export const TAGS = [
  "learning",
  "onboarding",
  "testing",
  "docs",
  "debugging",
  "code review",
  "planning",
  "coding",
  "communication",
  "prompting",
] as const;

export type Tag = (typeof TAGS)[number];

export const SKILL_TAGS: Record<string, Tag[]> = {
  // learning/
  teach: ["learning"],
  practice: ["learning"],

  // testing/
  "write-tests": ["testing", "planning", "coding"],
  "unit-test": ["testing", "coding"],
  "regression-test": ["testing", "debugging", "coding"],
  "integration-test": ["testing", "coding"],
  "review-tests": ["testing", "code review"],

  // docs/
  "write-docs": ["docs", "communication"],
  "review-docs": ["docs", "code review"],

  // changes/
  "review-code": ["code review", "coding"],
  "split-change": ["planning", "coding"],
  "war-room": ["planning"],

  // tools/
  "search-code": ["onboarding", "debugging", "coding"],

  // pstack/
  bro: ["communication"],
  "in-your-own-words": ["communication", "planning"],
  sharpen: ["prompting", "planning"],

  // google/
  "repo-walkthrough": ["learning", "onboarding", "code review"],

  // nvidia/
  "kernel-profiling": ["coding"],
};

/** URL-safe form of a tag, for ?tag= links: "code review" -> "code-review". */
export function tagSlug(tag: string): string {
  return tag.replace(/\s+/g, "-");
}
