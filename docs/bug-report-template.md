# Bug Report Template

Copy this block for each defect. Keep the title short and specific: *what* is wrong *where*.

```
BUG-XX: <Short title — e.g. "Checkout completes with an empty cart">

Severity:      Critical / High / Medium / Low
Priority:      P1 / P2 / P3
Status:        New
Found in:      <Test case ID, e.g. TC-25>
Environment:   https://www.saucedemo.com · Chromium <version> · Windows 11 · <date>
User account:  <e.g. standard_user>

Preconditions:
- <e.g. Logged in, cart is empty>

Steps to reproduce:
1. ...
2. ...
3. ...

Expected result:
<What should happen, and why (spec / normal behaviour)>

Actual result:
<What actually happened — exact messages, values>

Evidence:
- Screenshot: evidence/TC-XX.png
- (Optional) video / HAR / console log

Reproducibility:  Always / Intermittent (x of y tries)
Notes:            <workaround, related bugs, suspected cause — clearly marked as a guess>
```

## Writing tips (what clients notice)

- **One bug per report.** Two problems = two reports.
- **Steps a stranger can follow** without asking you anything.
- **Exact values**: copy the error text, the numbers, the URL.
- **Expected vs actual**, never "it doesn't work".
- **Severity is about user impact**, not how annoying it was to find.
