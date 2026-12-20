---
name: unit-test
description: Write unit tests for a function, class or module - one behavior per test, through the public API, with real collaborators and doubles only at outside edges like the network or clock. Use when adding or changing unit tests, or when pick-a-test chose a unit test. Follows testing-rules.
metadata:
  source: https://abseil.io/resources/swe-book/html/ch12.html
  author: Titus Winters, Tom Manshreck, Hyrum Wright (eds.)
---

# Write a Unit Test

A unit test checks one behavior of one unit, fast and on its own. Load the
testing-rules skill first; everything here adds to it.

## Steps

1. **Find the unit and its public API.** Read how callers use it and read the
   existing tests. Match their framework, file layout, naming and helpers.
2. **List the behaviors before writing code.** One line each, in given, when,
   then form. Cover the normal case, each boundary (empty, zero, one, the
   maximum, invalid input), each error the unit promises, and each state change.
   Each line becomes one test, and its name.
3. **Decide each dependency.** Keep it real unless it is slow, nondeterministic
   or hard to build, then use a fake, then a stub. Write down which outside edge
   each double replaces. If a test only works by mocking part of the unit
   itself, stop: either the unit is wrong, or the code needs a seam, such as
   passing in the clock or client. Adding a seam changes production code, so
   say so rather than patching internals.
4. **Write each test.** Given, when, then, with a blank line between. One action.
   Expected values written out in full. Builders or helpers with sensible
   defaults for setup the test doesn't care about; the values it does care
   about stay in the test body.
5. **Run them, then prove they can fail.** For each behavior, break it briefly
   (flip a condition, return early, drop a line) and check that the right test
   fails with a message that says why. Restore the code.
6. **Report** the behaviors covered, any double and the edge it replaces, and
   anything left untested.

## Fix these before you finish

- A test name that needs "and".
- A second call to the code after an assertion.
- An assertion that a mock was called when a return value or state could be checked.
- A patch of the unit's own function, method or module.
- An expected value computed with the same formula as the code.
- A test that still passes with the unit's body deleted.

## Example

Bad: it patches the cart's own discount, so it tests the patch, and it checks
two behaviors.

```python
def test_cart(mocker):
    mocker.patch.object(Cart, "_discount", return_value=10)
    cart = Cart(PriceList({"apple": 100}))
    cart.add("apple", 2)
    assert cart.total() == 190
    cart.remove("apple")
    assert cart.total() == 0
```

Good: the real cart and real price list, one behavior each, literal expectations.

```python
def test_orders_over_150_get_ten_percent_off():
    cart = Cart(PriceList({"apple": 100}))
    cart.add("apple", 2)

    total = cart.total()

    assert total == 180


def test_removing_the_last_item_leaves_a_zero_total():
    cart = Cart(PriceList({"apple": 100}))
    cart.add("apple", 1)

    cart.remove("apple")

    assert cart.total() == 0
```
