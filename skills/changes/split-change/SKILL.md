---
name: split-change
description: Break a big code change into a stack or series of small PRs that each build, pass tests, make sense alone and land in order, including migrations that add the new thing before removing the old. Use when a change or branch is too big to review, before starting work you can tell will be large, when planning stacked PRs, or for a rename, API swap or other change that touches many files.
---

# Split Change

Turn one big change into small ones that are each easy to review and safe to
land or revert on its own. Main must build and pass tests after every merge.

## What a good piece is

- **One idea.** Its title says it without "and".
- **Small.** Aim for about 200 changed lines of hand-written code. Tests,
  generated code and mechanical edits can push it past that.
- **Stands alone.** It builds and passes tests on its own base, and reverting
  it later doesn't break the pieces around it.
- **Whole.** Code ships with its tests and docs. Files that only work
  together, such as a header and its source, stay together. A piece too small
  to judge on its own is as bad as one too big.

## Plan the split

1. **Write the end state** in one or two sentences, then list everything the
   change does. Read the whole diff, or sketch the work if it isn't written
   yet.
2. **Pull out the prep that doesn't depend on the rest:** renames, moves,
   formatting, deleting dead code, dependency bumps, a new helper with its
   tests but no callers yet. Keep behavior-preserving edits apart from
   behavior changes, and a bug fix apart from both.
3. **Order the rest so nothing breaks in between.** When replacing something:
   - add the new thing next to the old, with an alias, forwarding function,
     adapter or flag where callers need both;
   - move callers over in batches, by directory, module or owner;
   - remove the old thing, and any shim, last.
4. **Make pieces independent where you can.** Pieces that don't need each
   other branch from main and land in any order. Stack only what truly
   depends on the piece before it.
5. **Write the plan as a table** and show it before splitting existing work:
   number, title, what it does, depends on, how it's checked.

## Stacked PRs

- Branch each piece from the one before; base each PR on that branch, not
  main. Name branches so the order shows, such as `topic/01-add-helper`.
- In each description, say where it sits ("2 of 4, after #12") and what the
  stack is for, so a reviewer can start anywhere.
- Run the build and tests on every branch, not just the top one.
- Merge from the bottom up. After a piece lands, point the next PR at main,
  and if the merge was a squash, rebase the rest with
  `git rebase --onto main <old-base> <branch>`.
- When review changes an early piece, fix it there and rebase the ones above,
  rather than patching it further up the stack.

## Mechanical changes across many files

- Make the edit with a script or codemod you can run again, so you can
  regenerate after conflicts or new uses appear.
- Run the formatter so the output looks hand-written.
- Split by directory, module or owner, so each piece goes to one reviewer and
  can be reverted alone.
- Ask the reviewer to check the script and a sample closely, not every line.

## Finish

Say what "done" means, such as no uses of the old API left. When all pieces
have landed, delete the shims and flags, and add a lint rule or check that
stops the old pattern coming back.
