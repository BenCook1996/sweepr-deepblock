import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import zlib from 'node:zlib';

import {
  CANONICAL_ORIGIN,
  ROOT,
  WEBSITE_DIR,
  collectJsonLdFields,
  collectJsonLdTypes,
  decodeXmlEntities,
  extractAllMetaTags,
  extractJsonLdBlocks,
  extractVisibleText,
  findBrowserBinary,
  getFreePort,
  launchHeadlessBrowser,
  normalizeUrlPath,
  parseHtmlAttrs,
  readDynamicDeltaVersion,
  readExtensionManifest,
  removeDirSafe,
  runConcurrent,
  startEphemeralServer as rawStartEphemeralServer
} from '../e2e-helpers.mjs';

export {
  CANONICAL_ORIGIN,
  ROOT,
  WEBSITE_DIR,
  collectJsonLdFields,
  collectJsonLdTypes,
  decodeXmlEntities,
  extractAllMetaTags,
  extractJsonLdBlocks,
  extractVisibleText,
  findBrowserBinary,
  getFreePort,
  launchHeadlessBrowser,
  normalizeUrlPath,
  parseHtmlAttrs,
  readDynamicDeltaVersion,
  readExtensionManifest,
  removeDirSafe,
  runConcurrent
};

export async function startEphemeralServer(opts = {}) {
  const prevCmo = process.env.DISABLE_CMO_SCHEDULER;
  const prevNodeEnv = process.env.NODE_ENV;
  process.env.DISABLE_CMO_SCHEDULER = 'true';
  process.env.NODE_ENV = 'test';
  try {
    return await rawStartEphemeralServer(opts);
  } finally {
    if (prevCmo === undefined) delete process.env.DISABLE_CMO_SCHEDULER;
    else process.env.DISABLE_CMO_SCHEDULER = prevCmo;
    if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = prevNodeEnv;
  }
}

export const EXPECTED_VERSION = '1.4.1';
export const EXPECTED_STATIC_RULES = 36019;
export const EXPECTED_ENABLED_RULESETS = 5;
export const EXPECTED_NAMED_CMPS = 160;
export const EXPECTED_SETUP_EXE_BYTES = 656896;
export const EXPECTED_SETUP_EXE_SHA256 = '9AD9CB175B5C2EF7588EBAEB654A07074C9EB30CF88C7044473B489D83F4AA00';
export const EXPECTED_APK_BYTES = 29217;

export const EXTENSION_DIR = path.join(ROOT, 'extension');
export const DIST_DIR = path.join(ROOT, 'dist');
export const STORE_LISTINGS_DIR = path.join(DIST_DIR, 'store-listings');
export const INSTALLER_DIR = path.join(ROOT, 'installer');
export const MOBILE_DIR = path.join(ROOT, 'mobile');
export const DATA_DIR = path.join(ROOT, 'data');
export const SCRIPTS_DIR = path.join(ROOT, 'scripts');

export const CORE_WEBSITE_PAGES = [
  { route: '/', file: 'website/index.html' },
  { route: '/pricing', file: 'website/pricing.html' },
  { route: '/download', file: 'website/download.html' },
  { route: '/benchmarks', file: 'website/benchmarks.html' },
  { route: '/tools/test-lab', file: 'website/tools/test-lab.html' },
  { route: '/order', file: 'website/order.html' },
  { route: '/support', file: 'website/support.html' },
  { route: '/privacy', file: 'website/privacy.html' },
  { route: '/terms', file: 'website/terms.html' },
  { route: '/refund', file: 'website/refund.html' },
  { route: '/tools/browser-ram-calculator', file: 'website/tools/browser-ram-calculator.html' }
];

export function resolveRepoPath(relPath) {
  return path.isAbsolute(relPath) ? relPath : path.join(ROOT, relPath);
}

export function fileExists(relPath) {
  return fs.existsSync(resolveRepoPath(relPath));
}

export function readText(relPath) {
  return fs.readFileSync(resolveRepoPath(relPath), 'utf8');
}

export function readJson(relPath) {
  return JSON.parse(readText(relPath));
}

export function stripHtmlComments(html) {
  return String(html || '').replace(/<!--[\s\S]*?-->/g, '');
}

export function stripNonRenderedHtml(html) {
  return stripHtmlComments(
    String(html || '')
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
  );
}

const HTML_NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  pound: '£',
  euro: '€',
  yen: '¥',
  copy: '©',
  reg: '®',
  trade: '™',
  middot: '·',
  rarr: '→',
  larr: '←',
  mdash: '—',
  ndash: '–',
  rsquo: '’',
  lsquo: '‘',
  ldquo: '“',
  rdquo: '”',
  hellip: '…',
  times: '×',
  mu: 'μ'
};

export function decodeHtmlEntities(str) {
  return String(str || '').replace(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z]+));/gi, (match, dec, hex, named) => {
    if (dec !== undefined) {
      const code = Number(dec);
      if (code === 181 || code === 956) return 'μ';
      return Number.isFinite(code) && code > 0 && code <= 0x10FFFF ? String.fromCodePoint(code) : match;
    }
    if (hex !== undefined) {
      const code = parseInt(hex, 16);
      if (code === 0xb5 || code === 0x3bc) return 'μ';
      return Number.isFinite(code) && code > 0 && code <= 0x10FFFF ? String.fromCodePoint(code) : match;
    }
    const key = named.toLowerCase();
    return Object.prototype.hasOwnProperty.call(HTML_NAMED_ENTITIES, key) ? HTML_NAMED_ENTITIES[key] : match;
  });
}

export function normalizePathname(pathname) {
  if (!pathname) return '';
  if (pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function extractMainHtml(html) {
  const clean = stripNonRenderedHtml(html);
  const match = clean.match(/<main\b(?:[^>"']|"[^"]*"|'[^']*')*>([\s\S]*?)<\/main>/i);
  return match ? match[1] : null;
}

export function extractHeaderFooterHtml(html) {
  const clean = stripNonRenderedHtml(html);
  const withoutMain = clean.replace(/<main\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/main>/gi, '\n');
  const blocks = [];
  for (const re of [
    /<header\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/header>/gi,
    /<nav\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/nav>/gi,
    /<footer\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/footer>/gi
  ]) {
    for (const m of withoutMain.matchAll(re)) {
      blocks.push(m[0]);
    }
  }
  return blocks.join('\n');
}

export function extractAnchors(fragment) {
  const out = [];
  if (!fragment) return out;
  const clean = stripNonRenderedHtml(fragment);
  for (const m of clean.matchAll(/<a\b((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)<\/a>/gi)) {
    const attrs = parseHtmlAttrs(m[1]);
    const href = decodeXmlEntities((attrs.href || '').trim());
    let pathname = '';
    let isSameOrigin = false;
    if (href && !href.startsWith('#') && !/^(mailto:|tel:|javascript:)/i.test(href)) {
      try {
        const u = new URL(href, CANONICAL_ORIGIN);
        if (u.origin === CANONICAL_ORIGIN) {
          isSameOrigin = true;
          pathname = normalizePathname(u.pathname || '/');
        }
      } catch {
        // Ignore unparseable hrefs
      }
    }
    out.push({
      href,
      path: pathname,
      isSameOrigin,
      text: extractVisibleText(m[2]),
      rel: (attrs.rel || '').trim(),
      attrs
    });
  }
  return out;
}

export function extractImgSources(fragment) {
  const out = [];
  if (!fragment) return out;
  const clean = stripNonRenderedHtml(fragment);
  for (const m of clean.matchAll(/<img\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi)) {
    const attrs = parseHtmlAttrs(m[1]);
    out.push({
      src: decodeXmlEntities((attrs.src || '').trim()),
      alt: decodeXmlEntities((attrs.alt || '').trim()),
      width: attrs.width || '',
      height: attrs.height || '',
      attrs
    });
  }
  return out;
}

export function listRepoFilesRecursive(relDir, extFilter = null) {
  const rootAbs = resolveRepoPath(relDir);
  const out = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(abs);
      } else if (!extFilter || abs.endsWith(extFilter)) {
        out.push(abs);
      }
    }
  };
  if (fs.existsSync(rootAbs)) walk(rootAbs);
  return out.sort();
}

export function extractAboveTheFoldSnippet(html, limit = 6000) {
  const main = extractMainHtml(html);
  const scope = main !== null ? main : String(html || '');
  const text = extractVisibleText(scope);
  return text.slice(0, limit);
}

export async function fetchWithRetry(url, opts = {}, retries = 2) {
  let lastErr;
  for (let i = 0; i <= retries; i += 1) {
    try {
      const mergedOpts = {
        signal: opts.signal || AbortSignal.timeout(15000),
        ...opts
      };
      return await fetch(url, mergedOpts);
    } catch (err) {
      lastErr = err;
      if (i < retries) {
        await new Promise((r) => setTimeout(r, 75 * (i + 1)));
      }
    }
  }
  throw lastErr;
}

export async function fetchJson(url, opts = {}, retries = 2) {
  const res = await fetchWithRetry(url, opts, retries);
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch (err) {
    throw new Error(`Invalid JSON from ${url} (HTTP ${res.status}): ${err.message}; body=${text.slice(0, 200)}`);
  }
  return { status: res.status, headers: res.headers, json, text };
}

export function readZipEntries(filePathOrBuffer, { includeData = false } = {}) {
  const buf = Buffer.isBuffer(filePathOrBuffer)
    ? filePathOrBuffer
    : fs.readFileSync(resolveRepoPath(filePathOrBuffer));

  if (buf.length < 22) {
    throw new Error(`ZIP buffer too small (${buf.length} bytes)`);
  }

  let eocdOffset = -1;
  const minOffset = Math.max(0, buf.length - 65557);
  for (let i = buf.length - 22; i >= minOffset; i -= 1) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error('ZIP End of Central Directory (EOCD) signature not found');
  }

  const totalEntries = buf.readUInt16LE(eocdOffset + 10);
  const cdSize = buf.readUInt32LE(eocdOffset + 12);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);

  if (cdOffset + cdSize > buf.length) {
    throw new Error(`ZIP central directory out of bounds (offset=${cdOffset}, size=${cdSize}, len=${buf.length})`);
  }

  const entries = [];
  let ptr = cdOffset;
  for (let i = 0; i < totalEntries; i += 1) {
    if (ptr + 46 > buf.length || buf.readUInt32LE(ptr) !== 0x02014b50) {
      throw new Error(`Invalid ZIP central directory header at offset ${ptr}`);
    }
    const method = buf.readUInt16LE(ptr + 10);
    const crc32 = buf.readUInt32LE(ptr + 16);
    const compressedSize = buf.readUInt32LE(ptr + 20);
    const uncompressedSize = buf.readUInt32LE(ptr + 24);
    const nameLen = buf.readUInt16LE(ptr + 28);
    const extraLen = buf.readUInt16LE(ptr + 30);
    const commentLen = buf.readUInt16LE(ptr + 32);
    const localHeaderOffset = buf.readUInt32LE(ptr + 42);
    if (ptr + 46 + nameLen + extraLen + commentLen > buf.length) {
      throw new Error(
        `ZIP central directory entry #${i} out of bounds (ptr=${ptr}, nameLen=${nameLen}, extraLen=${extraLen}, commentLen=${commentLen}, len=${buf.length})`
      );
    }
    const name = buf.subarray(ptr + 46, ptr + 46 + nameLen).toString('utf8');

    const entry = {
      name,
      method,
      crc32,
      compressedSize,
      uncompressedSize,
      localHeaderOffset
    };

    if (includeData) {
      if (localHeaderOffset + 30 > buf.length || buf.readUInt32LE(localHeaderOffset) !== 0x04034b50) {
        throw new Error(`Invalid ZIP local file header for "${name}" at offset ${localHeaderOffset}`);
      }
      const lfhNameLen = buf.readUInt16LE(localHeaderOffset + 26);
      const lfhExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
      const dataStart = localHeaderOffset + 30 + lfhNameLen + lfhExtraLen;
      const dataEnd = dataStart + compressedSize;
      if (dataEnd > buf.length) {
        throw new Error(`ZIP entry "${name}" data out of bounds`);
      }
      const rawSlice = buf.subarray(dataStart, dataEnd);
      if (method === 0) {
        entry.data = Buffer.from(rawSlice);
      } else if (method === 8) {
        entry.data = zlib.inflateRawSync(rawSlice);
      } else {
        throw new Error(`Unsupported ZIP compression method ${method} for "${name}"`);
      }
    }

    entries.push(entry);
    ptr += 46 + nameLen + extraLen + commentLen;
  }

  return entries;
}

export function inspectBinaryMagic(filePathOrBuffer, { includeZipEntries = true } = {}) {
  const buf = Buffer.isBuffer(filePathOrBuffer)
    ? filePathOrBuffer
    : fs.readFileSync(resolveRepoPath(filePathOrBuffer));

  const size = buf.length;
  const magicBytes = buf.subarray(0, 4);
  const magicHex = magicBytes.toString('hex');
  const magicAscii = buf.subarray(0, 2).toString('ascii');

  let isPeExe = false;
  let eLfanew = null;
  if (size >= 64 && buf[0] === 0x4d && buf[1] === 0x5a) {
    eLfanew = buf.readUInt32LE(60);
    if (eLfanew >= 64 && eLfanew + 4 <= size) {
      isPeExe =
        buf[eLfanew] === 0x50 &&
        buf[eLfanew + 1] === 0x45 &&
        buf[eLfanew + 2] === 0x00 &&
        buf[eLfanew + 3] === 0x00;
    }
  }

  const isZip = size >= 22 && buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04; // PK\x03\x04

  let entries = null;
  let zipError = null;
  if (isZip && includeZipEntries) {
    try {
      entries = readZipEntries(buf);
    } catch (err) {
      zipError = err.message;
    }
  }

  return {
    size,
    magicHex,
    magicAscii,
    isPeExe,
    eLfanew,
    isZip,
    entries,
    zipError
  };
}

export function openCrmDbReadOnly(relPath = 'data/sweepr-crm.db') {
  const absPath = resolveRepoPath(relPath);
  return new DatabaseSync(absPath, { readOnly: true });
}

export function computeMonthlyEqMinor(amountMinor, months = 12) {
  return Math.round(Number(amountMinor) / months);
}

export function formatCurrencyMinor(
  amountMinor,
  { symbol = '£', symbolPosition = 'prefix', zeroDecimal = false } = {}
) {
  const numStr = zeroDecimal
    ? Math.round(amountMinor).toLocaleString('en-US')
    : (amountMinor / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return symbolPosition === 'suffix' ? `${numStr}${symbol}` : `${symbol}${numStr}`;
}

export async function startStaticAuditServer() {
  const port = await getFreePort();
  const auditHtmlPath = path.join(ROOT, 'content-effort-audit.html');
  const srv = http.createServer((req, res) => {
    const reqPath = (req.url || '/').split('?')[0];
    if (reqPath === '/favicon.ico') {
      res.writeHead(204, { 'Content-Length': 0 });
      res.end();
      return;
    }
    if (reqPath === '/content-effort-audit.html' || reqPath === '/') {
      const body = fs.readFileSync(auditHtmlPath);
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Length': body.length
      });
      res.end(body);
      return;
    }
    if (reqPath.startsWith('/data/') && reqPath.endsWith('.json')) {
      const target = path.join(DATA_DIR, path.basename(reqPath));
      if (fs.existsSync(target)) {
        const body = fs.readFileSync(target);
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Length': body.length
        });
        res.end(body);
        return;
      }
    }
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  });

  await new Promise((resolve, reject) => {
    srv.once('error', reject);
    srv.listen(port, '127.0.0.1', () => resolve());
  });

  const url = `http://127.0.0.1:${port}/content-effort-audit.html`;
  const stop = () =>
    new Promise((resolve) => {
      srv.closeAllConnections?.();
      srv.close(() => resolve());
    });

  return { port, url, stop };
}

export async function resolveAuditDashboardUrl({ allowFallback = false } = {}) {
  const targetUrl = process.env.AUDIT_DASHBOARD_URL || 'http://localhost:4173/content-effort-audit.html';
  try {
    const res = await fetchWithRetry(targetUrl, { signal: AbortSignal.timeout(8000) }, 2);
    const ok = res.status === 200;
    await res.body?.cancel().catch(() => {});
    if (ok) {
      return {
        url: targetUrl,
        isLive4173: targetUrl.includes('localhost:4173') || targetUrl.includes('127.0.0.1:4173'),
        reachable: true,
        stop: async () => {}
      };
    }
  } catch {}

  if (allowFallback) {
    const staticSrv = await startStaticAuditServer();
    return {
      url: staticSrv.url,
      isLive4173: false,
      reachable: true,
      stop: staticSrv.stop
    };
  }

  return {
    url: targetUrl,
    isLive4173: false,
    reachable: false,
    stop: async () => {}
  };
}

export async function auditImagesInPage(page, { timeoutMs = 15000 } = {}) {
  const safeTimeoutMs = Math.max(1000, Math.min(20000, Number(timeoutMs) || 15000));
  const result = await page.evaluate(`(async () => {
    const origin = location.origin;
    const isLocalOrCanonical = (raw) => {
      if (!raw || raw.startsWith('data:') || raw.startsWith('blob:')) return true;
      if (/^\\/(?!\\/)/.test(raw)) return true;
      try {
        const u = new URL(raw, origin);
        return u.origin === origin || u.origin === 'https://sweeprdeepblock.com';
      } catch {
        return false;
      }
    };
    const isImgReady = (img) =>
      Boolean(img.complete) && Number(img.naturalWidth || 0) > 0 && Number(img.naturalHeight || 0) > 0;
    const snapshotImg = (img) => {
      const src = img.getAttribute('src') || '';
      const currentSrc = img.currentSrc || '';
      const inMain = Boolean(img.closest('main'));
      return {
        src,
        currentSrc,
        alt: img.getAttribute('alt') || '',
        loading: (img.getAttribute('loading') || '').trim().toLowerCase(),
        inMain,
        isLocalOrCanonical: isLocalOrCanonical(src),
        complete: Boolean(img.complete),
        naturalWidth: Number(img.naturalWidth || 0),
        naturalHeight: Number(img.naturalHeight || 0),
        width: Number(img.getBoundingClientRect().width || 0),
        height: Number(img.getBoundingClientRect().height || 0)
      };
    };

    // 1. Strict pre-scroll check for eager (non-lazy) images
    const eagerBeforeScroll = Array.from(document.images)
      .map(snapshotImg)
      .filter((i) => i.loading !== 'lazy');
    const eagerBroken = eagerBeforeScroll.filter(
      (i) => !i.complete || i.naturalWidth <= 0 || i.naturalHeight <= 0
    );

    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const waitFrames = (count = 2) =>
      Promise.race([
        new Promise((resolve) => {
          let left = Math.max(1, count);
          const step = () => {
            left -= 1;
            if (left <= 0) resolve();
            else requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }),
        sleep(250)
      ]);

    // 2. Deterministically scroll every incomplete/lazy <img> into viewport center
    //    with rAF ticks so Blink's LazyLoadImageObserver triggers all fetches.
    const initialX = window.scrollX || 0;
    const initialY = window.scrollY || 0;
    const initialPending = Array.from(document.images).filter((img) => !isImgReady(img));

    if (initialPending.length > 0) {
      for (const img of initialPending) {
        if (isImgReady(img) || img.complete) continue;
        if (img.getClientRects().length > 0) {
          img.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'nearest' });
          await waitFrames(2);
          const triggerDeadline = Date.now() + 250;
          while (!img.currentSrc && !img.complete && Date.now() < triggerDeadline) {
            await sleep(25);
          }
        }
      }

      const deadline = Date.now() + ${safeTimeoutMs};
      let rrIdx = 0;
      let settledBrokenStreak = 0;
      while (Date.now() < deadline) {
        const pending = Array.from(document.images).filter((img) => !isImgReady(img));
        if (pending.length === 0) break;

        const allSettledBroken = pending.every((img) => Boolean(img.complete));
        if (allSettledBroken) {
          settledBrokenStreak += 1;
          if (settledBrokenStreak >= 3) break;
        } else {
          settledBrokenStreak = 0;
        }

        const unstartedVisible = pending.filter(
          (img) => !img.complete && !img.currentSrc && img.getClientRects().length > 0
        );
        if (unstartedVisible.length > 0) {
          const target = unstartedVisible[rrIdx % unstartedVisible.length];
          rrIdx += 1;
          target.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'nearest' });
          await waitFrames(2);
          const triggerDeadline = Date.now() + 200;
          while (!target.currentSrc && !target.complete && Date.now() < triggerDeadline) {
            await sleep(25);
          }
        } else {
          await sleep(50);
        }
      }

      window.scrollTo({ left: initialX, top: initialY, behavior: 'instant' });
      await waitFrames(1);
    }

    const imgs = Array.from(document.images).map(snapshotImg);
    const broken = imgs.filter((i) => !i.complete || i.naturalWidth <= 0 || i.naturalHeight <= 0);
    const externalInMain = imgs.filter((i) => i.inMain && !i.isLocalOrCanonical);
    return { total: imgs.length, broken, eagerBroken, externalInMain, images: imgs };
  })()`);
  const bannedStock = (result.images || []).filter(
    (i) => BANNED_STOCK_HEADSHOT_RE.test(i.src || '') || BANNED_STOCK_HEADSHOT_RE.test(i.currentSrc || '')
  );
  return { ...result, bannedStock };
}

export async function auditContentEffortDashboard(pageOrMgr, url) {
  const origin = new URL(url).origin;
  let page = pageOrMgr;
  let cdpAudit;
  if (typeof pageOrMgr?.navigateAndAuditSafe === 'function') {
    const res = await pageOrMgr.navigateAndAuditSafe(url, origin);
    page = res.page;
    cdpAudit = res.audit;
  } else {
    cdpAudit = await pageOrMgr.navigateAndAudit(url, origin);
  }
  const dom = await page.evaluate(`(() => {
    const textOf = (sel) => {
      const el = document.querySelector(sel);
      return el ? el.textContent.replace(/\\s+/g, ' ').trim() : null;
    };
    const roadmapRows = Array.from(document.querySelectorAll('#roadmapContainer .task-row')).map((row) => {
      const chk = row.querySelector('.task-check');
      const title = row.querySelector('.task-title');
      return {
        id: chk ? chk.getAttribute('data-id') : null,
        checked: Boolean(chk && chk.checked),
        doneClass: row.classList.contains('done'),
        title: title ? title.textContent.trim() : '',
        desc: (row.querySelector('.task-desc')?.textContent || '').trim()
      };
    });
    const pillars = Array.from(document.querySelectorAll('#pillarGrid .pillar-card')).map((card) => ({
      num: card.querySelector('.pillar-num')?.textContent?.trim() || '',
      name: card.querySelector('.pillar-name')?.textContent?.trim() || '',
      gradeBig: card.querySelector('.pillar-grade-big')?.textContent?.trim() || '',
      proj: card.querySelector('.pillar-proj')?.textContent?.trim() || ''
    }));
    const inventoryRows = Array.from(document.querySelectorAll('#inventoryBody tr')).map((tr) => ({
      badge: tr.querySelector('.tag')?.textContent?.trim() || '',
      claim: tr.querySelector('.td-title')?.textContent?.trim() || '',
      text: tr.textContent.replace(/\\s+/g, ' ').trim()
    }));
    const journeys = Array.from(document.querySelectorAll('#journeyGrid .journey-card')).map((card) => ({
      from: card.querySelector('.journey-step code')?.textContent?.trim() || '',
      tag: card.querySelector('.journey-step .tag')?.textContent?.trim() || '',
      text: card.textContent.replace(/\\s+/g, ' ').trim()
    }));
    const matrixRows = Array.from(document.querySelectorAll('#matrixBody tr')).map((tr) => {
      const tds = tr.querySelectorAll('td');
      return {
        route: tr.querySelector('.td-title')?.textContent?.trim() || '',
        grades: Array.from(tr.querySelectorAll('.g-pill')).map((g) => g.textContent.trim()),
        intentLabel: tds[2]?.querySelector('.tag')?.textContent?.trim() || '',
        action: tds.length ? tds[tds.length - 1].textContent.replace(/\\s+/g, ' ').trim() : '',
        text: tr.textContent.replace(/\\s+/g, ' ').trim()
      };
    });
    return {
      title: document.title,
      heroCurrentGrade: textOf('#heroCurrentGrade'),
      heroProjGrade: textOf('#heroProjGrade'),
      heroProjScore: textOf('#heroProjScore'),
      heroDoneCount: textOf('#heroDoneCount'),
      heroTotalCount: textOf('#heroTotalCount'),
      dockBadge: textOf('#dockBadge'),
      dockScoreText: textOf('#dockScoreText'),
      dockRemaining: textOf('#dockRemaining'),
      dockCountText: textOf('#dockCountText'),
      dockBarWidth: document.getElementById('dockBarFill')?.style?.width || '',
      hasExportBtn: Boolean(document.getElementById('exportBtn')),
      hasResetBtn: Boolean(document.getElementById('resetBtn')),
      inventoryCount: inventoryRows.length,
      inventoryRows,
      pillarCount: pillars.length,
      pillars,
      journeyCount: journeys.length,
      journeys,
      matrixCount: matrixRows.length,
      matrixRows,
      roadmapGroupCount: document.querySelectorAll('#roadmapContainer .roadmap-group').length,
      roadmapCount: roadmapRows.length,
      roadmapRows,
      bodyTextSnippet: (document.body?.innerText || '').slice(0, 4000)
    };
  })()`);
  return { cdpAudit, dom, page };
}

export const CORP_ENTITY_RE = /(?:SWEEPR\s+(?:Global\s+)?Limited|\bGlobal\s+Limited\b|\bLtd\.?\b|\bInc\.?\b|\bLLC\b)/i;
export const SWEEPR_CORP_ENTITY_RE = /(?:SWEEPR\s+(?:Global\s+)?Limited|SWEEPR\s+Global\s+Ltd|SWEEPR\s+Inc\b|\bGlobal\s+Limited\b)/i;
export const BANNED_CMP_OVERCLAIM_RE = /150\s*\+\s*(?:[a-z]+\s+){0,2}(?:GDPR|CCPA|consent|cookie|CMP)/i;
export const BANNED_LATENCY_RE = /(?:<\s*50\s*(?:ms|milliseconds)|sub-50\s*(?:ms|milliseconds)|under\s+50\s*(?:ms|milliseconds)|less\s+than\s+50\s*(?:ms|milliseconds)|38\s*ms|<\s*15\s*[uμµ]s|15\s*[uμµ]s)/i;
export const BANNED_STOCK_HEADSHOT_RE = /(?:images\.unsplash\.com|pexels\.com\/photos|shutterstock\.com|istockphoto\.com|randomuser\.me\/api\/portraits|i\.pravatar\.cc|thispersondoesnotexist)/i;
export const BANNED_FAKE_BIO_RE = /\b(?:Chief\s+Executive\s+Officer|CEO\s*&\s*Co-?Founder|VP\s+of\s+Engineering|Chief\s+Technology\s+Officer|Head\s+of\s+Security\s+Research)\b/i;

const TRANSPARENT_PNG_1X1_B64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const NOOP_JS_B64 = Buffer.from('/* e2e external noop */\n', 'utf8').toString('base64');

export function extractCopyrightOperatorText(html) {
  const clean = stripNonRenderedHtml(html);
  const snippets = [];
  for (const m of clean.matchAll(/<meta\s+name=["']author["'][^>]*>/gi)) {
    snippets.push(m[0]);
  }
  const text = decodeHtmlEntities(extractVisibleText(clean));
  for (const re of [
    /(?:©|&copy;)\s*20\d{2}[^.\n]{0,140}/gi,
    /Last\s+Updated:[^.\n]{0,140}/gi,
    /(?:Data\s+Controller|sole\s+trader|operated\s+by|owned\s+by)[^.\n]{0,160}/gi
  ]) {
    for (const m of text.matchAll(re)) {
      snippets.push(m[0]);
    }
  }
  return snippets.join('\n');
}

export async function attachExternalNetworkStub(wsUrl, targetId) {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    let settled = false;
    const finish = (fn, val) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn(val);
    };
    const timer = setTimeout(() => finish(reject, new Error('Aux CDP WebSocket open timeout')), 10000);
    ws.addEventListener('open', () => finish(resolve));
    ws.addEventListener('error', (err) => finish(reject, new Error(`Aux CDP WebSocket error: ${err?.message || err?.type}`)));
  });

  let nextId = 1;
  const pending = new Map();
  let closed = false;

  const send = (method, params = {}, sessionId = undefined, timeoutMs = 10000) => {
    if (closed || ws.readyState !== WebSocket.OPEN) {
      return Promise.reject(new Error(`Aux CDP closed before ${method}`));
    }
    return new Promise((resolve, reject) => {
      const id = nextId++;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`Aux CDP timeout (${timeoutMs}ms): ${method}`));
      }, timeoutMs);
      pending.set(id, { resolve, reject, timer });
      const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
      ws.send(JSON.stringify(payload));
    });
  };

  let auxSessionId = null;
  ws.addEventListener('message', (ev) => {
    let msg;
    try {
      msg = JSON.parse(typeof ev.data === 'string' ? ev.data : ev.data.toString());
    } catch {
      return;
    }
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject, timer } = pending.get(msg.id);
      clearTimeout(timer);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(`Aux CDP error ${msg.error.code}: ${msg.error.message}`));
      else resolve(msg.result);
    } else if (msg.method === 'Fetch.requestPaused' && msg.sessionId === auxSessionId) {
      const pr = msg.params || {};
      const reqUrl = pr.request?.url || '';
      const rt = pr.resourceType || '';
      let isLocal = false;
      try {
        const u = new URL(reqUrl);
        isLocal = u.hostname === '127.0.0.1' || u.hostname === 'localhost' || u.hostname === '[::1]';
      } catch {
        isLocal = false;
      }

      if (isLocal) {
        send('Fetch.continueRequest', { requestId: pr.requestId }, auxSessionId).catch(() => {});
        return;
      }

      const isImage =
        rt === 'Image' ||
        /\.(?:png|jpe?g|webp|gif|svg|ico)(?:$|\?)/i.test(reqUrl) ||
        /postyourstartup\.com\/api\/badge/i.test(reqUrl);
      const isCss = rt === 'Stylesheet' || /fonts\.googleapis\.com/i.test(reqUrl);
      const isFont = rt === 'Font' || /fonts\.gstatic\.com/i.test(reqUrl);

      const responseHeaders = [
        {
          name: 'Content-Type',
          value: isImage
            ? 'image/png'
            : isCss
            ? 'text/css; charset=utf-8'
            : isFont
            ? 'font/woff2'
            : 'application/javascript; charset=utf-8'
        }
      ];
      const body = isImage ? TRANSPARENT_PNG_1X1_B64 : isCss || isFont ? '' : NOOP_JS_B64;

      send(
        'Fetch.fulfillRequest',
        {
          requestId: pr.requestId,
          responseCode: 200,
          responseHeaders,
          body
        },
        auxSessionId
      ).catch(() => {});
    }
  });

  ws.addEventListener('close', () => {
    closed = true;
    for (const { reject, timer } of pending.values()) {
      clearTimeout(timer);
      reject(new Error('Aux CDP closed'));
    }
    pending.clear();
  });

  try {
    const attached = await send('Target.attachToTarget', { targetId, flatten: true });
    auxSessionId = attached.sessionId;
    await send(
      'Fetch.enable',
      {
        patterns: [{ urlPattern: 'https://*', requestStage: 'Request' }]
      },
      auxSessionId
    );
  } catch (err) {
    closed = true;
    try { ws.close(); } catch {}
    throw err;
  }

  return {
    async close() {
      if (!closed && auxSessionId) {
        await send('Fetch.disable', {}, auxSessionId, 2000).catch(() => {});
        await send('Target.detachFromTarget', { sessionId: auxSessionId }, undefined, 2000).catch(() => {});
      }
      closed = true;
      for (const { timer } of pending.values()) clearTimeout(timer);
      pending.clear();
      try { ws.close(); } catch {}
    }
  };
}

export async function startEphemeralServerWithRetry({ timeoutMs = 45000, retries = 1 } = {}) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await startEphemeralServer({ timeoutMs });
    } catch (err) {
      lastErr = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 300));
      }
    }
  }
  throw lastErr;
}

export async function launchHeadlessBrowserWithRetry({ timeoutMs = 60000, retries = 1 } = {}) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await launchHeadlessBrowser({ timeoutMs });
    } catch (err) {
      lastErr = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 500));
      }
    }
  }
  throw lastErr;
}

export function createSharedBrowserManager({ timeoutMs = 60000, retries = 1 } = {}) {
  let browser = null;
  let page = null;
  let netStub = null;

  async function ensurePage() {
    if (!browser) {
      browser = await launchHeadlessBrowserWithRetry({ timeoutMs, retries });
    }
    if (!page) {
      try {
        page = await browser.newPage();
        netStub = await attachExternalNetworkStub(browser.wsUrl, page.targetId);
      } catch (err) {
        await netStub?.close().catch(() => {});
        netStub = null;
        await page?.close().catch(() => {});
        page = null;
        await browser.close().catch(() => {});
        browser = await launchHeadlessBrowserWithRetry({ timeoutMs, retries });
        page = await browser.newPage();
        netStub = await attachExternalNetworkStub(browser.wsUrl, page.targetId);
      }
    }
    return page;
  }

  async function resetPage() {
    if (netStub) {
      await netStub.close().catch(() => {});
      netStub = null;
    }
    if (page) {
      await page.close().catch(() => {});
      page = null;
    }
  }

  async function close() {
    await resetPage();
    if (browser) {
      await browser.close().catch(() => {});
      browser = null;
    }
  }

  async function navigateAndAuditSafe(url, originPrefix, waitLoadMs = 45000) {
    let lastErr;
    for (let attempt = 0; attempt <= 1; attempt += 1) {
      const p = await ensurePage();
      try {
        const audit = await p.navigateAndAudit(url, originPrefix, waitLoadMs);
        return { page: p, audit };
      } catch (err) {
        lastErr = err;
        if (attempt === 0 && /Page\.loadEventFired timed out|CDP (?:connection already|WebSocket) closed|Renderer target crashed/i.test(String(err?.message || err))) {
          await resetPage();
          if (/CDP (?:connection already|WebSocket) closed|Renderer target crashed/i.test(String(err?.message || err)) && browser) {
            await browser.close().catch(() => {});
            browser = null;
          }
          continue;
        }
        throw err;
      }
    }
    throw lastErr;
  }

  return { ensurePage, resetPage, close, navigateAndAuditSafe };
}

export async function waitForOrderHydration(page, expectedPlan = null, { timeoutMs = 8000 } = {}) {
  const deadline = Date.now() + timeoutMs;
  const targetPlanJson = JSON.stringify(expectedPlan);
  while (Date.now() < deadline) {
    const state = await page.evaluate(`(() => {
      const cfg = typeof checkoutConfig !== 'undefined' ? checkoutConfig : null;
      const cfgReady = Boolean(cfg && cfg.pricing && cfg.plans);
      const curPlan = typeof selectedPlan !== 'undefined' ? selectedPlan : null;
      const top = document.getElementById('productPriceTop')?.textContent?.trim() || '';
      const sub = document.getElementById('productPriceSub')?.textContent?.trim() || '';
      const total = document.getElementById('totalTodayText')?.textContent?.trim() || '';
      if (!cfgReady || !top || !sub) return { ready: false, reason: 'config_or_dom_missing', top, sub, curPlan };
      const target = ${targetPlanJson};
      if (target && curPlan !== target) return { ready: false, reason: 'plan_mismatch', top, sub, curPlan };
      const planObj = curPlan && cfg.plans ? cfg.plans[curPlan] : null;
      if (planObj && planObj.formatted && top !== planObj.formatted) {
        return { ready: false, reason: 'top_price_not_updated', top, expectedTop: planObj.formatted, curPlan };
      }
      return { ready: true, top, sub, total, curPlan };
    })()`);
    if (state && state.ready) {
      return state;
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error(`Timed out after ${timeoutMs}ms waiting for /order hydration (expectedPlan=${expectedPlan})`);
}

export function assertCleanCdpAudit(
  audit,
  label,
  { allowFavicon404 = false, allowThirdPartyPaymentManifest = false } = {}
) {
  assert.deepEqual(audit.consoleErrors, [], `${label}: unexpected consoleErrors`);
  assert.deepEqual(audit.pageExceptions, [], `${label}: unexpected pageExceptions`);
  assert.deepEqual(audit.sameOriginFailures, [], `${label}: unexpected sameOriginFailures`);
  assert.deepEqual(audit.fetchErrors || [], [], `${label}: unexpected fetchErrors`);

  let filteredLogs = [...(audit.logErrors || [])];
  if (allowThirdPartyPaymentManifest) {
    filteredLogs = filteredLogs.filter(
      (msg) => !/^other: Unable to download payment manifest "https:\/\/pay\.google\.com\//i.test(msg)
    );
  }

  if (allowFavicon404) {
    const nonFaviconBad = (audit.sameOriginBadResponses || []).filter(
      (r) => !(r.status === 404 && /\/favicon\.ico(?:$|\?)/i.test(r.url || ''))
    );
    assert.deepEqual(nonFaviconBad, [], `${label}: unexpected sameOriginBadResponses`);
    const hadOnlyFavicon404 =
      (audit.sameOriginBadResponses || []).length > 0 && nonFaviconBad.length === 0;
    if (hadOnlyFavicon404) {
      filteredLogs = filteredLogs.filter(
        (msg) => !/^network: Failed to load resource: the server responded with a status of 404/i.test(msg)
      );
    }
    assert.deepEqual(filteredLogs, [], `${label}: unexpected logErrors`);
  } else {
    assert.deepEqual(audit.sameOriginBadResponses, [], `${label}: unexpected sameOriginBadResponses`);
    assert.deepEqual(filteredLogs, [], `${label}: unexpected logErrors`);
  }
}
