import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function getStatus(result) {
  if (result.status === 'passed') return 'Passed';
  if (result.status === 'skipped') return 'Skipped';
  return 'Failed';
}

export default class CustomReporter {
  tests = new Map();

  onTestEnd(test, result) {
    this.tests.set(test.id, { title: test.title, status: getStatus(result) });
  }

  async onEnd() {
    const tests = [...this.tests.values()];
    const passed = tests.filter((test) => test.status === 'Passed').length;
    const failed = tests.filter((test) => test.status === 'Failed').length;
    const skipped = tests.filter((test) => test.status === 'Skipped').length;
    const rows = tests.map((test) => `
      <tr>
        <td>${escapeHtml(test.title)}</td>
        <td class="${test.status.toLowerCase()}">${test.status}</td>
      </tr>`).join('');
    const report = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Test Results</title>
  <style>
    body { font: 16px/1.5 Arial, sans-serif; margin: 2rem auto; max-width: 800px; padding: 0 1rem; color: #222; }
    h1 { margin-bottom: 1.25rem; }
    .summary { display: flex; gap: 1rem; margin-bottom: 1.5rem; }
    .summary div { padding: .75rem 1rem; border: 1px solid #ddd; border-radius: 6px; }
    .summary strong { display: block; font-size: 1.4rem; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: .7rem; border-bottom: 1px solid #ddd; text-align: left; }
    th { background: #f5f5f5; }
    .passed { color: #16803c; }
    .failed { color: #c62828; }
    .skipped { color: #666; }
  </style>
</head>
<body>
  <h1>Test Results</h1>
  <section class="summary">
    <div><strong>${tests.length}</strong>Total</div>
    <div><strong class="passed">${passed}</strong>Passed</div>
    <div><strong class="failed">${failed}</strong>Failed</div>
    <div><strong class="skipped">${skipped}</strong>Skipped</div>
  </section>
  <table>
    <thead><tr><th>Test</th><th>Result</th></tr></thead>
    <tbody>${rows || '<tr><td colspan="2">No tests ran.</td></tr>'}</tbody>
  </table>
</body>
</html>`;

    const reportPath = path.resolve(process.cwd(), 'reports', 'custom-report.html');
    await mkdir(path.dirname(reportPath), { recursive: true });
    await writeFile(reportPath, report, 'utf8');
  }
}
