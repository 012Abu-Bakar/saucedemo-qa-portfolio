// Turns tests/cases.js into docs/test-cases.md (readable) and docs/test-cases.csv (Excel / Jira import).
// Run: npm run docs
const fs = require('fs');
const path = require('path');
const cases = require('../tests/cases');

const docsDir = path.join(__dirname, '..', 'docs');
fs.mkdirSync(docsDir, { recursive: true });

// ---- Markdown ----
const areas = [...new Set(cases.map((c) => c.area))];
let md = '# Test Cases — SauceDemo\n\n';
md += `${cases.length} test cases. Priority: P1 = must work, P2 = important, P3 = nice to have.\n`;
md += 'Actual results and pass/fail are in `reports/execution-results.md` after a run.\n\n';
md += '## Summary\n\n| ID | Area | Title | Type | Priority |\n|---|---|---|---|---|\n';
for (const c of cases) md += `| ${c.id} | ${c.area} | ${c.title} | ${c.type} | ${c.priority} |\n`;

for (const area of areas) {
  md += `\n## ${area}\n`;
  for (const c of cases.filter((x) => x.area === area)) {
    md += `\n### ${c.id} — ${c.title}\n\n`;
    md += `**Type:** ${c.type} · **Priority:** ${c.priority}  \n`;
    md += `**Preconditions:** ${c.preconditions}\n\n`;
    md += '**Steps:**\n' + c.steps.map((s, i) => `${i + 1}. ${s}`).join('\n') + '\n\n';
    md += `**Expected result:** ${c.expected}\n`;
  }
}
fs.writeFileSync(path.join(docsDir, 'test-cases.md'), md);

// ---- CSV ----
const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
const header = ['ID', 'Area', 'Title', 'Type', 'Priority', 'Preconditions', 'Steps', 'Expected Result', 'Actual Result', 'Status'];
const rows = cases.map((c) => [
  c.id, c.area, c.title, c.type, c.priority, c.preconditions,
  c.steps.map((s, i) => `${i + 1}. ${s}`).join('\n'), c.expected, '', '',
]);
fs.writeFileSync(
  path.join(docsDir, 'test-cases.csv'),
  [header, ...rows].map((r) => r.map(esc).join(',')).join('\r\n') + '\r\n'
);

console.log(`Wrote ${cases.length} cases to docs/test-cases.md and docs/test-cases.csv`);
