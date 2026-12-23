# Design sources

Reviewed November 14, 2026. These references inform the design; they need not be
loaded on every use. Exact skill boundaries and instructions are design judgments.

## Explanation and practice

- [OpenAI Academy: Learn Difficult Concepts](https://academy.openai.com/en/public/clubs/higher-education-05x4z/blogs/learn-difficult-concepts-2026-05-18)
  (2026): plain explanations, technical depth, examples, then application and recall.
- [OpenAI: Study Mode](https://openai.com/index/chatgpt-study-mode/)
  (2025): scaffolding, self-pacing, participation, and feedback. Product rationale.
- [Anthropic: Teaching and learning AI](https://claude.com/resources/articles/anthropics-approach-to-teaching-and-learning-ai)
  (2026): agency, reflection, experimentation, diagrams, and interactive explainers.
- [Jane Street: Socratic Tutor](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md):
  one-at-a-time questions and demonstrated performance. Our skills allow direct
  explanation and omit its mandatory diagnostic, grading map, and strict
  questioning throughout. The instructions here are original.
- [Claude Code: Output styles](https://code.claude.com/docs/en/output-styles):
  distinguishes explanations from learner participation in implementation.
- [Anthropic: Coding skill formation](https://www.anthropic.com/research/AI-assistance-coding-skills)
  (2026): small randomized study learning Trio; completion can differ from
  comprehension. Associations between usage patterns and scores are not causal.
- [Bastani et al.: AI guardrails and learning](https://pmc.ncbi.nlm.nih.gov/articles/PMC12232635/)
  (2025): assisted performance can diverge from subsequent unaided performance.
  Students received instruction before practice. A guarded tutor removed
  detectable harm without an unaided gain over control.
- [Atkinson, Renkl, and Merrill: Fading worked examples](https://asu.elsevierpure.com/en/publications/transitioning-from-studying-examples-to-solving-problems-effects-/)
  (2003): non-AI experiments inform the bridge toward independent variations.
- [Josh Comeau: How To Learn Stuff Quickly](https://www.joshwcomeau.com/blog/how-to-learn-stuff-quickly/)
  (2021, updated 2025): guided learning, intentional experiments, tutorial fading,
  and related independent projects. Practitioner advice.

## Representations

- [OpenAI: Interactive math and science](https://openai.com/index/new-ways-to-learn-math-and-science-in-chatgpt/)
  (2026): manipulating variables exposes relationships; it does not establish
  that arbitrary AI-generated HTML improves learning.
- [Simon Willison: Interactive explanations](https://simonwillison.net/guides/agentic-engineering-patterns/interactive-explanations/)
  (2026): a concrete example of inspecting an algorithm through animation.
- [Andy Matuschak: How Might We Learn?](https://andymatuschak.org/hmwl/)
  (2024): authentic goals, dynamic media, and contextual support. A design vision.
- [Karpathy: Clear explanations and output formats](https://x.com/karpathy/status/2105819303471976479):
  indexed copies recommend simplified technical language, diagrams, HTML, and
  videos. The original was inaccessible during research; it is not the sole
  basis for any instruction. Use plain language flexibly, not mandatory ASD-STE100.

## Learning a codebase

- [OpenAI: Understand large codebases](https://learn.chatgpt.com/use-cases/codebase-onboarding):
  responsibilities, request flow, validation/state changes, and next files to read.
- [Anthropic: Common workflows](https://code.claude.com/docs/en/common-workflows):
  overview, relevant components, interactions, then execution flow. Product guidance.
- [Anthropic: Large codebases](https://code.claude.com/docs/en/large-codebases):
  scope context and navigation to relevant packages and applicable instructions.
- [Simon Willison: Linear walkthroughs](https://simonwillison.net/guides/agentic-engineering-patterns/linear-walkthroughs/)
  (2026): deliberate reading order and tool-extracted code snippets. A small-app
  practitioner example, not evidence for exhaustive monorepo tours.
- [matklad: ARCHITECTURE.md](https://matklad.github.io/2021/02/06/ARCHITECTURE.md.html)
  (2021): coarse component maps, important symbols, boundaries, and invariants.
- [Birgitta Boeckeler: Onboarding with AI](https://www.martinfowler.com/articles/exploring-gen-ai/09-ai-help-onboarding-codebase.html)
  (2024): real exploration including missing domain/multi-repo context and failed
  setup attempts. Useful discovery does not establish complete understanding.
- [Sillito et al.: Questions Programmers Ask](https://www.cs.ubc.ca/~murphy/papers/other/asking-answering-fse06.pdf)
  (2006): observational studies catalog questions from initial focus points through
  connected models of behavior. Predates AI; informs question-driven navigation.
- [CodeMap author project](https://gaojie058.github.io/code-map/)
  (2026): overview-to-detail navigation, small auditor interviews and prototype study.
  Perceived usefulness and interaction changes are not measured learning gains.
- [Faster but Not Wiser](https://arxiv.org/abs/2511.02922)
  (v3, September 2026): 15 graduate students, improved assisted task performance
  without a significant overall comprehension gain. Small study; verification-loop
  associations do not prove causality. Earlier versions differ in sample reporting.
- [Feeling Easier, Working Harder](https://arxiv.org/abs/2611.12019)
  (November 2026): 20 novices reading Java snippets; added measured cognitive load
  and no detected comprehension gain, with ceiling effects. Do not generalize this
  result to all repositories, engineers, or forms of AI help.

- [Lauren Tan: pstack why](https://github.com/backnotprop/pstack/blob/main/skills/why/SKILL.md)
  (MIT): answer "why" from commits and pull request discussions, cite what authors
  wrote, mark inferences, and say what the record leaves open. learn-codebase
  adapts this for its "why" section.

Use these sources to distinguish source-backed navigation from directory summaries,
and task completion from understanding. The exact learn-codebase workflow is an
original design inference, not a validated research intervention.

## Learning a paper

learn-paper is an original design. It leans on learn-concept for missing
background and practice-concept for the rebuild, and on the learning sources
above for having the learner predict, recall and attempt.

## Starting projects

- [OpenAI: Best practices](https://learn.chatgpt.com/docs/learn/best-practices):
  goal, relevant context, constraints, and observable completion. Plan/interview
  when ambiguity or complexity warrants it, not for every small change.
- [OpenAI: Idea to proof of concept](https://learn.chatgpt.com/use-cases/idea-to-proof-of-concept):
  a small useful prototype, verification, and scoped iteration. Its visual/browser
  workflow is web-specific, not a required process for ML or CLI projects.
- [OpenAI: Using Goals in Codex](https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex)
  (2026): outcome, verification surface, constraints, boundaries, and blocked stop
  conditions. These skills do not create a persistent Goal or scheduled task.
- [OpenAI: Rethinking skills and prompts](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra)
  (September 2026): specific triggers, contextual reading, proportional checking,
  and completion boundaries. Model-specific advice informs general decision rules;
  these skills do not assume identical behavior across models.
- [OpenAI: PLANS.md for multi-hour work](https://developers.openai.com/cookbook/articles/codex_exec_plans):
  observable milestones and bounded feasibility experiments. Its full document
  template is not mandatory for small work.
- [Anthropic: Claude Code best practices](https://code.claude.com/docs/en/best-practices):
  provide missing project context, supply a runnable check, and review actual
  requirements. These skills ask only material questions and avoid blanket
  persistence or approval rituals.
- [Martin Fowler: Yagni](https://martinfowler.com/bliki/Yagni.html)
  (2015): defer speculative capabilities while preserving necessary code health.
- [Birgitta Boeckeler: Spec-driven development tools](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)
  (October 2025): practitioner evaluation highlights excessive process on small
  changes. Use specifications to reduce ambiguity, not manufacture work.
- [Simon Willison: Agentic manual testing](https://simonwillison.net/guides/agentic-engineering-patterns/agentic-manual-testing/)
  (2026): execute the relevant behavior; unit-test success alone can miss practical
  failures. Use the simplest appropriate check rather than installing every tool.

These are engineering recommendations and experience reports, not experimental
validation of these exact skills. Separate project direction from bounded task
execution; let the user's intent determine planning, learning, and action scope.
Clarification ends when enough is known for the next sound action. Keep required
checks while avoiding speculative work and repeated verification without reason.

## Clarifying intent

- [Lauren Tan: pstack in-your-own-words](https://github.com/backnotprop/pstack/blob/main/skills/in-your-own-words/SKILL.md)
  (MIT; standalone mirror of [cursor/plugins/pstack](https://github.com/cursor/plugins/tree/main/pstack)):
  one sentence asking the agent to restate the user's goals and problem, with
  model invocation disabled. Our skill keeps the name and the manual-only trigger,
  and adds what to cover, exact constraints, and an explicit stop. The instructions
  here are original.
- [Latent Space: Why AI Agents Are Turning Into Bots](https://www.youtube.com/watch?v=wyM8cSv85hk)
  (December 4, 2026): Lauren Tan, with Matt Palmer, calls in-your-own-words her
  favorite skill because the bottleneck has become intent. Interview opinion.
- [iurysza: readback](https://github.com/iurysza/agent-skills/blob/main/skills/readback/SKILL.md):
  restates outcome, constraints, and open questions, then waits for confirmation.
  A related design.
- [pskoett: intent-framed-agent](https://github.com/pskoett/pskoett-ai-skills):
  frames intent and scope before work and flags drift during it. We omit the drift
  monitoring; a restatement ends when the user confirms or corrects it.

## Plain language

- [Lauren Tan: pstack bro](https://github.com/backnotprop/pstack/blob/main/skills/bro/SKILL.md)
  (MIT; standalone mirror of [cursor/plugins/pstack](https://github.com/cursor/plugins/tree/main/pstack)):
  two sentences asking the agent to restate its last message simply, without
  jargon, with model invocation disabled. Our skill keeps the name and the
  manual-only trigger, and adds what must survive the rewrite and an explicit
  stop. Our wording adapts the original.

## Deepening a task

- [Lauren Tan: pstack sharpen](https://github.com/backnotprop/pstack/blob/main/skills/sharpen/SKILL.md)
  (MIT; standalone mirror of [cursor/plugins/pstack](https://github.com/cursor/plugins/tree/main/pstack)):
  four questions about what a top professional would do, then a rewritten prompt
  that prototypes testable choices and leaves preference choices to the user,
  with model invocation disabled. Our skill keeps the name, the questions, and
  the manual-only trigger, and adds which request to use and an explicit stop
  after the rewrite. Our wording adapts the original.

## Catching up

- [Lauren Tan: pstack ketchup](https://github.com/backnotprop/pstack/blob/main/skills/ketchup/SKILL.md)
  (MIT; standalone mirror of [cursor/plugins/pstack](https://github.com/cursor/plugins/tree/main/pstack)):
  what changed since the user's last message, then every decision waiting on
  them with a pick, evidence and risk. Our skill keeps the name, the manual-only
  trigger and that order, and is much shorter. Our wording adapts the original.

## What a change could break

- [Lauren Tan: pstack blast-radius](https://github.com/backnotprop/pstack/blob/main/skills/blast-radius/SKILL.md)
  (MIT; standalone mirror of [cursor/plugins/pstack](https://github.com/cursor/plugins/tree/main/pstack)):
  look past the callers, find the one fact that makes the change safe, and prove
  it by running code. Our skill keeps the name, the manual-only trigger and the
  report, drops the steps that need other pstack skills, and widens the list of
  places a search misses. Our wording adapts the original.

## Debugging

- [Matt Pocock: diagnosing-bugs](https://github.com/mattpocock/skills/tree/main/skills/engineering/diagnosing-bugs)
  (MIT): build a fast command that fails on the bug before theorizing, shrink it,
  rank guesses that make predictions, change one thing at a time, tag temporary
  logs, then lock the bug in with a test. debug-code follows that order.
- Lauren Tan, pstack
  [fix root causes](https://github.com/backnotprop/pstack/blob/main/skills/principle-fix-root-causes/SKILL.md) and
  [attack the premise](https://github.com/backnotprop/pstack/blob/main/skills/principle-attack-the-premise/SKILL.md)
  (MIT): fix the first wrong step rather than guard the symptom, and test the
  belief that two failed fixes shared.

Our wording adapts these. Working bottom-up, turning the bug on and off to prove
the cause, and explaining why the fix works are our additions.

## Performance

- Lauren Tan, pstack
  [benchmark-checklist](https://github.com/backnotprop/pstack/blob/main/skills/benchmark-checklist/SKILL.md) and
  [explain the number](https://github.com/backnotprop/pstack/blob/main/skills/principle-explain-the-number/SKILL.md)
  (MIT): write the claim first, name the limiter, compare tuned sides, check
  physical limits and errors, repeat and alternate runs, and confirm the work
  happened. check-benchmark adapts these questions and adds the GPU section.
- [PyTorch: CUDA semantics](https://docs.pytorch.org/docs/stable/notes/cuda.html):
  asynchronous execution, so timing needs `synchronize` or timed events.
- [NVIDIA: nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html):
  locking clocks and the reasons clocks drop.
- [NVIDIA: Nsight Compute profiling guide](https://docs.nvidia.com/nsight-compute/ProfilingGuide):
  clock control, replay and overhead.
- NVIDIA, Nsight Compute
  [compute triage guide](https://docs.nvidia.com/nsight-compute/ComputeTriage/index.html) and
  [command line guide](https://docs.nvidia.com/nsight-compute/NsightComputeCli/index.html):
  the order of questions, metric names, cutoffs, stall reasons and `ncu` options
  in profile-kernel, summarized in our words. The prediction before each change
  and the report format are ours.

## Testing

- [Software Engineering at Google](https://abseil.io/resources/swe-book/html/toc.html)
  (Winters, Manshreck and Wright, eds.; free online edition under CC BY-NC-ND 4.0):
  [ch. 11 Testing Overview](https://abseil.io/resources/swe-book/html/ch11.html)
  for test size versus scope, the rough 80/15/5 mix, hermetic tests, flakiness and
  coverage; [ch. 12 Unit Testing](https://abseil.io/resources/swe-book/html/ch12.html)
  for behaviors over methods, public APIs, state over interactions, no logic in
  tests and DAMP over DRY; [ch. 13 Test Doubles](https://abseil.io/resources/swe-book/html/ch13.html)
  for the real, fake, stub, interaction order; [ch. 14 Larger Testing](https://abseil.io/resources/swe-book/html/ch14.html)
  for fidelity, failure simulation and keeping large tests few. The licence
  allows no derivatives, so the testing skills quote nothing and copy no
  structure or examples: they restate the ideas in original words.
- Google Testing Blog, Testing on the Toilet:
  [Keep Tests Focused](https://testing.googleblog.com/2018/06/testing-on-toilet-keep-tests-focused.html) (2018),
  [Test Behaviors, Not Methods](https://testing.googleblog.com/2014/04/testing-on-toilet-test-behaviors-not.html) (2014),
  [Don't Put Logic in Tests](https://testing.googleblog.com/2014/07/testing-on-toilet-dont-put-logic-in.html) (2014),
  [Prefer Testing Public APIs Over Implementation-Detail Classes](https://testing.googleblog.com/2015/01/testing-on-toilet-prefer-testing-public.html) (2015),
  [Change-Detector Tests Considered Harmful](https://testing.googleblog.com/2015/01/testing-on-toilet-change-detector-tests.html) (2015),
  [Don't Mock Types You Don't Own](https://testing.googleblog.com/2020/07/testing-on-toilet-dont-mock-types-you.html) (2020),
  [Exercise Service Call Contracts in Tests](https://testing.googleblog.com/2018/11/testing-on-toilet-exercise-service-call.html) (2018).

These describe practice at one large company. The skills apply them as
defaults, scaled down for small projects; the exact skill split (write-tests
for choosing and the shared rules, then one skill per kind) is our design.

## Documentation

- [Software Engineering at Google, ch. 10 Documentation](https://abseil.io/resources/swe-book/html/ch10.html)
  (Winters, Manshreck and Wright, eds.; CC BY-NC-ND 4.0): knowing the reader,
  one job per doc, the doc types, who/what/when/where/why up top, beginning,
  middle and end, complete/accurate/clear, deleting stale docs, and technical,
  audience and writing reviews. write-docs and review-docs quote nothing and
  copy no structure or examples: they restate the ideas in original words.

## Code review and splitting changes

- [Software Engineering at Google, ch. 9 Code Review](https://abseil.io/resources/swe-book/html/ch09.html)
  and [ch. 22 Large-Scale Changes](https://abseil.io/resources/swe-book/html/ch22.html)
  (Winters, Manshreck and Wright, eds.; CC BY-NC-ND 4.0): correctness,
  comprehension and consistency, small changes, change descriptions, courteous
  one-pass comments, review by kind of change; splitting a change into pieces
  that land and revert alone, adding new before removing old, repeatable
  generated edits, and blocking the old pattern afterwards. review-code and
  split-change quote nothing and copy no structure or examples: they restate
  the ideas in original words. Stacked-PR mechanics are our addition.

## Architecture walkthroughs

- [Google: repo-walkthrough](https://github.com/GoogleCloudPlatform/devrel-demos/tree/main/agents/repo-walkthrough)
  (Apache-2.0, in [GoogleCloudPlatform/devrel-demos](https://github.com/GoogleCloudPlatform/devrel-demos)):
  analyzes a repository or git diff, has the agent curate key files into layers
  and write a step-by-step tour, then builds an interactive architecture map.
  Our copy keeps its analyzer, data schema and viewer, and drops narration
  and video.

## Interpretation

Use explanation-led and practice-led workflows as complementary defaults.
Choose media because it reveals a mechanism. Ask questions that clarify the next
step or engage reasoning the learner is ready to do. Judge learning through
observed understanding and independent attempts; reassess through actual use.
