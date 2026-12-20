---
name: regression-test
description: Fix a bug test-first - reproduce it as a test that fails for the right reason, then fix it, and keep the test so the bug can't come back. Use when fixing a reported or discovered bug, or when asked for a test that guards against a past bug. Follows testing-rules.
metadata:
  source: https://abseil.io/resources/swe-book/html/ch12.html
  author: Titus Winters, Tom Manshreck, Hyrum Wright (eds.)
---

# Write a Regression Test

A regression test proves a bug exists, then proves it is gone, and stays to keep
it gone. Load the testing-rules skill first; everything here adds to it.

## Steps

1. **Pin down the bug.** Write down the input or state, the expected result and
   the actual result. Take the expected result from the spec, docs, the reporter
   or the user. If it is unclear, ask before writing the test, because the test
   will lock in whatever you choose.
2. **Pick the smallest scope that shows it.** A logic bug in one unit gets a unit
   test (see unit-test). A bug in how parts fit, such as a query, a format or
   config, gets an integration test (see integration-test).
3. **Write the test before the fix.** Name it after the correct behavior, such as
   `parses_dates_with_a_utc_offset`, not after the ticket. A link to the bug in a
   comment is fine.
4. **Watch it fail for the right reason.** The assertion should fail and show the
   bug's wrong value. A failure from an import, a missing fixture or broken setup
   doesn't count. If the test passes, you haven't reproduced the bug yet; don't
   fix anything until you have.
5. **Make the smallest fix.** Run the new test, then the rest of the suite.
6. **Look at the neighbors.** The same mistake often hides in sibling cases, such
   as other formats or the other boundary. Give each one you find its own test.
7. **Keep the test.** A bug fix adds tests. Change an existing test only if its
   expectation was the bug, and say so.

## When it's hard to reproduce

- Timing or ordering bugs: control the clock or scheduler with a fake instead of
  sleeps or retries.
- Can't reproduce at all: say so and list what you tried. Don't add a test that
  passes with or without the fix.

## Report

Give one line of the failure before the fix, confirm it passes after, and say
where the test lives.
