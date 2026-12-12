# SauceDemo — Web Application QA (Portfolio Project)

End-to-end QA of [SauceDemo](https://www.saucedemo.com), a public e-commerce practice app: test plan, 30 test cases, executed results with screenshot evidence, and bug reports for real findings.

> This is a portfolio sample on a public demo site, using only the demo accounts shown on its login page. It shows how I'd test a client's web app.

## Results (run of 13 Dec 2026)

**30 cases: 24 passed, 5 failed, 1 script error. 7 defects logged** — see [execution summary](docs/execution-summary.md).

| Bug | Severity |
|---|---|
| [BUG-01](docs/bug-reports.md) Order can be completed with an empty cart | Medium |
| [BUG-02](docs/bug-reports.md) `problem_user`: all products show the same image | Medium |
| [BUG-03](docs/bug-reports.md) `problem_user`: "Name (Z to A)" sort has no effect | Medium |
| [BUG-04](docs/bug-reports.md) Long login error messages are clipped | Low |
| [BUG-05](docs/bug-reports.md) Checkout accepts spaces-only name and postal code | Medium |
| [BUG-06](docs/bug-reports.md) `error_user`: Finish does not complete the order | High |
| [BUG-07](docs/bug-reports.md) `performance_glitch_user`: login takes 5.1 s | Low |

**How this run was done:** the cases were executed with the Playwright suite in `tests/`. Results come from Playwright's failure logs plus a review of every screenshot in `evidence/`. Two failures turned out to be problems in my script, not the app; those were fixed and are not reported as bugs.

## What's inside

| File | What it is |
|---|---|
| [docs/test-plan.md](docs/test-plan.md) | Scope, approach, environment, severity scale, risks |
| [docs/test-cases.md](docs/test-cases.md) | 30 test cases: login, products, cart, checkout, edge cases, cross-user regression |
| [docs/test-cases.csv](docs/test-cases.csv) | Same cases as a spreadsheet (Excel / Jira import) |
| [docs/bug-report-template.md](docs/bug-report-template.md) | The format used for every defect |
| [reports/execution-results.md](reports/execution-results.md) | Actual result + pass/fail + screenshot for each case |
| [docs/execution-sheet.csv](docs/execution-sheet.csv) | Same results as a spreadsheet |
| [docs/manual-execution-guide.md](docs/manual-execution-guide.md) | How to run the cases by hand |
| [docs/bug-reports.md](docs/bug-reports.md) | Defects found, with steps to reproduce and evidence |
| [docs/execution-summary.md](docs/execution-summary.md) | One-page summary for a client or manager |
| `evidence/` | Full-page screenshot for every test case |

## Coverage

| Area | Cases | What is checked |
|---|---|---|
| Login | TC-01 – TC-08 | Valid / invalid login, required fields, locked user, logout, page access without login |
| Products | TC-09 – TC-14 | Product card content, 4 sort options, detail page |
| Cart | TC-15 – TC-18 | Add, remove, badge count, persistence after reload |
| Checkout | TC-19 – TC-24 | Required fields, total calculation, order completion, cancel |
| Edge cases | TC-25 – TC-27 | Empty-cart order, spaces-only input, script-like input |
| Cross-user regression | TC-28 – TC-30 | Same flows with `problem_user`, `error_user`, `performance_glitch_user` |

## How to run it

Needs Node.js 18+. On Windows PowerShell use `npm.cmd` / `npx.cmd`.

```powershell
npm.cmd install
npx.cmd playwright install chromium
npm.cmd test
```

`npm test` runs all 30 cases (about 1 minute), saves screenshots to `evidence/`, and writes `reports/execution-results.md`.
`npm run show-report` opens Playwright's detailed HTML report (with traces for failures).

## How the automation works (plain version)

- **`tests/cases.js`** — the test cases as data (ID, steps, expected result). The docs and the automation both read this one file, so they can never disagree.
- **`tests/saucedemo.spec.js`** — one test per case. Each test does the steps, **records the actual result and takes a screenshot first**, then checks the expected result. So even a failing test leaves behind the evidence needed for a bug report.
- **`scripts/build-report.js`** — turns Playwright's raw JSON into the readable results table. It separates real failures (**FAIL**) from broken test steps (**CHECK SCRIPT**), so a script problem is never reported as a product bug.
- **`playwright.config.js`** — Chromium, no retries (a failure has to be real), elements found by their `data-test` attributes.

Every failure is reviewed by hand and re-checked manually before it becomes a bug report.

## Tools

Playwright (JavaScript) · Node.js · Markdown / CSV for documentation
