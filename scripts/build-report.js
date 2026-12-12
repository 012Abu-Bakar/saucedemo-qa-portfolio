// Reads reports/results.json (written by Playwright) and produces reports/execution-results.md:
// one row per test case with expected, actual, status and a link to the screenshot.
// Run: npm run report   (npm test runs it automatically)
const fs = require('fs');
const path = require('path');
const cases = require('../tests/cases');

const root = path.join(__dirname, '..');
const resultsFile = path.join(root, 'reports', 'results.json');
if (!fs.existsSync(resultsFile)) {
  console.error('reports/results.json not found. Run the tests first: npm test');
  process.exit(1);
}
const data = JSON.parse(fs.readFileSync(resultsFile, 'utf8'));

const stripAnsi = (s) => String(s || '').replace(/\u001b\[[0-9;]*m/g, '');
const cell = (s) => String(s || '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');

// Walk the nested suites and collect every test result.
const found = {};
(function walk(suite) {
  for (const s of suite.suites || []) walk(s);
  for (const spec of suite.specs || []) {
    const id = spec.title.split(' ')[0];
    for (const t of spec.tests || []) {
      const r = (t.results || [])[t.results.length - 1] || {};
      const notes = [...(t.annotations || []), ...(r.annotations || [])];
      const note = (type) => notes.filter((a) => a.type === type).map((a) => a.description).pop();
      const error = stripAnsi((r.errors && r.errors[0] && r.errors[0].message) || (r.error && r.error.message) || '');
      found[id] = {
        status: r.status || t.status || 'unknown',
        actual: note('actual'),
        screenshot: note('screenshot'),
        error: error.split('\n').filter(Boolean).slice(0, 3).join(' '),
        duration: r.duration,
      };
    }
  }
})(data);

// A failure caused by the script (element not found, timeout) is NOT a product defect.
const looksLikeScriptIssue = (e) => /Timeout|waiting for|locator\.|strict mode violation|net::/i.test(e);

let pass = 0, fail = 0, script = 0, notRun = 0;
const rows = cases.map((c) => {
  const r = found[c.id];
  let status;
  if (!r) { status = 'NOT RUN'; notRun++; }
  else if (r.status === 'passed') { status = 'PASS'; pass++; }
  else if (!r.actual && looksLikeScriptIssue(r.error)) { status = 'CHECK SCRIPT'; script++; }
  else { status = 'FAIL'; fail++; }
  return { c, r: r || {}, status };
});

const when = data.stats && data.stats.startTime ? new Date(data.stats.startTime).toISOString().replace('T', ' ').slice(0, 16) + ' UTC' : 'unknown';
let md = '# Execution Results — SauceDemo\n\n';
md += `Run: ${when} · Browser: Chromium · Target: https://www.saucedemo.com\n\n`;
md += `**${cases.length} cases — ${pass} passed, ${fail} failed, ${script} need a script check, ${notRun} not run.**\n\n`;
md += '> FAIL = the app did not behave as expected (candidate defect, reviewed before logging).  \n';
md += '> CHECK SCRIPT = the test itself broke (element not found / timeout) — not a product defect until confirmed by hand.\n\n';
md += '| ID | Title | Status | Actual result | Evidence |\n|---|---|---|---|---|\n';
for (const { c, r, status } of rows) {
  const ev = r.screenshot ? `[screenshot](../${r.screenshot})` : '—';
  md += `| ${c.id} | ${cell(c.title)} | **${status}** | ${cell(r.actual || r.error || '—')} | ${ev} |\n`;
}

md += '\n## Details of non-passing cases\n';
const bad = rows.filter((x) => x.status !== 'PASS');
if (!bad.length) md += '\nNone.\n';
for (const { c, r, status } of bad) {
  md += `\n### ${c.id} — ${c.title} (${status})\n\n`;
  md += `- **Expected:** ${c.expected}\n`;
  md += `- **Actual:** ${r.actual || '(not recorded — test stopped before recording)'}\n`;
  if (r.error) md += `- **Assertion / error:** \`${r.error.slice(0, 400).replace(/`/g, "'")}\`\n`;
  if (r.screenshot) md += `- **Evidence:** [${r.screenshot}](../${r.screenshot})\n`;
}

fs.writeFileSync(path.join(root, 'reports', 'execution-results.md'), md);
console.log(`reports/execution-results.md written — ${pass} pass, ${fail} fail, ${script} check script, ${notRun} not run`);
