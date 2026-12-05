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
        { term: 'Privacy and analytics', parts: ['Filtering runs on your device. The extension never sends me the pages you visit. It does send a few usage events (such as install, updates, onboarding choices, first block, block-count milestones and a weekly check-in) with a random install ID and no page addresses. This website uses Google Analytics 4 through my own domain (/metrics), and Microsoft Clarity once you press Yes on the analytics bar. There are no Meta, Reddit or Microsoft ad pixels. ', link('Full list', '/privacy#what-leaves-your-browser'), '.'] }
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
