---
name: review-docs
description: Review documentation - a README, code comments, API reference, design doc, tutorial or explainer - for whether it is correct, works for its reader and reads clearly, and flag docs that are stale, duplicated or should be deleted. Use when reviewing a PR or diff that changes docs, when asked whether a doc is any good, or when cleaning up a project's docs. Judges against write-docs.
---

# Review Docs

Judge whether the doc does its job for its reader. Load the write-docs skill
first; it is the standard you review against. Read the code or system the doc
describes before the doc.

## First, name the reader and the job

Say who the doc is for and which kind it is: reference or code comments,
design doc, tutorial, explainer or index page. If you can't tell, that is the
first finding. If it does more than one job, suggest the split.

## Three passes

Do each pass separately; they catch different things.

**1. Is it correct?** Read it as someone who knows the code.

- Do names, paths, flags, defaults, commands and output match the code today?
- Run commands and examples where you can. Note which you ran.
- Does it promise behavior the code doesn't have, or skip behavior it does?
- For a design doc: are the trade-offs real and the rejected options fair?

**2. Does it work for its reader?** Read it as the reader would, knowing only
what they know.

- Does the top say who it's for, what it covers and why to read it?
- Could the reader do the task with this doc alone? Where would they get stuck
  or have to guess?
- Is there jargon, a skipped step, or a term used before it's explained?
- Does it mix in what this reader doesn't need, such as internals in user docs
  or history in a reference?
- Can a reader looking for one thing scan to it?

**3. Is it clear and tidy?** Read it as an editor.

- Is there a beginning, middle and end, with headings that say what's under
  them?
- Are sentences short and plain? Is anything said twice?
- Does it follow the project's style for comments, headings and code blocks?
- Could it be shorter without losing anything the reader needs?

## Look for stale and duplicate docs

- Docs that describe code, flags or steps that no longer exist.
- No date or owner on a doc that will go stale.
- Two docs covering the same thing. Pick one as the true source and merge or
  remove the other.
- Docs nobody needs any more. Recommend deleting them, or marking them
  out of date with a link to what replaced them. A wrong doc is worse than none.
- Docs kept somewhere other than next to the code, where they won't be updated
  with it.

## Write the review

Group findings by severity:

- **Wrong:** misleads the reader or doesn't match the code. Must fix.
- **Doesn't work for the reader:** missing steps, unclear purpose, wrong level.
  Should fix.
- **Stale, duplicate or should go:** say whether to update, merge or delete.
- **Hard to read:** fix when convenient.

For each finding give the file:line or section, the problem in one sentence and
the concrete fix. Say which findings you checked by running something and which
come from reading. Skip style points a linter already covers. If the doc is
good, say so in a line. Don't rewrite it unless asked; offer to.
