#!/usr/bin/env node
/**
 * Sweepr DeepBlock: insert real before/after proof captures (roadmap action P1-17).
 *
 * The owner captures each page's named site in a desktop browser with the extension
 * off and then on (same URL, same day), saves the pair as
 *   website/img/proof/<slug>-off.webp and website/img/proof/<slug>-on.webp
 * and fills in the "captured" record for that page in scripts/proof-captures.json.
 * This script then adds the figure to the page. It never invents a capture: a page is
 * only changed when both image files exist and the record is complete.
 *
 * Usage:
 *   node scripts/insert-proof-captures.mjs --check     list the state of every page, change nothing
 *   node scripts/insert-proof-captures.mjs             insert or refresh figures for captured pages
 *   Options: --root <dir> (default: repo root), --manifest <file> (default: scripts/proof-captures.json)
 *
 * It does not touch sitemap.xml, IndexNow, <title>, <h1>, meta, canonical or JSON-LD,
 * and it skips protected ranking pages ("protected": true) until a tribunal ruling allows the edit.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? path.resolve(args[i + 1]) : fallback;
};
const ROOT = opt('--root', path.resolve(__dirname, '..'));
const MANIFEST = opt('--manifest', path.join(ROOT, 'scripts', 'proof-captures.json'));
const CHECK_ONLY = args.includes('--check');
const EXTENSION_VERSION = 'v1.4.1';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const START = '<!-- proof-capture:start -->';
const END = '<!-- proof-capture:end -->';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function isWebp(file) {
  if (!fs.existsSync(file)) return false;
  const fd = fs.openSync(file, 'r');
  const buf = Buffer.alloc(12);
  const n = fs.readSync(fd, buf, 0, 12, 0);
  fs.closeSync(fd);
  return n === 12 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP';
}

function problems(entry) {
  const c = entry.captured;
  const out = [];
  if (!entry.siteLabel) out.push('siteLabel is empty');
  if (!c.url || !/^https?:\/\//.test(c.url)) out.push('captured.url must be the full page URL');
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(c.date || '');
  if (!d) out.push('captured.date must be YYYY-MM-DD');
  else if (new Date(`${c.date}T00:00:00Z`).getTime() > Date.now()) out.push('captured.date is in the future');
  if (!c.browser) out.push('captured.browser is empty (e.g. "Chrome")');
  if (!/^\d+(\.\d+){1,3}$/.test(c.browserVersion || '')) out.push('captured.browserVersion must look like 131.0.6778.86');
  for (const k of ['width', 'height']) if (!Number.isInteger(c[k]) || c[k] <= 0) out.push(`captured.${k} must be a positive whole number`);
  for (const side of ['off', 'on']) {
    const f = path.join(ROOT, 'website', 'img', 'proof', `${entry.slug}-${side}.webp`);
    if (!isWebp(f)) out.push(`missing or not a WebP file: website/img/proof/${entry.slug}-${side}.webp`);
  }
  return out;
}

function figureHtml(entry, indent) {
  const c = entry.captured;
  const [y, m, d] = c.date.split('-').map(Number);
  const when = `${d} ${MONTHS[m - 1]} ${y}`;
  const site = esc(entry.siteLabel);
  const shown = esc(c.url.replace(/^https?:\/\//, '').replace(/\/$/, ''));
  const img = (side, label) =>
    `${indent}    <div class="space-y-1.5">\n` +
    `${indent}      <img src="/img/proof/${entry.slug}-${side}.webp" alt="${site} with Sweepr DeepBlock turned ${side}" width="${c.width}" height="${c.height}" class="w-full h-auto rounded-xl border border-gray-200 shadow-sm" loading="lazy" decoding="async">\n` +
    `${indent}      <p class="text-xs font-bold text-gray-800">${label}</p>\n` +
    `${indent}    </div>\n`;
  return (
    `${indent}${START}\n` +
    `${indent}<figure class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">\n` +
    `${indent}  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">\n` +
    img('off', 'Sweepr DeepBlock off') +
    img('on', 'Sweepr DeepBlock on') +
    `${indent}  </div>\n` +
    `${indent}  <figcaption class="text-xs text-gray-600 leading-relaxed">Captured ${when}, ${esc(c.browser)} ${esc(c.browserVersion)}, Sweepr DeepBlock ${EXTENSION_VERSION}. Same page both times: ${shown}</figcaption>\n` +
    `${indent}</figure>\n` +
    `${indent}${END}\n`
  );
}

const BLOCK_RE = /[ \t]*<!-- proof-capture:start -->[\s\S]*?<!-- proof-capture:end -->\n/;

function applySolutions(html, entry) {
  const h2Re = /(<h2 id="verifiedCapturesHeading"[^>]*>)([^<]*)(<\/h2>)/;
  if (!h2Re.test(html)) throw new Error('no verifiedCapturesHeading h2 found');
  html = html.replace(h2Re, `$1Before and after on ${esc(entry.siteLabel)}$3`);
  html = html.replace(BLOCK_RE, '');
  const sectionAt = html.indexOf('<section aria-labelledby="verifiedCapturesHeading"');
  const gridAt = html.indexOf('<div class="grid grid-cols-1 md:grid-cols-2 gap-4">', sectionAt);
  if (sectionAt < 0 || gridAt < 0) throw new Error('captures grid not found');
  const lineStart = html.lastIndexOf('\n', gridAt) + 1;
  const indent = html.slice(lineStart, gridAt);
  return html.slice(0, lineStart) + figureHtml(entry, indent) + html.slice(lineStart);
}

function applyGuides(html, entry) {
  const sectionRe = /[ \t]*<section aria-labelledby="proofCaptureHeading"[\s\S]*?<\/section>\n\n/;
  html = html.replace(sectionRe, '');
  const answerAt = html.indexOf('<div class="bg-emerald-50/70 border border-emerald-200 border-l-4');
  const nextAt = html.indexOf('<section class="glass-card', answerAt);
  if (answerAt < 0 || nextAt < 0) throw new Error('answer box or following section not found');
  const section =
    `<section aria-labelledby="proofCaptureHeading" class="glass-card p-6 sm:p-8 bg-white border border-gray-200 rounded-2xl shadow-sm space-y-4">\n` +
    `      <h2 id="proofCaptureHeading" class="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">Before and after on ${esc(entry.siteLabel)}</h2>\n` +
    figureHtml(entry, '      ') +
    `    </section>\n\n`;
  return html.slice(0, nextAt) + section + html.slice(nextAt);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
const counts = { inserted: 0, pending: 0, protected: 0, invalid: 0 };
let failed = false;
for (const entry of manifest.pages) {
  const file = path.join(ROOT, entry.file);
  if (entry.protected) {
    counts.protected++;
    console.log(`SKIP protected  ${entry.slug} (needs a tribunal ruling first)`);
    continue;
  }
  if (!entry.captured) {
    counts.pending++;
    console.log(`PENDING         ${entry.slug}${entry.captureUrl ? `  -> capture ${entry.captureUrl}` : '  -> owner picks the site and URL'}`);
    continue;
  }
  const bad = problems(entry);
  if (bad.length) {
    counts.invalid++;
    failed = true;
    console.log(`INVALID         ${entry.slug}: ${bad.join('; ')}`);
    continue;
  }
  if (CHECK_ONLY) {
    counts.inserted++;
    console.log(`READY           ${entry.slug}`);
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  const next = entry.file.includes('/guides/') ? applyGuides(html, entry) : applySolutions(html, entry);
  if (/proof-capture:start[\s\S]*?Verified[\s\S]*?proof-capture:end/.test(next)) throw new Error(`${entry.slug}: block must not say "Verified"`);
  if (next !== html) fs.writeFileSync(file, next, 'utf8');
  counts.inserted++;
  console.log(`${next !== html ? 'INSERTED' : 'UNCHANGED'}        ${entry.slug}`);
}
console.log(`\n${CHECK_ONLY ? 'ready' : 'inserted'}: ${counts.inserted}, pending: ${counts.pending}, protected skipped: ${counts.protected}, invalid: ${counts.invalid}`);
process.exit(failed ? 1 : 0);
