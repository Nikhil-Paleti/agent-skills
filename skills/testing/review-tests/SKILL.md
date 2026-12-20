---
name: review-tests
description: Review tests that someone else or an agent wrote - find the ones that would still pass if the code broke, test several things at once, mock the wrong thing, or are brittle or flaky, and say how to fix each. Use when reviewing a PR or diff that adds or changes tests, or when asked whether a test suite is any good. Follows testing-rules.
metadata:
  source: https://abseil.io/resources/swe-book/html/toc.html
  author: Titus Winters, Tom Manshreck, Hyrum Wright (eds.)
---

# Review Tests

Judge whether the tests would catch real bugs and stay cheap to keep. Load the
testing-rules skill first; it is the standard you review against. Read the code
under test before the tests.

## Questions, most important first

1. **Would it fail if the code broke?** This is the main question. Warning signs:
   - the code under test is mocked, stubbed or patched;
   - the expected value is computed the way the code computes it;
   - it only asserts that nothing raised, that a value isn't null, or that a mock
     was called;
   - it asserts the stub's own canned value back;
   - no assertion at all, a swallowed exception, or a skip.

   Where you can, check by mutation: flip a condition or return a constant in
   the code, run the test, and see whether it fails.
2. **Is it one behavior?** A name that needs "and", more actions after an
   assertion, or one test per method that keeps growing.
3. **Are the doubles in the right place?** Mocks of the team's own code that
   could run for real, mocks of third-party types, verified reads or getters,
   call arguments checked beyond what matters, a pile of stubs, or interaction
   checks where state could be checked.
4. **Does it read on its own?** Logic in the test, key values hidden in setup or
   vague constants, a generic validate helper, a name that doesn't state the
   behavior, a failure message that won't say what went wrong.
5. **Is it reliable?** Fixed sleeps, real clock, network or randomness in small
   tests, shared state, order dependence, leftover files.
6. **Is it at the right level?** Wiring risk covered only with mocks, logic
   details covered only by slow end-to-end tests, private methods tested
   directly.
7. **What's missing?** Behaviors in the change with no test: error paths,
   boundaries, and, for a bug fix, a test that failed before the fix.

## Write the review

Group findings by severity:

- **Doesn't test anything:** would pass with the code broken. Must fix.
- **Brittle or flaky:** will break on harmless changes or at random. Should fix.
- **Hard to read:** fix when convenient.
- **Missing tests.**

For each finding give the test name and file:line, the problem in one sentence,
and the concrete fix. Say which findings you confirmed by running a mutation and
which come from reading. Skip style points a linter already covers. If the tests
are good, say so in a line. Don't rewrite the tests unless asked; offer to.
