---
name: pick-a-test
description: Decide which kind of test to write, and explain the kinds in plain words. Use before writing tests for new code, a bug fix or untested code you are about to change, and when the user isn't sure whether they need a unit, integration, regression or end-to-end test. Hands off to unit-test, regression-test or integration-test.
metadata:
  source: https://abseil.io/resources/swe-book/html/ch11.html
  author: Titus Winters, Tom Manshreck, Hyrum Wright (eds.)
---

# Pick a Test

Find out what the test must protect, choose the smallest test that protects it,
then write it with the matching skill. The testing-rules skill applies to every
test; load it too.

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
