# P1-26 plan: Make /ai-info a single-source fact sheet before the gate

LANE: `/home/claude/wt/L3` (branch lane/L3, HEAD 5554424). All paths below are relative to the lane.

## 1. Goal and findings closed

Goal: one data object (FACT_SHEET) feeds both the HTML page `website/ai-info.html` and the `Accept: text/markdown` body in `server.js`, so the two can no longer drift; add the missing canonical facts; tidy the title/h1/badge; remove the duplicate inline GA4 block.

Audit findings closed (`pages/ai-info.json`, current grade D):
- technicalSeo: "Two hand-maintained copies of the fact sheet have already drifted apart" (server.js markdown vs ai-info.html).
- technicalSeo: "GA4 is configured twice" (inline block + nav.js).
- technicalSeo: "Schema has no product data and repeats the clickbait title" (the '[Just Updated]' and missing dateModified parts; product `about` link NOT done, see section 5).
- privacyPricing: "The renewal price is missing from the HTML but present in the markdown".
- contentIssues: Provide Helpful Microcopy at Friction Points (Fail: £4.99 and day-8 missing); Keep Voice Consistent (two h1s, "Total Tab and RAM Tamer" / "Tab Sleeper" names); Write for Scannability (one <dl> under one h2); Use Plain, Everyday Language (OTA, "URL tracking tags stripped"); Front-Load Information (lede is only the tagline).
- uxLawIssues: Cognitive Bias ('Verified' badge with no verifier); Mental Model (DeepStealth and element zapper missing); Fogg Behavior Model (no install link in <main>).
- lifecycle Discovery: "LLM answers built from this page will quote £1.99 with no renewal price".
- responsive desktop: "Glass card and blurred nav on a plain data page" (glass-card class only; nav blur is template-wide, not touched).
- deleteList: 'Verified Fact Sheet' badge text; '[Just Updated]' at title/og/twitter/schema; inline GA4 bootstrap.
- aiTells used (critic finals): AT3 (h1), AT4 (lede), AT5 (four h2 labels), AT6, AT7, AT8, AT9, AT10, AT12, AT13 (markdown H1 = HTML h1), AT14 (feature name "Tab & RAM Tamer"). AT1 adjusted (see 3.2: TR-1 needs "fact sheet" in the title, the AT1 final lacks it). AT2 adjusted (see 3.4: we must not claim Benjamin Cook checked it). AT11 NOT used: the privacy row was already rewritten and reviewed in P0-5 (commit bea4db0) and AT11's "GA4 sorts visitors into groups, such as people who left the order page" is no longer true after P1-7 (ad61d9e stopped retargeting segments on /order). Keep the P0-5 privacy text verbatim.

Already resolved earlier (do not count again): P0-5 fixed the privacy row; P0-7 (lane L4, not yet in L3) added a "Not in v1.4.1" row. This plan re-adds that row with the identical P0-7 wording so a later L3/L4 merge resolves to the same text.

## 2. Guardrails (binding, quoted)

- TR-1: "Keep 'Sweepr DeepBlock' and the 'fact sheet' framing in the new title (ai-info.html:7) and h1 (166); keep slug /ai-info and its canonical. dateModified (line 32) must equal the date of the commit that changes the content, not a build-time or rolling stamp. Ship before the gate submission on ~24 Dec, never after first crawl."
- TR-2: "Approve the shared FACT_SHEET object only; keep the current markdown Cache-Control (DYNAMIC/no-store) unchanged. Add a test that diffs FACT_SHEET values against notes.md section 1 (prices, 36,019 rules, 160 CMPs, Safari = App Store review)."
- TR-3: "Keep measurement ID G-01MNBQSL9K, the /metrics transport, first_party_collection and all event names. Remove the inline gtag block (ai-info.html:53-84) only because nav.js (loaded at ai-info.html:35) configures the same tag. Add one disclosure line linking /privacy."
- ROLES rule 3: do not touch sitemap.xml / IndexNow; /ai-info stays out of the sitemap. Leave its robots meta (`index, follow`, line 16) and canonical (line 19) exactly as they are.
- BRIEF correction: never claim AI-slop/scam/fake-shop filtering works. The "Not in v1.4.1" row states they are absent.

Do NOT change:
- Slug, canonical, robots meta, `<meta name="description">`, og:description, twitter:description, schema `description` (meta description changes have no tribunal ruling; see owner steps).
- The `/benchmarks` markdown branch in server.js (L4 lanes P0-8/P1-23 own it), the markdown response headers (Content-Type, Vary, Cache-Control `private, no-store, no-cache, must-revalidate`, Link, HSTS), and the `(pathname === '/ai-info' || pathname === '/benchmarks')` negotiation condition.
- The `<nav>` header and the `<footer>` of ai-info.html (footer link labels are template-wide on ~129 pages and L4 P0-8 changed one of them; leave them).
- Any other HTML page's inline GA block (TR-3 scope is /ai-info only).
- No HTML comments anywhere (T1-14 fails on any `<!-- -->` in website/*.html).

## 3. Exact changes

### 3.1 NEW `scripts/lib/fact-sheet.cjs` (CommonJS; Dockerfile already copies `scripts/`, so no Dockerfile change)

Create with exactly this content:

```js
'use strict';
// One source for the /ai-info fact sheet (tribunal TR-2, roadmap P1-26).
// server.js builds FACT_SHEET from PRICING_BY_CURRENCY.gbp and serves renderFactSheetMarkdown()
// for Accept: text/markdown. scripts/build-ai-info.mjs writes the <main> of website/ai-info.html
// with renderFactSheetHtmlMain(). To change a fact: edit it here, set UPDATED to the real edit
// date (never a rolling date, TR-1), update dateModified in ai-info.html to match, then run
// `node scripts/build-ai-info.mjs` and `node --test tests/fact-sheet.test.mjs`.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SITE = 'https://sweeprdeepblock.com';
const UPDATED = Object.freeze({ iso: '2026-12-05', label: '5 Dec 2026' });
const SVO_SENTENCE =
  'Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs.';
const RULESETS = Object.freeze([
  Object.freeze({ file: 'static_ads_and_trackers.json', label: 'ads and trackers', count: 20000 }),
  Object.freeze({ file: 'easyprivacy_trackers.json', label: 'EasyPrivacy', count: 12000 }),
  Object.freeze({ file: 'regional_eu_filters.json', label: 'regional EU', count: 4000 }),
  Object.freeze({ file: 'cryptominers.json', label: 'cryptominers and heavy scripts', count: 18 }),
  Object.freeze({ file: 'tracker_params.json', label: 'link tracking tags', count: 1 })
]);

const fmtInt = (n) => Number(n).toLocaleString('en-GB');
const fmtGbp = (pence) => `£${(Number(pence) / 100).toFixed(2)}`;
const link = (text, href, rel) => ({ text, href, rel: rel || null });

function deepFreeze(obj) {
  for (const v of Object.values(obj)) if (v && typeof v === 'object' && !Object.isFrozen(v)) deepFreeze(v);
  return Object.freeze(obj);
}

function buildFactSheet({ gbp, maxDevices, version }) {
  if (!gbp || !maxDevices || !version) throw new Error('buildFactSheet needs gbp, maxDevices and version');
  const n = {
    staticRules: RULESETS.reduce((sum, r) => sum + r.count, 0),
    rulesetCount: RULESETS.length,
    otaRules: 100,
    cmps: 160,
    genericCmpMatchers: 5,
    locales: 9,
    strippedParams: 229,
    tabSleepMinutes: 10,
    trialDays: 7,
    gateDay: 8,
    refundDays: 14,
    maxDevices: Number(maxDevices),
    memoryK: 41924
  };
  const p = {
    introMonthly: fmtGbp(gbp.introMonthlyAmount),
    monthly: fmtGbp(gbp.monthlyAmount),
    sixMonth: fmtGbp(gbp.sixMonthAmount),
    annual: fmtGbp(gbp.annualAmount),
    suiteAnnual: fmtGbp(gbp.suiteAnnualAmount)
  };
  const [ads, easy, eu, miners, params] = RULESETS;
  const sections = [
    {
      id: 'what-it-does',
      title: 'What it does',
      rows: [
        { term: 'Features', parts: ['Sweepr DeepBlock blocks ads and video ads, YouTube included. It clicks Reject All on cookie pop-ups, strips tracking tags from links and tries to stop sites spotting the blocker (DeepStealth). You can click to hide any part of a page (element zapper), and Tab & RAM Tamer puts idle tabs to sleep.'] },
        { term: 'Version and browsers', parts: [`Version ${version}. Live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is in App Store review and is not live yet.`] },
        { term: 'Ad and tracker rules', parts: [`${fmtInt(n.staticRules)} built-in Manifest V3 rules in ${n.rulesetCount} sets: ${fmtInt(ads.count)} for ads and trackers, ${fmtInt(easy.count)} EasyPrivacy, ${fmtInt(eu.count)} regional EU, ${fmtInt(miners.count)} for cryptominers and heavy scripts, and ${params.count} rule that strips ${n.strippedParams} tracking tags from links. I can also push up to ${n.otaRules} extra rules without a store update.`] },
        { term: 'Cookie pop-ups', parts: [`Sweepr DeepBlock clicks Reject All on ${n.cmps} named consent tools (CMPs), plus ${n.genericCmpMatchers} generic matchers for the rest. It reads banners in ${n.locales} languages.`] },
        { term: 'Tab & RAM Tamer and memory', parts: [`In my Chrome Task Manager test the extension used ${fmtInt(n.memoryK)}K (`, link('screenshot on the benchmarks page', '/benchmarks'), `). It puts a tab to sleep after ${n.tabSleepMinutes} idle minutes using chrome.tabs.discard. Pinned tabs, tabs playing audio and sites you exclude stay awake.`] },
        { term: `Not in v${version}`, parts: ['Search-result filtering, and scam or fake-shop warnings.'] }
      ]
    },
    {
      id: 'prices-and-trial',
      title: 'Prices and trial',
      rows: [
        { term: 'Free trial', parts: [`${n.trialDays}-day full Pro trial with no card. On day ${n.gateDay} the Pro features lock until you pay.`] },
        { term: 'Prices (GBP)', parts: [`Monthly: ${p.introMonthly} for the first month, then ${p.monthly} a month. 6 months: ${p.sixMonth}. 1 year: ${p.annual}. Complete Suite (Pro, Sweepr VPN and Sweepr Cleaner): ${p.suiteAnnual} a year. Every plan covers ${n.maxDevices} devices. There is no lifetime plan. See `, link('the pricing page', '/pricing'), ' for other currencies.'] },
        { term: 'Cancel and refunds', parts: ['Cancel in 1 click at ', link('sweeprdeepblock.com/login', '/login', 'nofollow'), `. If you ask within ${n.refundDays} days, you get a full refund.`] }
      ]
    },
    {
      id: 'privacy',
      title: 'Privacy',
      rows: [
        { term: 'Privacy and analytics', parts: ['Filtering runs on your device. The extension never sends me the pages you visit. It does send a few usage events (such as install, updates, onboarding choices, first block, block-count milestones and a weekly check-in) with a random install ID and no page addresses. This website uses Google Analytics 4 through my own domain (/metrics), and Microsoft Clarity when I switch it on. There are no Meta, Reddit or Microsoft ad pixels. ', link('Full list', '/privacy#what-leaves-your-browser'), '.'] }
      ]
    },
    {
      id: 'who-makes-it',
      title: 'Who makes it',
      rows: [
        { term: 'Maker', parts: ['Benjamin Cook, a UK sole trader trading as Sweepr DeepBlock. I build it and answer support myself.'] },
        { term: 'Contact', parts: [link('support@sweeprdeepblock.com', 'mailto:support@sweeprdeepblock.com')] },
        { term: 'Sources', parts: [`Prices on this page come from the same price table that checkout uses. Rule counts come from the ${n.rulesetCount} rule files inside the extension.`] }
      ]
    }
  ];
  return deepFreeze({
    version,
    updated: UPDATED,
    h1: `Sweepr DeepBlock v${version} fact sheet`,
    badge: `Updated ${UPDATED.label} for v${version}`,
    svo: SVO_SENTENCE,
    lede: [
      SVO_SENTENCE,
      `It uses ${fmtInt(n.staticRules)} built-in rules, clicks Reject All on ${n.cmps} named cookie tools, strips ${n.strippedParams} tracking tags from links and sleeps tabs after ${n.tabSleepMinutes} idle minutes.`,
      'I build and sell it on my own as a UK sole trader.'
    ],
    numbers: n,
    rulesets: RULESETS,
    prices: p,
    browsersLive: ['Chrome', 'Edge', 'Brave', 'Opera', 'Firefox (desktop and Android)'],
    safari: 'App Store review',
    sections,
    install: { text: 'Add Sweepr DeepBlock to your browser', href: '/download?install=1', mdHref: '/download' }
  });
}

function loadFactSheetFromRepo(root) {
  const src = fs.readFileSync(path.join(root, 'server.js'), 'utf8');
  const start = src.indexOf('const PRICING_BY_CURRENCY');
  if (start === -1) throw new Error('PRICING_BY_CURRENCY not found in server.js');
  const open = src.indexOf('{', start);
  let depth = 0;
  let end = open;
  for (; end < src.length; end++) {
    if (src[end] === '{') depth++;
    else if (src[end] === '}' && --depth === 0) break;
  }
  const pricing = vm.runInNewContext(`(${src.slice(open, end + 1)})`, {});
  const dev = src.match(/const MAX_DEVICES_PER_LICENSE = (\d+);/);
  if (!dev) throw new Error('MAX_DEVICES_PER_LICENSE not found in server.js');
  const version = String(JSON.parse(fs.readFileSync(path.join(root, 'extension', 'manifest.json'), 'utf8')).version).trim();
  return buildFactSheet({ gbp: pricing.gbp, maxDevices: Number(dev[1]), version });
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const factRowText = (row) => row.parts.map((x) => (typeof x === 'string' ? x : x.text)).join('');
const absUrl = (href) => (href.startsWith('/') ? SITE + href : href);

function partsHtml(parts) {
  return parts
    .map((x) =>
      typeof x === 'string'
        ? esc(x)
        : `<a href="${esc(x.href)}"${x.rel ? ` rel="${esc(x.rel)}"` : ''} class="text-emerald-700 underline font-semibold">${esc(x.text)}</a>`
    )
    .join('');
}

function partsMd(parts) {
  return parts.map((x) => (typeof x === 'string' ? x : `[${x.text}](${absUrl(x.href)})`)).join('');
}

function renderFactSheetHtmlMain(sheet) {
  const out = [];
  out.push('<main class="flex-1 w-full min-w-0 pt-24 sm:pt-32 pb-16 px-4 sm:px-6 max-w-4xl mx-auto space-y-8">');
  out.push('    <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-1.5 text-xs text-gray-500">');
  out.push('      <a href="/" class="text-emerald-700 hover:underline font-medium">Home</a><span aria-hidden="true" class="text-gray-400">/</span><span class="text-gray-700 font-semibold" aria-current="page">Fact sheet</span>');
  out.push('    </nav>');
  out.push('    <header class="space-y-3">');
  out.push(`      <div class="badge px-3 py-1 text-xs font-bold">${esc(sheet.badge)}</div>`);
  out.push(`      <h1 class="text-3xl sm:text-5xl font-black text-gray-900">${esc(sheet.h1)}</h1>`);
  out.push(`      <p class="text-gray-700 leading-relaxed">${esc(sheet.lede.join(' '))}</p>`);
  out.push('    </header>');
  for (const s of sheet.sections) {
    out.push(`    <section id="${s.id}" aria-labelledby="${s.id}-h" class="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-4">`);
    out.push(`      <h2 id="${s.id}-h" class="text-2xl font-extrabold text-gray-900">${esc(s.title)}</h2>`);
    out.push('      <dl class="divide-y divide-gray-200 text-gray-700 space-y-3">');
    for (const r of s.rows) {
      out.push(`        <div class="pt-3"><dt class="font-bold text-gray-900">${esc(r.term)}</dt><dd class="mt-1">${partsHtml(r.parts)}</dd></div>`);
    }
    out.push('      </dl>');
    out.push('    </section>');
  }
  out.push(`    <p><a href="${esc(sheet.install.href)}" class="btn btn-go inline-flex gap-2">${esc(sheet.install.text)}</a></p>`);
  out.push('  </main>');
  return out.join('\n');
}

function renderFactSheetMarkdown(sheet) {
  const out = [`# ${sheet.h1}`, '', `${sheet.badge}.`, '', sheet.lede.join(' '), ''];
  for (const s of sheet.sections) {
    out.push(`## ${s.title}`);
    for (const r of s.rows) out.push(`- **${r.term}:** ${partsMd(r.parts)}`);
    out.push('');
  }
  out.push(`[${sheet.install.text}](${absUrl(sheet.install.mdHref)})`, '');
  return out.join('\n');
}

module.exports = {
  SITE,
  UPDATED,
  SVO_SENTENCE,
  RULESETS,
  buildFactSheet,
  loadFactSheetFromRepo,
  renderFactSheetHtmlMain,
  renderFactSheetMarkdown,
  factRowText
};
```

Notes for the executor:
- `fmtInt` relies on full ICU (Node 22+ default). If `fmtInt(36019)` does not return `36,019`, replace it with `String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')` and note it.
- Copy is the critic finals (AT4, AT6-AT10, AT12, AT14) plus the P0-5 privacy text and P0-7 "Not in" text verbatim. Only the "Features", "Maker", "Contact" and "Sources" rows are new copy; keep them as written.

### 3.2 NEW `scripts/build-ai-info.mjs`

```js
#!/usr/bin/env node
// Writes the <main> of website/ai-info.html from scripts/lib/fact-sheet.cjs (TR-2, P1-26).
// Usage: node scripts/build-ai-info.mjs          (rewrite the file if it is out of date)
//        node scripts/build-ai-info.mjs --check  (exit 1 if the file is out of date)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { loadFactSheetFromRepo, renderFactSheetHtmlMain } = require('./lib/fact-sheet.cjs');

const ROOT = path.resolve(import.meta.dirname, '..');
const FILE = path.join(ROOT, 'website', 'ai-info.html');
const MAIN_RE = /<main\b[^>]*>[\s\S]*?<\/main>/g;

const html = fs.readFileSync(FILE, 'utf8');
const found = html.match(MAIN_RE) || [];
if (found.length !== 1) {
  console.error(`website/ai-info.html must have exactly one <main> (found ${found.length})`);
  process.exit(1);
}
const main = renderFactSheetHtmlMain(loadFactSheetFromRepo(ROOT));
const next = html.replace(MAIN_RE, () => main);

if (process.argv.includes('--check')) {
  if (next !== html) {
    console.error('website/ai-info.html is out of date with FACT_SHEET. Run: node scripts/build-ai-info.mjs');
    process.exit(1);
  }
  console.log('website/ai-info.html matches FACT_SHEET');
} else if (next !== html) {
  fs.writeFileSync(FILE, next);
  console.log('website/ai-info.html rebuilt from FACT_SHEET');
} else {
  console.log('website/ai-info.html already up to date');
}
```

Add to package.json `scripts` (after `"seo:schema-parity"`): `"build:ai-info": "node scripts/build-ai-info.mjs"`. (Optional but recommended; keep JSON valid.)

### 3.3 `server.js` (3 edits)

a) After line 8 `const { SweeprCrmClient } = require('./sweepr-client.js');` add:
```js
const { buildFactSheet, renderFactSheetMarkdown } = require('./scripts/lib/fact-sheet.cjs');
```

b) Directly after the BUNDLED_MANIFEST_VERSION block (locate `let BUNDLED_MANIFEST_VERSION = '1.4.1';` and its `try { ... } catch {}` that follows, ~line 932-936), add:
```js

// One source for the /ai-info fact sheet: the markdown below and website/ai-info.html (scripts/build-ai-info.mjs) both use it (TR-2, P1-26).
const FACT_SHEET = buildFactSheet({
  gbp: PRICING_BY_CURRENCY.gbp,
  maxDevices: MAX_DEVICES_PER_LICENSE,
  version: BUNDLED_MANIFEST_VERSION
});
```
(PRICING_BY_CURRENCY is at ~330 and MAX_DEVICES_PER_LICENSE at ~924, both above, so this is safe.)

c) In the markdown negotiation block (locate `// Deterministic Accept: text/markdown content negotiation on /ai-info and /benchmarks (P3-5)`), replace the whole `/ai-info` array, i.e. from
```js
        ? [
            '# Sweepr DeepBlock Brand Fact Sheet & Specs',
```
through its closing
```js
            '- **Verification Links:** [8/8 Test Lab](https://sweeprdeepblock.com/tools/test-lab) | [Benchmarks](https://sweeprdeepblock.com/benchmarks)',
            ''
          ].join('\n')
```
with
```js
        ? renderFactSheetMarkdown(FACT_SHEET)
```
Leave the `: [ ... benchmarks ... ].join('\n')` branch and the `res.writeHead(200, {...})` headers byte-for-byte unchanged (TR-2: Cache-Control stays `private, no-store, no-cache, must-revalidate`).
After the edit, check `formatGbp` and `GBP_PLAN_PRICES` are still referenced elsewhere (they are, in the benchmarks branch and others); do not delete them.

### 3.4 `website/ai-info.html` (head edits by hand, then regenerate <main>)

1. Line 7: `<title>Sweepr DeepBlock Facts &amp; Architecture Sheet [Just Updated]</title>` -> `<title>Sweepr DeepBlock v1.4.1 Fact Sheet: Rules, Prices, Browsers</title>` (59 chars; keeps brand + "fact sheet" per TR-1).
2. Line 24 og:title and line 29 twitter:title: same text `Sweepr DeepBlock v1.4.1 Fact Sheet: Rules, Prices, Browsers`.
3. Line 32 JSON-LD:
   - BreadcrumbList item 2 `"name":"Sweepr DeepBlock Facts &amp; Architecture Sheet [Just Updated]"` -> `"name":"Sweepr DeepBlock fact sheet"`.
   - WebPage `"name":"Sweepr DeepBlock Facts &amp; Architecture Sheet [Just Updated]"` -> `"name":"Sweepr DeepBlock v1.4.1 Fact Sheet: Rules, Prices, Browsers"`.
   - Insert `"dateModified":"2026-12-05",` immediately after the WebPage `"description":"...v1.4.1.",` (before `"author"`). Exactly one dateModified in the file. It must equal `UPDATED.iso` in fact-sheet.cjs and the date of the commit (the reviewer commits today, 5 Dec 2026; if the commit lands on a later date, update both to that date and re-run the build).
   - Keep `"description"` unchanged.
4. Line 35: `<script src="/nav.js?v=20261205" defer></script>` -> `<script src="/nav.js?v=20261205b" defer></script>` (cache-bust: `?v=` JS is served `immutable` for a year, server.js ~2943, and nav.js changes in 3.5).
5. Delete the whole inline `<script>` that starts `    window.dataLayer = window.dataLayer || [];` and ends with its `</script>` (current lines 53-91, the block with `gtag('consent', 'default'`, `gtag('js', new Date())`, `gtag('config', 'G-01MNBQSL9K'` and the `/metrics/js` loader). Keep the `speculationrules` script above it.
6. Run `node scripts/build-ai-info.mjs` to replace `<main ...>...</main>` with the generated block (breadcrumb "Fact sheet", badge "Updated 5 Dec 2026 for v1.4.1", h1 "Sweepr DeepBlock v1.4.1 fact sheet", 3-sentence lede starting with the SVO sentence, 4 sections What it does / Prices and trial / Privacy / Who makes it, install button). The old glass-card class goes away with it. Do not hand-edit inside <main> afterwards.

### 3.5 `website/nav.js` (one line, TR-3 safety)

Why: the inline block being removed is the only place on /ai-info that calls `gtag('js', new Date())`; nav.js never calls it. Without it gtag.js may not send the page_view, which would break TR-3's "exactly one page_view per load". Add it inside the existing first-init guard so pages that still have their own inline bootstrap (they set `window.__sweeprGaInit = true` first) are unaffected and never get a second `js` call.

Locate:
```js
    if (!window.__sweeprGaInit) {
      window.__sweeprGaInit = true;
      window.gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: (!sweeprGpc && readSweeprConsent() === 'granted') ? 'granted' : 'denied'
      });
    }
```
Change to (one line added before the closing brace):
```js
    if (!window.__sweeprGaInit) {
      window.__sweeprGaInit = true;
      window.gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: (!sweeprGpc && readSweeprConsent() === 'granted') ? 'granted' : 'denied'
      });
      window.gtag('js', new Date());
    }
```
Measurement ID, transport_url, first_party_collection, event names: unchanged. Side effect to record in exec.md: /ios-app (no inline bootstrap since P0-19) also gets the `js` call for visitors who fetch the new nav.js; that restores intended measurement there under the same consent defaults. Do not edit ios-app.html.

### 3.6 NEW `tests/fact-sheet.test.mjs` (node:test, disk only, no server)

Write a test file with these tests (use `createRequire` to load `../scripts/lib/fact-sheet.cjs`; ROOT = `path.resolve(import.meta.dirname, '..')`; `sheet = loadFactSheetFromRepo(ROOT)`):

1. "FACT_SHEET matches notes.md section 1" (TR-2). Slice notes.md from `## 1.` to `## 2.`. Assert:
   - `/Unified SVO Sentence:\*\* "([^"]+)"/` capture === `sheet.svo`.
   - `/`v(\d+\.\d+\.\d+)`/` === `sheet.version`.
   - `/`([\d,]+)` static DNR rules/` === `'36,019'` and === formatted `sheet.numbers.staticRules`.
   - `/`(\d+)` rulesets/` === `sheet.numbers.rulesetCount`; `/`(\d+)` OTA rules/` === otaRules; `/`(\d+)` CMPs/` === cmps; `/`(\d+)` stripped query params/` === strippedParams.
   - On the `**Pricing (GBP):**` line: all `/£\d+\.\d\d/g` matches in order deep-equal `[intro, monthly, sixMonth, annual, suiteAnnual]` from `sheet.prices` (expect `['£1.99','£4.99','£19.99','£29.99','£89.99']`); `/(\d+) devices/` === maxDevices; `/(\d+)-day refund/` === refundDays; `/(\d+)-day no-card/` === trialDays; `/Day (\d+) gates/` === gateDay.
   - Platforms line matches `/Firefox \(Desktop & Android\)/` and `/Safari.*App Store review/`; `sheet.safari === 'App Store review'`; `sheet.browsersLive` includes `'Firefox (desktop and Android)'`.
2. "FACT_SHEET matches the extension files": for each `RULESETS` entry, `JSON.parse(extension/rules/<file>).length === count`; sum === 36019; `tracker_params.json[0].action.redirect.transform.queryTransform.removeParams.length === sheet.numbers.strippedParams`; `fs.readdirSync('extension/_locales').length === sheet.numbers.locales`; manifest version === sheet.version.
3. "server.js serves the markdown from FACT_SHEET with no-store unchanged": server.js source contains `require('./scripts/lib/fact-sheet.cjs')`, `renderFactSheetMarkdown(FACT_SHEET)`, `buildFactSheet({`, and does NOT contain `Brand Fact Sheet & Specs` or `Total Tab and RAM Tamer`; the 600 chars after `'Content-Type': 'text/markdown; charset=utf-8'` contain `'Cache-Control': 'private, no-store, no-cache, must-revalidate'`.
4. "ai-info.html <main> is generated from FACT_SHEET": exactly one `<main` and the matched `<main ...>...</main>` === `renderFactSheetHtmlMain(sheet)`; also `spawnSync(process.execPath, ['scripts/build-ai-info.mjs', '--check'], { cwd: ROOT })` exits 0.
5. "ai-info.html head follows TR-1 and TR-3": `<title>` contains `Sweepr DeepBlock` and matches `/fact sheet/i` and contains `v${sheet.version}`; h1 text === `sheet.h1`; exactly one `"dateModified"` and its value === `sheet.updated.iso`; canonical `https://sweeprdeepblock.com/ai-info` present; robots meta still `index, follow`; no `[Just Updated]`, no `Verified Fact Sheet`; no `gtag('config'`, no `gtag('js'`, no `/metrics/js` in the HTML; exactly one `<script src="/nav.js` tag; `website/nav.js` contains `gtag('js', new Date())`, `'G-01MNBQSL9K'`, `transport_url: window.location.origin + '/metrics'` and `first_party_collection: true`.
6. "HTML and markdown say the same thing": `md = renderFactSheetMarkdown(sheet)` starts with `# ${sheet.h1}\n`; md includes `sheet.svo`; for every row in every section, `factRowText(row)` appears in md after replacing `[text](url)` with `text`, and in the HTML main after stripping tags and decoding `&amp;`/`&lt;`/`&gt;`/`&quot;`; every section title appears as `## title` in md and as an `<h2` in HTML; neither contains `—` (em dash); both contain `£4.99`, `no lifetime plan`, `Firefox (desktop and Android)`, `Not in v${sheet.version}`, `/privacy`.

## 4. Tests to run (executor and reviewer)

1. `node --check server.js && node --check website/nav.js && node --check scripts/lib/fact-sheet.cjs && node --check scripts/build-ai-info.mjs`
2. `node scripts/build-ai-info.mjs --check` (must print "matches")
3. `node --test tests/fact-sheet.test.mjs`
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`
5. `node scripts/technical-seo-audit.mjs` (no new errors vs baseline; title length warnings must not include ai-info)
6. `node scripts/schema-pricing-parity-audit.mjs`
7. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server + template change; covers T1-13 FKGL <= 8.5 and 0 em-dashes on ai-info.html, T1-14 no HTML comments, T1-24 / T2 / T3-11 / T4 markdown negotiation incl. SVO, "Benjamin Cook", "36,019", "£29.99"). Compare against a baseline from a throwaway worktree (`git -C /home/claude/wt/L3 worktree add /tmp/base-P1-26 HEAD`, run there, then `git worktree remove --force /tmp/base-P1-26`). NEVER use git stash.
9. Manual: start the server locally (as the e2e harness does) and `curl -s -H 'Accept: text/markdown' localhost:<port>/ai-info` shows the new markdown; `curl -sI -H 'Accept: text/markdown' .../ai-info` shows the unchanged Cache-Control; `curl -s -H 'Accept: text/html' .../ai-info | grep -c '<h1'` = 1 and no markdown.
10. FKGL: `computeFkglFromHtml(website/ai-info.html)` from `tests/e2e-seo-master/lib/master-harness.mjs` must be <= 8.5 (target <= 8; baseline 6.1). If it fails, split long sentences inside fact-sheet.cjs only (no fact changes), rebuild, and record each edit in exec.md.
11. After tests: `git -C /home/claude/wt/L3 checkout -- data/ && rm -rf /home/claude/wt/L3/extension/_metadata`.

## 5. Owner steps (cannot be done here)

- Deploy before the ~24 Dec gate (TR-1: never after first crawl). After deploy: rerun the 120/120 `Accept: text/markdown` check under Cloudflare ruleset ed12275c v4 and confirm HTML requests to /ai-info and /benchmarks never receive markdown (TR-2).
- GA4 DebugView: exactly one page_view per load of /ai-info; a GPTBot user agent does not load /metrics/js (TR-3).
- Rich Results Test on /ai-info: no schema errors; view-source shows one dateModified equal to `git log -1 --format=%cs -- website/ai-info.html` (TR-1).
- Optional: once you have read the sheet yourself, you may change the badge to "Checked against v1.4.1 on <date> by Benjamin Cook" (the AT2 wording). I did not use it because nobody but you can make that claim.
- Not done, needs a tribunal ruling first: meta/og/twitter/schema description still says "Verified product specs ... privacy guarantees"; footer/breadcrumb label "Product Facts & AI Info" on ~129 pages; schema `about` link to the SoftwareApplication @id.
- When L4 (P0-7, P0-8) merges with L3: take L3's `<main>` of ai-info.html and L3's `/ai-info` markdown branch (it already contains P0-7's "Not in v1.4.1" wording and drops the 8/8 Test Lab link that P0-8 relabelled); keep L4's footer and `/benchmarks` branch changes; then run `node scripts/build-ai-info.mjs --check` and `node --test tests/fact-sheet.test.mjs`.

## 6. Pages likely to change grade

- `ai-info` (D): closes the drift, the missing £4.99/day-8/Firefox Android/no-lifetime facts, CMP-vs-rules mislabel, '[Just Updated]' and 'Verified' bait, duplicate GA4, missing features, one-<dl> structure, no install link, glass card. Remaining: unchanged meta description with 'Verified ... guarantees', 'AI Info' footer/breadcrumb label site-wide, footer text-xs sizes, no 'Changes to this sheet' log, no schema product link. Conservatively D -> C. Not higher: templated nav/footer and the meta copy still hold it back.
- No other page should change grade. /ios-app gains a GA4 `js` init via nav.js (measurement fix, not a graded issue).
