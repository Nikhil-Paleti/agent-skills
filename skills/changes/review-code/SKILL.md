---
name: review-code
description: Review a code change - a PR, diff or patch - for whether it is correct, easy to follow, consistent with the codebase and worth having, write comments that help the author, and check the change description. Use when asked to review a PR or diff, before sending your own change for review, or when replying to review comments. Hands tests to review-tests and docs to review-docs.
---

# Review Code

Judge whether the change leaves the codebase better than it found it. Perfect
is not the bar. Read the description first, then the diff, then enough of the
surrounding code to know what the change touches.

## Before the details

- **Say what the change is for** in one sentence. If you can't, the
  description is the first finding.
- **Is it too big to review well?** Roughly 200 changed lines of hand-written
  code, or several unrelated ideas in one change, is the point to ask for a
  split. Suggest one with the split-change skill rather than wading through.
- **Should it exist?** Every line is something to maintain. Look for an
  existing helper, library or flag that already does this.
- **Is the design settled?** Review isn't the place to redesign. If new code
  has no agreed design and the approach looks wrong, say so once, up front,
  before line comments.

## What to check

1. **Correct.** Does it do what the description says? Walk the edge cases:
   empty, null, errors, limits, concurrency, retries, partial failure. Could it
   break callers, data or other configs? Is it fast enough where speed matters?
2. **Understandable.** Could someone who isn't the author follow it next year?
   Treat your own confusion as a finding. The fix may be a clearer name, a
   smaller function or a comment, not a new approach.
3. **Consistent.** Does it follow the language's idioms and this codebase's
   patterns, naming and layout? Leave anything a formatter or linter catches
   to the tool.
4. **Tested.** Is every new behavior covered, and for a bug fix, is there a
   test that failed before the fix? Judge the tests themselves with the
   review-tests skill.
5. **Documented.** Comments explain why, not what. Changed behavior has
   updated docs. Judge those with the review-docs skill.

## By kind of change

- **New code:** solves a real problem, matches the design, has tests, runs in
  CI, and has an obvious owner.
- **Behavior change or optimization:** is it needed? Tests cover the new
  behavior. A speed-up comes with a measurement.
- **Bug fix or revert:** keep it narrow. Ask for unrelated clean-ups in a
  separate change, so the fix can be reverted on its own.
- **Refactor or mechanical change:** check it keeps behavior and covers your
  part correctly. Comment only on what's specific to this code. Raise problems
  with the tool or script itself with whoever runs it, not on every piece.

## Check the description

- The first line says what the change does, short enough to read in a list.
- The body says what changed and why, with a list when there are several
  parts, and how it was tested. "Fix bug" or "updates" isn't enough.
- It matches the final code. Decisions made during review are in the
  description or in comments, since it's the record people read later.

## Write comments that help

- Comment on the code, never the person. Ask why before deciding something is
  wrong: the author may know something you don't.
- Mark which comments must be fixed and which are optional. Prefix optional
  ones with "nit:" and informational ones with "FYI:".
- When you ask for a change, give the alternative and the reason, such as
  simpler, safer or does more. "I'd do it differently" isn't a reason.
- When two approaches are equally good, let the author's stand.
- Send everything in one pass, not in drips. On later rounds, don't raise new
  requests about code that hasn't changed.
- Say what's good when it is good, briefly.

## Write the review

Start with a verdict: approve, approve once nits are fixed, or changes needed.
Then group findings:

- **Must fix:** bugs, data loss, security, broken callers, missing tests for
  new behavior.
- **Should fix:** hard to follow, inconsistent, needless code.
- **Nits:** optional polish.

For each finding give file:line, the problem in one sentence and the concrete
fix. Say which findings you checked by running something and which come from
reading. Don't rewrite the change unless asked; offer to.

## Your own change

Before you ask for review, review your diff as above, run the tests and
linters, and write the description. When comments come back, treat each as a
to-do: fix it, or reply with why not and an alternative. Leave a thread open
until the reviewer agrees, and update the description if the change moved.
