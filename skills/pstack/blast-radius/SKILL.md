---
name: blast-radius
description: Find what a change could break somewhere else, beyond its diff, and prove the one fact that makes it safe by running real code. Runs only when the user invokes it by name, such as /blast-radius or $blast-radius; never start it on your own.
disable-model-invocation: true
---

# Blast Radius

Find what this change breaks somewhere else, before it ships. Listing the
callers isn't the job, because a search does that. The job is the breakage a
search won't show.

A write-up that sounds right is worth nothing until something ran. So find the
one or two facts the change's safety rests on, and prove those.

## Steps

1. **Read the change.** Use the diff the user named, or the current branch
   against its base. List what it adds, changes and deletes, and what now
   behaves differently, including what the description leaves out.
2. **Find the fact that makes it safe.** Most risky-looking changes are fine
   because of one thing, such as "nothing reads this field after startup".
   State it. Spend your time there, not on a long list of maybes.
3. **Look where search stops:**
   - things that share data without sharing a name: a database column, a file or
     wire format, a JSON field, a config key, another language reading the same
     bytes;
   - calls you can't see by name: callbacks, registries, reflection, generated
     code, feature flags, build targets;
   - order and time: threads, startup and shutdown, retries, caches, device
     streams;
   - data already out there: old rows, saved checkpoints, clients on an older
     version;
   - the source of the library being called, at the pinned version.
4. **Prove the fact.** Write the smallest script or test that runs the real code
   and fails loudly if you're wrong. Run it. Pointing at a line is weaker than
   running it, so say which you did.
5. **Rate what's left.** For each risk, how likely it is and how bad. Cite a real
   file and line. A search that finds nothing is an answer too. Never invent a
   caller.

Keep the change as it is. Put the proof script outside the project unless the
user wants to keep it.

## Report

- **What really changes,** including the part that isn't obvious.
- **Safe because:** the fact, how you proved it, and the output. Write
  "unproven" if you couldn't.
- **Risks,** worst first: how it breaks, file and line, how likely, how bad, how
  to check.
- **Cleared:** what you checked and why it's fine.
- **Before merging:** the cheapest check that would catch the real problem.
