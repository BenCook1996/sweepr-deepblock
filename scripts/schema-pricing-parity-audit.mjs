#!/usr/bin/env node
/**
 * Schema & pricing parity audit (content-effort audit P3-3 / P3-4).
 *
 * Read-only. For every URL in website/sitemap.xml it checks:
 *  - every JSON-LD block parses
 *  - entity is the sole trader "Benjamin Cook" (no Organization-style company names)
 *  - softwareVersion matches extension/manifest.json
 *  - every schema Offer price/currency pair is a real plan price from server.js PRICING_BY_CURRENCY
 *  - FAQPage questions are visible on the page (no hidden FAQ schema)
 *  - visible GBP prices only use real plan prices
 *
 * Usage: node scripts/schema-pricing-parity-audit.mjs [--json]
 * Exit code 1 when any error is found.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WEBSITE = path.join(ROOT, 'website');
const asJson = process.argv.includes('--json');

const manifestVersion = JSON.parse(fs.readFileSync(path.join(ROOT, 'extension', 'manifest.json'), 'utf8')).version;

// Pull the PRICING_BY_CURRENCY literal straight out of server.js so this audit can never drift from checkout.
function loadServerPricing() {
  const src = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8');
  const start = src.indexOf('const PRICING_BY_CURRENCY');
  if (start === -1) throw new Error('PRICING_BY_CURRENCY not found in server.js');
  const open = src.indexOf('{', start);
  let depth = 0;
  let end = open;
  for (; end < src.length; end++) {
    if (src[end] === '{') depth++;
    else if (src[end] === '}' && --depth === 0) break;
  }
  return vm.runInNewContext(`(${src.slice(open, end + 1)})`, {});
}

function collectPrices(obj, out = new Set()) {
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === 'number' && /price|amount|cost|intro|monthly|annual|six|suite|total/i.test(k)) out.add(Number(v.toFixed(2)));
      else collectPrices(v, out);
    }
  }
  return out;
}

const pricing = loadServerPricing();
const allowed = {};
for (const [cur, plans] of Object.entries(pricing)) {
  const set = collectPrices(plans);
  // Amounts stored in minor units (pence/cents) are converted too.
  const div = plans.zeroDecimal ? 1 : 100;
  const real = new Set();
  for (const p of set) real.add(Number((p / div).toFixed(2)));
  // Per-month equivalents shown on pricing cards (annual/12, 6-month/6, suite/12).
  const eq = (amt, n) => amt && real.add(Number((Math.round(amt / n) / div).toFixed(2)));
  eq(plans.annualAmount, 12);
  eq(plans.sixMonthAmount, 6);
  eq(plans.suiteAnnualAmount, 12);
  allowed[cur.toUpperCase()] = real;
}
allowed.GBP = allowed.GBP || new Set();
allowed.GBP.add(0); // free trial offers

const urls = [...fs.readFileSync(path.join(WEBSITE, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/sweeprdeepblock\.com([^<]*)<\/loc>/g)].map((m) => m[1] || '/');

function fileFor(urlPath) {
  const p = urlPath.replace(/\/+$/, '') || '/';
  const candidates = p === '/' ? ['index.html'] : [`${p}.html`, `${p}/index.html`];
  for (const c of candidates) {
    const f = path.join(WEBSITE, c);
    if (fs.existsSync(f)) return f;
  }
  return null;
}

const stripTags = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&pound;/g, '£').replace(/&#163;/g, '£').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
const norm = (t) => String(t || '').toLowerCase().replace(/&amp;/g, '&').replace(/[^a-z0-9]+/g, ' ').trim();

const issues = [];
let pagesChecked = 0;
let blocksChecked = 0;
const add = (url, level, msg) => issues.push({ url, level, msg });

function walk(node, fn) {
  if (Array.isArray(node)) node.forEach((n) => walk(n, fn));
  else if (node && typeof node === 'object') {
    fn(node);
    Object.values(node).forEach((v) => walk(v, fn));
  }
}

for (const url of urls) {
  const file = fileFor(url);
  if (!file) {
    add(url, 'error', 'sitemap URL has no HTML file on disk');
    continue;
  }
  pagesChecked++;
  const html = fs.readFileSync(file, 'utf8');
  const visible = stripTags(html);
  const visibleNorm = norm(visible);
  const blocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  for (const raw of blocks) {
    blocksChecked++;
    let data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      add(url, 'error', `JSON-LD does not parse: ${e.message}`);
      continue;
    }
    walk(data, (n) => {
      const type = [].concat(n['@type'] || []).join(',');
      if (/Organization|Corporation/.test(type) && n.name && !/benjamin cook/i.test(n.name)) {
        add(url, 'error', `company-style entity "${n.name}" (${type}); entity must be sole trader Benjamin Cook`);
      }
      if (/(Global|Technologies) Limited|Ltd\b/i.test(String(n.name || ''))) add(url, 'error', `corporate name "${n.name}"`);
      if (n.softwareVersion && String(n.softwareVersion) !== manifestVersion) {
        add(url, 'error', `softwareVersion ${n.softwareVersion} != manifest ${manifestVersion}`);
      }
      if (/Offer/.test(type) && n.price !== undefined) {
        const cur = String(n.priceCurrency || 'GBP').toUpperCase();
        const price = Number(n.price);
        if (!allowed[cur]) add(url, 'error', `Offer currency ${cur} is not a checkout currency`);
        else if (!allowed[cur].has(Number(price.toFixed(2)))) add(url, 'error', `Offer price ${cur} ${n.price} is not a real plan price`);
      }
      if (/FAQPage/.test(type)) {
        for (const q of [].concat(n.mainEntity || [])) {
          const qn = norm(q && q.name);
          if (qn && !visibleNorm.includes(qn)) add(url, 'error', `FAQPage question not visible on page: "${q.name}"`);
        }
      }
    });
  }
  for (const m of visible.matchAll(/£\s?(\d+(?:\.\d{2})?)/g)) {
    const v = Number(Number(m[1]).toFixed(2));
    if (!allowed.GBP.has(v)) add(url, 'warn', `visible price £${m[1]} is not a current GBP plan price (check context)`);
  }
}

const errors = issues.filter((i) => i.level === 'error');
const warns = issues.filter((i) => i.level === 'warn');
const summary = {
  generatedAt: new Date().toISOString(),
  manifestVersion,
  allowedGbpPrices: [...allowed.GBP].sort((a, b) => a - b),
  pagesChecked,
  jsonLdBlocksChecked: blocksChecked,
  errors: errors.length,
  warnings: warns.length,
  issues
};
if (asJson) {
  console.log(JSON.stringify(summary, null, 2));
} else {
  console.log(`[SCHEMA-PARITY] ${pagesChecked} pages, ${blocksChecked} JSON-LD blocks, manifest v${manifestVersion}`);
  console.log(`[SCHEMA-PARITY] Allowed GBP prices: ${summary.allowedGbpPrices.join(', ')}`);
  for (const i of issues) console.log(`  ${i.level.toUpperCase()} ${i.url}: ${i.msg}`);
  console.log(`[SCHEMA-PARITY] ${errors.length} errors, ${warns.length} warnings`);
}
process.exit(errors.length ? 1 : 0);
