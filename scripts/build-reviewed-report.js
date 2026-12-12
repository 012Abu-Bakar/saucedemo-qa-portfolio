// Builds reports/execution-results.md and fills docs/execution-sheet.csv
// from the human-reviewed results in reports/reviewed-results.js.
// Run: npm run reviewed-report
const fs = require('fs');
const path = require('path');
const cases = require('../tests/cases');
const { run, results } = require('../reports/reviewed-results');

const root = path.join(__dirname, '..');
const cell = (s) => String(s || '').replace(/\|/g, '\\|');

const count = {};
for (const c of cases) {
  const s = (results[c.id] || ['NOT RUN'])[0];
  count[s] = (count[s] || 0) + 1;
}

// ---- Markdown report ----
let md = '# Execution Results — SauceDemo\n\n';
md += `**Run:** ${run}  \n**Method:** automated execution with the Playwright suite in \`tests/\`; results come from Playwright's failure logs plus a review of every screenshot.\n\n`;
md += `**${cases.length} cases — ` + Object.entries(count).map(([k, v]) => `${v} ${k.toLowerCase()}`).join(', ') + '.**\n\n';
md += '> SCRIPT ERROR = my automation broke before it could check the result. That is a problem in the test script, not the app, so it is listed for a re-run and not counted as a pass or a bug.\n\n';
md += '| ID | Title | Status | Actual result | Evidence |\n|---|---|---|---|---|\n';
for (const c of cases) {
  const [status, actual, shot] = results[c.id] || ['NOT RUN', '', null];
  md += `| ${c.id} | ${cell(c.title)} | **${status}** | ${cell(actual)} | ${shot ? `[${shot}](../evidence/${shot})` : '—'} |\n`;
}
const open = cases.filter((c) => !['PASS'].includes((results[c.id] || [''])[0]));
md += '\n## Not passing\n';
for (const c of open) {
  const [status, actual, shot] = results[c.id];
  md += `\n### ${c.id} — ${c.title} (${status})\n\n- **Expected:** ${c.expected}\n- **Actual:** ${actual}\n`;
  if (shot) md += `- **Evidence:** [evidence/${shot}](../evidence/${shot})\n`;
}
fs.writeFileSync(path.join(root, 'reports', 'execution-results.md'), md);

// ---- CSV execution sheet ----
const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
const header = ['ID', 'Area', 'Title', 'Type', 'Priority', 'Preconditions', 'Steps', 'Expected Result', 'Actual Result', 'Status', 'Evidence'];
const rows = cases.map((c) => {
  const [status, actual, shot] = results[c.id] || ['NOT RUN', '', null];
  return [c.id, c.area, c.title, c.type, c.priority, c.preconditions,
    c.steps.map((s, i) => `${i + 1}. ${s}`).join('\n'), c.expected, actual, status, shot ? `evidence/${shot}` : ''];
});
fs.writeFileSync(path.join(root, 'docs', 'execution-sheet.csv'),
  [header, ...rows].map((r) => r.map(esc).join(',')).join('\r\n') + '\r\n');

console.log('Wrote reports/execution-results.md and docs/execution-sheet.csv:', count);
