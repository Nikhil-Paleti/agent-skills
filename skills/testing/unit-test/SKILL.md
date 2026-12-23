---
name: unit-test
description: Write unit tests for a function, class or module. Use when adding or changing unit tests, or when write-tests picked a unit test. Follows the shared rules in write-tests.
---

# Write a Unit Test

A unit test checks one behavior of one unit, fast and on its own. Load the
write-tests skill first; its rules apply here, and the steps below add to them.

## Steps

1. **Find the unit and its public API.** Read how callers use it and read the
   existing tests.
2. **List the behaviors before writing code.** One line each, in given, when,
   then form. Cover the normal case, each boundary (empty, zero, one, the
   maximum, invalid input), each error the unit promises, and each state change.
   Each line becomes one test, and its name.
3. **Decide each dependency.** Write down which outside edge each double
   replaces. If a test only works by mocking part of the unit itself, stop:
   either the unit is wrong, or the code needs a seam, such as passing in the
   clock or client. Adding a seam changes production code, so say so rather
   than patching internals.
4. **Write one test per line, run them, and prove each can fail.** A test that
   still passes with the unit's body deleted isn't one.
5. **Report** the behaviors covered, any double and the edge it replaces, and
   anything left untested.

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
