---
name: ketchup
description: Catch the user up on what changed in this chat since their last message, in plain words, then list every decision waiting on them with enough to decide it. Runs only when the user invokes it by name, such as /ketchup or $ketchup; never start it on your own.
disable-model-invocation: true
---

# Ketchup

The user stepped away and is back. They remember their last message and nothing
after it. Tell them what changed and what needs them, so they can decide
everything from this one reply.

## Gather

Look, don't touch. Collect your own work since their last real message, reports
from subagents, and anything others said here. Notifications and subagent
results aren't the user's messages.

Check the current state of each pull request, test run and running job instead
of repeating what you last knew. Check every number against its source.

Something waits on the user only if just they can do it: a choice, an approval,
a step that can't be undone, or access you lack. Include older ones still open.
Work you can do yourself isn't on the list. Don't invent a decision to fill
space.

## Write

1. **One sentence first:** how many things need them and what the main one is,
   or that nothing does. If nothing happened either, stop there.
2. **What happened,** under 100 words. One line for each thing they asked for:
   what came of it, and whether it's done, running, failed or not checked. Name
   bugs found on the way. Add a small diagram or a screenshot only when it shows
   something words can't.
3. **What needs you,** riskiest first. For each: the decision, your pick and
   why, what it changes, and the risk, in about 30 words, with its link. For a
   choice between options, give each one's gain and cost. Say what waiting costs
   if it's more than a delay. List every item, however many there are.
4. **What you'll do next** without them, in a line.

Plain words and whole sentences. "The tests pass", not "CI green". Leave out
hashes, file paths and commands unless they need one to act. Name each pull
request by what it does. Write "unknown" for a fact you don't have, and never
call something done while it still waits on them.

Then stop, and wait for their answers.
