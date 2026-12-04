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
  ['1', 'tier1-seo-master.test.mjs'],
  ['2', 'tier2-boundaries.test.mjs'],
  ['3', 'tier3-combinations.test.mjs'],
  ['4', 'tier4-scenarios.test.mjs']
]);

const DEFAULT_ORDER = [
  'self-test.test.mjs',
  'tier1-seo-master.test.mjs',
  'tier2-boundaries.test.mjs',
  'tier3-combinations.test.mjs',
  'tier4-scenarios.test.mjs'
];

const VALID_MODES = new Set(['all', 'disk', 'http', 'cdp', '4173']);

const argv = process.argv.slice(2);
let selfTestOnly = false;
let listOnly = false;
const selectedTiers = [];
const selectedModes = [];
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
      console.error('[e2e-seo-master] --tier= requires at least one tier (1, 2, 3, or 4).');
      process.exit(2);
    }
    for (const part of parts) {
      if (!['1', '2', '3', '4'].includes(part)) {
        console.error(`[e2e-seo-master] Invalid tier "${part}". Valid tiers: 1, 2, 3, 4.`);
        process.exit(2);
      }
      selectedTiers.push(part);
    }
  } else if (arg.startsWith('--mode=')) {
    const val = arg.slice('--mode='.length).trim().toLowerCase();
    const parts = val.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length === 0) {
      console.error('[e2e-seo-master] --mode= requires at least one mode (all, disk, http, cdp, 4173).');
      process.exit(2);
    }
    for (const part of parts) {
      if (!VALID_MODES.has(part)) {
        console.error(`[e2e-seo-master] Invalid mode "${part}". Valid modes: all, disk, http, cdp, 4173.`);
        process.exit(2);
      }
      selectedModes.push(part);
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
} else if (selectedModes.length > 0 && !selectedModes.includes('all')) {
  // When --mode is specified without --tier, run Tier 1-4 (skipping self-test unless requested)
  filesToRun = ['1', '2', '3', '4']
    .map((t) => TIER_FILES.get(t))
    .filter((f) => fs.existsSync(path.join(__dirname, f)));
} else {
  filesToRun = DEFAULT_ORDER.filter((f) => fs.existsSync(path.join(__dirname, f)));
}

if (listOnly) {
  console.log('[e2e-seo-master] Runnable test suites:');
  const entries = fs.readdirSync(__dirname);
  for (const f of DEFAULT_ORDER) {
    const exists = entries.includes(f);
    console.log(`  - ${f}${exists ? '' : ' (missing)'}`);
  }
  console.log('[e2e-seo-master] Flags: --self-test | --tier=1|2|3|4 | --mode=all|disk|http|cdp|4173 | --list');
  console.log(
    '[e2e-seo-master] Env: E2E_BASE_URL, E2E_LOCAL_PORT, AUDIT_DASHBOARD_URL, PRUNE_GATE_CLEARED=1, LIVE_PROD_CHECK=1'
  );
  process.exit(0);
}

const resolvedFiles = filesToRun.map((f) => path.join(__dirname, f));
for (const fp of resolvedFiles) {
  if (!fs.existsSync(fp)) {
    console.error(`[e2e-seo-master] Missing test file: ${fp}`);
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
  runnerTempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-e2e-seo-master-'));
}

const modesEnv =
  selectedModes.length > 0
    ? [...new Set(selectedModes)].join(',')
    : process.env.E2E_SEO_MASTER_MODES || 'all';

const childEnv = {
  ...process.env,
  NODE_ENV: 'test',
  DISABLE_CMO_SCHEDULER: 'true',
  DISABLE_CMO_AUTOPILOT: '1',
  ENABLE_IN_PROCESS_SEO_BUILDERS: 'false',
  SWEEPR_CRM_URL: 'http://127.0.0.1:1',
  DATA_DIR: process.env.DATA_DIR || runnerTempDataDir,
  E2E_SEO_MASTER_MODES: modesEnv
};
delete childEnv.NODE_TEST_CONTEXT;

let overallExit = 0;
try {
  for (const fp of resolvedFiles) {
    const rel = path.relative(ROOT, fp);
    console.log(`\n[e2e-seo-master] Running ${rel} (mode=${modesEnv}) ...`);
    const res = spawnSync(process.execPath, [...baseTestArgs, fp], {
      cwd: ROOT,
      env: childEnv,
      stdio: 'inherit',
      windowsHide: true
    });
    if (res.error) {
      console.error(`[e2e-seo-master] Failed to spawn ${rel}:`, res.error);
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
