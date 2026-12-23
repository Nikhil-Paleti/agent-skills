---
name: write-tests
description: Start here for any automated test - pick which kind to write (unit, integration, regression or end-to-end) and follow the rules every test shares. Use before writing or changing tests, and when the user isn't sure which kind they need. Then load unit-test, integration-test or regression-test for the kind you picked.
---

# Write Tests

Pick the smallest test that protects what matters, follow the rules below, and
load the one skill for that kind. The rules hold for every kind; the skills for
each kind add to them and never loosen them.

The two mistakes that matter most: a test that checks many things at once, and
a test that replaces the very code it claims to test.

## Pick the kind

Ask what the test must protect.

| Protecting | Write | Skill |
| --- | --- | --- |
| A reported or found bug | A test that fails because of the bug, at the smallest scope that shows it | regression-test |
| New or changed logic inside one unit | Unit tests, one per behavior | unit-test |
| How parts fit: a database query, a file or wire format, config, a queue, another service or another of your modules | An integration test with the real parts, faking only what you don't control | integration-test |
| Untested code you are about to refactor | Characterization tests, which record what it does today, through its public API; then the refactor | unit-test, or integration-test if the behavior only shows across parts |
| A whole user journey | A few end-to-end tests for the critical paths only | None yet; ask the user before adding an end-to-end setup |

- If the risk lives in how parts connect, a unit test with that connection
  mocked can't catch it. Don't fake the boundary you mean to check.
- Scope and size are separate. Scope is how much code the test checks: one unit,
  a few real parts, or the whole system. Size is what it may use while it runs:
  small is one process with no network, disk or sleeping; medium is several
  processes on this machine; large is many machines or real remote services.
  Prefer the smallest size that still checks the thing.
- A healthy suite is mostly unit tests, fewer integration tests and very few
  end-to-end tests, roughly 80, 15 and 5 percent by count. Mostly end-to-end is
  slow and flaky. Unit plus end-to-end with nothing between lets wiring bugs
  surface late.
- Test everything you don't want to break, including error paths and edge cases.
  Coverage shows which lines ran, not which behaviors are checked, so don't aim
  at a coverage number.
- Follow the project: find its test command, framework, folders, naming and
  helpers before adding anything new.

Say in a line or two what you are protecting, the kind and size, and why. If the
user only asked which test to write, stop there. If they seem unsure about the
kinds, explain only the one or two that matter, using their code as the example.

## Rules for every test

### 1. One behavior per test

A behavior is one promise the code makes: given this state, when this happens,
then that is true. Each test checks one.

- Name the test after the behavior: the situation and the expected result, such
  as `withdraw_more_than_balance_is_rejected`. If the name needs "and", split it.
- Lay it out as given, when, then: set up, do one action, check the result of
  that action. Calling the code again after an assertion starts a second test.
- Several assertions are fine when they all describe the one result, such as the
  fields of one returned object. Assertions about different promises are not.
- Don't write one test per method. A method often has several behaviors, and a
  behavior can span methods.
- A table-driven or parameterized test is fine when every row checks the same
  behavior with different inputs and a failing row names itself. It is not a
  way to fit different behaviors into one test.

A focused test tells you exactly what broke, keeps its setup small, and one
failure can't hide another.

### 2. Test doubles: real first, mocks last

**Never replace the code under test.** If the thing the test is about is mocked,
stubbed, patched or monkeypatched, the test checks the double, not the code.
That includes patching a private helper of the unit, or another function in the
same module that the behavior depends on.

Pick the first option that works, and move down only for a stated reason:

1. **The real thing**, when it is fast, deterministic and easy to build. Value
   objects (dates, money, lists, plain data) are always real. Your own
   collaborators in the same codebase are usually real.
2. **A fake**: a small working version, such as an in-memory store, a fake clock,
   a temp directory or a local server. Prefer one its owner maintains. It must
   act like the real thing for everything the test touches, errors included.
3. **A stub**: a canned answer to reach a state that is hard to cause otherwise,
   such as a timeout or a rare error. Keep stubs few, and each one should matter
   to what the test checks.
4. **An interaction check** ("was called with X"), only when the call itself is
   the behavior and no result can be seen otherwise: an email sent, a write to an
   outside system, a cache that must skip a second fetch. Verify only calls that
   change something, never reads or getters, and only the arguments that matter.

Doubles belong at the edges the test can't control: the network, other services,
the clock, randomness, slow or shared disks, hardware. Not inside your own logic.

Don't mock types you don't own, such as a third-party SDK or HTTP client. The
mock is your guess at how the library behaves, and it won't change when the
library does. Use the real library or its own fake. Failing that, wrap it in a
small class of your own, double the wrapper, and test the wrapper against the
real library.

Check state, not interactions. Assert what is true after the action (the return
value, the stored record, the visible output), not which internal calls ran. A
test that replays the code's calls step by step breaks on every refactor and
catches no bugs.

### 3. Go through the public API

Call the code the way its users do. Don't test private methods, reach into
internals, or make something public just for a test. A helper that serves one
class is tested through that class.

### 4. No logic in tests

Write straight-line code: no loops, branches or try/except that decide pass or
fail, and no computing the expected value the way the code does. Write expected
values out in full (`"https://x.test/a"`, not `base + "/a"`). A test that repeats
the code's logic passes when both are wrong.

### 5. Clear beats DRY

Each test should read on its own. Put the values this test cares about in the
test body. Hide setup it doesn't care about behind a helper or builder with
sensible defaults, and override only what matters. Avoid vague shared constants
and one `validate()` called at the end of every test. Some repetition is fine.

### 6. Failures explain themselves

A failure should show what was expected, what happened, and the inputs. Use the
assertion library's specific checks (equals, contains, raises) over
`assertTrue(a == b)`.

### 7. Hermetic and repeatable

Each test sets up and cleans up its own world: no order dependence, no shared
mutable state, no real network or wall clock in small tests. Never sleep for a
fixed time; wait for a condition with a timeout. A test that sometimes fails is
a bug to fix, not to retry: even a 1% flake rate teaches people to ignore
failures.

### 8. Tests change when requirements change

A refactor shouldn't need test edits; if it does, the tests sit at the wrong
level. A new feature or bug fix adds tests. Change an existing test's
expectation only when the requirement changed, and say so. Never weaken or
delete an assertion to get a green run.

### 9. Prove each test can fail

Every new test must fail if the behavior it names breaks. Where you can, check
it: break the code (flip a condition, return early, drop a line, revert the
fix), watch the right test fail with a clear message, then restore the code.
