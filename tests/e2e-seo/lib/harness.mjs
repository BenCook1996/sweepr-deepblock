import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import net from 'node:net';
import crypto from 'node:crypto';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const REPO_ROOT = path.resolve(__dirname, '..', '..', '..');
export const WEBSITE_DIR = path.join(REPO_ROOT, 'website');
export const SCRIPTS_DIR = path.join(REPO_ROOT, 'scripts');
export const EXTENSION_DIR = path.join(REPO_ROOT, 'extension');
export const DIST_DIR = path.join(REPO_ROOT, 'dist');
export const WORKFLOWS_DIR = path.join(REPO_ROOT, '.github', 'workflows');
export const DATA_DIR_DEFAULT = path.join(REPO_ROOT, 'data');
export const CANONICAL_ORIGIN = 'https://sweeprdeepblock.com';

export const BOT_USER_AGENTS = {
  googlebotSmartphone:
    'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.6778.108 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  googlebotDesktop:
    'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  googleInspectionTool:
    'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Google-InspectionTool/1.0;)',
  bingbot:
    'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',
  applebot:
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)',
  gptbot:
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.2; +https://openai.com/gptbot',
  oaiSearchBot:
    'OAI-SearchBot/1.0; +https://openai.com/searchbot',
  claudebot:
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)',
  perplexitybot:
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)',
  lighthouse:
    'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36 Chrome-Lighthouse',
  pagespeed:
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 PageSpeed'
};

export const HUMAN_USER_AGENTS = {
  desktopChrome:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  desktopFirefox:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0',
  desktopEdge:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0',
  desktopOpera:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 OPR/116.0.0.0',
  desktopBrave:
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  androidChrome:
    'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
  androidFirefox:
    'Mozilla/5.0 (Android 14; Mobile; rv:133.0) Gecko/133.0 Firefox/133.0',
  iosSafari:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  ipadSafari:
    'Mozilla/5.0 (iPad; CPU OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'
};

export const NON_INDEXABLE_PAGES = [
  'order.html',
  'login.html',
  'logos.html',
  'mockups.html',
  'popup-mockups.html',
  'redesign-prototype.html',
  'extension-ux-prototype.html',
  'store-creatives.html',
  'welcome-concepts.html',
  'ios-app.html',
  'sweepr-vpn-concepts.html',
  'sweepr-vpn-mobile-redesign.html',
  'icon-animations-mockup.html',
  'ergonomic-mockup-1.html',
  'ergonomic-mockup-2.html',
  'ergonomic-mockup-3.html',
  'ergonomic-mockup-4.html',
  'ergonomic-mockup-5.html',
  'memorisely-ui-audit.html'
];

export const NON_INDEXABLE_PAGES_SET = new Set(NON_INDEXABLE_PAGES);

export const SECRET_SCRUB_KEYS = [
  'GOOGLE_SERVICE_ACCOUNT_JSON',
  'GSC_SERVICE_ACCOUNT_JSON',
  'GOOGLE_APPLICATION_CREDENTIALS_JSON',
  'GOOGLE_APPLICATION_CREDENTIALS',
  'GCP_SERVICE_ACCOUNT_JSON',
  'GCP_PROJECT',
  'GSC_SITE_URL',
  'GA4_PROPERTY_ID',
  'SWEEPR_RAILWAY_CRM',
  'SWEEPR_CRM_URL',
  'SWEEPR_CRM_BASE',
  'SWEEPR_CRM_API_KEY',
  'CRM_ADMIN_USER',
  'CRM_ADMIN_PASSWORD',
  'ADMIN_API_KEY',
  'STRIPE_SECRET_KEY',
  'STRIPE_WEBHOOK_SECRET',
  'STRIPE_PUBLISHABLE_KEY',
  'STRIPE_PRODUCT_MAIN',
  'STRIPE_PRODUCT_RAM_TAMER',
  'STRIPE_PRICE_ANNUAL',
  'STRIPE_PRICE_SIX_MONTH',
  'STRIPE_PRICE_MONTHLY',
  'STRIPE_COUPON',
  'DEEPBLOCK_STRIPE_SECRET_KEY',
  'DEEPBLOCK_STRIPE_WEBHOOK_SECRET',
  'DEEPBLOCK_STRIPE_PUBLISHABLE_KEY',
  'DATAFORSEO_LOGIN',
  'DATAFORSEO_PASSWORD',
  'DATAFORSEO_API_KEY',
  'OWNER_EMAIL',
  'OWNER_LICENSE_KEY',
  'FOUNDER_EMAIL',
  'FOUNDER_LICENSE_KEY',
  'OPENAI_CONVERSIONS_API_KEY',
  'OPENAI_CONVERSIONS_ENDPOINT',
  'OPENAI_PIXEL_ID',
  'META_PIXEL_ID',
  'MICROSOFT_UET_TAG_ID',
  'REDDIT_PIXEL_ID',
  'ALLOW_DEV_MOCK_CHECKOUT',
  'SESSION_SECRET',
  'RAILWAY_ENVIRONMENT',
  'RAILWAY_PROJECT_ID',
  'RENDER',
  'TRUST_PROXY',
  'TRUST_CLOUDFLARE'
];

const SECRET_SCRUB_PREFIX_RE =
  /^(GOOGLE_|GCP_|GSC_|GA4_|CRM_|SWEEPR_CRM|SWEEPR_RAILWAY|STRIPE_|DEEPBLOCK_STRIPE_|ADMIN_|DATAFORSEO|OWNER_|FOUNDER_|OPENAI_CONVERSIONS|OPENAI_PIXEL|META_PIXEL|MICROSOFT_UET|REDDIT_PIXEL|RAILWAY_|TRUST_)/i;

export const SECRET_LEAK_PATTERNS = [
  { name: 'gcp_api_key', regex: /AIza[0-9A-Za-z\-_]{35}/g },
  { name: 'google_oauth_token', regex: /ya29\.[0-9A-Za-z\-_]+/g },
  { name: 'private_key_pem', regex: /-----BEGIN (?:RSA )?PRIVATE KEY-----/g },
  { name: 'service_account_email', regex: /[a-z0-9-]+@[a-z0-9-]+\.iam\.gserviceaccount\.com/gi },
  { name: 'stripe_secret_key', regex: /\b[sr]k_(?:live|test)_[0-9A-Za-z]{16,}\b/g },
  { name: 'stripe_webhook_secret', regex: /\bwhsec_[0-9A-Za-z]{16,}\b/g }
];

// ============================================================================
// Temp Resource Registry & Cross-Process FIFO Sandbox Lock
// ============================================================================

const SANDBOX_LOCK_PATH = path.join(os.tmpdir(), 'sweepr-e2e-seo-sandbox.lock');
const WAIT_TICKET_PREFIX = 'sweepr-e2e-seo-wait-';
const STALE_LOCK_MS = 15 * 60 * 1000;
const CORRUPT_LOCK_GRACE_MS = 5000;

const activeChildProcesses = new Set();
const activeTempDirs = new Set();
const registeredCleanups = new Set();
let activeWaitTicketPath = null;
let heldLockToken = null;
let heldLockDepth = 0;
let cleanupHandlersInstalled = false;

export function registerTempResourceCleanup(cleanupFn) {
  if (typeof cleanupFn === 'function') {
    installProcessExitCleanup();
    registeredCleanups.add(cleanupFn);
  }
}

export function unregisterTempResourceCleanup(cleanupFn) {
  registeredCleanups.delete(cleanupFn);
}

function killPidTreeSync(pid) {
  if (!pid || !Number.isFinite(pid)) return;
  try {
    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], {
        stdio: 'ignore',
        windowsHide: true
      });
    } else {
      process.kill(pid, 'SIGKILL');
    }
  } catch {
    // ignore
  }
}

function tryWindowsShellRemoveDir(dirPath) {
  if (process.platform !== 'win32' || !dirPath || !fs.existsSync(dirPath)) return;
  try {
    execFileSync(
      'cmd.exe',
      ['/d', '/s', '/c', `attrib -r -s -h "${dirPath}\\*.*" /s /d >nul 2>&1 & rmdir /s /q "${dirPath}"`],
      { stdio: 'ignore', timeout: 15000, windowsHide: true }
    );
  } catch {}
  if (fs.existsSync(dirPath)) {
    const escaped = dirPath.replace(/'/g, "''");
    try {
      execFileSync(
        'powershell.exe',
        [
          '-NoProfile',
          '-NonInteractive',
          '-Command',
          `Remove-Item -LiteralPath '${escaped}' -Recurse -Force -ErrorAction SilentlyContinue`
        ],
        { stdio: 'ignore', timeout: 15000, windowsHide: true }
      );
    } catch {}
  }
}

function pruneUnlockedEntries(dirPath) {
  try {
    if (!fs.existsSync(dirPath)) return;
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name);
      try {
        if (entry.isDirectory()) {
          pruneUnlockedEntries(fullPath);
          fs.rmdirSync(fullPath);
        } else {
          try {
            fs.chmodSync(fullPath, 0o666);
          } catch {}
          fs.rmSync(fullPath, { force: true });
        }
      } catch {}
    }
    try {
      fs.rmdirSync(dirPath);
    } catch {}
  } catch {}
}

function removeDirWithRetriesSync(dirPath) {
  if (!dirPath) return true;
  try {
    if (!fs.existsSync(dirPath)) return true;
    fs.rmSync(dirPath, { recursive: true, force: true, maxRetries: 10, retryDelay: 150 });
  } catch {
    // ignore on exit
  }
  if (process.platform === 'win32' && fs.existsSync(dirPath)) {
    pruneUnlockedEntries(dirPath);
    tryWindowsShellRemoveDir(dirPath);
  }
  return !fs.existsSync(dirPath);
}

async function removeDirWithRetriesAsync(dirPath, attempts = 80, delayMs = 300) {
  if (!dirPath) return true;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      if (!fs.existsSync(dirPath)) return true;
      fs.rmSync(dirPath, { recursive: true, force: true });
      if (!fs.existsSync(dirPath)) return true;
    } catch (err) {
      if (process.platform === 'win32' && (err?.code === 'EPERM' || err?.code === 'EBUSY' || attempt >= 1)) {
        pruneUnlockedEntries(dirPath);
        if (!fs.existsSync(dirPath)) return true;
        if (attempt === 1 || attempt === 3 || attempt === 7 || attempt === 15 || attempt === 30 || attempt === attempts - 1) {
          tryWindowsShellRemoveDir(dirPath);
          if (!fs.existsSync(dirPath)) return true;
        }
      }
    }
    if (attempt < attempts - 1) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  try {
    if (fs.existsSync(dirPath)) {
      fs.rmSync(dirPath, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    }
  } catch {
    // best-effort
  }
  if (process.platform === 'win32' && fs.existsSync(dirPath)) {
    await new Promise((r) => setTimeout(r, 400));
    pruneUnlockedEntries(dirPath);
    tryWindowsShellRemoveDir(dirPath);
  }
  return !fs.existsSync(dirPath);
}

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err && err.code === 'EPERM';
  }
}

function inspectLockFile(filePath) {
  try {
    const stat = fs.statSync(filePath);
    const raw = fs.readFileSync(filePath, 'utf8').trim();
    if (!raw) {
      return {
        exists: true,
        valid: false,
        ageMs: Date.now() - stat.mtimeMs,
        pid: null,
        token: null
      };
    }
    const parsed = JSON.parse(raw);
    const createdAt = Number(parsed?.createdAt || stat.mtimeMs);
    const pid = Number(parsed?.pid);
    const token = typeof parsed?.token === 'string' ? parsed.token : null;
    return {
      exists: true,
      valid: Number.isInteger(pid) && pid > 0 && Boolean(token),
      ageMs: Math.max(0, Date.now() - createdAt),
      pid,
      token
    };
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      return { exists: false, valid: false, ageMs: 0, pid: null, token: null };
    }
    return { exists: true, valid: false, ageMs: CORRUPT_LOCK_GRACE_MS + 1, pid: null, token: null };
  }
}

function isLockStale(info) {
  if (!info.exists) return false;
  if (!info.valid) {
    return info.ageMs > CORRUPT_LOCK_GRACE_MS;
  }
  if (info.ageMs > STALE_LOCK_MS) return true;
  if (!isPidAlive(info.pid)) return true;
  return false;
}

function sleepSync(ms) {
  const buf = new Int32Array(new SharedArrayBuffer(4));
  Atomics.wait(buf, 0, 0, Math.max(1, ms));
}

function tryBreakStaleLockSync(filePath) {
  const first = inspectLockFile(filePath);
  if (!isLockStale(first)) return false;
  sleepSync(25);
  const second = inspectLockFile(filePath);
  if (!second.exists || !isLockStale(second)) return false;
  if (first.token && second.token && first.token !== second.token) return false;
  try {
    fs.unlinkSync(filePath);
    return true;
  } catch {
    return false;
  }
}

async function tryBreakStaleLockAsync(filePath) {
  const first = inspectLockFile(filePath);
  if (!isLockStale(first)) return false;
  await new Promise((r) => setTimeout(r, 25));
  const second = inspectLockFile(filePath);
  if (!second.exists || !isLockStale(second)) return false;
  if (first.token && second.token && first.token !== second.token) return false;
  try {
    fs.unlinkSync(filePath);
    return true;
  } catch {
    return false;
  }
}

function createWaitTicketSync() {
  const ts = String(Date.now()).padStart(13, '0');
  const pidStr = String(process.pid).padStart(8, '0');
  const token = crypto.randomBytes(6).toString('hex');
  const ticketName = `${WAIT_TICKET_PREFIX}${ts}-${pidStr}-${token}.lock`;
  const ticketPath = path.join(os.tmpdir(), ticketName);
  const payload = JSON.stringify({ pid: process.pid, createdAt: Date.now(), token });
  fs.writeFileSync(ticketPath, payload, { flag: 'wx', encoding: 'utf8' });
  activeWaitTicketPath = ticketPath;
  return { ticketName, ticketPath };
}

function removeWaitTicketSync(ticketPath) {
  if (!ticketPath) return;
  try {
    fs.unlinkSync(ticketPath);
  } catch {
    // ignore
  }
  if (activeWaitTicketPath === ticketPath) {
    activeWaitTicketPath = null;
  }
}

function pruneStaleWaitTickets(myTicketName, syncMode = false) {
  const tmpDir = os.tmpdir();
  let entries = [];
  try {
    entries = fs.readdirSync(tmpDir);
  } catch {
    return [];
  }
  const active = [];
  for (const name of entries) {
    if (!name.startsWith(WAIT_TICKET_PREFIX) || !name.endsWith('.lock')) continue;
    const full = path.join(tmpDir, name);
    if (name === myTicketName) {
      active.push(name);
      continue;
    }
    const info = inspectLockFile(full);
    if (isLockStale(info)) {
      if (syncMode) {
        tryBreakStaleLockSync(full);
      }
      continue;
    }
    if (info.exists) {
      active.push(name);
    }
  }
  active.sort();
  return active;
}

function isFirstInWaitQueue(myTicketName, syncMode = false) {
  const queue = pruneStaleWaitTickets(myTicketName, syncMode);
  return queue.length === 0 || queue[0] === myTicketName;
}

function tryAcquireLockFileOnce() {
  const token = crypto.randomBytes(8).toString('hex');
  const payload = JSON.stringify({ pid: process.pid, createdAt: Date.now(), token });
  try {
    fs.writeFileSync(SANDBOX_LOCK_PATH, payload, { flag: 'wx', encoding: 'utf8' });
    heldLockToken = token;
    heldLockDepth = 1;
    return true;
  } catch (err) {
    if (err && err.code === 'EEXIST') return false;
    throw err;
  }
}

export function releaseSandboxLockSync() {
  if (heldLockDepth > 1) {
    heldLockDepth -= 1;
    return;
  }
  const token = heldLockToken;
  heldLockDepth = 0;
  heldLockToken = null;
  if (!token) return;
  try {
    const info = inspectLockFile(SANDBOX_LOCK_PATH);
    if (info.exists && info.token === token) {
      fs.unlinkSync(SANDBOX_LOCK_PATH);
    }
  } catch {
    // ignore
  }
}

export async function acquireSandboxLockAsync(timeoutMs = 300000) {
  installProcessExitCleanup();
  if (heldLockDepth > 0 && heldLockToken) {
    heldLockDepth += 1;
    return () => releaseSandboxLockSync();
  }
  const { ticketName, ticketPath } = createWaitTicketSync();
  const deadline = Date.now() + timeoutMs;
  try {
    while (Date.now() < deadline) {
      if (isFirstInWaitQueue(ticketName, false) && tryAcquireLockFileOnce()) {
        removeWaitTicketSync(ticketPath);
        return () => releaseSandboxLockSync();
      }
      await tryBreakStaleLockAsync(SANDBOX_LOCK_PATH);
      // Clean stale tickets asynchronously too
      for (const name of fs.readdirSync(os.tmpdir())) {
        if (name.startsWith(WAIT_TICKET_PREFIX) && name.endsWith('.lock') && name !== ticketName) {
          await tryBreakStaleLockAsync(path.join(os.tmpdir(), name));
        }
      }
      await new Promise((r) => setTimeout(r, 80));
    }
    throw new Error(`Timed out after ${timeoutMs}ms waiting for sandbox lock ${SANDBOX_LOCK_PATH}`);
  } catch (err) {
    removeWaitTicketSync(ticketPath);
    throw err;
  }
}

export function acquireSandboxLockSync(timeoutMs = 300000) {
  installProcessExitCleanup();
  if (heldLockDepth > 0 && heldLockToken) {
    heldLockDepth += 1;
    return () => releaseSandboxLockSync();
  }
  const { ticketName, ticketPath } = createWaitTicketSync();
  const deadline = Date.now() + timeoutMs;
  try {
    while (Date.now() < deadline) {
      if (isFirstInWaitQueue(ticketName, true) && tryAcquireLockFileOnce()) {
        removeWaitTicketSync(ticketPath);
        return () => releaseSandboxLockSync();
      }
      tryBreakStaleLockSync(SANDBOX_LOCK_PATH);
      sleepSync(80);
    }
    throw new Error(`Timed out after ${timeoutMs}ms waiting for sandbox lock ${SANDBOX_LOCK_PATH}`);
  } catch (err) {
    removeWaitTicketSync(ticketPath);
    throw err;
  }
}

function cleanupAllOnExit() {
  for (const fn of [...registeredCleanups]) {
    try {
      fn();
    } catch {
      // ignore
    }
  }
  registeredCleanups.clear();

  for (const child of [...activeChildProcesses]) {
    try {
      if (child.pid) killPidTreeSync(child.pid);
    } catch {
      // ignore
    }
  }
  activeChildProcesses.clear();

  for (const dir of [...activeTempDirs]) {
    removeDirWithRetriesSync(dir);
  }
  activeTempDirs.clear();

  if (activeWaitTicketPath) {
    removeWaitTicketSync(activeWaitTicketPath);
  }
  heldLockDepth = heldLockDepth > 0 ? 1 : 0;
  releaseSandboxLockSync();
}

function installProcessExitCleanup() {
  if (cleanupHandlersInstalled) return;
  cleanupHandlersInstalled = true;
  process.once('exit', cleanupAllOnExit);
  for (const sig of ['SIGINT', 'SIGTERM']) {
    process.once(sig, () => {
      cleanupAllOnExit();
      process.exit(1);
    });
  }
}

// ============================================================================
// Env Scrubbing & Isolated Server Lifecycle
// ============================================================================

export function buildScrubbedEnv(extraOverrides = {}) {
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (SECRET_SCRUB_PREFIX_RE.test(key)) {
      env[key] = '';
    }
  }
  for (const key of SECRET_SCRUB_KEYS) {
    env[key] = '';
  }
  return { ...env, ...extraOverrides };
}

export async function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close((closeErr) => {
        if (closeErr) reject(closeErr);
        else resolve(port);
      });
    });
  });
}

export async function startIsolatedServer(opts = {}) {
  installProcessExitCleanup();
  const cwd = opts.cwd || REPO_ROOT;
  const timeoutMs = opts.timeoutMs || 45000;
  const port = opts.port || (await getFreePort());
  const baseUrl = `http://127.0.0.1:${port}`;
  const tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-e2e-seo-data-'));
  activeTempDirs.add(tempDataDir);

  const env = buildScrubbedEnv({
    PORT: String(port),
    PUBLIC_URL: baseUrl,
    SESSION_SECRET: crypto.randomBytes(32).toString('hex'),
    ENABLE_IN_PROCESS_SEO_BUILDERS: 'false',
    SWEEPR_CRM_URL: 'http://127.0.0.1:1',
    ...(opts.envOverrides || {}),
    NODE_ENV: 'test',
    DATA_DIR: tempDataDir,
    DISABLE_CMO_AUTOPILOT: '1',
    DISABLE_CMO_SCHEDULER: 'true'
  });

  const bootScript =
    "const s = require('./server.js'); " +
    "const port = Number(process.env.PORT); " +
    "s.listen(port, '127.0.0.1', () => console.log('E2E_SERVER_READY'));";

  const child = spawn(process.execPath, ['-e', bootScript], {
    cwd,
    env,
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true
  });
  activeChildProcesses.add(child);

  let stdout = '';
  let stderr = '';
  child.stdout?.on('data', (chunk) => {
    stdout += chunk.toString('utf8');
  });
  child.stderr?.on('data', (chunk) => {
    stderr += chunk.toString('utf8');
  });

  let exitedEarly = false;
  let exitCode = null;
  child.once('exit', (code) => {
    exitedEarly = true;
    exitCode = code;
    activeChildProcesses.delete(child);
  });

  const handle = {
    child,
    port,
    baseUrl,
    tempDataDir,
    cwd,
    getLogs: () => ({ stdout, stderr })
  };

  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (exitedEarly) {
      await stopIsolatedServer(handle);
      throw new Error(
        `Isolated server exited early with code ${exitCode} before becoming healthy.\nSTDOUT:\n${stdout}\nSTDERR:\n${stderr}`
      );
    }
    try {
      const res = await fetch(`${baseUrl}/api/healthz`, {
        headers: { Connection: 'close' },
        signal: AbortSignal.timeout(1500)
      });
      if (res.status === 200) {
        const json = await res.json().catch(() => null);
        if (json && json.ok === true) {
          return handle;
        }
      }
    } catch {
      // keep polling
    }
    await new Promise((r) => setTimeout(r, 120));
  }

  await stopIsolatedServer(handle);
  throw new Error(
    `Isolated server failed healthcheck on ${baseUrl} within ${timeoutMs}ms.\nSTDOUT:\n${stdout}\nSTDERR:\n${stderr}`
  );
}

export async function stopIsolatedServer(handle) {
  if (!handle) return;
  const { child, tempDataDir } = handle;
  if (child) {
    activeChildProcesses.delete(child);
    if (child.exitCode === null && !child.killed) {
      const exited = new Promise((resolve) => child.once('exit', resolve));
      if (child.pid) killPidTreeSync(child.pid);
      await Promise.race([exited, new Promise((r) => setTimeout(r, 3000))]);
    }
  }
  if (tempDataDir) {
    const removed = await removeDirWithRetriesAsync(tempDataDir);
    if (removed) {
      activeTempDirs.delete(tempDataDir);
    }
  }
}

// ============================================================================
// HTTP Client & Redirect Inspector
// ============================================================================

export async function httpRequest(baseUrl, pathOrUrl, opts = {}) {
  const {
    method = 'GET',
    headers = {},
    body = undefined,
    timeoutMs = 15000,
    closeConnection = true,
    retries = 1
  } = opts;

  const targetUrl = /^https?:\/\//i.test(pathOrUrl)
    ? pathOrUrl
    : new URL(pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`, baseUrl).toString();

  const reqHeaders = {
    ...(closeConnection ? { Connection: 'close' } : {}),
    ...headers
  };

  let lastErr = null;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const res = await fetch(targetUrl, {
        method,
        headers: reqHeaders,
        body,
        redirect: 'manual',
        signal: AbortSignal.timeout(timeoutMs)
      });
      const hdrObj = {};
      res.headers.forEach((value, key) => {
        hdrObj[key.toLowerCase()] = value;
      });
      const arrayBuf = await res.arrayBuffer();
      const bodyBuffer = Buffer.from(arrayBuf);
      const bodyText = bodyBuffer.toString('utf8');
      return {
        status: res.status,
        headers: hdrObj,
        contentType: hdrObj['content-type'] || '',
        vary: hdrObj['vary'] || '',
        location: hdrObj['location'] || '',
        link: hdrObj['link'] || '',
        xRobotsTag: hdrObj['x-robots-tag'] || '',
        bodyBuffer,
        bodyText
      };
    } catch (err) {
      lastErr = err;
      const msg = String(err?.cause?.code || err?.code || err?.message || '');
      const transient = /ECONNRESET|ECONNREFUSED|EPIPE|fetch failed|UND_ERR_SOCKET/i.test(msg);
      if (attempt < retries && transient) {
        await new Promise((r) => setTimeout(r, 75));
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

export async function followRedirects(baseUrl, pathOrUrl, opts = {}) {
  const {
    method = 'GET',
    headers = {},
    maxHops = 5,
    mapCanonicalOrigin = true,
    timeoutMs = 15000
  } = opts;

  const baseParsed = new URL(baseUrl);
  let currentUrl = /^https?:\/\//i.test(pathOrUrl)
    ? pathOrUrl
    : new URL(pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`, baseUrl).toString();
  let currentMethod = method;
  const hops = [];
  let maxHopsExceeded = false;
  let externalLocation = null;

  for (let i = 0; i <= maxHops; i += 1) {
    const res = await httpRequest(baseUrl, currentUrl, {
      method: currentMethod,
      headers,
      timeoutMs
    });

    if (res.status >= 300 && res.status < 400 && res.location) {
      hops.push({
        url: currentUrl,
        status: res.status,
        location: res.location,
        headers: res.headers
      });
      if (hops.length > maxHops) {
        maxHopsExceeded = true;
        return {
          hops,
          finalStatus: res.status,
          finalUrl: currentUrl,
          finalHeaders: res.headers,
          finalBody: res.bodyText,
          finalBuffer: res.bodyBuffer,
          maxHopsExceeded,
          externalLocation
        };
      }

      const resolved = new URL(res.location, currentUrl);
      const isCanonical =
        mapCanonicalOrigin &&
        (resolved.origin === CANONICAL_ORIGIN || resolved.hostname === 'www.sweeprdeepblock.com');
      const isLocalSameHost = resolved.origin === baseParsed.origin;

      if (!isCanonical && !isLocalSameHost) {
        externalLocation = resolved.toString();
        return {
          hops,
          finalStatus: res.status,
          finalUrl: currentUrl,
          finalHeaders: res.headers,
          finalBody: res.bodyText,
          finalBuffer: res.bodyBuffer,
          maxHopsExceeded,
          externalLocation
        };
      }

      currentUrl = `${baseParsed.origin}${resolved.pathname}${resolved.search}`;
      if (res.status === 303 && currentMethod === 'POST') {
        currentMethod = 'GET';
      }
      continue;
    }

    return {
      hops,
      finalStatus: res.status,
      finalUrl: currentUrl,
      finalHeaders: res.headers,
      finalBody: res.bodyText,
      finalBuffer: res.bodyBuffer,
      maxHopsExceeded,
      externalLocation
    };
  }

  return {
    hops,
    finalStatus: hops[hops.length - 1]?.status || 0,
    finalUrl: currentUrl,
    finalHeaders: hops[hops.length - 1]?.headers || {},
    finalBody: '',
    finalBuffer: Buffer.alloc(0),
    maxHopsExceeded: true,
    externalLocation
  };
}

// ============================================================================
// Site, Sitemap, Robots & Disavow Helpers
// ============================================================================

export function relPathToUrlPath(relPath) {
  const norm = String(relPath || '').replace(/\\/g, '/').replace(/^\/+/, '');
  if (norm === 'index.html') return '/';
  if (norm.endsWith('/index.html')) {
    return '/' + norm.slice(0, -'/index.html'.length);
  }
  return '/' + norm.replace(/\.html$/i, '');
}

export function listWebsiteHtmlFiles(rootDir = WEBSITE_DIR) {
  const out = [];
  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.name.endsWith('.html')) {
        out.push(path.relative(rootDir, full).replace(/\\/g, '/'));
      }
    }
  }
  walk(rootDir);
  out.sort();
  return out;
}

export function isNonIndexableUtilityFile(relPath) {
  const base = path.posix.basename(String(relPath || '').replace(/\\/g, '/')).toLowerCase();
  return NON_INDEXABLE_PAGES_SET.has(base);
}

export function extractMetaRobots(html) {
  const m = String(html || '').match(
    /<meta\s+[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']|<meta\s+[^>]*content=["']([^"']*)["'][^>]*name=["']robots["']/i
  );
  return (m ? (m[1] ?? m[2] ?? '') : '').trim().toLowerCase();
}

export function isIndexableHtml(html, relPath = '') {
  if (relPath && isNonIndexableUtilityFile(relPath)) return false;
  const robots = extractMetaRobots(html);
  if (/\bnoindex\b/i.test(robots)) return false;
  return true;
}

export function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

export function parseSitemapXmlContent(xml) {
  const raw = String(xml || '');
  const sitemaps = [];
  for (const m of raw.matchAll(/<sitemap\b[^>]*>([\s\S]*?)<\/sitemap>/gi)) {
    const block = m[1];
    const loc = decodeXmlEntities((block.match(/<loc>([\s\S]*?)<\/loc>/i)?.[1] || '').trim());
    const lastmod = (block.match(/<lastmod>([\s\S]*?)<\/lastmod>/i)?.[1] || '').trim();
    if (loc) sitemaps.push({ loc, lastmod });
  }

  const urls = [];
  const locs = [];
  for (const m of raw.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi)) {
    const block = m[1];
    const loc = decodeXmlEntities((block.match(/<loc>([\s\S]*?)<\/loc>/i)?.[1] || '').trim());
    const lastmod = (block.match(/<lastmod>([\s\S]*?)<\/lastmod>/i)?.[1] || '').trim();
    const alternates = [];
    for (const alt of block.matchAll(/<xhtml:link\b([^>]*)\/?>/gi)) {
      const attrs = alt[1];
      const hreflang = (attrs.match(/\bhreflang=["']([^"']+)["']/i)?.[1] || '').trim();
      const href = decodeXmlEntities((attrs.match(/\bhref=["']([^"']+)["']/i)?.[1] || '').trim());
      if (hreflang && href) alternates.push({ hreflang, href });
    }
    if (loc) {
      urls.push({ loc, lastmod, alternates });
      locs.push(loc);
    }
  }

  return {
    isSitemapIndex: /<sitemapindex\b/i.test(raw),
    isUrlSet: /<urlset\b/i.test(raw),
    sitemaps,
    urls,
    locs
  };
}

export function parseSitemapXml(xmlPath) {
  const xml = fs.readFileSync(xmlPath, 'utf8');
  return parseSitemapXmlContent(xml);
}

export function parseRobotsTxtContent(text) {
  const groups = new Map();
  const sitemaps = [];
  let currentAgents = [];
  let seenRuleInBlock = false;

  const lines = String(text || '').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line) {
      if (seenRuleInBlock) {
        currentAgents = [];
        seenRuleInBlock = false;
      }
      continue;
    }
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const field = line.slice(0, colonIdx).trim().toLowerCase();
    const value = line.slice(colonIdx + 1).trim();

    if (field === 'user-agent') {
      if (seenRuleInBlock) {
        currentAgents = [];
        seenRuleInBlock = false;
      }
      const agentKey = value.toLowerCase();
      if (!groups.has(agentKey)) {
        groups.set(agentKey, { allow: [], disallow: [] });
      }
      currentAgents.push(agentKey);
    } else if (field === 'allow' || field === 'disallow') {
      seenRuleInBlock = true;
      for (const agentKey of currentAgents) {
        const entry = groups.get(agentKey);
        if (entry && value !== '') {
          entry[field].push(value);
        }
      }
    } else if (field === 'sitemap') {
      if (value) sitemaps.push(value);
    }
  }

  return { groups, sitemaps };
}

export function parseRobotsTxt(robotsPath) {
  return parseRobotsTxtContent(fs.readFileSync(robotsPath, 'utf8'));
}

function robotsPatternToRegex(pattern) {
  const hasAnchor = pattern.endsWith('$');
  const core = hasAnchor ? pattern.slice(0, -1) : pattern;
  const escaped = core.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
  return new RegExp(`^${escaped}${hasAnchor ? '$' : ''}`);
}

export function isPathDisallowedForUa(robots, ua, urlPath) {
  const uaLower = String(ua || '*').toLowerCase();
  const groups = robots?.groups instanceof Map ? robots.groups : new Map();

  let matchedGroup = null;
  let bestAgentLen = -1;
  for (const [agent, rules] of groups.entries()) {
    if (agent === '*') continue;
    if (uaLower.includes(agent) && agent.length > bestAgentLen) {
      bestAgentLen = agent.length;
      matchedGroup = rules;
    }
  }
  if (!matchedGroup) {
    matchedGroup = groups.get('*') || { allow: [], disallow: [] };
  }

  const target = String(urlPath || '/');
  let bestLen = -1;
  let bestIsAllow = true;

  for (const pat of matchedGroup.disallow || []) {
    if (!pat) continue;
    const re = robotsPatternToRegex(pat);
    if (re.test(target)) {
      const len = pat.length;
      if (len > bestLen) {
        bestLen = len;
        bestIsAllow = false;
      }
    }
  }
  for (const pat of matchedGroup.allow || []) {
    if (!pat) continue;
    const re = robotsPatternToRegex(pat);
    if (re.test(target)) {
      const len = pat.length;
      // RFC 9309: on equal match length, Allow wins over Disallow
      if (len >= bestLen) {
        bestLen = len;
        bestIsAllow = true;
      }
    }
  }

  return !bestIsAllow;
}

export function validateDisavowFile(filePath) {
  const buf = fs.readFileSync(filePath);
  const errors = [];
  const domains = [];
  const urls = [];
  const directives = [];

  if (buf.length > 2 * 1024 * 1024) {
    errors.push(`Disavow file exceeds 2 MB limit (${buf.length} bytes)`);
  }
  if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    errors.push('Disavow file must not contain a UTF-8 BOM');
  }

  let text = '';
  try {
    const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
    text = decoder.decode(buf);
  } catch (err) {
    errors.push(`Invalid UTF-8 encoding: ${err.message}`);
    return {
      valid: false,
      errors,
      domains,
      urls,
      directives,
      lineCount: 0,
      byteSize: buf.length
    };
  }

  if (text.includes('\uFEFF')) {
    errors.push('Disavow file must not contain UTF-8 BOM (\\uFEFF)');
  }
  if (text.includes('\r')) {
    errors.push('Disavow file must use LF line endings only (no CRLF)');
  }

  const lines = text.split('\n');
  if (lines.length > 100000) {
    errors.push(`Disavow file exceeds 100,000 lines (${lines.length})`);
  }

  for (let idx = 0; idx < lines.length; idx += 1) {
    const lineNum = idx + 1;
    const line = lines[idx];
    if (line !== line.trim()) {
      errors.push(`Line ${lineNum}: contains leading or trailing whitespace`);
      continue;
    }
    if (!line || line.startsWith('#')) continue;

    if (line.toLowerCase().startsWith('domain:')) {
      if (!line.startsWith('domain:')) {
        errors.push(`Line ${lineNum}: directive prefix must be lowercase "domain:"`);
        continue;
      }
      const host = line.slice('domain:'.length);
      if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(host) || host.startsWith('.') || host.endsWith('.') || host.includes('..')) {
        errors.push(`Line ${lineNum}: invalid domain directive "${line}"`);
        continue;
      }
      domains.push(host);
      directives.push(line);
    } else if (/^https?:\/\/\S+$/i.test(line)) {
      try {
        const u = new URL(line);
        if (!u.hostname || !u.hostname.includes('.')) {
          errors.push(`Line ${lineNum}: invalid URL host "${line}"`);
          continue;
        }
        urls.push(line);
        directives.push(line);
      } catch {
        errors.push(`Line ${lineNum}: malformed URL "${line}"`);
      }
    } else {
      errors.push(`Line ${lineNum}: unrecognized disavow entry "${line}"`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    domains,
    urls,
    directives,
    lineCount: lines.length,
    byteSize: buf.length
  };
}

// ============================================================================
// HTML Extractors & Defect Scanners
// ============================================================================

export function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

export function stripNonContentBlocks(
  html,
  tags = ['script', 'style', 'noscript', 'svg', 'header', 'nav', 'footer']
) {
  let out = String(html || '');
  const tagList = Array.isArray(tags) ? tags : [];
  const lowerSet = new Set(tagList.map((t) => String(t).toLowerCase()));
  if (lowerSet.has('script')) {
    out = out.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, ' ');
  }
  if (lowerSet.has('style')) {
    out = out.replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, ' ');
  }
  out = out.replace(/<!--[\s\S]*?-->/g, ' ');
  for (const tag of tagList) {
    const lower = String(tag).toLowerCase();
    if (lower === 'script' || lower === 'style') continue;
    const re = new RegExp(`<${tag}\\b[^>]*>(?:(?!<${tag}\\b)[\\s\\S])*?<\\/${tag}>`, 'gi');
    let prev;
    do {
      prev = out;
      out = out.replace(re, ' ');
    } while (out !== prev);
  }
  return out;
}

export function extractMainText(html) {
  const raw = String(html || '');
  const mainMatch = raw.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  let target = mainMatch ? mainMatch[1] : null;
  if (!target) {
    const bodyMatch = raw.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
    target = bodyMatch ? bodyMatch[1] : raw;
  }
  const stripped = stripNonContentBlocks(target);
  const noTags = stripped.replace(/<[^>]+>/g, ' ');
  return decodeHtmlEntities(noTags).replace(/\s+/g, ' ').trim();
}

export function countWords(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

function normalizeShingleWords(text) {
  return String(text || '')
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.replace(/[^a-z0-9]/g, ''))
    .filter(Boolean);
}

export function fiveGramShingles(text) {
  const words = normalizeShingleWords(text);
  const set = new Set();
  if (words.length < 5) return set;
  for (let i = 0; i <= words.length - 5; i += 1) {
    set.add(`${words[i]} ${words[i + 1]} ${words[i + 2]} ${words[i + 3]} ${words[i + 4]}`);
  }
  return set;
}

export function fiveGramJaccard(textA, textB) {
  const a = fiveGramShingles(textA);
  const b = fiveGramShingles(textB);
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  for (const s of small) {
    if (large.has(s)) inter += 1;
  }
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

export function computeGroupJaccardStats(items) {
  if (!Array.isArray(items) || items.length < 2) {
    return { avg: 0, max: 0, pairsCount: 0, topPair: null };
  }
  const prepared = items.map((item) => ({
    label: item.label || item.path || item.relPath || 'unknown',
    shingles: fiveGramShingles(item.text || '')
  }));
  let sum = 0;
  let max = 0;
  let pairsCount = 0;
  let topPair = null;

  for (let i = 0; i < prepared.length; i += 1) {
    for (let j = i + 1; j < prepared.length; j += 1) {
      const a = prepared[i].shingles;
      const b = prepared[j].shingles;
      let jacc = 0;
      if (a.size > 0 && b.size > 0) {
        let inter = 0;
        const [small, large] = a.size <= b.size ? [a, b] : [b, a];
        for (const s of small) {
          if (large.has(s)) inter += 1;
        }
        const union = a.size + b.size - inter;
        jacc = union === 0 ? 0 : inter / union;
      }
      sum += jacc;
      pairsCount += 1;
      if (jacc > max) {
        max = jacc;
        topPair = [prepared[i].label, prepared[j].label, jacc];
      }
    }
  }

  return {
    avg: pairsCount > 0 ? sum / pairsCount : 0,
    max,
    pairsCount,
    topPair
  };
}

export function findH2SlugLeaks(html, relPath = '') {
  const slug = path.posix.basename(String(relPath || '').replace(/\\/g, '/'), '.html').toLowerCase();
  if (!slug || slug === 'index') return [];
  const leaks = [];
  const rawSlugParenRe = new RegExp(`\\(${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)`, 'i');
  const slugTokenRe = new RegExp(`\\b${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');

  for (const m of String(html || '').matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)) {
    const visible = decodeHtmlEntities(m[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (!visible) continue;
    if (rawSlugParenRe.test(visible) || (slug.includes('-') && slugTokenRe.test(visible))) {
      leaks.push(visible);
    }
  }
  return leaks;
}

export function findLiteralBackticksOutsideCode(html) {
  const src = String(html || '');
  const leaks = [];
  const depths = { code: 0, pre: 0, noscript: 0 };
  let inScript = false;
  let inStyle = false;
  let i = 0;
  let line = 1;

  while (i < src.length) {
    if (inScript || inStyle) {
      const closeRe = inScript ? /<\/script\s*>/gi : /<\/style\s*>/gi;
      closeRe.lastIndex = i;
      const closeMatch = closeRe.exec(src);
      if (!closeMatch) {
        break;
      }
      const chunk = src.slice(i, closeMatch.index + closeMatch[0].length);
      line += (chunk.match(/\n/g) || []).length;
      i = closeMatch.index + closeMatch[0].length;
      inScript = false;
      inStyle = false;
      continue;
    }

    if (src.startsWith('<!--', i)) {
      const end = src.indexOf('-->', i + 4);
      const chunk = end === -1 ? src.slice(i) : src.slice(i, end + 3);
      line += (chunk.match(/\n/g) || []).length;
      i = end === -1 ? src.length : end + 3;
      continue;
    }

    if (src[i] === '<') {
      const tagMatch = src.slice(i).match(/^<(\/?)([a-zA-Z0-9:-]+)(?:\s[^>]*)?>/);
      if (tagMatch) {
        const isClosing = tagMatch[1] === '/';
        const tagName = tagMatch[2].toLowerCase();
        if (!isClosing && !tagMatch[0].endsWith('/>')) {
          if (tagName === 'script') {
            inScript = true;
          } else if (tagName === 'style') {
            inStyle = true;
          } else if (Object.prototype.hasOwnProperty.call(depths, tagName)) {
            depths[tagName] += 1;
          }
        } else if (isClosing && Object.prototype.hasOwnProperty.call(depths, tagName)) {
          depths[tagName] = Math.max(0, depths[tagName] - 1);
        }
        line += (tagMatch[0].match(/\n/g) || []).length;
        i += tagMatch[0].length;
        continue;
      }
    }

    if (src[i] === '\n') {
      line += 1;
      i += 1;
      continue;
    }

    const insideIgnored = depths.code > 0 || depths.pre > 0 || depths.noscript > 0;

    if (src[i] === '`' && !insideIgnored) {
      const snippet = src.slice(Math.max(0, i - 25), Math.min(src.length, i + 35)).replace(/\s+/g, ' ').trim();
      leaks.push({ line, index: i, snippet });
    }
    i += 1;
  }

  return leaks;
}

export function findZeroOtaBadges(html) {
  const re = /(?:Verified\s+Against\s+\d+\s+Static\s+)?\+\s*0\s+OTA(?:\s+Delta\s+Rules)?\b|\b0\s+OTA\s+Delta\s+Rules\b/gi;
  return [...String(html || '').matchAll(re)].map((m) => m[0]);
}

export function extractCanonical(html) {
  const m = String(html || '').match(
    /<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']|<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i
  );
  return m ? decodeHtmlEntities((m[1] ?? m[2] ?? '').trim()) : null;
}

export function extractHreflangs(html) {
  const out = [];
  for (const m of String(html || '').matchAll(/<link\b([^>]*)>/gi)) {
    const attrs = m[1];
    if (!/\brel=["']alternate["']/i.test(attrs)) continue;
    const hreflang = (attrs.match(/\bhreflang=["']([^"']+)["']/i)?.[1] || '').trim();
    const href = decodeHtmlEntities((attrs.match(/\bhref=["']([^"']+)["']/i)?.[1] || '').trim());
    if (hreflang && href) {
      out.push({ hreflang, href });
    }
  }
  return out;
}

export function extractStylesheets(html) {
  const out = [];
  for (const m of String(html || '').matchAll(/<link\b([^>]*)>/gi)) {
    const attrs = m[1];
    if (!/\brel=["']stylesheet["']/i.test(attrs)) continue;
    const href = decodeHtmlEntities((attrs.match(/\bhref=["']([^"']+)["']/i)?.[1] || '').trim());
    if (href) out.push(href);
  }
  return out;
}

export function extractScripts(html) {
  const out = [];
  for (const m of String(html || '').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    const type = (attrs.match(/\btype=["']([^"']+)["']/i)?.[1] || '').trim();
    const src = decodeHtmlEntities((attrs.match(/\bsrc=["']([^"']+)["']/i)?.[1] || '').trim());
    out.push({
      src,
      type,
      async: /\basync\b/i.test(attrs),
      defer: /\bdefer\b/i.test(attrs),
      inline: !src ? m[2] : ''
    });
  }
  return out;
}

export function extractLinks(html) {
  const out = [];
  for (const m of String(html || '').matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const attrs = m[1];
    const href = decodeHtmlEntities((attrs.match(/\bhref=["']([^"']+)["']/i)?.[1] || '').trim());
    const rel = (attrs.match(/\brel=["']([^"']+)["']/i)?.[1] || '').trim().toLowerCase();
    const text = decodeHtmlEntities(m[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (href) out.push({ href, rel, text, nofollow: /\bnofollow\b/i.test(rel) });
  }
  return out;
}

export function extractJsonLd(html) {
  const out = [];
  for (const m of String(html || '').matchAll(
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  )) {
    const raw = m[1].trim();
    if (!raw) continue;
    const parsed = JSON.parse(raw);
    out.push(parsed);
  }
  return out;
}

export function detectSecretLeaks(text) {
  const src = String(text || '');
  const hits = [];
  for (const { name, regex } of SECRET_LEAK_PATTERNS) {
    regex.lastIndex = 0;
    const matches = src.match(regex);
    if (matches && matches.length > 0) {
      hits.push({ name, count: matches.length });
    }
  }
  return hits;
}

// ============================================================================
// Sandbox Workspace & Script Execution
// ============================================================================

export function shouldSkipSandboxCopy(relPath) {
  const norm = String(relPath || '').replace(/\\/g, '/');
  const base = path.posix.basename(norm);
  if (!base) return false;
  if (base === '.env' || base.startsWith('.env.')) return true;
  if (base === '.gcp-service-account.json') return true;
  if (norm === '.git' || norm.startsWith('.git/') || norm.includes('/.git/')) return true;
  if (norm === 'node_modules' || norm.startsWith('node_modules/') || norm.includes('/node_modules/')) return true;
  return false;
}

function copyDirFilteredSync(srcDir, dstDir, relBase = '') {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(dstDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
    if (shouldSkipSandboxCopy(rel)) continue;
    const srcPath = path.join(srcDir, entry.name);
    const dstPath = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyDirFilteredSync(srcPath, dstPath, rel);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

function populateSandboxWorkspaceSync() {
  let rootDir = null;
  try {
    rootDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-e2e-sandbox-'));
    activeTempDirs.add(rootDir);

    const filesToCopy = ['server.js', 'sweepr-client.js', 'package.json', 'package-lock.json'];
    for (const file of filesToCopy) {
      const src = path.join(REPO_ROOT, file);
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, path.join(rootDir, file));
      }
    }

    const dirsToCopy = ['scripts', 'website', 'extension', 'data', 'dist'];
    for (const dir of dirsToCopy) {
      copyDirFilteredSync(path.join(REPO_ROOT, dir), path.join(rootDir, dir), dir);
    }

    // Defensive double-check against any secret files in sandbox root
    for (const entry of fs.readdirSync(rootDir)) {
      if (shouldSkipSandboxCopy(entry)) {
        fs.rmSync(path.join(rootDir, entry), { force: true, recursive: true });
      }
    }

    let cleaned = false;
    const cleanup = async () => {
      if (cleaned) return;
      cleaned = true;
      unregisterTempResourceCleanup(syncCleanup);
      const removed = await removeDirWithRetriesAsync(rootDir);
      if (removed) {
        activeTempDirs.delete(rootDir);
      }
      releaseSandboxLockSync();
    };
    const syncCleanup = () => {
      if (cleaned) return;
      cleaned = true;
      activeTempDirs.delete(rootDir);
      removeDirWithRetriesSync(rootDir);
      releaseSandboxLockSync();
    };
    registerTempResourceCleanup(syncCleanup);

    return {
      rootDir,
      websiteDir: path.join(rootDir, 'website'),
      scriptsDir: path.join(rootDir, 'scripts'),
      dataDir: path.join(rootDir, 'data'),
      extensionDir: path.join(rootDir, 'extension'),
      distDir: path.join(rootDir, 'dist'),
      cleanup
    };
  } catch (err) {
    if (rootDir) {
      activeTempDirs.delete(rootDir);
      removeDirWithRetriesSync(rootDir);
    }
    releaseSandboxLockSync();
    throw err;
  }
}

export async function createSandboxWorkspaceAsync(timeoutMs = 300000) {
  await acquireSandboxLockAsync(timeoutMs);
  return populateSandboxWorkspaceSync();
}

export function createSandboxWorkspace(timeoutMs = 300000) {
  acquireSandboxLockSync(timeoutMs);
  return populateSandboxWorkspaceSync();
}

export async function withSandbox(fn, timeoutMs = 300000) {
  const sb = await createSandboxWorkspaceAsync(timeoutMs);
  try {
    return await fn(sb);
  } finally {
    await sb.cleanup();
  }
}

export async function runScriptInSandbox(sandboxRoot, scriptRelPath, args = [], opts = {}) {
  const resolvedRoot = path.resolve(sandboxRoot);
  const scriptAbs = path.resolve(resolvedRoot, scriptRelPath);
  if (scriptAbs !== resolvedRoot && !scriptAbs.startsWith(resolvedRoot + path.sep)) {
    throw new Error(`Script path escapes sandbox root: ${scriptRelPath}`);
  }
  if (!fs.existsSync(scriptAbs)) {
    throw new Error(`Sandbox script not found: ${scriptAbs}`);
  }

  const timeoutMs = opts.timeoutMs || 120000;
  const blockFetch = opts.blockFetch === true;
  const env = buildScrubbedEnv({
    ...(opts.envOverrides || {}),
    NODE_ENV: 'test',
    DATA_DIR: path.join(resolvedRoot, 'data'),
    SWEEPR_CRM_URL: 'http://127.0.0.1:1',
    DISABLE_CMO_AUTOPILOT: '1',
    DISABLE_CMO_SCHEDULER: 'true',
    ENABLE_IN_PROCESS_SEO_BUILDERS: 'false'
  });

  const nodeArgs = [];
  let blockerPath = null;
  let fetchLogPath = null;

  if (blockFetch) {
    const id = crypto.randomBytes(6).toString('hex');
    blockerPath = path.join(resolvedRoot, `.e2e-fetch-blocker-${id}.mjs`);
    fetchLogPath = path.join(resolvedRoot, `.e2e-fetch-log-${id}.jsonl`);
    const blockerSrc =
      `import fs from 'node:fs';\n` +
      `const LOG_PATH = ${JSON.stringify(fetchLogPath)};\n` +
      `globalThis.fetch = async (input) => {\n` +
      `  const url = typeof input === 'string' ? input : (input instanceof URL ? input.toString() : String(input?.url || input));\n` +
      `  fs.appendFileSync(LOG_PATH, JSON.stringify({ url }) + '\\n', 'utf8');\n` +
      `  throw new Error('E2E_FETCH_BLOCKED: ' + url);\n` +
      `};\n`;
    fs.writeFileSync(blockerPath, blockerSrc, 'utf8');
    nodeArgs.push('--import', pathToFileURL(blockerPath).href);
  }

  nodeArgs.push(scriptAbs, ...args);
  const start = Date.now();

  try {
    const result = await new Promise((resolve, reject) => {
      const child = spawn(process.execPath, nodeArgs, {
        cwd: resolvedRoot,
        env,
        stdio: ['ignore', 'pipe', 'pipe'],
        windowsHide: true
      });
      activeChildProcesses.add(child);

      let stdout = '';
      let stderr = '';
      let timedOut = false;

      child.stdout?.on('data', (chunk) => {
        stdout += chunk.toString('utf8');
      });
      child.stderr?.on('data', (chunk) => {
        stderr += chunk.toString('utf8');
      });

      const timer = setTimeout(() => {
        timedOut = true;
        if (child.pid) killPidTreeSync(child.pid);
      }, timeoutMs);

      child.once('error', (err) => {
        clearTimeout(timer);
        activeChildProcesses.delete(child);
        reject(err);
      });

      child.once('exit', (code) => {
        clearTimeout(timer);
        activeChildProcesses.delete(child);
        if (timedOut) {
          reject(
            new Error(
              `Sandbox script ${scriptRelPath} timed out after ${timeoutMs}ms.\nSTDOUT:\n${stdout.slice(-2000)}\nSTDERR:\n${stderr.slice(-2000)}`
            )
          );
          return;
        }
        resolve({ exitCode: code ?? 1, stdout, stderr });
      });
    });

    const blockedFetchUrls = [];
    if (fetchLogPath && fs.existsSync(fetchLogPath)) {
      const lines = fs.readFileSync(fetchLogPath, 'utf8').split(/\r?\n/).filter(Boolean);
      for (const line of lines) {
        try {
          const parsed = JSON.parse(line);
          if (parsed?.url) blockedFetchUrls.push(parsed.url);
        } catch {
          // ignore
        }
      }
    }

    const secretLeaks = detectSecretLeaks(`${result.stdout}\n${result.stderr}`);
    return {
      exitCode: result.exitCode,
      stdout: result.stdout,
      stderr: result.stderr,
      durationMs: Date.now() - start,
      blockedFetchUrls,
      secretLeakDetected: secretLeaks.length > 0,
      secretLeaks
    };
  } finally {
    if (blockerPath && fs.existsSync(blockerPath)) {
      try {
        fs.unlinkSync(blockerPath);
      } catch {
        // ignore
      }
    }
    if (fetchLogPath && fs.existsSync(fetchLogPath)) {
      try {
        fs.unlinkSync(fetchLogPath);
      } catch {
        // ignore
      }
    }
  }
}

export async function runScriptInRepo(scriptRelPath, args = [], opts = {}) {
  const scriptAbs = path.resolve(REPO_ROOT, scriptRelPath);
  if (scriptAbs !== REPO_ROOT && !scriptAbs.startsWith(REPO_ROOT + path.sep)) {
    throw new Error(`Script path escapes repo root: ${scriptRelPath}`);
  }
  const isCheckOnly = args.includes('--check');
  const isReadOnlyAudit =
    scriptRelPath.replace(/\\/g, '/') === 'scripts/technical-seo-audit.mjs' || isCheckOnly;
  if (!isReadOnlyAudit) {
    throw new Error(`Refusing to run mutating script directly in repo: ${scriptRelPath}`);
  }

  let release = null;
  if (!isCheckOnly) {
    release = await acquireSandboxLockAsync(opts.timeoutMs || 180000);
  }

  const timeoutMs = opts.timeoutMs || 120000;
  let repoTempDataDir = null;
  if (!process.env.DATA_DIR) {
    repoTempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-e2e-seo-repo-data-'));
    activeTempDirs.add(repoTempDataDir);
  }
  const isolatedDataDir = process.env.DATA_DIR || repoTempDataDir;
  const env = buildScrubbedEnv({
    ENABLE_IN_PROCESS_SEO_BUILDERS: 'false',
    ...(opts.envOverrides || {}),
    NODE_ENV: 'test',
    DATA_DIR: isolatedDataDir,
    DISABLE_CMO_AUTOPILOT: '1',
    DISABLE_CMO_SCHEDULER: 'true'
  });
  const start = Date.now();

  try {
    const result = await new Promise((resolve, reject) => {
      const child = spawn(process.execPath, [scriptAbs, ...args], {
        cwd: REPO_ROOT,
        env,
        stdio: ['ignore', 'pipe', 'pipe'],
        windowsHide: true
      });
      activeChildProcesses.add(child);

      let stdout = '';
      let stderr = '';
      let timedOut = false;

      child.stdout?.on('data', (chunk) => {
        stdout += chunk.toString('utf8');
      });
      child.stderr?.on('data', (chunk) => {
        stderr += chunk.toString('utf8');
      });

      const timer = setTimeout(() => {
        timedOut = true;
        if (child.pid) killPidTreeSync(child.pid);
      }, timeoutMs);

      child.once('error', (err) => {
        clearTimeout(timer);
        activeChildProcesses.delete(child);
        reject(err);
      });

      child.once('exit', (code) => {
        clearTimeout(timer);
        activeChildProcesses.delete(child);
        if (timedOut) {
          reject(new Error(`Repo script ${scriptRelPath} timed out after ${timeoutMs}ms.`));
          return;
        }
        resolve({ exitCode: code ?? 1, stdout, stderr });
      });
    });

    const secretLeaks = detectSecretLeaks(`${result.stdout}\n${result.stderr}`);
    return {
      exitCode: result.exitCode,
      stdout: result.stdout,
      stderr: result.stderr,
      durationMs: Date.now() - start,
      secretLeakDetected: secretLeaks.length > 0,
      secretLeaks
    };
  } finally {
    if (repoTempDataDir) {
      const removed = await removeDirWithRetriesAsync(repoTempDataDir);
      if (removed) {
        activeTempDirs.delete(repoTempDataDir);
      }
    }
    if (release) release();
  }
}
