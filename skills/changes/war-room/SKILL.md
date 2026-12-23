---
name: war-room
description: Work through a change from every side with the user before any code is written. Runs only when the user invokes it by name.
disable-model-invocation: true
---

# War Room

Think the change through with the user. Don't write the change itself. Only write code to measure.

Cover one side at a time. Say what you found, ask what you need, and wait for a reply before the next one.

1. Impact: what the benefit is, and whether this is a meaningful change. Always run code to measure it, and never go by intuition. If the change isn't meaningful, say so before going further.
2. Code: what's there today. Find it with the search-code skill.
3. Upstream: what feeds into this, and what it relies on.
4. Downstream: what depends on this, and what could break.
5. Users: who notices, and how.
6. Assumptions: what we're taking for granted, and how to check it.
7. Solutions: ask the user if they want multiple agents to look at this from different perspectives.
   - Yes: each agent works alone from its own perspective and brings back one good solution of its own. If two agree, say so.
   - No: come up with a few real options yourself.

Go through the solutions one at a time with pros and cons, then give your pick. Stop there. The user decides.
