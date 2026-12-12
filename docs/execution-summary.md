# Test Execution Summary — SauceDemo

**Application:** https://www.saucedemo.com (Swag Labs demo shop)
**Run:** 13 Dec 2026 · Playwright 1.66 · Chromium · Windows 11
**Tester:** Abu Bakar — QA Engineer

## Result at a glance

| | Cases |
|---|---|
| Planned | 30 |
| Passed | 24 |
| Failed | 5 |
| Script error (re-run needed) | 1 |
| **Defects logged** | **7** (1 high, 4 medium, 2 low) |

## What works well

- **Login:** all validation messages correct (empty fields, wrong password, locked-out user); inner pages cannot be opened without logging in, including after logout.
- **Products:** all 4 sort options correct for the standard account; product details match the listing.
- **Cart:** add, remove and badge count correct; cart survives a page reload.
- **Checkout:** the 3 required-field checks work for empty fields; order totals are correct to the cent ($45.98 + $3.68 tax = $49.66); full order completes; Cancel keeps the cart.
- **Script-like input** (`<script>alert(1)</script>`) in the checkout form did not trigger a pop-up.

## Defects found

| ID | Issue | Severity |
|---|---|---|
| BUG-01 | An order can be completed with an **empty cart** | Medium |
| BUG-02 | `problem_user`: every product shows the **same image** | Medium |
| BUG-03 | `problem_user`: **"Name (Z to A)" sort does nothing** | Medium |
| BUG-04 | Long **login error messages are clipped** in the red banner | Low |
| BUG-05 | Checkout **accepts spaces-only** name and postal code | Medium |
| BUG-06 | `error_user`: **Finish does not complete the order** | High |
| BUG-07 | `performance_glitch_user`: **login takes 5.1 s** | Low |

Full steps and evidence: [bug-reports.md](bug-reports.md).
Note: `problem_user`, `error_user` and `performance_glitch_user` are intentionally faulty in this demo. BUG-01, BUG-04 and BUG-05 affect the normal shopper.

## Open items

| Case | Why | Next step |
|---|---|---|
| TC-15 Add one item | My script stopped on an ambiguous locator (the item was added; the check didn't run) | Script fixed — re-run |

Out of scope this round: other browsers, mobile sizes, `visual_user`, the newer "dynamic catalog" pages and the "Generate PDF order" button.

## Risk assessment

The main shopping flow for a normal user works. Two gaps in that flow would matter to a real business: **empty orders can be placed (BUG-01)** and **blank-looking customer details are accepted (BUG-05)**. Both are input-validation fixes I'd make before release; the cosmetic error-banner issue (BUG-04) can be scheduled.

## Lessons from this run

Two cases failed because of my script, not the app: one counted products before the page had loaded, one used a locator that matched three elements. Both are fixed. This is why every automated failure here was checked against its screenshot before being called a bug.
