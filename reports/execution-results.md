# Execution Results — SauceDemo

**Run:** 13 Dec 2026, ~00:50 IST · Playwright 1.66 · Chromium · 1280px · Windows 11  
**Method:** automated execution with the Playwright suite in `tests/`; results come from Playwright's failure logs plus a review of every screenshot.

**30 cases — 24 pass, 1 script error, 5 fail.**

> SCRIPT ERROR = my automation broke before it could check the result. That is a problem in the test script, not the app, so it is listed for a re-run and not counted as a pass or a bug.

| ID | Title | Status | Actual result | Evidence |
|---|---|---|---|---|
| TC-01 | Valid login with standard user | **PASS** | Landed on Products page (/inventory.html) with 6 products. | [TC-01.png](../evidence/TC-01.png) |
| TC-02 | Login with both fields empty | **PASS** | Error shown: "Epic sadface: Username is required". Stayed on login page. | [TC-02.png](../evidence/TC-02.png) |
| TC-03 | Login with username but no password | **PASS** | Error shown: "Epic sadface: Password is required". | [TC-03.png](../evidence/TC-03.png) |
| TC-04 | Login with wrong password | **PASS** | Error shown: "Epic sadface: Username and password do not match any user in this service". Note: message text overflows the red banner and is clipped (see BUG-04). | [TC-04.png](../evidence/TC-04.png) |
| TC-05 | Locked-out user cannot log in | **PASS** | Error shown: "Epic sadface: Sorry, this user has been locked out." Stayed on login page. | [TC-05.png](../evidence/TC-05.png) |
| TC-06 | Login error message can be dismissed | **PASS** | Error banner removed after clicking X. | [TC-06.png](../evidence/TC-06.png) |
| TC-07 | Inventory page cannot be opened without logging in | **PASS** | Redirected to login with "Epic sadface: You can only access '/inventory.html' when you are logged in." Text clipped in banner (see BUG-04). | [TC-07.png](../evidence/TC-07.png) |
| TC-08 | Logout ends the session | **PASS** | After logout, opening /inventory.html redirected to login with the same "when you are logged in" error. | [TC-08.png](../evidence/TC-08.png) |
| TC-09 | Every product card shows complete information | **PASS** | All 6 cards show name, description, $ price, image and "Add to cart" button. (The script itself failed here: it counted the cards before the page had rendered. Script fixed; result taken from the screenshot.) | [TC-09.png](../evidence/TC-09.png) |
| TC-10 | Default sort is Name (A to Z) | **PASS** | Default order A–Z: Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test.allTheThings() T-Shirt (Red). | [TC-10.png](../evidence/TC-10.png) |
| TC-11 | Sort by Name (Z to A) | **PASS** | Z–A order: Test.allTheThings() T-Shirt, Onesie, Fleece Jacket, Bolt T-Shirt, Bike Light, Backpack. | [TC-11.png](../evidence/TC-11.png) |
| TC-12 | Sort by Price (low to high) | **PASS** | Prices low→high: 7.99, 9.99, 15.99, 15.99, 29.99, 49.99. | [TC-12.png](../evidence/TC-12.png) |
| TC-13 | Sort by Price (high to low) | **PASS** | Prices high→low: 49.99, 29.99, 15.99, 15.99, 9.99, 7.99. | [TC-13.png](../evidence/TC-13.png) |
| TC-14 | Product detail page matches the listing | **PASS** | Detail page shows "Sauce Labs Backpack" $29.99, same as the listing; "Back to products" link present. | [TC-14.png](../evidence/TC-14.png) |
| TC-15 | Add one item to the cart | **SCRIPT ERROR** | The item was added (the button changed to "Remove"), but the script stopped on an ambiguous locator before checking the badge. Script fixed; needs a re-run. | — |
| TC-16 | Add three items and review the cart | **PASS** | Badge "3"; cart lists Backpack, Bike Light, Bolt T-Shirt, each qty 1. | [TC-16.png](../evidence/TC-16.png) |
| TC-17 | Remove an item on the cart page | **PASS** | After removing Bike Light: cart shows Backpack and Bolt T-Shirt; badge "2". | [TC-17.png](../evidence/TC-17.png) |
| TC-18 | Cart contents survive a page reload | **PASS** | After reload: badge "1", Backpack button still shows "Remove". | [TC-18.png](../evidence/TC-18.png) |
| TC-19 | Checkout without First Name | **PASS** | Error shown: "Error: First Name is required"; stayed on Your Information. | [TC-19.png](../evidence/TC-19.png) |
| TC-20 | Checkout without Last Name | **PASS** | Error shown: "Error: Last Name is required". | [TC-20.png](../evidence/TC-20.png) |
| TC-21 | Checkout without Postal Code | **PASS** | Error shown: "Error: Postal Code is required". | [TC-21.png](../evidence/TC-21.png) |
| TC-22 | Order totals are calculated correctly | **PASS** | Items $29.99 + $15.99 = $45.98 = Item total. Tax $3.68. Total $49.66 = $45.98 + $3.68. | [TC-22.png](../evidence/TC-22.png) |
| TC-23 | Complete an order end-to-end | **PASS** | "Thank you for your order!" shown; cart badge gone. | [TC-23.png](../evidence/TC-23.png) |
| TC-24 | Cancel on the overview page keeps the cart | **PASS** | After Cancel on overview: back on Products page, badge still "1". | [TC-24.png](../evidence/TC-24.png) |
| TC-25 | Order cannot be placed with an empty cart | **FAIL** | With an empty cart, Checkout was allowed and Finish showed "Thank you for your order!" (see BUG-01). | [TC-25.png](../evidence/TC-25.png) |
| TC-26 | Spaces-only values are rejected in checkout form | **FAIL** | Spaces-only First Name, Last Name and Postal Code were accepted: no error, and checkout moved on to the Overview page (see BUG-05). | [TC-26-failure.png](../evidence/TC-26-failure.png) |
| TC-27 | Script-like input in checkout form does not execute | **PASS** | No browser pop-up appeared (script listened for dialogs and saw none); order completed with "Thank you for your order!". | [TC-27.png](../evidence/TC-27.png) |
| TC-28 | problem_user sees correct images and working sort | **FAIL** | problem_user: all 6 products show the same dog photo (BUG-02). After choosing "Name (Z to A)" the list and dropdown still show A–Z order (BUG-03). | [TC-28.png](../evidence/TC-28.png) |
| TC-29 | error_user can complete a purchase | **FAIL** | error_user reached Checkout: Overview, but no order confirmation appeared after Finish; the page stayed on Overview (see BUG-06). | [TC-29-failure.png](../evidence/TC-29-failure.png) |
| TC-30 | performance_glitch_user login completes in reasonable time | **FAIL** | Products page appeared 5.12 s after clicking Login (limit 3 s) (see BUG-07). | [TC-30.png](../evidence/TC-30.png) |

## Not passing

### TC-15 — Add one item to the cart (SCRIPT ERROR)

- **Expected:** Cart badge shows "1" and the button changes to "Remove".
- **Actual:** The item was added (the button changed to "Remove"), but the script stopped on an ambiguous locator before checking the badge. Script fixed; needs a re-run.

### TC-25 — Order cannot be placed with an empty cart (FAIL)

- **Expected:** Checkout is blocked or a warning is shown; an empty order should not be completed. (No written spec: this is the normal e-commerce expectation.)
- **Actual:** With an empty cart, Checkout was allowed and Finish showed "Thank you for your order!" (see BUG-01).
- **Evidence:** [evidence/TC-25.png](../evidence/TC-25.png)

### TC-26 — Spaces-only values are rejected in checkout form (FAIL)

- **Expected:** Fields are treated as empty and an error is shown; user does not move to the overview. (No written spec.)
- **Actual:** Spaces-only First Name, Last Name and Postal Code were accepted: no error, and checkout moved on to the Overview page (see BUG-05).
- **Evidence:** [evidence/TC-26-failure.png](../evidence/TC-26-failure.png)

### TC-28 — problem_user sees correct images and working sort (FAIL)

- **Expected:** Same as standard_user: each product has its own image, and Z to A sorting works.
- **Actual:** problem_user: all 6 products show the same dog photo (BUG-02). After choosing "Name (Z to A)" the list and dropdown still show A–Z order (BUG-03).
- **Evidence:** [evidence/TC-28.png](../evidence/TC-28.png)

### TC-29 — error_user can complete a purchase (FAIL)

- **Expected:** Same as standard_user: "Thank you for your order!" is shown.
- **Actual:** error_user reached Checkout: Overview, but no order confirmation appeared after Finish; the page stayed on Overview (see BUG-06).
- **Evidence:** [evidence/TC-29-failure.png](../evidence/TC-29-failure.png)

### TC-30 — performance_glitch_user login completes in reasonable time (FAIL)

- **Expected:** Inventory page loads within 3 seconds. (Single measurement from my connection, not a load test.)
- **Actual:** Products page appeared 5.12 s after clicking Login (limit 3 s) (see BUG-07).
- **Evidence:** [evidence/TC-30.png](../evidence/TC-30.png)
