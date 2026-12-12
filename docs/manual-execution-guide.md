# Manual Execution Guide

How to run the 30 test cases by hand and record results so they can be turned into a report.

## Setup (5 min)

1. Open **Chrome** (desktop), go to https://www.saucedemo.com
2. Open `docs/execution-sheet.csv` in Excel. You fill in two columns: **Actual Result** and **Status**.
3. Note your Chrome version (⋮ → Help → About Google Chrome). It goes in the bug reports.
4. Username / password: listed on the SauceDemo login page.

## How to record each case

| Column | What to write |
|---|---|
| **Actual Result** | What you saw, in your own words. Copy exact error messages and numbers. Example: `Error shown: "Epic sadface: Password is required"` |
| **Status** | `Pass`, `Fail`, or `Blocked` (couldn't run it, e.g. site down) |

**Screenshot rule:** take one for every **Fail**, plus a few Passes as examples (TC-01, TC-15, TC-22, TC-23).
- Windows + Shift + S → drag over the browser → it's copied.
- Paste into Paint (Ctrl + V) → save as `evidence\TC-XX.png` (e.g. `evidence\TC-25.png`).

## Tips that save time

- **Start each area fresh.** Before a new case, if the cart has items you didn't add for this case, use ☰ menu → **Reset App State**, then reload.
- **Logging in as another user:** ☰ menu → Logout, then log in with the new username.
- **TC-07 / TC-08** (opening a page without login): type `https://www.saucedemo.com/inventory.html` straight into the address bar.
- **TC-22 (totals):** write down every item price, add them yourself, and compare with *Item total*; then check *Item total + Tax = Total*.
- **TC-27 (script input):** paste the text exactly as written in the case. Watch for any pop-up box.
- **TC-28 – TC-30:** do the same steps you did as `standard_user` and note **anything different** — images, sorting, buttons, errors, slowness. Describe what you see; don't guess why.
- **TC-30 (timing):** use a phone stopwatch from clicking Login until products appear. Do it twice, write both times.

## Honesty rules (these protect you in client calls)

- Write what **actually** happened, not what you expected.
- If you're unsure whether it's a bug, write `Fail?` and describe it — we'll decide together.
- If something unexpected happens outside the 30 cases, add a line at the bottom of the sheet as `EXP-01`, `EXP-02`… (exploratory findings). Those often become the best bugs.

## When you're done

Save the sheet (keep it as CSV), make sure screenshots are in `evidence\`, and tell me. I'll write the execution results, bug reports and summary from your data.
