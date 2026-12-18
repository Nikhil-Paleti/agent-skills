---
name: in-your-own-words
description: Restate the user's request in your own words (goal, what done looks like, scope, constraints, and open assumptions), then stop until the user confirms or corrects it. Runs only when the user invokes it by name, such as /in-your-own-words or $in-your-own-words; never start it on your own.
disable-model-invocation: true
metadata:
  source: https://github.com/backnotprop/pstack/tree/main/skills/in-your-own-words
  author: Lauren Tan
  license: MIT
---

# In Your Own Words

Show the user what you understood before you act on it. The user reads the
restatement, corrects it if it is wrong, and then you do the work. The goal is
shared intent, not a plan and not a copy of the request.

## Read only enough to understand

Read the conversation and any material the user pointed to. Do light lookups
only when they change what a word means, for example which file "the parser"
is. Do not edit files, run builds or tests, or start the task.

## Restate the request

Write it as one person talking to another, in the user's tone. Use your own
words: reframe the request, do not echo its sentences. A restatement that only
repeats the user's words proves nothing.

Cover these, and skip any that the request does not touch:

- **Goal:** what the user wants and why it matters to them.
- **Done:** what the result looks like when it works, and how you will check it.
- **Scope:** what you will change, and what you will leave alone.
- **Constraints:** every limit the user gave, kept exact. Do not soften a
  "never" or drop a number.
- **Assumptions:** each gap you would otherwise fill silently, named as a guess.

Keep it short. A small task gets three or four lines; a large one stays around
one screen. Define a technical term only if the user did not use it first.

If one answer would change the work, end with that single question. Do not list
options without saying which one you would pick.

## Stop and wait

End the turn after the restatement. Do not start the task in the same turn.

- **Confirmed** ("yes", "go", "right"): do the original task as restated. Carry
  the confirmed constraints forward. Do not restate again for this request.
- **Corrected:** restate only the parts that changed, then wait again.
- **New request:** treat it as new and restate it before you act.

A confirmation covers the task as restated. It does not authorize actions that
need separate approval, such as publishing, deleting, or spending money.
