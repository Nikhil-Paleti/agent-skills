// Credit for skills copied or adapted from elsewhere, keyed by skill name.
// It lives here, not in each SKILL.md, so agents that load a skill never read
// it. Keep it in step with SOURCES.md and THIRD_PARTY_NOTICES.md.

// label is the short "from ..." line shown on cards and skill pages.
export type Credit = { label: string; source?: string; author?: string; license?: string };

const PSTACK = "https://github.com/backnotprop/pstack/tree/main/skills";
const SWE_BOOK = "https://abseil.io/resources/swe-book/html";
const SWE_LABEL = "from SWE at Google";
const SWE_EDITORS = "Titus Winters, Tom Manshreck, Hyrum Wright (eds.)";

export const CREDITS: Record<string, Credit> = {
  "in-your-own-words": { label: "from pstack", source: `${PSTACK}/in-your-own-words`, author: "Lauren Tan", license: "MIT" },
  bro: { label: "from pstack", source: `${PSTACK}/bro`, author: "Lauren Tan", license: "MIT" },
  sharpen: { label: "from pstack", source: `${PSTACK}/sharpen`, author: "Lauren Tan", license: "MIT" },
  ketchup: { label: "from pstack", source: `${PSTACK}/ketchup`, author: "Lauren Tan", license: "MIT" },
  "blast-radius": { label: "from pstack", source: `${PSTACK}/blast-radius`, author: "Lauren Tan", license: "MIT" },
  "check-benchmark": { label: "from pstack", source: `${PSTACK}/benchmark-checklist`, author: "Lauren Tan", license: "MIT" },
  "profile-kernel": {
    label: "from NVIDIA's docs",
    source: "https://docs.nvidia.com/nsight-compute/ComputeTriage/index.html",
    author: "NVIDIA",
  },
  "debug-code": {
    label: "from Matt Pocock",
    source: "https://github.com/mattpocock/skills/tree/main/skills/engineering/diagnosing-bugs",
    author: "Matt Pocock",
    license: "MIT",
  },
  "repo-walkthrough": {
    label: "from Google",
    source: "https://github.com/GoogleCloudPlatform/devrel-demos/tree/main/agents/repo-walkthrough",
    author: "Google LLC",
    license: "Apache-2.0",
  },
  "write-tests": { label: SWE_LABEL, source: `${SWE_BOOK}/toc.html`, author: SWE_EDITORS },
  "unit-test": { label: SWE_LABEL, source: `${SWE_BOOK}/ch12.html`, author: SWE_EDITORS },
  "regression-test": { label: SWE_LABEL, source: `${SWE_BOOK}/ch12.html`, author: SWE_EDITORS },
  "integration-test": { label: SWE_LABEL, source: `${SWE_BOOK}/ch14.html`, author: SWE_EDITORS },
  "review-tests": { label: SWE_LABEL, source: `${SWE_BOOK}/toc.html`, author: SWE_EDITORS },
  "write-docs": { label: SWE_LABEL, source: `${SWE_BOOK}/ch10.html`, author: SWE_EDITORS },
  "review-docs": { label: SWE_LABEL, source: `${SWE_BOOK}/ch10.html`, author: SWE_EDITORS },
  "review-code": { label: SWE_LABEL, source: `${SWE_BOOK}/ch09.html`, author: SWE_EDITORS },
  "split-change": { label: SWE_LABEL, source: `${SWE_BOOK}/ch22.html`, author: SWE_EDITORS },
};
