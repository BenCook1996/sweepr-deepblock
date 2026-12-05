#!/usr/bin/env node
// Build 1200x630 social cards (og:image / twitter:image) for the /vs pages.
//
// Each card shows rows copied VERBATIM from the page's own first <table>, so a
// card never states anything the page does not. The only change to table text
// is the house brand spelling in the header row ("SWEEPR Deepblock" ->
// "Sweepr DeepBlock").
//
// Output names are versioned (website/og/vs-<slug>.<version>.png, hub:
// website/og/vs.<version>.png) because /og/ files are served with an immutable
// cache. When a rendered table row changes, rerun with a new --version and
// update the og:image / twitter:image URLs on the page (TR-70).
//
// Usage: node scripts/build-vs-og-images.mjs [--version v1] [--only <slug>]
// Needs headless Chrome: CHROME_BIN or google-chrome on PATH.

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VS_DIR = path.join(ROOT, 'website', 'vs');
const OUT_DIR = path.join(ROOT, 'website', 'og');
const CHROME = process.env.CHROME_BIN || 'google-chrome';

// First-column labels to render, per page. Chosen to avoid cells that other
// roadmap actions are still changing (Safari rows, "Total Tab & RAM Tamer"
// rename, the browsing-history claim) and cells with dashes.
// null = all body rows (hub), with `cols` limiting the columns shown.
const ROWS = {
  'adblock-plus': ['Default Ad Whitelisting', 'Cookie Pop-Up & Floating Video Blocking', 'URL Tracking Param Stripper', 'Pricing'],
  'adguard-extension': ['Where Filtering Runs', 'Acceptable Ads Whitelist', 'Cookie Pop-Up Handling', 'Pricing'],
  'brave-shields': ['Architecture', 'Cookie Pop-Up Handling', 'Cost'],
  'ghostery-privacy-ad-blocker': ['License & Cost', 'Cookie Pop-Up Handling', 'Tracker & Ad Blocking'],
  'pie-adblock': ['Who Makes It', 'Cookie Auto-Reject and Tab & RAM Tamer'],
  'total-adblock': ['Free 7-Day Trial', 'Year 1 & Year 2 Price'],
  'ublock-origin-lite': ['Price', 'Cookie Pop-Ups & Scroll Unlock', 'Tab & RAM Tamer and Support'],
  'windscribe-robert-adblock': ['Operating Layer', 'YouTube & First-Party SSAI Video Ads', 'Interactive Cookie Banners (GDPR CMPs)', 'URL Tracking Param Stripping (utm_*, fbclid)'],
  index: null,
};
const COLS = { index: 2 };
const RIVAL_OVERRIDE = { 'adguard-extension': 'AdGuard' };

function fail(msg) {
  console.error(`build-vs-og-images: ${msg}`);
  process.exit(1);
}

function parseArgs(argv) {
  const out = { version: 'v1', only: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--version') out.version = argv[++i];
    else if (argv[i] === '--only') out.only = argv[++i];
    else fail(`unknown argument ${argv[i]}`);
  }
  if (!/^v\d+$/.test(out.version || '')) fail('--version must look like v1, v2, ...');
  if (out.only && !(out.only in ROWS)) fail(`--only: unknown slug ${out.only}`);
  return out;
}

function unescapeHtml(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function cellText(raw) {
  return unescapeHtml(raw.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function readTable(slug) {
  const file = path.join(VS_DIR, `${slug}.html`);
  if (!fs.existsSync(file)) fail(`${slug}: missing ${file}`);
  const html = fs.readFileSync(file, 'utf8');
  const table = html.match(/<table[\s\S]*?<\/table>/i);
  if (!table) fail(`${slug}: no <table> found`);
  const rows = [];
  for (const tr of table[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)) {
    const cells = [...tr[0].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((m) => cellText(m[1]));
    if (cells.length) rows.push(cells);
  }
  if (rows.length < 2) fail(`${slug}: table has fewer than 2 rows`);
  return rows;
}

function buildCard(slug) {
  const rows = readTable(slug);
  const header = rows[0].map((c) => c.replace(/SWEEPR Deepblock/g, 'Sweepr DeepBlock'));
  const bodyAll = rows.slice(1);
  let body;
  if (ROWS[slug] === null) {
    body = bodyAll;
  } else {
    body = ROWS[slug].map((label) => {
      const row = bodyAll.find((r) => r[0] === label);
      if (!row) fail(`${slug}: configured row label not found in table: "${label}"`);
      return row;
    });
  }
  const ncols = COLS[slug] || header.length;
  const head = header.slice(0, ncols);
  body = body.map((r) => r.slice(0, ncols));
  if (body.length < 2) fail(`${slug}: fewer than 2 body rows`);

  let heading;
  if (slug === 'index') heading = `How Sweepr DeepBlock compares with ${body.length} ad blockers`;
  else heading = `Sweepr DeepBlock vs ${RIVAL_OVERRIDE[slug] || header[header.length - 1]}`;

  const footer = slug === 'index'
    ? 'Full table: sweeprdeepblock.com/vs'
    : `Full table: sweeprdeepblock.com/vs/${slug}`;

  const all = [heading, footer, ...head, ...body.flat()];
  for (const s of all) {
    if (/[–—]/.test(s)) fail(`${slug}: rendered text contains an en/em dash: "${s}"`);
    if (/Safari/.test(s)) fail(`${slug}: rendered text mentions Safari: "${s}"`);
  }
  return { head, body, heading, footer };
}

function cardHtml({ head, body, heading, footer }) {
  const n = head.length;
  const first = 22;
  const rest = ((100 - first) / (n - 1)).toFixed(2);
  const bodySize = body.length > 5 ? 17 : body.length > 3 ? 18 : 20;
  const clamp = body.length > 5 ? 2 : 3;
  // Shrink a long heading so it fits on one line (about 0.6em per bold glyph
  // across the 1088px content width); the ellipsis stays as a last resort.
  const headingSize = Math.max(30, Math.min(44, Math.floor(1088 / (heading.length * 0.6))));
  const colgroup = `<colgroup><col style="width:${first}%">${`<col style="width:${rest}%">`.repeat(n - 1)}</colgroup>`;
  const th = head.map((c) => `<th>${escapeHtml(c)}</th>`).join('');
  // Brand colour only on columns whose header names Sweepr DeepBlock (the hub's
  // column 1 holds rivals' own prices, so it stays plain).
  const usCols = new Set(head.map((c, i) => (/sweepr/i.test(c) ? i : -1)).filter((i) => i > 0));
  const trs = body
    .map((r) => `<tr>${r.map((c, i) => `<td class="${usCols.has(i) ? 'us' : ''}"><div class="c">${escapeHtml(c)}</div></td>`).join('')}</tr>`)
    .join('');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden;background:#0f172a}
body{font-family:Inter,"Helvetica Neue",Arial,"DejaVu Sans",sans-serif;padding:44px 56px 36px;display:flex;flex-direction:column}
.brand{color:#10b981;font-weight:700;font-size:22px;letter-spacing:.16em}
h1{color:#fff;font-weight:700;font-size:${headingSize}px;line-height:1.2;margin:10px 0 22px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.panel{background:#fff;border-radius:16px;padding:6px 22px;flex:0 1 auto;min-height:0;overflow:hidden}
table{width:100%;border-collapse:collapse;table-layout:fixed}
th{text-align:left;color:#4b5563;font-size:15px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;padding:12px 10px;border-bottom:2px solid #e5e7eb;vertical-align:bottom}
td{color:#111827;font-size:${bodySize}px;line-height:1.3;padding:${body.length > 5 ? 8 : 11}px 10px;border-bottom:1px solid #e5e7eb;vertical-align:top}
tr:last-child td{border-bottom:0}
td:first-child{font-weight:700}
td.us{color:#047857}
.c{display:-webkit-box;-webkit-line-clamp:${clamp};-webkit-box-orient:vertical;overflow:hidden}
.foot{color:#94a3b8;font-size:18px;margin-top:auto;padding-top:16px}
</style></head><body>
<div class="brand">SWEEPR DEEPBLOCK</div>
<h1>${escapeHtml(heading)}</h1>
<div class="panel"><table>${colgroup}<thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>
<div class="foot">${escapeHtml(footer)}</div>
</body></html>`;
}

function pngSize(file) {
  const b = fs.readFileSync(file);
  if (b.length < 24 || b.toString('ascii', 12, 16) !== 'IHDR') fail(`${file}: not a PNG`);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), bytes: b.length };
}

function main() {
  const { version, only } = parseArgs(process.argv.slice(2));
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vs-og-'));
  const slugs = only ? [only] : Object.keys(ROWS);
  try {
    for (const slug of slugs) {
      const card = buildCard(slug);
      const htmlFile = path.join(tmp, `${slug}.html`);
      fs.writeFileSync(htmlFile, cardHtml(card));
      const outName = slug === 'index' ? `vs.${version}.png` : `vs-${slug}.${version}.png`;
      const out = path.join(OUT_DIR, outName);
      const r = spawnSync(CHROME, [
        '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
        '--force-device-scale-factor=1', '--window-size=1200,630',
        `--user-data-dir=${path.join(tmp, 'profile')}`,
        `--screenshot=${out}`, `file://${htmlFile}`,
      ], { timeout: 60000, encoding: 'utf8' });
      if (r.error) fail(`${slug}: could not run ${CHROME}: ${r.error.message}`);
      if (!fs.existsSync(out)) fail(`${slug}: Chrome did not write ${out}\n${r.stderr || ''}`);
      const { w, h, bytes } = pngSize(out);
      if (w !== 1200 || h !== 630) fail(`${outName}: expected 1200x630, got ${w}x${h}`);
      if (bytes >= 1024 * 1024) fail(`${outName}: ${bytes} bytes, must be under 1 MB`);
      console.log(`wrote website/og/${outName} (${w}x${h}, ${bytes} bytes, ${card.body.length} rows)`);
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

main();
