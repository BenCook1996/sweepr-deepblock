import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PREFERRED_ORDER = [
  'tier1-download-and-core.test.mjs',
  'tier1-fingerprints-and-pseo.test.mjs',
  'tier2-boundaries.test.mjs',
  'tier3-combinations.test.mjs',
  'tier4-scenarios.test.mjs'
];

const discovered = fs
  .readdirSync(__dirname)
  .filter((name) => name.endsWith('.test.mjs'))
  .sort((a, b) => {
    const ia = PREFERRED_ORDER.indexOf(a);
    const ib = PREFERRED_ORDER.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b);
  })
  .map((name) => path.join(__dirname, name));

if (discovered.length === 0) {
  console.error('[e2e-seo] No *.test.mjs files found in', __dirname);
  process.exit(1);
}

const extraArgs = process.argv.slice(2);
const hasConcurrencyFlag = extraArgs.some((a) => a.startsWith('--test-concurrency'));
const testArgs = [
  '--test',
  ...(hasConcurrencyFlag ? [] : ['--test-concurrency=1']),
  ...extraArgs,
  ...discovered
];

let runnerTempDataDir = null;
if (!process.env.DATA_DIR) {
  runnerTempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-e2e-seo-runner-'));
}

const env = {
  ...process.env,
  DISABLE_CMO_SCHEDULER: 'true',
  NODE_ENV: 'test',
  DATA_DIR: process.env.DATA_DIR || runnerTempDataDir
};
delete env.NODE_TEST_CONTEXT;

let res;
try {
  res = spawnSync(process.execPath, testArgs, {
    cwd: path.resolve(__dirname, '..', '..'),
    env,
    stdio: 'inherit',
    windowsHide: true
  });
} finally {
  if (runnerTempDataDir) {
    try {
      fs.rmSync(runnerTempDataDir, { recursive: true, force: true, maxRetries: 10, retryDelay: 150 });
    } catch {
      // ignore cleanup error
    }
  }
}

if (res?.error) {
  console.error('[e2e-seo] Runner spawn error:', res.error);
  process.exit(1);
}

process.exit(res?.status ?? 1);
