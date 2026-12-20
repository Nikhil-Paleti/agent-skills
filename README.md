# Agent skills

Personal skills for learning technical concepts, understanding code, and getting project work done.
Browse them at [skills.nikhilpaleti.com](https://skills.nikhilpaleti.com).

## Install

```sh
git clone https://github.com/Nikhil-Paleti/agent-skills.git
cd agent-skills
./install.sh
```

The script symlinks every skill into the flat skills folder of each agent you
have: `~/.claude/skills` (Claude Code), `~/.codex/skills` (Codex) and
`~/.gemini/config/skills` (Google Antigravity). Rerun it after a pull to pick up
new or moved skills. It never overwrites a file, folder or link that isn't its
own. `./install.sh --dry-run` shows what it would change, and
`./install.sh --uninstall` removes its links.

## Layout

Skills are grouped in folders under `skills/`, and each skill is a folder with a
`SKILL.md`: `skills/<group>/<name>/SKILL.md`. Groups can nest. Agents only see
the flat links, so skill names must be unique across all groups.

## Learning

- [learn-concept](skills/learning/learn-concept/SKILL.md): Understand an unfamiliar idea through a worked example.
- [practice-concept](skills/learning/practice-concept/SKILL.md): Try exercises or write the core code yourself, with hints and feedback.
- [learn-codebase](skills/learning/learn-codebase/SKILL.md): Follow a source-linked route through a repository or feature, one stop at a time.

## Projects

- [start-project](skills/projects/start-project/SKILL.md): Turn a rough idea into a small, verifiable first result.
- [do-project-task](skills/projects/do-project-task/SKILL.md): Complete a defined fix, feature, or refactor in an existing project and check the result.

## Testing

Built on the testing chapters of [Software Engineering at Google](https://abseil.io/resources/swe-book/html/toc.html)
and Google's Testing on the Toilet posts, in our own words (see [SOURCES.md](SOURCES.md)).

- [pick-a-test](skills/testing/pick-a-test/SKILL.md): Decide which kind of test to write, with the kinds explained in plain words.
- [unit-test](skills/testing/unit-test/SKILL.md): Write focused unit tests through the public API, with doubles only at outside edges.
- [regression-test](skills/testing/regression-test/SKILL.md): Reproduce a bug as a failing test first, then fix it and keep the test.
- [integration-test](skills/testing/integration-test/SKILL.md): Test real parts together, faking only services you don't control.
- [review-tests](skills/testing/review-tests/SKILL.md): Review tests and flag the ones that wouldn't catch a bug, test too much at once, or mock the wrong thing.
- [testing-rules](skills/testing/testing-rules/SKILL.md): Rules every test follows: one behavior per test, real code before mocks, no logic in tests.

## From pstack

Adapted from Lauren Tan's [pstack](https://github.com/cursor/plugins/tree/main/pstack) (MIT; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)).

- [in-your-own-words](skills/pstack/in-your-own-words/SKILL.md): Restate a request in your own words and wait for the user to confirm it before starting. Runs only when invoked.
- [bro](skills/pstack/bro/SKILL.md): Restate the last reply in plain words, shorter and without jargon. Runs only when invoked.
- [sharpen](skills/pstack/sharpen/SKILL.md): Make a task deeper, not bigger, and rewrite the prompt to ask for that. Runs only when invoked.

## From Google

Adapted from Google's [repo-walkthrough](https://github.com/GoogleCloudPlatform/devrel-demos/tree/main/agents/repo-walkthrough) (Apache-2.0; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)).

- [repo-walkthrough](skills/google/repo-walkthrough/SKILL.md): Turn a repository or git diff into an interactive architecture map you can click through. Website only, no narration or video.
