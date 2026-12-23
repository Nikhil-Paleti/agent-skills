---
name: debug-code
description: Find out why something is broken when the cause isn't known - a wrong result, crash, hang, flaky test, failing build or sudden slowdown. Works bottom-up with fast experiments instead of studying the whole system first. Use when asked to debug or diagnose something, or when a first fix didn't work.
---

# Debug Code

Find the cause by running things, not by reading everything. Start at the
symptom and learn only the code the evidence points to. Try things quickly, but
make every try answer a question. Don't tour the architecture first, and don't
change code in the hope that it helps.

## 1. Get one command that shows the bug

Find or write a single command that fails because of this bug, and run it before
forming a theory. Try the cheapest that reaches the real code path:

- the user's own failing command, or an existing test;
- a small new test, a script that calls the function, or a `curl` request;
- a saved input, trace or log replayed through the code;
- the old version and the new version on the same input, compared.

Then sharpen it. It should check the exact symptom the user reported, not just
"no error", give the same answer every run, and take seconds. Cut inputs and
config while it still fails; what's left points at the cause.

- **Worked before?** Bisect commits, versions or inputs with that command
  before reading any code.
- **Fails only sometimes?** Loop it, add load or fix the seed until it fails
  often enough to tell a fix from luck. Record the rate.
- **Can't reproduce it?** Say so, list what you tried, and ask for what's
  missing: access, a log, a core dump, or leave to add logging. Don't fix a bug
  you can't see.

## 2. Test one guess at a time

Read the whole error and the state at the point of failure. Then write down two
to four possible causes, likeliest first, each with what you would see if it
were true: "If the cache is stale, the second call returns the old value."

For each guess, run the cheapest check that could prove it wrong. Print or
inspect the real value where two guesses disagree; one well-placed look beats
logging everything. Change one thing per run and undo it before the next. Mark
temporary logging with one tag, such as `DEBUG-1`, so it's easy to remove.

Keep a short list of what each run ruled out, and tell the user when a guess
dies. If every guess dies, go back to the evidence, not to a wilder guess.

**Two fixes failed?** Stop fixing. Write the one belief they shared, and test
that belief directly.

## 3. Prove the cause

Work back from where it broke to the first place something went wrong. You have
the cause when you can:

- say in plain words how it produces this exact symptom, with no "somehow";
- turn the bug on and off by changing only that.

If the fix works and you can't explain why, you haven't finished.

## 4. Fix it there

Fix the first wrong step, not the place it surfaced. A null check, retry, longer
timeout, clamp or swallowed error is a fix only when the state it handles is
allowed to happen. Otherwise find what created that state. Look for the same
mistake elsewhere and list what you find.

Load the regression-test skill to keep the bug fixed, using your command as the
start of the test. Run the original failing case again, remove every tagged log
and throwaway script, and check the diff holds only the fix.

## Report

Keep it short:

- **Cause:** what was wrong and where, with file and line.
- **Why it caused this:** the chain from cause to symptom.
- **Fix:** what changed, and why that breaks the chain.
- **Evidence:** the command, failing before and passing after.
- **Not sure of:** anything you didn't test.

If you were asked only to find the cause, stop before the fix.
