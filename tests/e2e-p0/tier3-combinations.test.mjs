import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after, before, describe } from 'node:test';
import vm from 'node:vm';

import {
  BANNED_CMP_OVERCLAIM_RE,
  BANNED_LATENCY_RE,
  EXPECTED_ENABLED_RULESETS,
  EXPECTED_NAMED_CMPS,
  EXPECTED_STATIC_RULES,
  EXPECTED_VERSION,
  ROOT,
  STORE_LISTINGS_DIR,
  assertCleanCdpAudit,
  auditContentEffortDashboard,
  computeMonthlyEqMinor,
  createSharedBrowserManager,
  decodeHtmlEntities,
  extractAnchors,
  extractJsonLdBlocks,
  extractMainHtml,
  extractVisibleText,
  fetchJson,
  fetchWithRetry,
  formatCurrencyMinor,
  openCrmDbReadOnly,
  readExtensionManifest,
  readJson,
  readText,
  readZipEntries,
  resolveAuditDashboardUrl,
  startEphemeralServerWithRetry,
  waitForOrderHydration
} from './p0-helpers.mjs';

let srv;
const browserMgr = createSharedBrowserManager({ timeoutMs: 60000, retries: 1 });

describe('Tier 3 — Cross-Feature Pairwise Combination Tests', () => {
  before(async () => {
    srv = await startEphemeralServerWithRetry();
  });

  after(async () => {
    await browserMgr.close();
    if (srv) {
      await srv.stop().catch(() => {});
      srv = null;
    }
  });

  test('T3-01: GET /api/checkout-config <-> GET /api/pricing GBP pricing & £7.50/mo parity', async () => {
    const cfg = await fetchJson(`${srv.baseUrl}/api/checkout-config?country=GB`);
    const pr = await fetchJson(`${srv.baseUrl}/api/pricing?country=GB`);
    assert.equal(cfg.status, 200);
    assert.equal(pr.status, 200);
    assert.deepEqual(cfg.json.pricing, pr.json);
    assert.equal(cfg.json.plans.suite_annual.monthlyEqFormatted, '£7.50');
    assert.equal(pr.json.suiteAnnualMonthlyEqFormatted, '£7.50');
    assert.equal(cfg.json.plans.annual.monthlyEqFormatted, pr.json.annualMonthlyEqFormatted);
  });

  test('T3-02: GET /api/checkout-config?country=GB <-> Chrome CDP /order?plan=suite_annual rendered DOM', async () => {
    const cfg = await fetchJson(`${srv.baseUrl}/api/checkout-config?country=GB`);
    const { page: p, audit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}/order?plan=suite_annual`, srv.baseUrl);
    assertCleanCdpAudit(audit, 'T3-02 /order?plan=suite_annual', { allowThirdPartyPaymentManifest: true });
    await waitForOrderHydration(p, 'suite_annual');

    const dom = await p.evaluate(`(() => ({
      top: document.getElementById('productPriceTop')?.textContent?.trim(),
      sub: document.getElementById('productPriceSub')?.textContent?.trim(),
      summary: document.getElementById('summaryPlanPrice')?.textContent?.trim(),
      total: document.getElementById('totalTodayText')?.textContent?.trim()
    }))()`);
    assert.equal(dom.top, cfg.json.plans.suite_annual.formatted);
    assert.ok(dom.sub.includes(cfg.json.plans.suite_annual.monthlyEqFormatted), `Expected ${cfg.json.plans.suite_annual.monthlyEqFormatted} in "${dom.sub}"`);
    assert.equal(dom.total, cfg.json.plans.suite_annual.formatted);
    assert.equal(dom.summary, `${cfg.json.plans.suite_annual.formatted}/year`);
  });

  test('T3-03: GET /api/checkout-config?country=US <-> Chrome CDP /order?plan=suite_annual&country=US USD parity', async () => {
    const cfg = await fetchJson(`${srv.baseUrl}/api/checkout-config?country=US`);
    assert.equal(cfg.json.currencyCode, 'USD');
    const expectedMo = formatCurrencyMinor(computeMonthlyEqMinor(cfg.json.pricing.suiteAnnualAmount, 12), {
      symbol: cfg.json.symbol,
      symbolPosition: cfg.json.symbolPosition,
      zeroDecimal: cfg.json.zeroDecimal
    });
    assert.equal(cfg.json.plans.suite_annual.monthlyEqFormatted, expectedMo);

    const { page: p, audit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}/order?plan=suite_annual&country=US`, srv.baseUrl);
    assertCleanCdpAudit(audit, 'T3-03 /order?plan=suite_annual&country=US', { allowThirdPartyPaymentManifest: true });
    await waitForOrderHydration(p, 'suite_annual');
    const dom = await p.evaluate(`(() => ({
      top: document.getElementById('productPriceTop')?.textContent?.trim(),
      sub: document.getElementById('productPriceSub')?.textContent?.trim()
    }))()`);
    assert.equal(dom.top, cfg.json.plans.suite_annual.formatted);
    assert.ok(dom.sub.includes(expectedMo), `Expected "${expectedMo}" in "${dom.sub}"`);
  });

  test('T3-04: /api/checkout-config <-> /pricing & /tools/browser-ram-calculator Pro+RAM Tamer bridge parity', async () => {
    const cfg = await fetchJson(`${srv.baseUrl}/api/checkout-config?country=GB`);
    assert.equal(cfg.json.addons.ram_tamer.includedInPro, true);
    assert.equal(cfg.json.plans.annual.includesRamTamer, true);

    const pricingHtml = await (await fetchWithRetry(`${srv.baseUrl}/pricing`)).text();
    const pricingText = extractVisibleText(extractMainHtml(pricingHtml) || '');
    assert.ok(pricingText.includes(cfg.json.plans.annual.formatted));
    assert.ok(pricingText.includes(cfg.json.plans.suite_annual.formatted));
    assert.ok(pricingText.includes(cfg.json.plans.suite_annual.monthlyEqFormatted));

    const calcHtml = await (await fetchWithRetry(`${srv.baseUrl}/tools/browser-ram-calculator`)).text();
    const calcMain = extractMainHtml(calcHtml) || '';
    const annualLink = extractAnchors(calcMain).find((a) => a.path === '/order' && /plan=annual\b/i.test(a.href));
    assert.ok(annualLink, 'RAM Calculator must bridge to /order?plan=annual matching Pro plan');
    assert.match(decodeHtmlEntities(extractVisibleText(calcMain)), /£29\.99/);
  });

  test('T3-05: extension/rules/*.json counts (5 rulesets = 36,019) <-> /api/telemetry/live-proof <-> README.md <-> geo-benchmark-feed.json', async () => {
    const manifest = readExtensionManifest();
    const resources = manifest.declarative_net_request.rule_resources;
    assert.equal(resources.length, EXPECTED_ENABLED_RULESETS);
    const staticCount = resources.reduce(
      (sum, r) => sum + readJson(path.join('extension', r.path)).length,
      0
    );
    const otaCount = readJson('extension/rules/dynamic_delta.json').dynamicDnrRules.length;
    assert.equal(staticCount, EXPECTED_STATIC_RULES);
    assert.equal(otaCount, 100);

    const liveProof = (await fetchJson(`${srv.baseUrl}/api/telemetry/live-proof`)).json;
    assert.equal(liveProof.activeMv3StaticRules, staticCount);
    assert.equal(liveProof.rulesetsActive, EXPECTED_ENABLED_RULESETS);
    assert.equal(liveProof.activeOtaDeltaRules, otaCount);

    const feed = (await fetchJson(`${srv.baseUrl}/geo-benchmark-feed.json`)).json;
    assert.equal(feed.telemetrySummary.staticDnrRules, staticCount);
    assert.equal(feed.telemetrySummary.rulesetsActive, EXPECTED_ENABLED_RULESETS);
    assert.equal(feed.telemetrySummary.otaDeltaRules, otaCount);

    const readme = readText('README.md');
    const formattedStatic = staticCount.toLocaleString('en-US');
    assert.ok(readme.includes(formattedStatic), `README.md missing formatted rule count ${formattedStatic}`);
    assert.match(readme, new RegExp(`\\b${otaCount}\\b`));
  });

  test('T3-06: extension 7-day Pro trial & expiry gating (manifest + background + content) <-> /, /download, and dist/store-listings/en.md', async () => {
    const manifest = readExtensionManifest();
    assert.equal(manifest.declarative_net_request.rule_resources.length, EXPECTED_ENABLED_RULESETS);
    assert.ok(manifest.declarative_net_request.rule_resources.every((r) => r.enabled === true));
    const bg = readText('extension/background.js');
    assert.match(bg, /proActive:\s*false/);
    assert.match(bg, /startAutomatic7DayTrial/);
    assert.match(bg, /revokeProState[\s\S]{0,1200}syncExtensionProtectionRules\(false,\s*false\)/);
    assert.match(readText('extension/content/deepblock-content.js'), /hasActiveProEntitlement\(res\)/);

    const homeFold = decodeHtmlEntities(extractVisibleText(extractMainHtml(await (await fetchWithRetry(`${srv.baseUrl}/`)).text()) || ''));
    const dlFold = decodeHtmlEntities(extractVisibleText(extractMainHtml(await (await fetchWithRetry(`${srv.baseUrl}/download`)).text()) || ''));
    const enStore = fs.readFileSync(path.join(STORE_LISTINGS_DIR, 'en.md'), 'utf8');

    assert.match(homeFold, /7-day\s+(?:free|full)\s+pro\s+trial/i);
    assert.match(homeFold, /after\s+7\s+days[\s\S]{0,120}pro\s+license|pro\s+license/i);
    assert.match(dlFold, /7-day\s+(?:full|free)\s+pro\s+trial/i);
    assert.match(dlFold, /after\s+7\s+days[\s\S]{0,160}(?:gate|activate\s+a\s+license\s+key)/i);
    assert.match(dlFold, /pro\s*(?:license|key|plan|subscription|edition)|£29\.99|£2\.50/i);
    assert.match(enStore, /no-card\s+7-day\s+full\s+pro\s+trial/i);
    assert.match(enStore, /on\s+expiry,\s+blocking\s*&\s*pro\s+features\s+gate/i);
    assert.doesNotMatch(enStore, /100%\s*free\s*forever/i);
  });

  test('T3-07: deepblock-content.js 160 CMP selectors <-> /download, /pricing, /benchmarks, /support, EU hubs, store-creatives, welcome & README', async () => {
    const cs = readText('extension/content/deepblock-content.js');
    const sandbox = { console, setTimeout, clearTimeout, setInterval, clearInterval, URL };
    sandbox.globalThis = sandbox;
    vm.runInNewContext(cs, sandbox);
    assert.equal(sandbox.getCmpFrameworkCount(), EXPECTED_NAMED_CMPS);
    for (const vendor of ['onetrust', 'Cookiebot', 'qc-cmp2', 'didomi', 'usercentrics']) {
      assert.match(cs, new RegExp(vendor, 'i'));
    }
    for (const route of ['/download', '/pricing', '/benchmarks', '/support', '/de', '/fr', '/es']) {
      const html = decodeHtmlEntities(await (await fetchWithRetry(`${srv.baseUrl}${route}`)).text());
      assert.doesNotMatch(html, BANNED_CMP_OVERCLAIM_RE, `${route} over-claims CMP count vs deepblock-content.js`);
      assert.doesNotMatch(html, BANNED_LATENCY_RE, `${route} has unverified latency claim`);
    }
    for (const rel of ['README.md', 'website/store-creatives.html', 'extension/welcome.html', 'extension/popup.html']) {
      const txt = decodeHtmlEntities(readText(rel));
      assert.doesNotMatch(txt, BANNED_CMP_OVERCLAIM_RE, `${rel} over-claims CMP count`);
      assert.doesNotMatch(txt, BANNED_LATENCY_RE, `${rel} has unverified latency claim`);
    }
  });

  test('T3-08: UK sole-trader identity (Benjamin Cook) parity across website pages, JSON-LD, feeds, and installer', async () => {
    const cs = readText('installer/SWEEPRDeepblockSetup.cs');
    const feed = (await fetchJson(`${srv.baseUrl}/geo-benchmark-feed.json`)).json;
    const pad = await (await fetchWithRetry(`${srv.baseUrl}/pad.xml`)).text();
    const homeHtml = await (await fetchWithRetry(`${srv.baseUrl}/`)).text();
    const privHtml = await (await fetchWithRetry(`${srv.baseUrl}/privacy`)).text();

    for (const artifact of [cs, JSON.stringify(feed), pad, homeHtml, privHtml]) {
      assert.doesNotMatch(artifact, /SWEEPR\s+Global\s+Limited/i);
      assert.match(artifact, /Benjamin\s+Cook/i);
    }
    const { blocks } = extractJsonLdBlocks(homeHtml);
    const jsonRaw = JSON.stringify(blocks);
    assert.match(jsonRaw, /"@type"\s*:\s*"Person"/);
    assert.match(jsonRaw, /Benjamin\s+Cook/i);
    assert.match(jsonRaw, /support@sweeprdeepblock\.com/i);
  });

  test('T3-09: release version & file size parity across SWEEPRDeepblockSetup.cs, README.md, live-proof, Chrome & Safari manifests, and pad.xml', async () => {
    const cs = readText('installer/SWEEPRDeepblockSetup.cs');
    const readme = readText('README.md');
    const manifest = readExtensionManifest();
    const safariManifest = readJson('safari/SWEEPR DeepBlock/Shared (Extension)/Resources/manifest.json');
    const liveProof = (await fetchJson(`${srv.baseUrl}/api/telemetry/live-proof`)).json;
    const pad = await (await fetchWithRetry(`${srv.baseUrl}/pad.xml`)).text();
    const exeSize = fs.statSync(path.join(ROOT, 'website', 'SWEEPRDeepblockSetup.exe')).size;

    assert.equal(manifest.version, EXPECTED_VERSION);
    assert.equal(safariManifest.version, manifest.version);
    assert.deepEqual(safariManifest.declarative_net_request.rule_resources, manifest.declarative_net_request.rule_resources);
    assert.match(cs, /AppVersion\s*=\s*"1\.4\.1"/);
    assert.match(readme, /v1\.4\.1/i);
    assert.equal(liveProof.version, manifest.version);
    assert.match(pad, /<Program_Version>1\.4\.1<\/Program_Version>/);
    assert.match(pad, new RegExp(`<File_Size_Bytes>${exeSize}</File_Size_Bytes>`));
  });

  test('T3-10: mobile/android/assets/index.html <-> SWEEPRDeepblock.apk ZIP <-> /download Android framing parity', async () => {
    const srcHtml = readText('mobile/android/assets/index.html');
    const apkHtml =
      readZipEntries('website/SWEEPRDeepblock.apk', { includeData: true })
        .find((e) => e.name === 'assets/index.html')
        ?.data?.toString('utf8') || '';
    const dlHtml = extractVisibleText(extractMainHtml(await (await fetchWithRetry(`${srv.baseUrl}/download`)).text()) || '');

    for (const s of [srcHtml, apkHtml, dlHtml]) {
      assert.match(s, /Firefox\s+for\s+Android/i);
      assert.match(s, /companion/i);
    }
  });

  test('T3-11: data/sweepr-crm.db <-> /api/telemetry/live-proof & data/cro-funnel-diagnostics.json parity', async () => {
    const db = openCrmDbReadOnly();
    let dbBlockedCount = 0;
    try {
      dbBlockedCount = db.prepare('SELECT COUNT(*) AS c FROM deepblock_blocked_sites').get().c;
    } finally {
      db.close();
    }
    const liveProof = (await fetchJson(`${srv.baseUrl}/api/telemetry/live-proof`)).json;
    const cro = readJson('data/cro-funnel-diagnostics.json');

    assert.ok(dbBlockedCount >= 1000);
    assert.ok(liveProof.verifiedBlockedDomainsCount >= 1000);
    assert.equal(cro.unitEconomics.pricingTiersGbp.annualPro, liveProof.pricingSummary.proAnnualGbp);
    assert.equal(cro.unitEconomics.pricingTiersGbp.completeSuiteAnnual, liveProof.pricingSummary.completeSuiteAnnualGbp);
  });

  test('T3-12: data/daily-seo-audit-report.json <-> website/geo-benchmark-feed.json <-> TECHNICAL_SEO_AUDIT_LOG.md parity', async () => {
    const report = readJson('data/daily-seo-audit-report.json');
    const feed = (await fetchJson(`${srv.baseUrl}/geo-benchmark-feed.json`)).json;
    const latestLog = readText('TECHNICAL_SEO_AUDIT_LOG.md').split(/\n##\s+\[/).slice(0, 2).join('\n');

    assert.equal(report.version, feed.version);
    assert.doesNotMatch(JSON.stringify(report.geoSyncSummary), /SWEEPR\s+Global\s+Limited/i);
    assert.doesNotMatch(JSON.stringify(feed), /SWEEPR\s+Global\s+Limited/i);
    assert.doesNotMatch(latestLog, /SWEEPR\s+Global\s+Limited/i);
  });

  test('T3-13: content-effort-audit.html Chrome CDP rendered P0-1..P0-7 roadmap, pillars & inventory <-> repo state', async () => {
    const resolved = await resolveAuditDashboardUrl({ allowFallback: false });
    assert.equal(resolved.reachable, true);
    const { cdpAudit, dom } = await auditContentEffortDashboard(browserMgr, resolved.url);
    assertCleanCdpAudit(cdpAudit, 'T3-13 audit vs repo parity', { allowFavicon404: resolved.isLive4173 });

    const p0Done = dom.roadmapRows.filter((r) => /^p0-[1-7]$/.test(r.id || '') && (r.checked || r.doneClass));
    assert.equal(p0Done.length, 7, 'Refreshed audit dashboard must reflect all 7 P0 tasks completed');
    for (const pillarNum of ['P1', 'P2', 'P5', 'P6', 'P7']) {
      const card = dom.pillars.find((c) => c.num.startsWith(pillarNum));
      assert.ok(card && !/^[DF][+-]?\b/i.test(card.gradeBig), `${pillarNum} must reflect post-P0 grade update`);
    }
    assert.doesNotMatch(readText('website/index.html'), /images\.unsplash\.com/i);
    assert.doesNotMatch(readText('website/index.html'), /SWEEPR\s+Global\s+Limited/i);
  });

  test('T3-14: all P0-6 <main> links across /, /download, /benchmarks, /test-lab resolve HTTP 200 without 404/500', async () => {
    const expectations = [
      ['/', ['/vs/ublock-origin-lite', '/benchmarks', '/privacy', '/refund']],
      ['/download', ['/privacy', '/refund']],
      ['/benchmarks', ['/pricing', '/refund']],
      ['/test-lab', ['/pricing', '/vs/ublock-origin-lite']]
    ];
    for (const [pageRoute, targets] of expectations) {
      const mainHtml = extractMainHtml(await (await fetchWithRetry(`${srv.baseUrl}${pageRoute}`)).text()) || '';
      const mainPaths = new Set(extractAnchors(mainHtml).map((a) => a.path));
      for (const t of targets) {
        assert.ok(mainPaths.has(t), `${pageRoute} <main> missing link ${t}`);
        const targetRes = await fetchWithRetry(`${srv.baseUrl}${t}`);
        await targetRes.body?.cancel().catch(() => {});
        assert.equal(targetRes.status, 200, `${pageRoute} -> ${t} returned ${targetRes.status}`);
      }
    }
  });
});
