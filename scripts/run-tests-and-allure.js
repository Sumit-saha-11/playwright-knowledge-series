import { rmSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const openReport = args.includes('--open');
const playwrightArgs = args.filter((arg) => arg !== '--open');
const playwrightCli = 'node_modules/@playwright/test/cli.js';
const allureCli = 'node_modules/allure-commandline/bin/allure';

rmSync('reports/allure-results', { recursive: true, force: true });
rmSync('reports/allure-report', { recursive: true, force: true });

const testResult = spawnSync(
  process.execPath,
  [playwrightCli, 'test', ...playwrightArgs],
  { stdio: 'inherit', shell: false },
);

const generateResult = spawnSync(
  process.execPath,
  [allureCli, 'generate', 'reports/allure-results', '--clean', '--output', 'reports/allure-report'],
  { stdio: 'inherit', shell: false },
);

if (openReport && generateResult.status === 0) {
  for (const args of [
    [playwrightCli, 'show-report'],
    [allureCli, 'open', 'reports/allure-report'],
  ]) {
    const server = spawn(process.execPath, args, {
      detached: true,
      stdio: 'ignore',
      shell: false,
    });
    server.unref();
  }
}

process.exit(testResult.status ?? 1);
