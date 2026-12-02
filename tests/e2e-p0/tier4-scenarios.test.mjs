import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after, before, describe } from 'node:test';

import {
  BANNED_CMP_OVERCLAIM_RE,
  BANNED_FAKE_BIO_RE,
  BANNED_LATENCY_RE,
  BANNED_STOCK_HEADSHOT_RE,
  CORP_ENTITY_RE,
  EXPECTED_ENABLED_RULESETS,
  EXPECTED_STATIC_RULES,
  EXPECTED_VERSION,
  SWEEPR_CORP_ENTITY_RE,
  assertCleanCdpAudit,
  auditContentEffortDashboard,
  auditImagesInPage,
  createSharedBrowserManager,
  decodeHtmlEntities,
  extractCopyrightOperatorText,
  extractHeaderFooterHtml,
  extractJsonLdBlocks,
  extractMainHtml,
  fetchJson,
  fetchWithRetry,
  inspectBinaryMagic,
  readText,
  resolveAuditDashboardUrl,
  startEphemeralServerWithRetry,
  waitForOrderHydration
} from './p0-helpers.mjs';

let srv;
const browserMgr = createSharedBrowserManager({ timeoutMs: 60000, retries: 1 });

describe('Tier 4 — Real-World Chrome CDP & HTTP End-User Scenarios', () => {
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

  test('Scenario 1: Chrome CDP Buyer Journey (/ -> /benchmarks -> /pricing -> /order?plan=suite_annual)', async () => {
    // Step 1: Homepage /
    const { page: p, audit: homeAudit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}/`, srv.baseUrl);
    assertCleanCdpAudit(homeAudit, 'Scenario 1 /');
    const homeImgs = await auditImagesInPage(p);
    assert.ok(homeImgs.total >= 1);
    assert.deepEqual(homeImgs.eagerBroken || [], []);
    assert.deepEqual(homeImgs.bannedStock, [], `Scenario 1 / still embeds banned stock images: ${JSON.stringify(homeImgs.bannedStock)}`);
    assert.deepEqual(homeImgs.externalInMain, [], `Scenario 1 / has external <main> images: ${JSON.stringify(homeImgs.externalInMain)}`);
    assert.deepEqual(homeImgs.broken, []);

    const homeData = await p.evaluate(`(() => ({
      html: document.documentElement.outerHTML,
      mainHtml: document.querySelector('main')?.innerHTML || '',
      mainText: document.querySelector('main')?.innerText || '',
      mainHrefs: Array.from(document.querySelectorAll('main a[href]')).map(a => {
        try {
          const raw = (a.getAttribute('href') || '').trim();
          if (!raw || raw.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(raw)) return '';
          const u = new URL(raw, location.origin);
          if (u.origin !== location.origin) return '';
          return u.pathname.length > 1 ? u.pathname.replace(/\\/+$/, '') : (u.pathname || '/');
        } catch { return ''; }
      }).filter(Boolean),
      footerText: document.querySelector('footer')?.innerText || ''
    }))()`);
    assert.doesNotMatch(homeData.html, /images\.unsplash\.com|mock-txt|data-mock-text|SWEEPR\s+Global\s+Limited/i);
    assert.doesNotMatch(homeData.mainHtml, /pre-vs-post-(?:inpage|popup)\.jpg/i, '/ <main> must exclude legacy pre-vs-post-*.jpg');
    assert.match(homeData.mainText, /7-Day\s+(?:Free|Full)\s+Pro\s+Trial/i);
    assert.match(homeData.mainText, /After\s+7\s+days[\s\S]{0,120}Pro\s+license|Pro\s+license/i);
    for (const reqLink of ['/benchmarks', '/vs/ublock-origin-lite', '/privacy', '/refund']) {
      assert.ok(homeData.mainHrefs.includes(reqLink), `/ <main> missing ${reqLink}`);
    }
    assert.match(homeData.footerText, /Benjamin\s+Cook/i);

    // Confirm /download <main> also excludes legacy pre-vs-post-*.jpg
    const dlHtml = await (await fetchWithRetry(`${srv.baseUrl}/download`)).text();
    assert.doesNotMatch(extractMainHtml(dlHtml) || '', /pre-vs-post-(?:inpage|popup)\.jpg/i, '/download <main> must exclude legacy pre-vs-post-*.jpg');

    // Step 2: /benchmarks
    const { page: benchPage, audit: benchAudit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}/benchmarks`, srv.baseUrl);
    assertCleanCdpAudit(benchAudit, 'Scenario 1 /benchmarks');
    const benchImgs = await auditImagesInPage(benchPage);
    assert.deepEqual(benchImgs.eagerBroken || [], []);
    assert.deepEqual(benchImgs.bannedStock, []);
    assert.deepEqual(benchImgs.externalInMain, []);
    assert.deepEqual(benchImgs.broken, []);
    const benchData = await benchPage.evaluate(`(() => ({
      html: document.documentElement.outerHTML,
      mainHtml: document.querySelector('main')?.innerHTML || '',
      mainHrefs: Array.from(document.querySelectorAll('main a[href]')).map(a => {
        try {
          const raw = (a.getAttribute('href') || '').trim();
          if (!raw || raw.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(raw)) return '';
          const u = new URL(raw, location.origin);
          if (u.origin !== location.origin) return '';
          return u.pathname.length > 1 ? u.pathname.replace(/\\/+$/, '') : (u.pathname || '/');
        } catch { return ''; }
      }).filter(Boolean)
    }))()`);
    const benchDecoded = decodeHtmlEntities(benchData.html);
    assert.doesNotMatch(benchData.mainHtml, /pre-vs-post-(?:inpage|popup)\.jpg/i, '/benchmarks <main> must exclude legacy pre-vs-post-*.jpg');
    assert.doesNotMatch(benchDecoded, BANNED_CMP_OVERCLAIM_RE);
    assert.doesNotMatch(benchDecoded, BANNED_LATENCY_RE);
    assert.doesNotMatch(benchDecoded, CORP_ENTITY_RE);
    assert.ok(benchData.mainHrefs.includes('/pricing'));
    assert.ok(benchData.mainHrefs.includes('/refund'));

    // Step 3: /pricing
    const { page: pricingPage, audit: pricingAudit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}/pricing`, srv.baseUrl);
    assertCleanCdpAudit(pricingAudit, 'Scenario 1 /pricing');
    const pricingImgs = await auditImagesInPage(pricingPage);
    assert.deepEqual(pricingImgs.eagerBroken || [], []);
    assert.deepEqual(pricingImgs.bannedStock, []);
    assert.deepEqual(pricingImgs.externalInMain, []);
    assert.deepEqual(pricingImgs.broken, []);
    const pricingMainHtml = await pricingPage.evaluate(`document.querySelector('main')?.innerHTML || ''`);
    assert.doesNotMatch(pricingMainHtml, /pre-vs-post-(?:inpage|popup)\.jpg/i, '/pricing <main> must exclude legacy pre-vs-post-*.jpg');
    const pricingHtml = decodeHtmlEntities(await pricingPage.evaluate('document.documentElement.outerHTML'));
    assert.doesNotMatch(pricingHtml, BANNED_CMP_OVERCLAIM_RE);
    assert.doesNotMatch(pricingHtml, BANNED_LATENCY_RE);
    assert.doesNotMatch(pricingHtml, /£7\.49/);
    assert.doesNotMatch(pricingHtml, CORP_ENTITY_RE);
    assert.match(pricingHtml, /£7\.50/);

    // Step 4: /order?plan=suite_annual
    const { page: orderPage, audit: orderAudit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}/order?plan=suite_annual`, srv.baseUrl);
    assertCleanCdpAudit(orderAudit, 'Scenario 1 /order?plan=suite_annual', { allowThirdPartyPaymentManifest: true });
    await waitForOrderHydration(orderPage, 'suite_annual');
    const orderState = await orderPage.evaluate(`(() => ({
      top: document.getElementById('productPriceTop')?.textContent?.trim(),
      sub: document.getElementById('productPriceSub')?.textContent?.trim(),
      total: document.getElementById('totalTodayText')?.textContent?.trim(),
      footer: document.querySelector('footer')?.innerText || ''
    }))()`);
    assert.equal(orderState.top, '£89.99');
    assert.match(orderState.sub || '', /£7\.50\/mo/);
    assert.equal(orderState.total, '£89.99');
    assert.doesNotMatch(orderState.footer, CORP_ENTITY_RE);
    assert.match(orderState.footer, /Benjamin\s+Cook/i);
  });

  test('Scenario 2: Chrome CDP RAM Calculator Interaction -> Pro £29.99/yr CTA Bridge -> /order?plan=annual', async () => {
    const { page: p, audit: calcAudit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}/tools/browser-ram-calculator`, srv.baseUrl);
    assertCleanCdpAudit(calcAudit, 'Scenario 2 /tools/browser-ram-calculator');

    const runCalc = async (tabs, mix) => {
      const res = await p.evaluate(`(() => {
        const slider = document.getElementById('ramTabCount');
        const select = document.getElementById('ramMixSelect');
        slider.value = '${tabs}';
        slider.dispatchEvent(new Event('input', { bubbles: true }));
        select.value = '${mix}';
        select.dispatchEvent(new Event('change', { bubbles: true }));

        const cta = Array.from(document.querySelectorAll('main a[href*="/order"]')).find(a => /plan=annual\\b/i.test(a.getAttribute('href') || ''));
        return {
          tabVal: document.getElementById('ramTabCountVal')?.textContent?.trim() || '',
          unprot: document.getElementById('ramUnprotectedVal')?.textContent?.trim() || '',
          saved: document.getElementById('ramSavedVal')?.textContent?.trim() || '',
          auctions: document.getElementById('ramAuctionsVal')?.textContent?.trim() || '',
          ctaHref: cta ? cta.getAttribute('href') : null,
          ctaText: cta ? cta.textContent.trim() : null
        };
      })()`);
      assert.equal(res.tabVal, `${tabs} Tabs`);
      assert.doesNotMatch(JSON.stringify(res), /NaN|undefined/i);
      const unprotGb = Number((res.unprot.match(/([\d.]+)\s*GB/i) || [])[1]);
      const savedGb = Number((res.saved.match(/([\d.]+)\s*GB/i) || [])[1]);
      const rtb = Number(((res.auctions.match(/([\d,.\s]+)\s*RTB/i) || [])[1] || '').replace(/[^\d]/g, ''));
      assert.ok(Number.isFinite(unprotGb) && unprotGb > 0, `Invalid unprotGb from "${res.unprot}"`);
      assert.ok(Number.isFinite(savedGb) && savedGb > 0 && savedGb < unprotGb, `Invalid savedGb (${savedGb}) vs unprotGb (${unprotGb})`);
      assert.ok(Number.isFinite(rtb) && rtb > 0, `Invalid RTB calls from "${res.auctions}"`);
      return { ...res, unprotGb, savedGb, rtb };
    };

    const low = await runCalc('5', '125');
    const mid = await runCalc('60', '210');
    assert.ok(mid.unprotGb > low.unprotGb && mid.savedGb > low.savedGb && mid.rtb > low.rtb, '60 tabs must exceed 5 tabs across all metrics');
    assert.ok(mid.ctaHref && /plan=annual\b/i.test(mid.ctaHref), 'Missing /order?plan=annual CTA');

    const { page: orderPage, audit: orderAudit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}${mid.ctaHref}`, srv.baseUrl);
    assertCleanCdpAudit(orderAudit, 'Scenario 2 /order?plan=annual', { allowThirdPartyPaymentManifest: true });
    await waitForOrderHydration(orderPage, 'annual');
    const checkout = await orderPage.evaluate(`(() => ({
      top: document.getElementById('productPriceTop')?.textContent?.trim(),
      sub: document.getElementById('productPriceSub')?.textContent?.trim(),
      ramAmt: document.getElementById('ramAddonSummaryAmount')?.textContent?.trim()
    }))()`);
    assert.equal(checkout.top, '£29.99');
    assert.match(checkout.sub || '', /£2\.50\/mo/);
    assert.match(checkout.ramAmt || '', /FREE|£0\.00/i);
  });

  test('Scenario 3: /download Multi-UA Matrix (Bot, Chrome, Firefox, Android) & Binary Header/Magic Verification', async () => {
    const botRes = await fetchWithRetry(`${srv.baseUrl}/download?install=1`, {
      redirect: 'manual',
      headers: { 'User-Agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)' }
    });
    await botRes.body?.cancel().catch(() => {});
    assert.equal(botRes.status, 200);
    assert.match(botRes.headers.get('content-type') || '', /^text\/html/i);

    const chromeRes = await fetchWithRetry(`${srv.baseUrl}/download?install=1`, {
      redirect: 'manual',
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36' }
    });
    await chromeRes.body?.cancel().catch(() => {});
    assert.equal(chromeRes.status, 302);
    assert.match(chromeRes.headers.get('location') || '', /chromewebstore\.google\.com/i);

    const ffRes = await fetchWithRetry(`${srv.baseUrl}/download?install=1`, {
      redirect: 'manual',
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:132.0) Gecko/20100101 Firefox/132.0' }
    });
    await ffRes.body?.cancel().catch(() => {});
    assert.equal(ffRes.status, 302);
    assert.match(ffRes.headers.get('location') || '', /addons\.mozilla\.org/i);

    const androidRes = await fetchWithRetry(`${srv.baseUrl}/download?platform=android`, {
      redirect: 'manual',
      headers: { 'User-Agent': 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Mobile Safari/537.36' }
    });
    assert.equal(androidRes.status, 200);
    assert.equal(androidRes.headers.get('content-type'), 'application/vnd.android.package-archive');
    const apkInfo = inspectBinaryMagic(Buffer.from(await androidRes.arrayBuffer()));
    assert.equal(apkInfo.isZip, true);
    assert.ok(apkInfo.entries.some((e) => e.name === 'AndroidManifest.xml'));
    assert.ok(apkInfo.entries.some((e) => e.name === 'assets/index.html'));

    const exeRes = await fetchWithRetry(`${srv.baseUrl}/download/SWEEPRDeepblockSetup.exe`);
    assert.equal(exeRes.status, 200);
    assert.equal(exeRes.headers.get('content-type'), 'application/vnd.microsoft.portable-executable');
    assert.equal(inspectBinaryMagic(Buffer.from(await exeRes.arrayBuffer()), { includeZipEntries: false }).isPeExe, true);

    const zipRes = await fetchWithRetry(`${srv.baseUrl}/download/sweepr-deepblock-extension.zip`);
    assert.equal(zipRes.status, 200);
    assert.equal(zipRes.headers.get('content-type'), 'application/zip');
    const zipInfo = inspectBinaryMagic(Buffer.from(await zipRes.arrayBuffer()));
    assert.equal(zipInfo.isZip, true);
    assert.ok(zipInfo.entries.some((e) => e.name === 'manifest.json'));
  });

  test('Scenario 4: Live http://localhost:4173/content-effort-audit.html Chrome CDP Audit & Interactive State Verification', async () => {
    const resolved = await resolveAuditDashboardUrl({ allowFallback: false });
    assert.equal(resolved.reachable, true, `Expected ${resolved.url} to be reachable`);

    const { page: p, cdpAudit, dom } = await auditContentEffortDashboard(browserMgr, resolved.url);
    assertCleanCdpAudit(cdpAudit, 'Scenario 4 live :4173/content-effort-audit.html', {
      allowFavicon404: resolved.isLive4173
    });

    assert.ok(dom.heroCurrentGrade, 'Missing #heroCurrentGrade');
    assert.ok(dom.heroProjGrade, 'Missing #heroProjGrade');
    assert.equal(dom.pillarCount, 7);
    assert.ok(dom.inventoryCount >= 15);
    assert.ok(dom.matrixCount >= 15);
    assert.equal(dom.roadmapGroupCount, 4);

    const scoreMatch = (dom.heroCurrentGrade || '').match(/(\d+)\s*\/\s*100/);
    assert.ok(scoreMatch && Number(scoreMatch[1]) >= 75, `Expected post-P0 score >= 75, got "${dom.heroCurrentGrade}"`);

    for (const pillarNum of ['P1', 'P2', 'P5', 'P6', 'P7']) {
      const card = dom.pillars.find((c) => c.num.startsWith(pillarNum));
      assert.ok(card && !/^[DF][+-]?\b/i.test(card.gradeBig), `${pillarNum} still has stale grade "${card?.gradeBig}"`);
    }

    const interaction = await p.evaluate(`(() => {
      document.querySelector('#priorityFilters .filter-btn[data-prio="P0"]').click();
      const p0OnlyGroups = document.querySelectorAll('#roadmapContainer .roadmap-group').length;
      document.querySelector('#priorityFilters .filter-btn[data-prio="all"]').click();

      const firstUnchecked = Array.from(document.querySelectorAll('.task-check')).find(c => !c.checked) || document.querySelector('.task-check');
      const beforeDone = document.getElementById('heroDoneCount').textContent;
      firstUnchecked.click();
      const afterDone = document.getElementById('heroDoneCount').textContent;
      document.getElementById('resetBtn').click();
      const resetDone = document.getElementById('heroDoneCount').textContent;
      return { p0OnlyGroups, beforeDone, afterDone, resetDone };
    })()`);

    assert.equal(interaction.p0OnlyGroups, 1);
    assert.notEqual(interaction.afterDone, interaction.beforeDone, 'Toggling task checkbox must update #heroDoneCount');
    assert.ok(Number(interaction.resetDone) >= 0);
  });

  test('Scenario 5: Chrome CDP Trust, Legal & Free-vs-Pro Audit Across /, /download, /support, /privacy, /terms, /refund', async () => {
    for (const route of ['/', '/download', '/support', '/privacy', '/terms', '/refund']) {
      const { page: p, audit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}${route}`, srv.baseUrl);
      assertCleanCdpAudit(audit, `Scenario 5 ${route}`);
      const snap = await p.evaluate(`(() => ({
        html: document.documentElement.outerHTML,
        text: document.body?.innerText || ''
      }))()`);
      const decodedHtml = decodeHtmlEntities(snap.html);
      assert.doesNotMatch(decodedHtml, SWEEPR_CORP_ENTITY_RE, `${route} still contains SWEEPR corporate entity text`);
      const headerFooterText = decodeHtmlEntities(extractHeaderFooterHtml(snap.html));
      assert.doesNotMatch(headerFooterText, CORP_ENTITY_RE, `${route} header/footer still contains corporate entity text`);
      const operatorText = extractCopyrightOperatorText(snap.html);
      assert.doesNotMatch(operatorText, CORP_ENTITY_RE, `${route} meta/copyright/operator section still contains corporate entity text`);
      assert.doesNotMatch(decodedHtml, BANNED_STOCK_HEADSHOT_RE, `${route} still contains stock headshot URLs`);
      assert.doesNotMatch(snap.text, BANNED_FAKE_BIO_RE, `${route} contains fake corporate team bio`);
      assert.match(snap.text, /Benjamin\s+Cook/i, `${route} missing sole-trader Benjamin Cook`);
      assert.doesNotMatch(decodedHtml, BANNED_CMP_OVERCLAIM_RE, `${route} contains unverified CMP claim`);
      assert.doesNotMatch(decodedHtml, BANNED_LATENCY_RE, `${route} contains unverified latency claim`);

      const { blocks, errors } = extractJsonLdBlocks(snap.html);
      assert.deepEqual(errors, [], `${route} JSON-LD error`);
      assert.doesNotMatch(JSON.stringify(blocks), CORP_ENTITY_RE, `${route} JSON-LD contains corporate entity`);
      const checkNodeNames = (node) => {
        if (!node || typeof node !== 'object') return;
        if (Array.isArray(node)) {
          node.forEach(checkNodeNames);
          return;
        }
        for (const key of ['name', 'legalName']) {
          if (typeof node[key] === 'string') {
            assert.doesNotMatch(node[key], /\b(Limited|Ltd|Inc|LLC)\b/i, `${route} JSON-LD ${key} has corporate suffix`);
          }
        }
        Object.values(node).forEach(checkNodeNames);
      };
      checkNodeNames(blocks);
    }
  });

  test('Scenario 6: End-to-End Telemetry & Machine-Feed Parity (/api/telemetry/live-proof, /api/checkout-config, feeds, README)', async () => {
    const liveProof = (await fetchJson(`${srv.baseUrl}/api/telemetry/live-proof`)).json;
    const checkout = (await fetchJson(`${srv.baseUrl}/api/checkout-config?country=GB`)).json;
    const feed = (await fetchJson(`${srv.baseUrl}/geo-benchmark-feed.json`)).json;
    const llms = await (await fetchWithRetry(`${srv.baseUrl}/llms.txt`)).text();
    const pad = await (await fetchWithRetry(`${srv.baseUrl}/pad.xml`)).text();
    const readme = readText('README.md');

    assert.equal(liveProof.ok, true);
    assert.equal(String(liveProof.version || ''), EXPECTED_VERSION);
    assert.equal(liveProof.activeMv3StaticRules, EXPECTED_STATIC_RULES);
    assert.equal(liveProof.rulesetsActive, EXPECTED_ENABLED_RULESETS);
    assert.equal(liveProof.activeOtaDeltaRules, 100);
    assert.equal(checkout.plans.suite_annual.monthlyEqFormatted, '£7.50');
    assert.equal(feed.pricingPlansGbp.completeSecuritySuiteAnnual.monthlyEquivalentGbp, 7.5);

    for (const corpus of [JSON.stringify(feed), llms, pad, readme].map(decodeHtmlEntities)) {
      assert.doesNotMatch(corpus, CORP_ENTITY_RE);
      assert.doesNotMatch(corpus, BANNED_CMP_OVERCLAIM_RE);
      assert.doesNotMatch(corpus, BANNED_LATENCY_RE);
      assert.doesNotMatch(corpus, /£7\.49/);
    }
    assert.match(pad, /<Company_Name>[^<]*Benjamin\s+Cook[^<]*<\/Company_Name>/i);
    assert.match(readme, /v1\.4\.0/i);
    assert.match(readme, /36,019/);
    assert.doesNotMatch(readme, /AI\s*Slop|Scam\s*Detector|14-Point/i);
  });
});
