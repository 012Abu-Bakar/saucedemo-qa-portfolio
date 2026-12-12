# Test Cases — SauceDemo

30 test cases. Priority: P1 = must work, P2 = important, P3 = nice to have.
Actual results and pass/fail are in `reports/execution-results.md` after a run.

## Summary

| ID | Area | Title | Type | Priority |
|---|---|---|---|---|
| TC-01 | Login | Valid login with standard user | Positive | P1 |
| TC-02 | Login | Login with both fields empty | Negative | P2 |
| TC-03 | Login | Login with username but no password | Negative | P2 |
| TC-04 | Login | Login with wrong password | Negative | P1 |
| TC-05 | Login | Locked-out user cannot log in | Negative | P1 |
| TC-06 | Login | Login error message can be dismissed | UI | P3 |
| TC-07 | Login | Inventory page cannot be opened without logging in | Security (basic) | P1 |
| TC-08 | Login | Logout ends the session | Security (basic) | P1 |
| TC-09 | Products | Every product card shows complete information | Positive | P2 |
| TC-10 | Products | Default sort is Name (A to Z) | Positive | P2 |
| TC-11 | Products | Sort by Name (Z to A) | Positive | P2 |
| TC-12 | Products | Sort by Price (low to high) | Positive | P2 |
| TC-13 | Products | Sort by Price (high to low) | Positive | P2 |
| TC-14 | Products | Product detail page matches the listing | Positive | P2 |
| TC-15 | Cart | Add one item to the cart | Positive | P1 |
| TC-16 | Cart | Add three items and review the cart | Positive | P1 |
| TC-17 | Cart | Remove an item on the cart page | Positive | P2 |
| TC-18 | Cart | Cart contents survive a page reload | Positive | P2 |
| TC-19 | Checkout | Checkout without First Name | Negative | P2 |
| TC-20 | Checkout | Checkout without Last Name | Negative | P2 |
| TC-21 | Checkout | Checkout without Postal Code | Negative | P2 |
| TC-22 | Checkout | Order totals are calculated correctly | Calculation | P1 |
| TC-23 | Checkout | Complete an order end-to-end | Positive | P1 |
| TC-24 | Checkout | Cancel on the overview page keeps the cart | Positive | P3 |
| TC-25 | Edge case | Order cannot be placed with an empty cart | Negative | P2 |
| TC-26 | Edge case | Spaces-only values are rejected in checkout form | Negative | P3 |
| TC-27 | Edge case | Script-like input in checkout form does not execute | Security (basic) | P2 |
| TC-28 | Cross-user | problem_user sees correct images and working sort | Regression | P2 |
| TC-29 | Cross-user | error_user can complete a purchase | Regression | P1 |
| TC-30 | Cross-user | performance_glitch_user login completes in reasonable time | Performance (basic) | P3 |

## Login

### TC-01 — Valid login with standard user

**Type:** Positive · **Priority:** P1  
**Preconditions:** On the login page

**Steps:**
1. Enter username "standard_user"
2. Enter the demo password
3. Click Login

**Expected result:** User lands on /inventory.html and the page title shows "Products".

### TC-02 — Login with both fields empty

**Type:** Negative · **Priority:** P2  
**Preconditions:** On the login page

**Steps:**
1. Leave username and password empty
2. Click Login

**Expected result:** Error "Epic sadface: Username is required" is shown; user stays on the login page.

### TC-03 — Login with username but no password

**Type:** Negative · **Priority:** P2  
**Preconditions:** On the login page

**Steps:**
1. Enter username "standard_user"
2. Leave password empty
3. Click Login

**Expected result:** Error "Epic sadface: Password is required" is shown.

### TC-04 — Login with wrong password

**Type:** Negative · **Priority:** P1  
**Preconditions:** On the login page

**Steps:**
1. Enter username "standard_user"
2. Enter password "wrong_password"
3. Click Login

**Expected result:** Error "Epic sadface: Username and password do not match any user in this service" is shown.

### TC-05 — Locked-out user cannot log in

**Type:** Negative · **Priority:** P1  
**Preconditions:** On the login page

**Steps:**
1. Enter username "locked_out_user"
2. Enter the demo password
3. Click Login

**Expected result:** Error "Epic sadface: Sorry, this user has been locked out." is shown; user stays on the login page.

### TC-06 — Login error message can be dismissed

**Type:** UI · **Priority:** P3  
**Preconditions:** A login error is visible (e.g. after TC-02)

**Steps:**
1. Click Login with empty fields
2. Click the X button on the error message

**Expected result:** The error message disappears.

### TC-07 — Inventory page cannot be opened without logging in

**Type:** Security (basic) · **Priority:** P1  
**Preconditions:** Not logged in (fresh browser)

**Steps:**
1. Open https://www.saucedemo.com/inventory.html directly

**Expected result:** User is sent to the login page with "Epic sadface: You can only access '/inventory.html' when you are logged in."

### TC-08 — Logout ends the session

**Type:** Security (basic) · **Priority:** P1  
**Preconditions:** Logged in as standard_user

**Steps:**
1. Open the menu
2. Click Logout
3. Open /inventory.html directly

**Expected result:** After logout the user is on the login page, and opening /inventory.html redirects back to login.

## Products

### TC-09 — Every product card shows complete information

**Type:** Positive · **Priority:** P2  
**Preconditions:** Logged in as standard_user

**Steps:**
1. Look at every product card on the inventory page

**Expected result:** Each card has a name, a description, a price starting with "$", an image and an "Add to cart" button.

### TC-10 — Default sort is Name (A to Z)

**Type:** Positive · **Priority:** P2  
**Preconditions:** Logged in as standard_user

**Steps:**
1. Open the inventory page without changing the sort

**Expected result:** Products are listed alphabetically A to Z.

### TC-11 — Sort by Name (Z to A)

**Type:** Positive · **Priority:** P2  
**Preconditions:** Logged in as standard_user

**Steps:**
1. Choose "Name (Z to A)" in the sort dropdown

**Expected result:** Products are listed alphabetically Z to A.

### TC-12 — Sort by Price (low to high)

**Type:** Positive · **Priority:** P2  
**Preconditions:** Logged in as standard_user

**Steps:**
1. Choose "Price (low to high)" in the sort dropdown

**Expected result:** Prices are in ascending order.

### TC-13 — Sort by Price (high to low)

**Type:** Positive · **Priority:** P2  
**Preconditions:** Logged in as standard_user

**Steps:**
1. Choose "Price (high to low)" in the sort dropdown

**Expected result:** Prices are in descending order.

### TC-14 — Product detail page matches the listing

**Type:** Positive · **Priority:** P2  
**Preconditions:** Logged in as standard_user

**Steps:**
1. Note the name and price of the first product
2. Click its name
3. Compare, then click "Back to products"

**Expected result:** Detail page shows the same name and price; "Back to products" returns to the inventory page.

## Cart

### TC-15 — Add one item to the cart

**Type:** Positive · **Priority:** P1  
**Preconditions:** Logged in as standard_user, cart empty

**Steps:**
1. Click "Add to cart" on Sauce Labs Backpack

**Expected result:** Cart badge shows "1" and the button changes to "Remove".

### TC-16 — Add three items and review the cart

**Type:** Positive · **Priority:** P1  
**Preconditions:** Logged in as standard_user, cart empty

**Steps:**
1. Add Backpack, Bike Light and Bolt T-Shirt
2. Open the cart

**Expected result:** Badge shows "3"; the cart lists exactly those 3 products, each with quantity 1.

### TC-17 — Remove an item on the cart page

**Type:** Positive · **Priority:** P2  
**Preconditions:** Cart contains 3 items

**Steps:**
1. Open the cart
2. Click "Remove" on one item

**Expected result:** That item disappears from the cart and the badge shows "2".

### TC-18 — Cart contents survive a page reload

**Type:** Positive · **Priority:** P2  
**Preconditions:** Cart contains 1 item

**Steps:**
1. Reload the page

**Expected result:** Cart badge still shows "1".

## Checkout

### TC-19 — Checkout without First Name

**Type:** Negative · **Priority:** P2  
**Preconditions:** Cart has 1 item, on "Your Information" step

**Steps:**
1. Leave First Name empty, fill Last Name and Postal Code
2. Click Continue

**Expected result:** Error "Error: First Name is required"; user stays on the same step.

### TC-20 — Checkout without Last Name

**Type:** Negative · **Priority:** P2  
**Preconditions:** Cart has 1 item, on "Your Information" step

**Steps:**
1. Fill First Name and Postal Code, leave Last Name empty
2. Click Continue

**Expected result:** Error "Error: Last Name is required".

### TC-21 — Checkout without Postal Code

**Type:** Negative · **Priority:** P2  
**Preconditions:** Cart has 1 item, on "Your Information" step

**Steps:**
1. Fill First Name and Last Name, leave Postal Code empty
2. Click Continue

**Expected result:** Error "Error: Postal Code is required".

### TC-22 — Order totals are calculated correctly

**Type:** Calculation · **Priority:** P1  
**Preconditions:** Cart has 2 items, valid information entered

**Steps:**
1. Reach the Checkout: Overview page
2. Add up the item prices
3. Compare with Item total, Tax and Total

**Expected result:** Item total = sum of item prices, and Total = Item total + Tax (to the cent).

### TC-23 — Complete an order end-to-end

**Type:** Positive · **Priority:** P1  
**Preconditions:** Logged in as standard_user, cart empty

**Steps:**
1. Add 1 item
2. Cart > Checkout
3. Fill valid information > Continue
4. Click Finish

**Expected result:** "Thank you for your order!" is shown and the cart badge is gone.

### TC-24 — Cancel on the overview page keeps the cart

**Type:** Positive · **Priority:** P3  
**Preconditions:** Cart has 1 item, on Checkout: Overview

**Steps:**
1. Click Cancel

**Expected result:** User returns to the inventory page and the cart badge still shows "1".

## Edge case

### TC-25 — Order cannot be placed with an empty cart

**Type:** Negative · **Priority:** P2  
**Preconditions:** Logged in as standard_user, cart empty

**Steps:**
1. Open the cart
2. Click Checkout
3. Fill valid information > Continue
4. Click Finish

**Expected result:** Checkout is blocked or a warning is shown; an empty order should not be completed. (No written spec: this is the normal e-commerce expectation.)

### TC-26 — Spaces-only values are rejected in checkout form

**Type:** Negative · **Priority:** P3  
**Preconditions:** Cart has 1 item, on "Your Information" step

**Steps:**
1. Type only spaces into First Name, Last Name and Postal Code
2. Click Continue

**Expected result:** Fields are treated as empty and an error is shown; user does not move to the overview. (No written spec.)

### TC-27 — Script-like input in checkout form does not execute

**Type:** Security (basic) · **Priority:** P2  
**Preconditions:** Cart has 1 item, on "Your Information" step

**Steps:**
1. First Name: <script>alert(1)</script>
2. Last Name: <img src=x onerror=alert(1)>
3. Postal Code: 12345
4. Continue > Finish

**Expected result:** No browser alert/dialog appears at any point. (Limited check: the site never displays these values back.)

## Cross-user

### TC-28 — problem_user sees correct images and working sort

**Type:** Regression · **Priority:** P2  
**Preconditions:** Logged in as problem_user

**Steps:**
1. Check every product image is different
2. Sort by Name (Z to A)

**Expected result:** Same as standard_user: each product has its own image, and Z to A sorting works.

### TC-29 — error_user can complete a purchase

**Type:** Regression · **Priority:** P1  
**Preconditions:** Logged in as error_user

**Steps:**
1. Add 1 item
2. Cart > Checkout
3. Fill valid information > Continue
4. Click Finish

**Expected result:** Same as standard_user: "Thank you for your order!" is shown.

### TC-30 — performance_glitch_user login completes in reasonable time

**Type:** Performance (basic) · **Priority:** P3  
**Preconditions:** On the login page

**Steps:**
1. Log in as performance_glitch_user
2. Measure time from clicking Login until "Products" is visible

**Expected result:** Inventory page loads within 3 seconds. (Single measurement from my connection, not a load test.)
