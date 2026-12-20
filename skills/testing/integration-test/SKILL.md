---
name: integration-test
description: Write integration tests that run real parts together - your code with a real database, file or wire format, HTTP layer, queue or another of your own modules - faking only services you don't control. Use when the risk is in wiring, queries, serialization, config or the contract between parts, or when pick-a-test chose an integration test. Follows testing-rules.
metadata:
  source: https://abseil.io/resources/swe-book/html/ch14.html
  author: Titus Winters, Tom Manshreck, Hyrum Wright (eds.)
---

# Write an Integration Test

An integration test checks that real parts work together. Its whole value is
the real connection, so never fake the connection it is there to check. Load the
testing-rules skill first; everything here adds to it.

## Steps

1. **Name the connection under test.** Which parts, and what contract between
   them. Write down what would break if the connection were wrong: a wrong
   column, a missing field, a bad URL, a migration that doesn't apply. Each test
   checks one of these.
2. **Real inside, fake outside.** Everything you own on the path runs for real.
   The part whose connection you're testing must be real, or a faithful local
   copy: the same database engine in a container or temp file, an embedded
   server. For services you don't control, use the owner's fake, a local server
   started by the test, or recorded responses. Never call real third-party or
   production services from an automated test.
3. **Know what a substitute gives up.** A different engine, such as SQLite in
   place of Postgres, misses engine-specific behavior. Use one only when that
   behavior isn't the risk, and say so.
4. **Keep it hermetic.** Each test makes its own data and world (a fresh schema,
   a temp directory, a free port), cleans up, and runs in any order or in
   parallel. Prefer localhost only.
5. **One scenario per test.** It may take several steps to reach the state, but
   it checks one outcome. Split a long journey into tests that each set up their
   own starting state.
6. **Test the failures too.** Use the fake to make the outside service fail, time
   out, or return something malformed, and check how your code handles it.
   Outages live in these paths.
7. **Never sleep a fixed time.** Wait for a condition with a timeout. Treat a
   flaky test as a bug; even a 1% flake rate teaches people to ignore failures.
8. **Keep them few.** One test per meaningful path across the connection. Input
   variations belong in unit tests.
9. **Make it easy to run.** Use the project's way (a compose file, test
   containers, a make target). If you add a new way, document a one-line
   command. If a dependency is missing, say so; don't let the test silently
   skip. Tag slow tests if the project separates them.
10. **Make failures readable.** Include the request, response or rows involved.
11. **Prove it can fail.** Break the wiring (rename a column in the query, drop a
    field from the payload) and check the test fails, then restore.

## Report

Name the connection covered, what runs real and what is faked and why, and the
command to run the tests.
