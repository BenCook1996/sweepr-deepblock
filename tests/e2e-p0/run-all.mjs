import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..', '..');

const TIER_FILES = new Map([
  ['self-test', 'self-test.test.mjs'],
  ['1', 'tier1-p0-features.test.mjs'],
  ['2', 'tier2-boundaries.test.mjs'],
  ['3', 'tier3-combinations.test.mjs'],
  ['4', 'tier4-scenarios.test.mjs']
]);

const DEFAULT_ORDER = [
  'self-test.test.mjs',
  'tier1-p0-features.test.mjs',
  'tier2-boundaries.test.mjs',
  'tier3-combinations.test.mjs',
  'tier4-scenarios.test.mjs'
];

const argv = process.argv.slice(2);
let selfTestOnly = false;
let listOnly = false;
const selectedTiers = [];
const passthroughArgs = [];

for (const arg of argv) {
  if (arg === '--self-test') {
    selfTestOnly = true;
  } else if (arg === '--list' || arg === '--help') {
    listOnly = true;
  } else if (arg.startsWith('--tier=')) {
    const val = arg.slice('--tier='.length).trim();
    const parts = val.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length === 0) {
      console.error('[e2e-p0] --tier= requires at least one tier (1, 2, 3, or 4).');
      process.exit(2);
    }
    for (const part of parts) {
      if (!['1', '2', '3', '4'].includes(part)) {
        console.error(`[e2e-p0] Invalid tier "${part}". Valid tiers: 1, 2, 3, 4.`);
        process.exit(2);
      }
      selectedTiers.push(part);
    }
  } else {
    passthroughArgs.push(arg);
  }
}

let filesToRun;
if (selfTestOnly) {
  filesToRun = ['self-test.test.mjs'];
} else if (selectedTiers.length > 0) {
  const uniqueTiers = [...new Set(selectedTiers)];
  filesToRun = uniqueTiers.map((t) => TIER_FILES.get(t));
} else {
  filesToRun = DEFAULT_ORDER.filter((f) => fs.existsSync(path.join(__dirname, f)));
}

if (listOnly) {
  console.log('[e2e-p0] Runnable test suites:');
  for (const f of DEFAULT_ORDER) {
    const exists = fs.existsSync(path.join(__dirname, f));
    console.log(`  - ${f}${exists ? '' : ' (missing)'}`);
  }
  console.log('[e2e-p0] Flags: --self-test | --tier=1|2|3|4 | --list');
  process.exit(0);
}

const resolvedFiles = filesToRun.map((f) => path.join(__dirname, f));
for (const fp of resolvedFiles) {
  if (!fs.existsSync(fp)) {
    console.error(`[e2e-p0] Missing test file: ${fp}`);
    process.exit(1);
  }
}

const hasConcurrencyFlag = passthroughArgs.some((a) => a.startsWith('--test-concurrency'));
const baseTestArgs = [
  '--test',
  ...(hasConcurrencyFlag ? [] : ['--test-concurrency=1']),
  ...passthroughArgs
];

let runnerTempDataDir = null;
if (!process.env.DATA_DIR) {
  runnerTempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-e2e-p0-runner-'));
}

const childEnv = {
  ...process.env,
  DISABLE_CMO_SCHEDULER: 'true',
  NODE_ENV: 'test',
  DATA_DIR: process.env.DATA_DIR || runnerTempDataDir
};
delete childEnv.NODE_TEST_CONTEXT;

let overallExit = 0;
try {
  for (const fp of resolvedFiles) {
    const rel = path.relative(ROOT, fp);
    console.log(`\n[e2e-p0] Running ${rel} ...`);
    const res = spawnSync(process.execPath, [...baseTestArgs, fp], {
      cwd: ROOT,
      env: childEnv,
      stdio: 'inherit',
      windowsHide: true
    });
    if (res.error) {
      console.error(`[e2e-p0] Failed to spawn ${rel}:`, res.error);
      overallExit = 1;
    } else if ((res.status ?? 1) !== 0) {
      overallExit = res.status ?? 1;
    }
  }
} finally {
  if (runnerTempDataDir) {
    try {
      fs.rmSync(runnerTempDataDir, { recursive: true, force: true });
    } catch {
      // ignore cleanup error
    }
  }
}

process.exit(overallExit);
