// FACT_SHEET single-source checks for /ai-info (tribunal TR-1, TR-2, TR-3; roadmap P1-26).
// Disk only: no server is started.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  RULESETS,
  loadFactSheetFromRepo,
  renderFactSheetHtmlMain,
  renderFactSheetMarkdown,
  factRowText
} = require('../scripts/lib/fact-sheet.cjs');

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const sheet = loadFactSheetFromRepo(ROOT);
const html = read('website/ai-info.html');
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

function notesSection1() {
  const notes = read('notes.md');
  const start = notes.indexOf('## 1.');
  const end = notes.indexOf('## 2.', start);
  assert.ok(start !== -1 && end > start, 'notes.md must have sections ## 1. and ## 2.');
  return notes.slice(start, end);
}

function cap(text, re, label) {
  const m = text.match(re);
  assert.ok(m, `notes.md section 1 is missing ${label}`);
  return m[1];
}

function htmlMain() {
  const found = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/g) || [];
  assert.equal(found.length, 1, 'ai-info.html must have exactly one <main>');
  return found[0];
}

const decode = (s) =>
  s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const mdPlain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

test('FACT_SHEET matches notes.md section 1', () => {
  const s1 = notesSection1();
  assert.equal(cap(s1, /Unified SVO Sentence:\*\* "([^"]+)"/, 'SVO sentence'), sheet.svo);
  assert.equal(cap(s1, /`v(\d+\.\d+\.\d+)`/, 'version'), sheet.version);
  const rules = cap(s1, /`([\d,]+)` static DNR rules/, 'static rule count');
  assert.equal(rules, '36,019');
  assert.equal(rules, fmt(sheet.numbers.staticRules));
  assert.equal(Number(cap(s1, /`(\d+)` rulesets/, 'ruleset count')), sheet.numbers.rulesetCount);
  assert.equal(Number(cap(s1, /`(\d+)` OTA rules/, 'OTA rule count')), sheet.numbers.otaRules);
  assert.equal(Number(cap(s1, /`(\d+)` CMPs/, 'CMP count')), sheet.numbers.cmps);
  assert.equal(Number(cap(s1, /`(\d+)` stripped query params/, 'stripped param count')), sheet.numbers.strippedParams);

  const pricingLine = s1.split('\n').find((l) => l.includes('**Pricing (GBP):**'));
  assert.ok(pricingLine, 'notes.md section 1 is missing the **Pricing (GBP):** line');
  const prices = pricingLine.match(/£\d+\.\d\d/g);
  const p = sheet.prices;
  assert.deepEqual(prices, [p.introMonthly, p.monthly, p.sixMonth, p.annual, p.suiteAnnual]);
  assert.deepEqual(prices, ['£1.99', '£4.99', '£19.99', '£29.99', '£89.99']);
  assert.equal(Number(cap(pricingLine, /(\d+) devices/, 'device count')), sheet.numbers.maxDevices);
  assert.equal(Number(cap(pricingLine, /(\d+)-day refund/, 'refund days')), sheet.numbers.refundDays);
  assert.equal(Number(cap(pricingLine, /(\d+)-day no-card/, 'trial days')), sheet.numbers.trialDays);
  assert.equal(Number(cap(pricingLine, /Day (\d+) gates/, 'gate day')), sheet.numbers.gateDay);

  assert.match(s1, /Firefox \(Desktop & Android\)/);
  assert.match(s1, /Safari.*App Store review/);
  assert.equal(sheet.safari, 'App Store review');
  assert.ok(sheet.browsersLive.includes('Firefox (desktop and Android)'));
});

test('FACT_SHEET matches the extension files', () => {
  let sum = 0;
  for (const r of RULESETS) {
    const rules = JSON.parse(read(`extension/rules/${r.file}`));
    assert.equal(rules.length, r.count, `${r.file} rule count`);
    sum += rules.length;
  }
  assert.equal(sum, 36019);
  assert.equal(sum, sheet.numbers.staticRules);
  const params = JSON.parse(read('extension/rules/tracker_params.json'));
  assert.equal(params[0].action.redirect.transform.queryTransform.removeParams.length, sheet.numbers.strippedParams);
  assert.equal(fs.readdirSync(path.join(ROOT, 'extension', '_locales')).length, sheet.numbers.locales);
  assert.equal(String(JSON.parse(read('extension/manifest.json')).version).trim(), sheet.version);
});

test('server.js serves the markdown from FACT_SHEET with no-store unchanged', () => {
  const src = read('server.js');
  assert.ok(src.includes("require('./scripts/lib/fact-sheet.cjs')"));
  assert.ok(src.includes('renderFactSheetMarkdown(FACT_SHEET)'));
  assert.ok(src.includes('buildFactSheet({'));
  assert.ok(!src.includes('Brand Fact Sheet & Specs'));
  assert.ok(!src.includes('Total Tab and RAM Tamer'));
  const at = src.indexOf("'Content-Type': 'text/markdown; charset=utf-8'");
  assert.ok(at !== -1, 'markdown Content-Type header not found');
  assert.ok(src.slice(at, at + 600).includes("'Cache-Control': 'private, no-store, no-cache, must-revalidate'"));
});

test('ai-info.html <main> is generated from FACT_SHEET', () => {
  assert.equal((html.match(/<main\b/g) || []).length, 1);
  assert.equal(htmlMain(), renderFactSheetHtmlMain(sheet));
  const r = spawnSync(process.execPath, ['scripts/build-ai-info.mjs', '--check'], { cwd: ROOT, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr || r.stdout);
});

test('ai-info.html head follows TR-1 and TR-3', () => {
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  assert.ok(title.includes('Sweepr DeepBlock'));
  assert.match(title, /fact sheet/i);
  assert.ok(title.includes(`v${sheet.version}`));
  const h1s = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g) || [];
  assert.equal(h1s.length, 1);
  assert.equal(decode(h1s[0]), sheet.h1);
  const dates = html.match(/"dateModified":"([^"]+)"/g) || [];
  assert.equal(dates.length, 1);
  assert.equal(dates[0], `"dateModified":"${sheet.updated.iso}"`);
  assert.ok(html.includes('<link rel="canonical" href="https://sweeprdeepblock.com/ai-info"'));
  assert.match(html, /<meta name="robots" content="index, follow/);
  assert.ok(!html.includes('[Just Updated]'));
  assert.ok(!html.includes('Verified Fact Sheet'));
  assert.ok(!html.includes('Verified'), 'ai-info.html must not call itself Verified (owner decision 11)');
  assert.ok(!html.includes("gtag('config'"));
  assert.ok(!html.includes("gtag('js'"));
  assert.ok(!html.includes('/metrics/js'));
  assert.equal((html.match(/<script src="\/nav\.js/g) || []).length, 1);
  const nav = read('website/nav.js');
  assert.ok(nav.includes("gtag('js', new Date())"));
  assert.ok(nav.includes("'G-01MNBQSL9K'"));
  assert.ok(nav.includes("transport_url: window.location.origin + '/metrics'"));
  assert.ok(nav.includes('first_party_collection: true'));
});

test('HTML and markdown say the same thing', () => {
  const md = renderFactSheetMarkdown(sheet);
  const mdText = mdPlain(md);
  const mainHtml = htmlMain();
  const mainText = decode(mainHtml);
  assert.ok(md.startsWith(`# ${sheet.h1}\n`));
  assert.ok(md.includes(sheet.svo));
  for (const s of sheet.sections) {
    assert.ok(md.includes(`\n## ${s.title}\n`), `markdown missing ## ${s.title}`);
    assert.ok(new RegExp(`<h2[^>]*>${s.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</h2>`).test(mainHtml), `HTML missing h2 ${s.title}`);
    for (const row of s.rows) {
      const text = factRowText(row);
      assert.ok(mdText.includes(text), `markdown missing row: ${row.term}`);
      assert.ok(mainText.includes(text), `HTML missing row: ${row.term}`);
    }
  }
  for (const body of [md, mainHtml]) {
    assert.ok(!body.includes('\u2014'), 'no em dashes');
    for (const needle of ['£4.99', 'no lifetime plan', 'Firefox (desktop and Android)', `Not in v${sheet.version}`, '/privacy']) {
      assert.ok(body.includes(needle), `missing ${needle}`);
    }
  }
});
