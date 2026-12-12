# Test Plan — SauceDemo (Swag Labs) Web Application

| | |
|---|---|
| **Application** | SauceDemo / Swag Labs — https://www.saucedemo.com |
| **Type of app** | E-commerce demo web app (public practice site by Sauce Labs) |
| **Prepared by** | Abu Bakar — QA Engineer |
| **Test data** | Public demo accounts shown on the login page. No real personal or payment data. |

## 1. Objective

Check that a shopper can log in, browse and sort products, manage a cart and complete an order, and that the app handles invalid input and access control sensibly. Find and document real defects with evidence.

## 2. Scope

**In scope**
- Login: valid / invalid credentials, required fields, locked-out user, logout, direct URL access without login
- Product list: content of product cards, 4 sort options, product detail page
- Cart: add, remove, badge count, persistence after reload
- Checkout: required fields, order total calculation, order completion, cancel
- Edge cases: empty cart checkout, spaces-only input, script-like input
- Cross-user regression: repeat key flows with the demo's other accounts (`problem_user`, `error_user`, `performance_glitch_user`)

**Out of scope**
- Real payment processing (the demo has none)
- Load / stress testing (only one timing measurement in TC-30)
- Full security / penetration testing
- Mobile apps, browsers other than Chromium (see Risks)
- The "dynamic catalog" pages and "Generate PDF" order button (newer demo features — candidates for a next round)

## 3. Approach

| Technique | Where it is used |
|---|---|
| Functional testing (positive) | Login, sorting, cart, checkout happy paths |
| Negative testing | Empty / wrong credentials, missing checkout fields |
| Boundary / edge cases | Empty cart, spaces-only input, script-like input |
| Calculation check | Item total, tax and total on the overview page |
| Basic access-control check | Opening inner pages without login, after logout |
| Regression across user types | Same flows repeated with other demo accounts |
| Exploratory testing | Short time-boxed session noted in the execution summary |

Each test case is written in `docs/test-cases.md`. The same cases are executed with a small Playwright script (`tests/saucedemo.spec.js`) that records the actual result and saves a full-page screenshot as evidence for every case. Failures are reviewed manually before being logged as defects, to rule out script or network problems.

## 4. Environment

- Browser: Chromium (via Playwright), desktop viewport 1280×720
- OS: Windows 11
- Network: home broadband (timing results depend on it)

## 5. Entry and exit criteria

**Entry:** site reachable, demo accounts listed on the login page.
**Exit:** all planned cases executed, every failure either logged as a defect (with steps and screenshot) or explained (script/environment issue), execution summary written.

## 6. Defect severity used

| Severity | Meaning |
|---|---|
| Critical | Blocks a core flow (cannot log in, cannot buy) with no workaround |
| High | Core flow works incorrectly (wrong total, wrong item in cart) |
| Medium | Feature broken but a workaround exists, or wrong data shown |
| Low | Cosmetic, wording, minor UX issue |

## 7. Risks and limitations

- SauceDemo is a public practice app. Some demo accounts (`problem_user`, `error_user`, `performance_glitch_user`, `visual_user`) **intentionally** contain defects. Findings for those users are real and reproducible, but they are reported as such, not as surprises.
- There is no written requirements document. Where the expected result is based on normal e-commerce behaviour rather than a spec, the test case says so.
- One browser and one network only.

## 8. Deliverables

- Test plan (this document)
- Test cases — `docs/test-cases.md` and `docs/test-cases.csv` (spreadsheet / Jira import)
- Bug report template — `docs/bug-report-template.md`
- Execution results with screenshots — `reports/execution-results.md`, `evidence/`
- Bug reports — `docs/bug-reports.md`
- Execution summary — `docs/execution-summary.md`
