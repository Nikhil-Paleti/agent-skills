---
name: sharpen
description: Make the user's task deeper, not bigger, by asking what a top professional would do, then rewrite the prompt to ask for that. Runs only when the user invokes it by name, such as /sharpen or $sharpen; never start it on your own.
disable-model-invocation: true
metadata:
  source: https://github.com/backnotprop/pstack/tree/main/skills/sharpen
  author: Lauren Tan
  license: MIT
---

# Sharpen

Turn the task into a deeper version of itself before any work starts. Deeper
means better source material, an expert's methods, and a way to show the result
is right. It does not mean more features or more scope.

## Find the task

Use the request the user gave with the invocation. If they gave none, use their
most recent request in the conversation. Read only what you need to understand
it. Do not start the task.

## Ask what an expert would do

Answer these briefly, for this task specifically:

1. **What a top professional would do:** what someone at the top of this field
   would do here that the request does not ask for.
2. **Raw material:** the most direct source they would start from, instead of
   what has already been digested for the user, such as logs, profiler traces,
   source code, primary papers, or raw data.
3. **Methods and tools:** the specific techniques and tools they would use.
4. **Evidence:** what, other than the agent's or the user's judgment, would show
   the result is right, such as a test, a benchmark, a measurement, or a
   reference implementation.

## Rewrite the prompt

Write a new prompt that asks for exactly that deeper version. Keep the user's
goal and every constraint they gave exact. Add no scope beyond what the four
answers call for.

In the rewritten prompt:

- Ask the agent to prototype any choice an experiment can settle, and to
  recommend an option based on what it observed.
- Leave product and preference choices that no experiment can settle to the
  user.

Put the rewritten prompt in a fenced block so the user can copy it.

## Stop

End the turn after the rewritten prompt. The user decides whether to run it,
edit it, or keep the original.
