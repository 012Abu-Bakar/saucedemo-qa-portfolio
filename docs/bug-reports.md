# Bug Reports — SauceDemo

7 defects from the run on 13 Dec 2026 (Playwright 1.66, Chromium, 1280×720, Windows 11).

| ID | Title | Severity | Account | Found in |
|---|---|---|---|---|
| BUG-01 | Order can be completed with an empty cart | Medium | standard_user | TC-25 |
| BUG-02 | All products show the same image | Medium | problem_user | TC-28 |
| BUG-03 | "Name (Z to A)" sort has no effect | Medium | problem_user | TC-28 |
| BUG-04 | Long login error messages are clipped inside the error banner | Low | any | TC-04, TC-07 |
| BUG-05 | Checkout accepts spaces-only name and postal code | Medium | standard_user | TC-26 |
| BUG-06 | Order cannot be completed: Finish does not confirm the order | High | error_user | TC-29 |
| BUG-07 | Login takes over 5 seconds | Low | performance_glitch_user | TC-30 |

> **Context:** SauceDemo is a practice site. `problem_user`, `error_user` and `performance_glitch_user` are deliberately built with defects for testers to find, so BUG-02, 03, 06 and 07 are expected behaviour *for this demo*. They are reported in full because finding and documenting them is the point of the exercise. BUG-01, BUG-04 and BUG-05 affect the normal `standard_user` flow.

---

```
BUG-01: Order can be completed with an empty cart

Severity:      Medium
Priority:      P2
Status:        New
Found in:      TC-25
Environment:   https://www.saucedemo.com · Chromium (Playwright 1.66) · Windows 11 · 13 Dec 2026
User account:  standard_user

Preconditions:
- Logged in, cart is empty (no badge on the cart icon)

Steps to reproduce:
1. Click the cart icon
2. Click Checkout
3. Enter First Name "Abu", Last Name "Tester", Postal Code "462001" > Continue
4. Click Finish

Expected result:
Checkout is blocked (button disabled or a message such as "Your cart is empty").
There is no written spec for this; blocking empty orders is the normal behaviour of an online shop.

Actual result:
Every step is allowed and the "Checkout: Complete!" page shows "Thank you for your order!"
for an order with no items.

Evidence:      evidence/TC-25.png
Reproducibility: seen in 1 automated run — confirm manually
Impact:        In a real shop this creates empty orders in the order system and confuses users.

Root cause (read from the public front-end code, 27 Dec 2026):
The Checkout and Finish buttons go straight to the next page. Neither one checks how many
items are in the cart, so an empty item list is accepted and a $0 order is built.
Suggested fix: disable Checkout when the cart is empty, and check again at Finish
(a real shop must also check on the server).
```

---

```
BUG-02: All products show the same image (problem_user)

Severity:      Medium
Priority:      P2
Status:        New
Found in:      TC-28
Environment:   as BUG-01
User account:  problem_user

Steps to reproduce:
1. Log in as problem_user
2. Look at the product images on the Products page

Expected result:
Each product shows its own photo (as for standard_user: backpack, bike light, t-shirt, etc.).

Actual result:
All 6 products show the same photo of a dog.

Evidence:      evidence/TC-28.png (compare with evidence/TC-01.png for standard_user)
Reproducibility: seen in 1 automated run — confirm manually
Impact:        Shoppers cannot see what they are buying.
```

---

```
BUG-03: "Name (Z to A)" sort has no effect (problem_user)

Severity:      Medium
Priority:      P3
Status:        New
Found in:      TC-28
Environment:   as BUG-01
User account:  problem_user

Steps to reproduce:
1. Log in as problem_user
2. Open the sort dropdown and choose "Name (Z to A)"

Expected result:
Products are re-ordered Z to A and the dropdown shows "Name (Z to A)" (as for standard_user, TC-11).

Actual result:
The list stays in A–Z order (Backpack first) and the dropdown still shows "Name (A to Z)".

Evidence:      evidence/TC-28.png (compare with evidence/TC-11.png for standard_user)
Reproducibility: seen in 1 automated run — confirm manually; also try the price sorts
```

---

```
BUG-04: Long login error messages are clipped inside the error banner

Severity:      Low
Priority:      P3
Status:        New
Found in:      TC-04, TC-07
Environment:   as BUG-01, desktop viewport 1280×720
User account:  any

Steps to reproduce:
1. On the login page enter username "standard_user" and password "wrong_password"
2. Click Login
(or: open https://www.saucedemo.com/inventory.html without logging in)

Expected result:
The whole error message is readable inside the red banner.

Actual result:
The message wraps onto 3 lines and does not fit in the banner: the top of
"Epic sadface: ..." and the last word ("service" / "in.") are cut off.
Short messages (e.g. "Username is required") display correctly.

Evidence:      evidence/TC-04.png, evidence/TC-07.png (compare evidence/TC-02.png)
Reproducibility: seen in 1 automated run — confirm manually
Impact:        Users may not be able to read why login failed. Cosmetic, but on the most-visited page.
```

---

```
BUG-05: Checkout accepts spaces-only name and postal code

Severity:      Medium
Priority:      P2
Status:        New
Found in:      TC-26
Environment:   as BUG-01
User account:  standard_user

Steps to reproduce:
1. Add Sauce Labs Backpack to the cart > Cart > Checkout
2. Type three spaces in First Name, Last Name and Zip/Postal Code
3. Click Continue

Expected result:
Spaces-only values are treated as empty and the "... is required" errors are shown.

Actual result:
No error. Checkout moves on to "Checkout: Overview" with a total of $32.39,
and the order can be finished with no real name or postal code.

Evidence:      evidence/TC-26-failure.png
Reproducibility: seen in 1 automated run — confirm manually
Impact:        Orders with blank customer details; the required-field checks only catch truly empty fields.

Root cause (read from the public front-end code, 27 Dec 2026):
Each required field is only checked for being empty. A space counts as text, so "   " passes,
and the value is never trimmed.
Suggested fix: trim each value before the required check (and repeat the check on the server).
```

---

```
BUG-06: Order cannot be completed — Finish does not confirm the order (error_user)

Severity:      High
Priority:      P2
Status:        New
Found in:      TC-29
Environment:   as BUG-01
User account:  error_user

Steps to reproduce:
1. Log in as error_user
2. Add Sauce Labs Backpack to the cart > Cart > Checkout
3. Enter First Name "Abu", Last Name "Tester", Postal Code "462001" > Continue
4. On Checkout: Overview click Finish

Expected result:
"Checkout: Complete!" page with "Thank you for your order!".

Actual result:
No confirmation appears; the page stays on Checkout: Overview with the Finish button.

Evidence:      evidence/TC-29-failure.png
Reproducibility: seen in 1 automated run — confirm manually, and watch the browser console for errors
Impact:        The user cannot place an order at all — the shop's core purpose is blocked.
```

---

```
BUG-07: Login takes over 5 seconds (performance_glitch_user)

Severity:      Low
Priority:      P3
Status:        New
Found in:      TC-30
Environment:   as BUG-01 (home broadband, India)
User account:  performance_glitch_user

Steps to reproduce:
1. Enter performance_glitch_user and the demo password
2. Click Login and time until the Products page appears

Expected result:
Products page within about 3 seconds (the limit set in this test plan).

Actual result:
Products page appeared after 5.12 seconds.

Evidence:      evidence/TC-30.png (timing measured by the test script)
Reproducibility: 1 automated measurement — time it a few more times by hand before quoting a number
Impact:        Slow login makes users think the site is broken.
```
