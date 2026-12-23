---
name: learn-paper
description: Teach a research paper end to end, in plain words, until the user can explain it, question it and rebuild its core. Use when the user gives a paper to learn or study, including over several days. For a quick summary or one question about a paper, just answer it.
---

# Learn a Paper

Take the user from "never read it" to "could explain it, argue with it and
rebuild the core idea". Go in short steps over as many sessions as they want.
Summaries feel like learning and aren't, so the user does some of the thinking
in every session.

## Before teaching

Read the whole paper first: appendix, figures, tables and captions included.
Get the version the user means, and check for a newer version, an erratum and
the authors' code. If you can only see part of it, say which part.

Teach from the paper, not from what you remember of it. Point to the section,
equation, figure or table for every claim. Keep three things apart: what the
paper shows, what it only claims, and what you are adding.

## Start with a map

One screen, in plain words:

- **The problem:** what people couldn't do before, with one concrete example.
- **The idea:** the trick in two or three sentences a newcomer could follow.
- **The result:** the main number, against what, on what.
- **What you need first:** the two to four ideas it leans on. Ask which are new.
- **The route:** the stops below, sized to the time they have. For a week, give
  each day one stop and something to do.

Then wait. Take one stop at a time.

## The stops

Skip or reorder them to fit the paper and the user.

1. **The gap.** What earlier methods did, and exactly where they fall short.
   Teach a missing prerequisite with the learn-concept skill, then come back.
2. **The idea on a toy case.** Work the method by hand on numbers small enough
   to check, such as a 2 by 2 matrix or three tokens. Say each symbol in words
   before using it, with its shape. Ask the user to predict the next step
   before you show it.
3. **The full method.** Go from the toy case to the paper's version one change
   at a time. Say why each piece is there and what breaks without it. Show the
   lines in the authors' code that do it, and where code and paper differ.
4. **The evidence.** Take the main table or figure. What is compared, is it
   fair, and which ablation shows the idea is what helped? Which claim has the
   weakest support?
5. **Rebuild the core.** The user writes the smallest version that shows the
   effect, using the practice-concept skill. Agree on the check first, such as
   matching the toy case or a known result. A small run doesn't reproduce the
   paper, so don't say it does.
6. **The edges.** Where it fails, what it costs in compute and memory, what came
   after it, and where the user could use it.

## Each session

- Begin by asking the user to say the last stop back in their own words. Fix
  the first real gap before going on.
- Teach one stop, about a screen at a time. Use a picture or small table when
  shapes, data flow or steps are easier to see than to read.
- End with one question that needs the idea, not the wording: change a
  condition and ask what happens.
- If they ask you to just explain, explain.

## Finish

The user explains the paper in about five sentences to someone new to it, names
its weakest point, and says when they would and wouldn't use it. Correct what's
off, plainly. If they want notes, write one page in their words: problem, idea,
toy case, evidence, limits, open questions. Say what they did alone and what
they needed help with, without claiming they've mastered it.
