// Credit for skills copied or adapted from elsewhere, keyed by skill name.
// It lives here, not in each SKILL.md, so agents that load a skill never read
// it. Keep it in step with SOURCES.md and THIRD_PARTY_NOTICES.md.

export type Credit = { source?: string; author?: string; license?: string };

const PSTACK = "https://github.com/backnotprop/pstack/tree/main/skills";
const SWE_BOOK = "https://abseil.io/resources/swe-book/html";
const SWE_EDITORS = "Titus Winters, Tom Manshreck, Hyrum Wright (eds.)";

export const CREDITS: Record<string, Credit> = {
  "in-your-own-words": { source: `${PSTACK}/in-your-own-words`, author: "Lauren Tan", license: "MIT" },
  bro: { source: `${PSTACK}/bro`, author: "Lauren Tan", license: "MIT" },
  sharpen: { source: `${PSTACK}/sharpen`, author: "Lauren Tan", license: "MIT" },
  "repo-walkthrough": {
    source: "https://github.com/GoogleCloudPlatform/devrel-demos/tree/main/agents/repo-walkthrough",
    author: "Google LLC",
    license: "Apache-2.0",
  },
  "testing-rules": { source: `${SWE_BOOK}/toc.html`, author: SWE_EDITORS },
  "pick-a-test": { source: `${SWE_BOOK}/ch11.html`, author: SWE_EDITORS },
  "unit-test": { source: `${SWE_BOOK}/ch12.html`, author: SWE_EDITORS },
  "regression-test": { source: `${SWE_BOOK}/ch12.html`, author: SWE_EDITORS },
  "integration-test": { source: `${SWE_BOOK}/ch14.html`, author: SWE_EDITORS },
  "review-tests": { source: `${SWE_BOOK}/toc.html`, author: SWE_EDITORS },
};
