---
name: write-tests
description: Start here for any automated test - decide which kind to write (unit, integration, regression or end-to-end) and follow the rules every test shares. Use before writing, changing or reviewing tests, and when the user isn't sure which kind they need. Hands off to unit-test, regression-test or integration-test.
---

# Write Tests

Find out what the test must protect, choose the smallest test that protects it,
then write it with the matching skill. The rules below apply to every test.

## The kinds, in plain words

People mix up two separate questions.

**Scope: how much code does the test check?**

- **Unit:** one unit, such as a function, class or module, through its public API.
- **Integration:** a few real parts working together, such as your code and a
  real database, or two of your own modules across a boundary.
- **End-to-end:** the whole system, driven the way a user drives it.

**Size: what may the test use while it runs?**

- **Small:** one process. No network, no disk, no sleeping. Fast and reliable.
- **Medium:** several processes, but only on this machine (localhost), such as a
  local database or server.
- **Large:** many machines or real remote services. Slow and the most flaky.

Scope and size are independent. An integration test can be small when an
outside service is replaced by an in-process fake, and a unit test of a date
picker may need a browser. Prefer the smallest size that still checks the thing.

Some names describe why a test exists, not what kind it is:

- **Regression test:** any test that keeps a known bug from coming back. Its kind
  follows the bug: usually a unit test, sometimes an integration test.
- **Behavior test:** a test of what the code does rather than how it does it.
  Every good test is one.
- **Characterization test:** a test that records what existing, untested code does
  today, so you can change it safely.

## Choose

Ask what the test must protect.

| Protecting | Write | Skill |
| --- | --- | --- |
| A reported or found bug | A test that fails because of the bug, at the smallest scope that shows it | regression-test |
| New or changed logic inside one unit | Unit tests, one per behavior | unit-test |
| How parts fit: a database query, a file or wire format, config, a queue, another service or another of your modules | An integration test with the real parts, faking only what you don't control | integration-test |
| Untested code you are about to refactor | Characterization tests through its public API, then the refactor | unit-test, or integration-test if the behavior only shows across parts |
| A whole user journey | A few end-to-end tests for the critical paths only | None yet; ask the user before adding an end-to-end setup |

When choosing:

- Write the smallest test that would catch the problem.
- If the risk lives in how parts connect, a unit test with that connection mocked
  can't catch it. Don't fake the boundary you mean to check.
- A healthy suite is mostly unit tests, fewer integration tests and very few
  end-to-end tests, roughly 80, 15 and 5 percent by count. Mostly end-to-end
  tests make a slow, flaky suite. Unit plus end-to-end tests with no integration
  tests in between let wiring bugs surface late.
- Test everything you don't want to break, including error paths and edge cases.
  Coverage shows which lines ran, not which behaviors are checked, so don't aim
  at a coverage number.
- Follow the project: find its test command, framework, folders and naming
  before adding anything new.

## Hand off

Say in one or two lines what you are protecting, the kind and size of test, and
why. Then load the matching skill and write the test. If the user only asked
which test to write, stop after the answer.

If the user seems unsure about the kinds, explain only the one or two that
matter here, using their code as the example, not the whole list.

## Rules for every test

The skills for each kind of test add to these rules and never loosen them.

The two mistakes that matter most: a test that checks many things at once, and
a test that replaces the very code it claims to test. Rules 1 and 2 cover them.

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
mutable state, no real network or wall clock in small tests. Don't sleep for a
fixed time; wait for a condition with a timeout. A test that sometimes fails is
a bug to fix, not to retry.

### 8. Tests change when requirements change

A refactor shouldn't need test edits; if it does, the tests sit at the wrong
level. A new feature or bug fix adds tests. Change an existing test's
expectation only when the requirement changed, and say so. Never weaken or
delete an assertion to get a green run.

### Prove each test can fail

Every new test must fail if the behavior it names breaks. Where you can, check
it: break the code (flip a condition, return early, revert the fix), watch the
test fail with a clear message, then restore the code.
