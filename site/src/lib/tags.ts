// Tags for every skill, keyed by skill name. They say what a skill is for,
// so the site can list a skill under each use. They live here, not in each
// SKILL.md, so agents that load a skill never read them.
//
// Every skill needs at least one tag, and every tag must be in TAGS. The
// build fails otherwise, so a new skill can't go live untagged.

/** Every tag, in the order chips and cards show them: specific uses first. */
export const TAGS = [
  "learning",
  "onboarding",
  "testing",
  "docs",
  "debugging",
  "performance",
  "code review",
  "planning",
  "coding",
  "communication",
  "prompting",
] as const;

export type Tag = (typeof TAGS)[number];

export const SKILL_TAGS: Record<string, Tag[]> = {
  // learning/
  "learn-codebase": ["learning", "onboarding", "coding"],
  "learn-concept": ["learning"],
  "practice-concept": ["learning"],
  "learn-paper": ["learning"],

  // projects/
  "start-project": ["planning", "coding"],

  // debugging/
  "debug-code": ["debugging", "coding"],

  // performance/
  "check-benchmark": ["performance", "code review"],
  "profile-kernel": ["performance"],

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

  // tools/
  "search-code": ["onboarding", "debugging", "coding"],

  // pstack/
  bro: ["communication"],
  "in-your-own-words": ["communication", "planning"],
  sharpen: ["prompting", "planning"],
  "blast-radius": ["code review"],
  ketchup: ["communication"],

  // google/
  "repo-walkthrough": ["learning", "onboarding", "code review"],
};

/** URL-safe form of a tag, for ?tag= links: "code review" -> "code-review". */
export function tagSlug(tag: string): string {
  return tag.replace(/\s+/g, "-");
}
