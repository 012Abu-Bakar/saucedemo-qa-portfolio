// npm test -> runs the Playwright suite, then ALWAYS builds the markdown report
// (even when some tests fail — failures are exactly what we want in the report).
const { spawnSync } = require('child_process');
const fs = require('fs');

fs.mkdirSync('evidence', { recursive: true });
const run = (cmd, args) => spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' });

const tests = run('npx', ['playwright', 'test', ...process.argv.slice(2)]);
run('node', ['scripts/build-report.js']);
process.exit(tests.status ?? 1);
