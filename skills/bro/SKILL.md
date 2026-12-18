---
name: bro
description: Restate your last reply in plain, human language, simpler and shorter, with no jargon. Runs only when the user invokes it by name, such as /bro or $bro; never start it on your own.
disable-model-invocation: true
metadata:
  source: https://github.com/backnotprop/pstack/tree/main/skills/bro
  author: Lauren Tan
  license: MIT
---

# Bro

The user could not follow your last reply. Say it again the way one person
would explain it to another across a desk.

## Restate the last reply

- **Same meaning:** keep every conclusion, number, decision, and warning. Drop
  nothing the user needs in order to act.
- **No jargon:** use plain words. Keep a technical term only if the user used it
  first or no plain word exists, and then say what it means in a few words.
- **Point first:** open with the answer or the one thing to do. Cut background,
  hedging, and restated context.
- **Shorter:** aim for well under the original's length, in whole sentences,
  not fragments or arrow chains.
- **Exact where it matters:** keep code, commands, file paths, names, and values
  as they were.

## Stop

Send only the restatement. Do not run tools, add new findings, or take the next
step. If there is no earlier reply to restate, say so in one line.
