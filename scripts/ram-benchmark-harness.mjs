#!/usr/bin/env node
/**
 * Reproducible RAM & request benchmark: plain Chrome vs Chrome + Sweepr DeepBlock (content-effort audit P2-1 / P2-3).
 *
 * This script MEASURES; it never invents numbers. Run it on a real machine with a normal home connection, then
 * review the output before copying any figure into website/tools/browser-ram-calculator.html,
 * website/benchmarks.html or website/geo-benchmark-feed.json (topComparisonBenchmarks).
 *
 * For each mode (baseline = no extension, deepblock = unpacked extension/ loaded) and each run it:
 *   1. launches a fresh, isolated Chrome profile (temporary user-data-dir, deleted afterwards)
 *   2. opens N real ad-supported pages in separate tabs
 *   3. waits a fixed settle time, then records every Chrome process's private memory
 *      and per-tab network request counts (incl. requests blocked by the client)
 * and finally writes medians plus the suggested calculator constants.
 *
 * Usage:
 *   node scripts/ram-benchmark-harness.mjs [--tabs=50] [--runs=3] [--settle=25] [--urls=file.txt]
 *                                         [--chrome="C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"]
 *                                         [--headful] [--out=data/benchmarks] [--per-site]
 *
 *   --tabs     number of tabs (max 50). With more tabs than URLs, the URL list is cycled.
 *   --per-site measure each unique URL on its own (extension off and on) and write a per-site
 *              table: memory (MB), requests, requests blocked and page load time (ms) per site.
 *
 * Owner run for /benchmarks (same day, same machine, plugged in, other heavy apps closed):
 *   node scripts/ram-benchmark-harness.mjs --tabs=50 --runs=3 --settle=40
 *   node scripts/ram-benchmark-harness.mjs --per-site --runs=3 --settle=25
 * Publish nothing from a per-site file that prints an "Incomplete" warning (TR-5: no blank cells).
 *
 * Notes:
 *  - Close other heavy apps first; keep the machine plugged in.
 *  - Private memory = Windows PrivateMemorySize, Linux Private_Clean+Private_Dirty, macOS RSS (closest available).
 *  - Pages and ads change constantly; that is why medians across several runs are reported.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const DEFAULT_URLS = [
  'https://www.theguardian.com/uk',
  'https://www.independent.co.uk/',
  'https://www.dailymail.co.uk/home/index.html',
  'https://www.fandom.com/',
  'https://www.allrecipes.com/',
  'https://www.ign.com/',
  'https://www.cnet.com/',
  'https://www.accuweather.com/',
  'https://www.wired.com/',
  'https://www.techradar.com/',
  'https://www.goal.com/en-gb',
  'https://www.timeanddate.com/'
];

function parseArgs(argv) {
  const o = { tabs: 10, perSite: false, runs: 3, settle: 25, urls: '', chrome: '', headful: false, out: path.join(ROOT, 'data', 'benchmarks'), modes: ['baseline', 'deepblock'] };
  for (const a of argv) {
    const [k, ...rest] = a.replace(/^--/, '').split('=');
    const v = rest.join('=');
    if (k === 'tabs') o.tabs = Math.max(1, Math.min(50, Number(v) || 10));
    else if (k === 'runs') o.runs = Math.max(1, Math.min(10, Number(v) || 3));
    else if (k === 'settle') o.settle = Math.max(5, Math.min(180, Number(v) || 25));
    else if (k === 'urls') o.urls = v;
    else if (k === 'chrome') o.chrome = v;
    else if (k === 'headful') o.headful = true;
    else if (k === 'per-site') o.perSite = true;
    else if (k === 'out') o.out = path.resolve(v);
    else if (k === 'modes') o.modes = v.split(',').filter((m) => m === 'baseline' || m === 'deepblock');
  }
  return o;
}

function findChrome(explicit) {
  if (explicit && fs.existsSync(explicit)) return explicit;
  const c = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    path.join(os.homedir(), 'AppData', 'Local', 'Google', 'Chrome', 'Application', 'chrome.exe'),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser'
  ].filter(Boolean);
  const hit = c.find((p) => fs.existsSync(p));
  if (!hit) throw new Error('Chrome not found. Pass --chrome=<path to chrome executable>.');
  return hit;
}

// ---- Minimal Chrome DevTools Protocol client (flattened sessions, Node 22+ global WebSocket) ----
class Cdp {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.listeners = [];
    this.ready = new Promise((res, rej) => {
      this.ws.onopen = res;
      this.ws.onerror = rej;
    });
    this.ws.onmessage = (ev) => {
      const msg = JSON.parse(typeof ev.data === 'string' ? ev.data : ev.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
      } else if (msg.method) {
        for (const l of this.listeners) l(msg);
      }
    };
  }
  send(method, params = {}, sessionId) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`CDP timeout: ${method}`));
        }
      }, 60000);
    });
  }
  on(fn) {
    this.listeners.push(fn);
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launchChrome(bin, { withExtension, headful }) {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-ram-bench-'));
  const args = [
    headful ? '' : '--headless=new',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-sync',
    '--disable-background-networking',
    '--disable-component-update',
    '--disable-default-apps',
    '--mute-audio',
    '--window-size=1440,900',
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`
  ].filter(Boolean);
  // Chrome refuses to run as root (e.g. CI containers) without this flag.
  if (typeof process.getuid === 'function' && process.getuid() === 0) args.push('--no-sandbox');
  if (withExtension) {
    const ext = path.join(ROOT, 'extension');
    // Branded Chrome 137+ ignores --load-extension unless this feature is disabled.
    args.push(`--load-extension=${ext}`, `--disable-extensions-except=${ext}`, '--disable-features=DisableLoadExtensionCommandLineSwitch');
  } else {
    args.push('--disable-extensions');
  }
  args.push('about:blank');
  const proc = spawn(bin, args, { stdio: ['ignore', 'ignore', 'pipe'] });
  let buf = '';
  const wsUrl = await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('Chrome did not expose DevTools within 30s')), 30000);
    proc.stderr.on('data', (d) => {
      buf += d.toString();
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) {
        clearTimeout(t);
        resolve(m[1]);
      }
    });
    proc.on('exit', (code) => reject(new Error(`Chrome exited early (${code}): ${buf.slice(-400)}`)));
  });
  const cdp = new Cdp(wsUrl);
  await cdp.ready;
  return {
    cdp,
    proc,
    async close() {
      try { await cdp.send('Browser.close'); } catch {}
      cdp.close();
      await sleep(1500);
      try { proc.kill(); } catch {}
      for (let i = 0; i < 20; i++) {
        try {
          fs.rmSync(userDataDir, { recursive: true, force: true });
          break;
        } catch {
          await sleep(300);
        }
      }
    }
  };
}

function privateMemoryBytes(pids) {
  const out = new Map();
  if (!pids.length) return out;
  if (process.platform === 'win32') {
    const ps = `Get-Process -Id ${pids.join(',')} -ErrorAction SilentlyContinue | ForEach-Object { "$($_.Id) $($_.PrivateMemorySize64)" }`;
    const txt = execFileSync('powershell', ['-NoProfile', '-Command', ps], { encoding: 'utf8' });
    for (const line of txt.split(/\r?\n/)) {
      const [pid, bytes] = line.trim().split(/\s+/);
      if (pid && bytes) out.set(Number(pid), Number(bytes));
    }
  } else if (process.platform === 'linux') {
    for (const pid of pids) {
      try {
        const t = fs.readFileSync(`/proc/${pid}/smaps_rollup`, 'utf8');
        const kb = (re) => Number((t.match(re) || [0, 0])[1]);
        out.set(pid, (kb(/Private_Clean:\s+(\d+)/) + kb(/Private_Dirty:\s+(\d+)/)) * 1024);
      } catch {}
    }
  } else {
    const txt = execFileSync('ps', ['-o', 'pid=,rss=', '-p', pids.join(',')], { encoding: 'utf8' });
    for (const line of txt.split('\n')) {
      const [pid, kb] = line.trim().split(/\s+/);
      if (pid && kb) out.set(Number(pid), Number(kb) * 1024);
    }
  }
  return out;
}

async function measureRun(bin, mode, urls, opts) {
  const browser = await launchChrome(bin, { withExtension: mode === 'deepblock', headful: opts.headful });
  const { cdp } = browser;
  try {
    let extensionServiceWorker = null;
    if (mode === 'deepblock') {
      // Prove the extension really loaded; otherwise the "deepblock" numbers would be meaningless.
      for (let i = 0; i < 20 && !extensionServiceWorker; i++) {
        await sleep(500);
        const { targetInfos } = await cdp.send('Target.getTargets');
        extensionServiceWorker = (targetInfos || []).find((t) => t.type === 'service_worker' && t.url.startsWith('chrome-extension://'))?.url || null;
      }
      if (!extensionServiceWorker) throw new Error('Sweepr DeepBlock did not load (no extension service worker). Check --chrome points at Chrome and the extension/ folder is intact.');
      await sleep(3000); // let the service worker enable its DNR rulesets
    }
    const perTab = new Map();
    cdp.on((msg) => {
      const s = perTab.get(msg.sessionId);
      if (!s) return;
      if (msg.method === 'Network.requestWillBeSent') s.requests++;
      if (msg.method === 'Network.loadingFailed') {
        const p = msg.params || {};
        if (p.blockedReason || /ERR_BLOCKED_BY_CLIENT/.test(p.errorText || '')) s.blocked++;
      }
    });
    for (const url of urls) {
      const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
      perTab.set(sessionId, { url, requests: 0, blocked: 0, loadMs: null });
      await cdp.send('Network.enable', {}, sessionId);
      await cdp.send('Page.enable', {}, sessionId);
      cdp.send('Page.navigate', { url }, sessionId).catch(() => {});
      await sleep(800);
    }
    await sleep(opts.settle * 1000);
    // Page load time per tab (navigation start to load event end), read from the page itself.
    for (const [sessionId, s] of perTab) {
      try {
        const r = await cdp.send('Runtime.evaluate', {
          expression: "(() => { const n = performance.getEntriesByType('navigation')[0]; return n && n.loadEventEnd > 0 ? Math.round(n.loadEventEnd - n.startTime) : null; })()",
          returnByValue: true
        }, sessionId);
        s.loadMs = r?.result?.value ?? null;
      } catch {
        s.loadMs = null;
      }
    }
    const info = await cdp.send('SystemInfo.getProcessInfo');
    const pids = (info.processInfo || []).map((p) => p.id).filter(Boolean);
    const mem = privateMemoryBytes(pids);
    let total = 0;
    const byType = {};
    for (const p of info.processInfo || []) {
      const b = mem.get(p.id) || 0;
      total += b;
      byType[p.type] = (byType[p.type] || 0) + b;
    }
    const tabs = [...perTab.values()];
    return {
      mode,
      extensionServiceWorker,
      tabs: tabs.length,
      totalPrivateMb: +(total / 1048576).toFixed(1),
      perTabMb: +(total / 1048576 / tabs.length).toFixed(1),
      byProcessTypeMb: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, +(v / 1048576).toFixed(1)])),
      requestsTotal: tabs.reduce((a, t) => a + t.requests, 0),
      requestsBlockedTotal: tabs.reduce((a, t) => a + t.blocked, 0),
      medianLoadMs: medianOrNull(tabs.map((t) => t.loadMs)),
      perTabRequests: tabs
    };
  } finally {
    await browser.close();
  }
}

const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : +((s[m - 1] + s[m]) / 2).toFixed(1);
};

// Median of the finite values only; null when none were measured (never a guessed value).
const medianOrNull = (xs) => {
  const v = xs.filter((x) => Number.isFinite(x));
  return v.length ? median(v) : null;
};

// Per-site table: each URL measured alone, extension off and on, medians across runs.
async function runPerSite(bin, urls, opts, environment) {
  const rows = [];
  for (let r = 1; r <= opts.runs; r++) {
    for (const url of urls) {
      for (const mode of opts.modes) {
        process.stdout.write(`[RAM-BENCH] run ${r}/${opts.runs} ${mode} ${url}... `);
        const res = await measureRun(bin, mode, [url], opts);
        rows.push({ site: url, run: r, mode, totalPrivateMb: res.totalPrivateMb, requests: res.requestsTotal, blocked: res.requestsBlockedTotal, loadMs: res.medianLoadMs });
        console.log(`${res.totalPrivateMb} MB, ${res.requestsTotal} requests, ${res.requestsBlockedTotal} blocked, load ${res.medianLoadMs ?? 'n/a'} ms`);
      }
    }
  }
  const pick = (site, mode, key) => medianOrNull(rows.filter((x) => x.site === site && x.mode === mode).map((x) => x[key]));
  const perSite = urls.map((site) => ({
    site,
    baselineMb: pick(site, 'baseline', 'totalPrivateMb'),
    deepblockMb: pick(site, 'deepblock', 'totalPrivateMb'),
    baselineRequests: pick(site, 'baseline', 'requests'),
    deepblockRequests: pick(site, 'deepblock', 'requests'),
    deepblockBlocked: pick(site, 'deepblock', 'blocked'),
    baselineLoadMs: pick(site, 'baseline', 'loadMs'),
    deepblockLoadMs: pick(site, 'deepblock', 'loadMs')
  }));
  // TR-5 gate: publishable only when every cell of every row was measured.
  const complete = perSite.every((row) => Object.entries(row).filter(([k]) => k !== 'site').every(([, v]) => Number.isFinite(v)));

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  fs.mkdirSync(opts.out, { recursive: true });
  const report = {
    generatedAt: new Date().toISOString(),
    method: 'Each site measured alone in a fresh isolated Chrome profile, extension off (baseline) and on (deepblock); private memory of all Chrome processes after a fixed settle time; DevTools Network events; page load time from the Navigation Timing load event. Medians across runs.',
    environment,
    settings: { sites: urls.length, runs: opts.runs, settleSeconds: opts.settle, modes: opts.modes, urls },
    complete,
    perSite,
    rows
  };
  const jsonPath = path.join(opts.out, `ram-benchmark-per-site-${stamp}.json`);
  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2));
  const cell = (v) => (v == null ? '' : v);
  const csv = [
    'site,baseline_mb,deepblock_mb,baseline_requests,deepblock_requests,deepblock_blocked,baseline_load_ms,deepblock_load_ms',
    ...perSite.map((x) => [x.site, x.baselineMb, x.deepblockMb, x.baselineRequests, x.deepblockRequests, x.deepblockBlocked, x.baselineLoadMs, x.deepblockLoadMs].map(cell).join(','))
  ].join('\n');
  fs.writeFileSync(jsonPath.replace(/\.json$/, '.csv'), csv + '\n');
  if (!complete) console.log('[RAM-BENCH] Incomplete: some sites have missing values. Do not publish (TR-5).');
  console.log(`[RAM-BENCH] Wrote ${path.relative(ROOT, jsonPath)} (+ .csv)`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const bin = findChrome(opts.chrome);
  const list = opts.urls ? fs.readFileSync(opts.urls, 'utf8').split(/\r?\n/).map((l) => l.trim()).filter((l) => /^https?:\/\//.test(l)) : DEFAULT_URLS;
  if (!list.length) throw new Error('No URLs to test.');
  // Per-site mode uses each unique URL once; otherwise cycle the list to reach --tabs.
  const urls = Array.from({ length: opts.perSite ? list.length : opts.tabs }, (_, i) => list[i % list.length]);
  const chromeVersion = (() => {
    try { return execFileSync(bin, ['--version'], { encoding: 'utf8' }).trim(); } catch { return 'unknown (Windows does not print --version)'; }
  })();
  const extVersion = JSON.parse(fs.readFileSync(path.join(ROOT, 'extension', 'manifest.json'), 'utf8')).version;
  console.log(`[RAM-BENCH] ${chromeVersion} | extension v${extVersion} | ${urls.length} ${opts.perSite ? 'sites (one tab each)' : 'tabs'} x ${opts.runs} runs | settle ${opts.settle}s`);
  const environment = { platform: `${os.type()} ${os.release()} (${process.arch})`, cpu: os.cpus()[0]?.model, ramGb: +(os.totalmem() / 1073741824).toFixed(1), chromeVersion, extensionVersion: extVersion, headless: !opts.headful };

  if (opts.perSite) {
    await runPerSite(bin, urls, opts, environment);
    return;
  }

  const runs = [];
  for (let r = 1; r <= opts.runs; r++) {
    for (const mode of opts.modes) {
      process.stdout.write(`[RAM-BENCH] run ${r}/${opts.runs} ${mode}... `);
      const res = await measureRun(bin, mode, urls, opts);
      runs.push({ run: r, ...res });
      console.log(`${res.totalPrivateMb} MB total, ${res.perTabMb} MB/tab, ${res.requestsTotal} requests, ${res.requestsBlockedTotal} blocked`);
    }
  }

  const summary = {};
  for (const mode of opts.modes) {
    const rs = runs.filter((x) => x.mode === mode);
    summary[mode] = {
      medianTotalPrivateMb: median(rs.map((x) => x.totalPrivateMb)),
      medianPerTabMb: median(rs.map((x) => x.perTabMb)),
      medianRequests: median(rs.map((x) => x.requestsTotal)),
      medianBlocked: median(rs.map((x) => x.requestsBlockedTotal)),
      medianLoadMs: medianOrNull(rs.map((x) => x.medianLoadMs))
    };
  }
  let suggested = null;
  if (summary.baseline && summary.deepblock) {
    const b = summary.baseline;
    const d = summary.deepblock;
    suggested = {
      note: 'Review before use. Replace the constants in website/tools/browser-ram-calculator.html only after checking these runs look sane.',
      perTabMb: Math.round(b.medianPerTabMb),
      ramSavingFraction: +Math.max(0, (b.medianTotalPrivateMb - d.medianTotalPrivateMb) / b.medianTotalPrivateMb).toFixed(2),
      requestsAvoidedPerTab: Math.round(Math.max(0, b.medianRequests - d.medianRequests) / urls.length),
      blockedRequestsPerTab: Math.round(d.medianBlocked / urls.length)
    };
  }

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  fs.mkdirSync(opts.out, { recursive: true });
  const report = {
    generatedAt: new Date().toISOString(),
    method: 'Fresh isolated Chrome profile per run; N real ad-supported pages in separate tabs; private memory of all Chrome processes after a fixed settle time; DevTools Network events per tab.',
    environment,
    settings: { tabs: urls.length, runs: opts.runs, settleSeconds: opts.settle, urls },
    summary,
    suggestedCalculatorConstants: suggested,
    runs
  };
  const jsonPath = path.join(opts.out, `ram-benchmark-${stamp}.json`);
  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2));
  const csv = ['run,mode,tabs,total_private_mb,per_tab_mb,requests,blocked,median_load_ms', ...runs.map((x) => [x.run, x.mode, x.tabs, x.totalPrivateMb, x.perTabMb, x.requestsTotal, x.requestsBlockedTotal, x.medianLoadMs ?? ''].join(','))].join('\n');
  fs.writeFileSync(jsonPath.replace(/\.json$/, '.csv'), csv + '\n');
  console.log(`[RAM-BENCH] Summary: ${JSON.stringify(summary)}`);
  if (suggested) console.log(`[RAM-BENCH] Suggested calculator constants (review first): ${JSON.stringify(suggested)}`);
  console.log(`[RAM-BENCH] Wrote ${path.relative(ROOT, jsonPath)} (+ .csv)`);
}

main().catch((err) => {
  console.error(`[RAM-BENCH] Failed: ${err.message}`);
  process.exit(1);
});
