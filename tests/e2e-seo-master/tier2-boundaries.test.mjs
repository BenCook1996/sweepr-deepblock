import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after, before, describe } from 'node:test';

import {
  ADULT_SEED_DOMAINS,
  AI_SEARCH_BOTS,
  AI_TRAINING_BOTS,
  CANONICAL_ORIGIN,
  CONSOLIDATE_301_MAP,
  UNIFIED_SVO_120,
  WEBSITE_DIR,
  analyzeHeadings,
  assertCleanCdpAudit,
  auditFooterHub,
  computeFkglFromHtml,
  countEmDashes,
  createMasterBrowserManager,
  extractAnchors,
  extractCanonical,
  extractImgSources,
  extractMainHtml,
  extractRobotsMeta,
  extractSitemapUrls,
  extractTitle,
  followRedirects,
  httpRequest,
  isPruneGateCleared,
  isRobotsAllowed,
  listRemainingWebsiteHtmlFiles,
  modeSkipReason,
  normalizePathname,
  parseRobotsTxt,
  readRepoText,
  repoFileExists,
  resolveHttpTarget,
  resolveMasterAuditDashboardUrl,
  shouldRunMode,
  validatePruneGateSitemap,
  validateSpeculationRules,
  wcagContrastRatio
} from './lib/master-harness.mjs';

describe('Tier 2 — Boundary & Corner Cases (T2-01..T2-32)', () => {
  let httpTarget = null;
  let browserMgr = null;

  before(async () => {
    if (shouldRunMode(['http', 'cdp'])) {
      httpTarget = await resolveHttpTarget();
    }
    if (shouldRunMode(['cdp', '4173'])) {
      browserMgr = createMasterBrowserManager({
        timeoutMs: 60000,
        retries: 1,
        targetBaseUrl: httpTarget?.baseUrl || ''
      });
    }
  });

  after(async () => {
    await browserMgr?.close().catch(() => {});
    await httpTarget?.stop().catch(() => {});
  });

  test('T2-01 (P0-1): /api/conversions/openai method, empty body & cross-origin boundary returns 410/404, never 200', { skip: modeSkipReason('http') }, async () => {
    const getRes = await httpRequest(httpTarget.baseUrl, '/api/conversions/openai', { method: 'GET' });
    assert.ok([404, 405, 410].includes(getRes.status), `GET /api/conversions/openai returned ${getRes.status}`);

    const postValid = await httpRequest(httpTarget.baseUrl, '/api/conversions/openai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: httpTarget.origin },
      body: JSON.stringify({ event: 'Purchase', value: 29.99 })
    });
    assert.equal(postValid.status, 410);

    const postEmpty = await httpRequest(httpTarget.baseUrl, '/api/conversions/openai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://evil.com' },
      body: ''
    });
    assert.ok([403, 410].includes(postEmpty.status), `Cross-origin empty POST returned ${postEmpty.status}`);
  });

  test('T2-02 (P0-1): /api/checkout-config?plan=monthly&currency=USD omits adPixels while keeping plans', { skip: modeSkipReason('http') }, async () => {
    const res = await httpRequest(httpTarget.baseUrl, '/api/checkout-config?plan=monthly&currency=USD');
    assert.equal(res.status, 200);
    const json = JSON.parse(res.bodyText);
    assert.equal(json.adPixels, undefined, 'adPixels must be undefined');
    assert.ok(json.plans && json.plans.monthly, 'Stripe plans must still hydrate');
  });

  test('T2-03 (P0-2): /download static vs ?install=1 Chrome vs Firefox vs Googlebot boundary', { skip: modeSkipReason('http') }, async () => {
    const chromeUa =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36';
    const firefoxUa = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0';
    const botUa = 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';

    const staticChrome = await httpRequest(httpTarget.baseUrl, '/download', { headers: { 'User-Agent': chromeUa } });
    assert.equal(staticChrome.status, 200);
    assert.equal((staticChrome.vary || '').toLowerCase(), 'accept-encoding');
    assert.match(staticChrome.headers['cdn-cache-control'] || '', /public,\s*max-age=600/i);

    const installChrome = await httpRequest(httpTarget.baseUrl, '/download?install=1', { headers: { 'User-Agent': chromeUa } });
    assert.equal(installChrome.status, 302);
    assert.match(installChrome.headers['cache-control'] || '', /no-store/i);
    assert.match(installChrome.location || '', /chromewebstore\.google\.com/i);

    const installFx = await httpRequest(httpTarget.baseUrl, '/download?install=1', { headers: { 'User-Agent': firefoxUa } });
    assert.equal(installFx.status, 302);
    assert.match(installFx.location || '', /addons\.mozilla\.org/i);

    const installBot = await httpRequest(httpTarget.baseUrl, '/download?install=1', { headers: { 'User-Agent': botUa } });
    assert.equal(installBot.status, 200, 'Googlebot on /download?install=1 must receive 200 static HTML, never 302');
  });

  test('T2-04 (P0-2): Conditional If-None-Match ETag returns 304 with Vary: Accept-Encoding', { skip: modeSkipReason('http') }, async () => {
    for (const route of ['/', '/download']) {
      const first = await httpRequest(httpTarget.baseUrl, route);
      assert.equal(first.status, 200);
      assert.ok(first.headers.etag, `${route} must return ETag`);
      const cond = await httpRequest(httpTarget.baseUrl, route, {
        headers: { 'If-None-Match': first.headers.etag }
      });
      assert.equal(cond.status, 304);
      assert.equal((cond.vary || '').toLowerCase(), 'accept-encoding');
    }
  });

  test('T2-05 (P0-2): /order, /checkout, /login enforce no-store, no CDN-Cache-Control & X-Frame-Options: DENY', { skip: modeSkipReason('http') }, async () => {
    for (const route of ['/order', '/checkout', '/login']) {
      const res = await httpRequest(httpTarget.baseUrl, route);
      assert.ok([200, 302].includes(res.status), `${route} returned ${res.status}`);
      assert.match(res.headers['cache-control'] || '', /no-store/i, `${route} (${res.status}) must include no-store`);
      assert.equal(res.headers['cdn-cache-control'], undefined, `${route} (${res.status}) must omit CDN-Cache-Control`);
      assert.equal((res.headers['x-frame-options'] || '').toUpperCase(), 'DENY', `${route} (${res.status}) must set X-Frame-Options: DENY`);
    }
  });

  test('T2-06 (P0-3): Trailing slash, uppercase & .html variants on purged routes return 410 Gone', { skip: modeSkipReason('http') }, async () => {
    for (const p of ['/SITE/forbes-com/', '/site/forbes-com.html', '/llms.txt', '/Sweepr-Vpn-Concepts']) {
      const res = await httpRequest(httpTarget.baseUrl, p);
      assert.equal(res.status, 410, `Expected 410 for variant "${p}", got ${res.status}`);
    }
  });

  test('T2-07 (P0-3): Genuine typo 404 vs purged 410 differentiation', { skip: modeSkipReason('http') }, async () => {
    const typo = await httpRequest(httpTarget.baseUrl, '/definitely-does-not-exist-xyz-999');
    assert.equal(typo.status, 404, `Random nonexistent route must return 404, got ${typo.status}`);

    for (const purged of ['/site/forbes-com', '/glossary/acceptable-ads-program']) {
      const res = await httpRequest(httpTarget.baseUrl, purged);
      assert.equal(res.status, 410, `Purged route ${purged} must return 410, got ${res.status}`);
    }
  });

  test('T2-08 (P0-3): /glossary hub vs /glossary/ vs /glossary/acceptable-ads-program (410) vs anti-adblock (301)', { skip: modeSkipReason('http') }, async () => {
    const hub = await httpRequest(httpTarget.baseUrl, '/glossary');
    assert.equal(hub.status, 200);
    const hubSlash = await httpRequest(httpTarget.baseUrl, '/glossary/');
    assert.ok([200, 301].includes(hubSlash.status));

    const gone = await httpRequest(httpTarget.baseUrl, '/glossary/acceptable-ads-program');
    assert.equal(gone.status, 410);

    const redir = await httpRequest(httpTarget.baseUrl, '/glossary/anti-adblock-bait-detection');
    assert.equal(redir.status, 301);
    assert.match(redir.location || '', /\/tools\/test-lab$/);
  });

  test('T2-09 (P0-3): Multi-hop 301 guard across all 67 consolidation routes (1 hop + canonical Link)', { skip: modeSkipReason('http') }, async () => {
    for (const [src, dst] of CONSOLIDATE_301_MAP.entries()) {
      const first = await httpRequest(httpTarget.baseUrl, src);
      assert.equal(first.status, 301, `${src} must return 301, got ${first.status}`);
      assert.match(first.link || '', new RegExp(`<${CANONICAL_ORIGIN}${dst}>;\\s*rel="canonical"`, 'i'));
      const chain = await followRedirects(httpTarget.baseUrl, src, { maxHops: 3 });
      assert.equal(chain.hops.length, 1, `${src} must not chain redirects`);
      assert.equal(chain.finalStatus, 200);
      assert.equal(normalizePathname(new URL(chain.finalUrl).pathname), dst);
    }
  });

  test('T2-10 (P0-3): 1337x & investing-tradingview protected winner boundary', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const leet = readRepoText('website/solutions/1337x-torrent-indexer-block-video-ads.html');
      assert.match(extractRobotsMeta(leet), /index,\s*follow/i);
      const sitemap = readRepoText('website/sitemap.xml');
      assert.match(sitemap, /\/solutions\/1337x-torrent-indexer-block-video-ads</);

      const tv = readRepoText('website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html');
      assert.match(extractRobotsMeta(tv), /index,\s*follow/i);
      assert.equal(
        extractCanonical(tv),
        `${CANONICAL_ORIGIN}/solutions/investing-tradingview-charts-filter-ai-slop-and-scams`
      );
    }
    if (shouldRunMode('http') && httpTarget) {
      const r1 = await httpRequest(httpTarget.baseUrl, '/solutions/1337x-torrent-indexer-block-video-ads');
      assert.equal(r1.status, 200);
      assert.doesNotMatch(r1.xRobotsTag, /noindex/i);
      const r2 = await httpRequest(httpTarget.baseUrl, '/solutions/investing-tradingview-charts-filter-ai-slop-and-scams');
      assert.equal(r2.status, 200);
      assert.doesNotMatch(r2.xRobotsTag, /noindex/i);
    }
  });

  test('T2-11 (P0-3): /de, /fr, /es hubs (200 noindex, follow) vs 301 child vs 410 stub', { skip: modeSkipReason('http') }, async () => {
    for (const hub of ['/de', '/fr', '/es']) {
      const r = await httpRequest(httpTarget.baseUrl, hub);
      assert.equal(r.status, 200);
      assert.match(extractRobotsMeta(r.bodyText), /noindex,\s*follow/i);
    }
    const deRedir = await httpRequest(httpTarget.baseUrl, '/de/usercentrics-cookie-banner-blockieren');
    assert.equal(deRedir.status, 301);
    assert.match(deRedir.location || '', /\/de$/);

    const frRedir = await httpRequest(httpTarget.baseUrl, '/fr/bloquer-bandeau-cookie-didomi');
    assert.equal(frRedir.status, 301);
    assert.match(frRedir.location || '', /\/fr$/);

    const gone = await httpRequest(httpTarget.baseUrl, '/de/nonexistent-stub-page');
    assert.equal(gone.status, 410);
  });

  test('T2-12 (P0-4): Extension, _locales & Safari manifest field length and permission boundary', { skip: modeSkipReason('disk') }, () => {
    const ext = JSON.parse(readRepoText('extension/manifest.json'));
    const msg = JSON.parse(readRepoText('extension/_locales/en/messages.json'));
    const safari = JSON.parse(readRepoText('safari/SWEEPR DeepBlock/Shared (Extension)/Resources/manifest.json'));

    assert.ok(msg.extName.message.length <= 45, `extName too long: ${msg.extName.message.length}`);
    assert.ok(msg.extDescription.message.length <= 132);
    assert.equal(msg.extDescription.message, UNIFIED_SVO_120);
    assert.equal(msg.extDescription.message.length, 120);
    assert.ok(ext.permissions.includes('identity') && ext.permissions.includes('identity.email'));
    assert.equal(ext.version, '1.4.1');
    assert.equal(safari.version, ext.version);
    assert.equal(safari.version, '1.4.1');
  });

  test('T2-13 (P0-4): /api/test-lab/share-card.svg default, ?ram=420 & XSS escape boundary', { skip: modeSkipReason('http') }, async () => {
    const defSvg = await httpRequest(httpTarget.baseUrl, '/api/test-lab/share-card.svg');
    assert.equal(defSvg.status, 200);
    assert.match(defSvg.bodyText, /5 ACTIVE/);

    const ramSvg = await httpRequest(httpTarget.baseUrl, '/api/test-lab/share-card.svg?ram=420');
    assert.equal(ramSvg.status, 200);
    assert.match(ramSvg.bodyText, /420\s*MB/i);
    assert.match(ramSvg.bodyText, /RAM\s+RECLAIMED/i);

    const xssSvg = await httpRequest(httpTarget.baseUrl, '/api/test-lab/share-card.svg?ram=%3Cscript%3Ealert(1)%3C%2Fscript%3E');
    assert.equal(xssSvg.status, 200);
    assert.doesNotMatch(xssSvg.bodyText, /<script>/i);
  });

  test('T2-14 (P0-5): BOT_UA_RE edge UAs (Claude-SearchBot, DuckAssistBot, HeadlessChrome, Playwright) vs human Chrome', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const serverSrc = readRepoText('server.js');
      const m = serverSrc.match(/const\s+BOT_UA_RE\s*=\s*(\/[^;]+\/[a-z]*);/);
      assert.ok(m, 'BOT_UA_RE definition must exist in server.js');
      const re = eval(m[1]); // eslint-disable-line no-eval
      for (const botUa of ['Claude-SearchBot/1.0', 'Claude-User', 'DuckAssistBot', 'HeadlessChrome/144.0', 'Playwright', 'Puppeteer', 'PerplexityBot']) {
        assert.equal(re.test(botUa), true, `BOT_UA_RE must match ${botUa}`);
      }
      const humanUa = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36';
      assert.equal(re.test(humanUa), false, 'BOT_UA_RE must NOT match normal human Chrome UA');
    }
    if (shouldRunMode('http') && httpTarget) {
      const r = await httpRequest(httpTarget.baseUrl, '/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'User-Agent': 'DuckAssistBot/1.0' },
        body: JSON.stringify({ event: 'page_view_verified', params: { page_path: '/' } })
      });
      assert.equal(r.status, 200);
    }
  });

  test('T2-15 (P0-5): /api/analytics/event empty, >16KB, missing event, valid & finish-event status logging', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const serverSrc = readRepoText('server.js');
      assert.match(serverSrc, /res\.once\(['"]finish['"][\s\S]{0,220}\/api\/crm\/seo\/bot-hit[\s\S]{0,120}res\.statusCode/);
    }
    if (shouldRunMode('http') && httpTarget) {
      const empty = await httpRequest(httpTarget.baseUrl, '/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: ''
      });
      assert.equal(empty.status, 400);

      const missingEv = await httpRequest(httpTarget.baseUrl, '/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ params: {} })
      });
      assert.equal(missingEv.status, 400);

      const bigBody = JSON.stringify({ event: 'test', params: { pad: 'a'.repeat(18 * 1024) } });
      const over = await httpRequest(httpTarget.baseUrl, '/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: bigBody
      });
      assert.equal(over.status, 413);

      const ok = await httpRequest(httpTarget.baseUrl, '/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event: 'demo_step_completed', params: { step_index: 1 } })
      });
      assert.equal(ok.status, 200);
    }
  });

  test('T2-16 (P0-6): Footer link count boundary (12..18) & 0 <details> in <footer> across kept public pages', { skip: modeSkipReason('disk') }, () => {
    const sitemapPaths = extractSitemapUrls(readRepoText('website/sitemap.xml')).map((u) => u.path);
    const bad = [];
    for (const route of sitemapPaths) {
      const rel = route === '/' ? 'website/index.html' : `website${route}.html`;
      const altRel = route === '/' ? 'website/index.html' : `website${route}/index.html`;
      const fp = repoFileExists(rel) ? rel : repoFileExists(altRel) ? altRel : null;
      if (!fp) continue;
      const rep = auditFooterHub(readRepoText(fp), {
        allowInsideMain: fp === 'website/solutions/1337x-torrent-indexer-block-video-ads.html'
      });
      if (!rep.ok) bad.push(`${fp}(links=${rep.linkCount},details=${rep.hasDetails},bad=${rep.badLinks.length})`);
    }
    assert.deepEqual(bad, [], `Footer boundary failures: ${bad.slice(0, 8).join(', ')}`);
  });

  test('T2-17 (P0-6): Heading hierarchy boundary (1 H1, maxLevel<=3, 0 skips) across all sitemap pages', { skip: modeSkipReason('disk') }, () => {
    const sitemapPaths = extractSitemapUrls(readRepoText('website/sitemap.xml')).map((u) => u.path);
    const bad = [];
    for (const route of sitemapPaths) {
      const rel = route === '/' ? 'website/index.html' : `website${route}.html`;
      const altRel = route === '/' ? 'website/index.html' : `website${route}/index.html`;
      const fp = repoFileExists(rel) ? rel : repoFileExists(altRel) ? altRel : null;
      if (!fp) continue;
      const h = analyzeHeadings(readRepoText(fp));
      if (h.h1Count !== 1 || h.maxLevel > 3 || h.skips.length > 0) {
        bad.push(`${fp}(h1=${h.h1Count},max=${h.maxLevel},skips=${h.skips.length})`);
      }
    }
    assert.deepEqual(bad, [], `Heading boundary failures: ${bad.slice(0, 8).join(', ')}`);
  });

  test('T2-18 (P1-1): Speculation Rules JSON parses & excludes /order*, /checkout*, /login*, /api/*, *?install=1*', { skip: modeSkipReason('http') }, async () => {
    for (const route of ['/', '/pricing', '/download', '/vs/total-adblock', '/tools/test-lab']) {
      const res = await httpRequest(httpTarget.baseUrl, route);
      assert.equal(res.status, 200);
      const spec = validateSpeculationRules(res.bodyText);
      assert.equal(spec.ok, true, `${route}: ${spec.error}`);
    }
  });

  test('T2-19 (P1-2): Contrast boundary math & CSS emerald-700 enforcement', { skip: modeSkipReason('disk') }, () => {
    assert.ok(wcagContrastRatio('#ffffff', '#047857') >= 5.4);
    assert.ok(wcagContrastRatio('#ffffff', '#10b981') < 3.0);
    assert.ok(wcagContrastRatio('#ffffff', '#059669') < 4.0);

    const css = readRepoText('website/style.css');
    assert.match(css, /\.btn-go[\s\S]{0,200}#047857/i);

    const orderHtml = readRepoText('website/order.html');
    assert.match(orderHtml, /\.btn-purchase[\s\S]{0,200}#047857/i);
    assert.match(orderHtml, /id=["']planTabAnnual["'][^>]*bg-emerald-700/);
  });

  test('T2-20 (P1-2): Viewport boundary at 360x800 & 1440x900 (0 overflow, tap targets >=48px, #mobileMenuBtn visible, main li >=16px)', { skip: modeSkipReason('cdp') }, async () => {
    const page = await browserMgr.ensurePage();
    for (const route of ['/', '/pricing', '/download', '/order']) {
      await browserMgr.setMobileViewport(page);
      const mRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}${route}`, httpTarget.origin);
      assertCleanCdpAudit(mRes.audit, `T2-20 mobile ${route}`);
      const mCheck = await page.evaluate(`(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const menuBtn = document.getElementById('mobileMenuBtn');
        const menuRect = menuBtn ? menuBtn.getBoundingClientRect() : null;
        const menuBtnVisible = Boolean(menuRect && menuRect.width > 0 && menuRect.height >= 47.5);
        const btns = Array.from(document.querySelectorAll('#mobileMenuBtn, #langDropdownBtn, a[href="/login"], .btn-go, .btn-purchase, .btn, footer a, nav[aria-label="Breadcrumb"] a'));
        const small = btns
          .map(el => ({ id: el.id || el.tagName.toLowerCase() + ':' + el.textContent.trim().slice(0, 18), r: el.getBoundingClientRect() }))
          .filter(x => x.r.width > 0 && x.r.height > 0 && x.r.height < 47.5);
        const badLi = [];
        for (const li of document.querySelectorAll('main li')) {
          const r = li.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) continue;
          const cs = getComputedStyle(li);
          const fs = parseFloat(cs.fontSize);
          const lh = cs.lineHeight === 'normal' ? fs * 1.2 : parseFloat(cs.lineHeight);
          const ratio = fs > 0 ? lh / fs : 0;
          if (fs < 16 || ratio < 1.45 || ratio > 1.75) {
            badLi.push({ text: li.textContent.trim().slice(0, 20), fs, lhRatio: Number(ratio.toFixed(2)) });
          }
        }
        return { overflow, menuBtnVisible, menuBtnHeight: menuRect ? menuRect.height : 0, small, badLi };
      })()`);
      assert.equal(mCheck.overflow, false, `Mobile 360x800 overflow on ${route}`);
      if (route !== '/order') {
        assert.equal(mCheck.menuBtnVisible, true, `#mobileMenuBtn must be visible (>=48px) on public ${route}, got height=${mCheck.menuBtnHeight}`);
      }
      assert.deepEqual(mCheck.small, [], `Mobile tap targets < 48px on ${route}: ${JSON.stringify(mCheck.small.slice(0, 8))}`);
      assert.deepEqual(mCheck.badLi, [], `main li typography failure on ${route}: ${JSON.stringify(mCheck.badLi.slice(0, 6))}`);

      await browserMgr.setDesktopViewport(page);
      const dRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}${route}`, httpTarget.origin);
      assertCleanCdpAudit(dRes.audit, `T2-20 desktop ${route}`);
      const dOverflow = await page.evaluate('document.documentElement.scrollWidth > window.innerWidth');
      assert.equal(dOverflow, false, `Desktop 1440x900 overflow on ${route}`);
    }
  });

  test('T2-21 (P1-3): 5-Step Demo out-of-order click boundary (4 -> 0 -> 3) updates DOM with 0 errors', { skip: modeSkipReason('cdp') }, async () => {
    const page = await browserMgr.ensurePage();
    await browserMgr.setDesktopViewport(page);
    const { audit } = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/`, httpTarget.origin);
    assertCleanCdpAudit(audit, 'T2-21 /');

    const res = await page.evaluate(`(async () => {
      const order = [4, 0, 3];
      const out = [];
      for (const idx of order) {
        const btn = document.querySelector('.demo-step-btn[data-step="' + idx + '"]');
        if (!btn) return { ok: false, missing: idx };
        btn.click();
        await new Promise(r => setTimeout(r, 40));
        out.push({
          idx,
          counter: document.getElementById('demoStepCounter')?.textContent?.trim(),
          title: document.getElementById('demoStepTitle')?.textContent?.trim(),
          badge: document.getElementById('demoAhaBadge')?.textContent?.trim(),
          src: document.getElementById('demoStageImg')?.getAttribute('src')
        });
      }
      return { ok: true, out };
    })()`);
    assert.equal(res.ok, true, 'Demo step buttons must exist');
    assert.equal(res.out[0].counter, 'Step 5 of 5');
    assert.equal(res.out[1].counter, 'Step 1 of 5');
    assert.equal(res.out[2].counter, 'Step 4 of 5');
    assert.ok(res.out[0].src && res.out[1].src && res.out[2].src);
  });

  test('T2-22 (P1-4): FKGL<=8.5, 0 em-dashes & 0 [INSERT VERIFIED placeholders across rewritten targets', { skip: modeSkipReason('disk') }, () => {
    for (const rel of ['website/index.html', 'website/pricing.html', 'website/download.html', 'website/vs/total-adblock.html', 'website/vs/ublock-origin-lite.html', 'website/support.html', 'website/refund.html']) {
      const html = readRepoText(rel);
      const fk = computeFkglFromHtml(html);
      assert.ok(fk.ok && fk.fkgl <= 8.5, `${rel} FKGL=${fk.fkgl}`);
      assert.equal(countEmDashes(extractMainHtml(html) || html), 0, `${rel} em-dashes != 0`);
    }
    assert.doesNotMatch(readRepoText('website/order.html'), /\[INSERT VERIFIED/i);
  });

  test('T2-23 (P1-5): Prune-Before-Launch Gate boundary on /ai-info, /deals, /reddit, /releases, /welcome, /uninstall', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const sitemapPaths = extractSitemapUrls(readRepoText('website/sitemap.xml')).map((u) => u.path);
      const gate = validatePruneGateSitemap(sitemapPaths, isPruneGateCleared());
      assert.equal(gate.ok, true, gate.errors.join('; '));
    }
    if (shouldRunMode('http') && httpTarget) {
      for (const r of ['/ai-info', '/deals', '/reddit', '/releases', '/welcome', '/uninstall']) {
        const res = await httpRequest(httpTarget.baseUrl, r);
        assert.equal(res.status, 200, `${r} returned ${res.status}`);
      }
    }
  });

  test('T2-24 (P1-6): robots.txt RFC 9309 training-bot Disallow vs AI-search Allow boundary', { skip: modeSkipReason('disk') }, () => {
    const parsed = parseRobotsTxt(readRepoText('website/robots.txt'));
    for (const tb of AI_TRAINING_BOTS) {
      assert.equal(isRobotsAllowed(parsed, tb, '/'), false, `${tb} must be blocked from /`);
    }
    for (const sb of AI_SEARCH_BOTS) {
      for (const allowedPath of ['/', '/welcome', '/uninstall', '/ai-info']) {
        assert.equal(isRobotsAllowed(parsed, sb, allowedPath), true, `${sb} must be allowed on ${allowedPath}`);
      }
      for (const blockedPath of ['/order', '/login', '/api/healthz', '/checkout/']) {
        assert.equal(isRobotsAllowed(parsed, sb, blockedPath), false, `${sb} must be blocked on ${blockedPath}`);
      }
    }
  });

  test('T2-25 (P1-6): /test-lab, /test-lab.html, /tools/is-my-adblocker-working -> /tools/test-lab & /test-lab/results (complete 200, incomplete 404)', { skip: modeSkipReason('http') }, async () => {
    for (const r of ['/test-lab', '/test-lab.html', '/tools/is-my-adblocker-working']) {
      const res = await httpRequest(httpTarget.baseUrl, r);
      assert.equal(res.status, 301, `${r} must 301 to /tools/test-lab, got ${res.status}`);
      assert.match(res.location || '', /\/tools\/test-lab$/);
    }

    const lab = await httpRequest(httpTarget.baseUrl, '/tools/test-lab');
    assert.equal(lab.status, 200);
    assert.equal(extractCanonical(lab.bodyText), `${CANONICAL_ORIGIN}/tools/test-lab`);

    const ssr = await httpRequest(httpTarget.baseUrl, '/test-lab/results/grade-b-score-75');
    assert.equal(ssr.status, 200);
    assert.equal(extractCanonical(ssr.bodyText), `${CANONICAL_ORIGIN}/tools/test-lab`);
    assert.match(ssr.bodyText, /6 of 8 checks passed/);

    const forged = await httpRequest(httpTarget.baseUrl, '/test-lab/results/grade-b-score-75?ads=100&dns=100&fp=100');
    assert.doesNotMatch(forged.bodyText, /100%/);

    const incomplete = await httpRequest(httpTarget.baseUrl, '/test-lab/results/demo-slug');
    assert.equal(incomplete.status, 404);
    assert.match(incomplete.bodyText, /This result link is incomplete/);
    assert.doesNotMatch(incomplete.bodyText, /Grade A|100\/100/);
  });

  test('T2-26 (P2-1): Every <img src> & srcset on / and /vs/total-adblock resolves 200 OK + max-age=31536000', { skip: modeSkipReason('http') }, async () => {
    for (const route of ['/', '/vs/total-adblock']) {
      const res = await httpRequest(httpTarget.baseUrl, route);
      assert.equal(res.status, 200);
      assert.doesNotMatch(res.bodyText, /images\.unsplash\.com|postyourstartup\.com/i);
      const imgs = extractImgSources(res.bodyText);
      for (const img of imgs) {
        if (!img.src || img.src.startsWith('data:')) continue;
        if (img.src.startsWith('/')) {
          const asset = await httpRequest(httpTarget.baseUrl, img.src);
          assert.equal(asset.status, 200, `${route} image ${img.src} returned ${asset.status}`);
          if (/\.(webp|png|svg|ico)$/i.test(img.src.split('?')[0])) {
            assert.match(asset.headers['cache-control'] || '', /max-age=31536000/i, `${img.src} missing 1y Cache-Control`);
          }
        }
      }
    }
  });

  test('T2-27 (P2-3): 0 adult-seed domains in server.js & 0 sister-site footer links across kept HTML', { skip: modeSkipReason('disk') }, () => {
    const serverSrc = readRepoText('server.js').toLowerCase();
    for (const domain of ADULT_SEED_DOMAINS) {
      assert.equal(serverSrc.includes(domain), false, `Found adult domain ${domain} in server.js`);
    }
    for (const absPath of listRemainingWebsiteHtmlFiles()) {
      const html = fs.readFileSync(absPath, 'utf8');
      const fm = html.match(/<footer\b[\s\S]*?<\/footer>/i);
      if (fm) {
        assert.doesNotMatch(fm[0], /sweeprcleaner\.com|sweeprvpn\.com/i);
      }
    }
  });

  test('T2-28 (P2-4): /benchmarks CSV & JSON export boundary + staged /faq/* & thorium gate', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const sitemapPaths = extractSitemapUrls(readRepoText('website/sitemap.xml')).map((u) => u.path);
      if (!isPruneGateCleared()) {
        assert.equal(sitemapPaths.some((p) => p.startsWith('/faq')), false);
        assert.doesNotMatch(extractTitle(readRepoText('website/setup/thorium-chromium-browser.html')), /\[Just Updated\]/);
      }
    }
    if (shouldRunMode('http') && httpTarget) {
      const csv = await httpRequest(httpTarget.baseUrl, '/api/benchmarks.csv');
      assert.equal(csv.status, 200);
      assert.match(csv.contentType, /text\/csv/i);
      assert.ok(csv.bodyText.split(/\r?\n/).filter(Boolean).length >= 2);

      const json = await httpRequest(httpTarget.baseUrl, '/api/benchmarks.json');
      assert.equal(json.status, 200);
      const data = JSON.parse(json.bodyText);
      const raw = JSON.stringify(data);
      assert.ok(raw.includes('36019') && raw.includes('160'));
    }
  });

  test('T2-29 (P2-5): Zero <details> inside <main> on all 18 /setup/* pages & crunchyroll browser-only scope', { skip: modeSkipReason('disk') }, () => {
    const setupFiles = fs.readdirSync(path.join(WEBSITE_DIR, 'setup')).filter((f) => f.endsWith('.html'));
    assert.equal(setupFiles.length, 18);
    for (const f of setupFiles) {
      const main = extractMainHtml(readRepoText(`website/setup/${f}`)) || '';
      assert.doesNotMatch(main, /<details\b/i, `website/setup/${f} still has <details>`);
    }
    const crunchy = readRepoText('website/solutions/crunchyroll-anime-streams-block-video-ads.html');
    assert.match(crunchy, /browser/i);
    assert.doesNotMatch(crunchy, /native\s+(?:iOS|Android|Apple\s*TV)\s+app/i);
  });

  test('T2-30 (P3-3/P3-5): AndroidManifest 1.4.1 parity & Accept: text/markdown vs text/html vs */*', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const extVer = JSON.parse(readRepoText('extension/manifest.json')).version;
      assert.equal(extVer, '1.4.1');
      const androidXml = readRepoText('mobile/android/AndroidManifest.xml');
      assert.match(androidXml, /android:versionName="1\.4\.1"/);
      assert.match(androidXml, new RegExp(`android:versionName="${extVer.replace(/\./g, '\\.')}"`));
    }
    if (shouldRunMode('http') && httpTarget) {
      for (const route of ['/ai-info', '/benchmarks']) {
        const md = await httpRequest(httpTarget.baseUrl, route, { headers: { Accept: 'text/markdown' } });
        assert.equal(md.status, 200);
        assert.match(md.contentType, /text\/markdown/i);
        assert.match(md.vary, /Accept/i);

        const html = await httpRequest(httpTarget.baseUrl, route, { headers: { Accept: 'text/html' } });
        assert.equal(html.status, 200);
        assert.match(html.contentType, /text\/html/i);

        const any = await httpRequest(httpTarget.baseUrl, route, { headers: { Accept: '*/*' } });
        assert.equal(any.status, 200);
        assert.match(any.contentType, /text\/html/i);
      }
    }
  });

  test('T2-31 (P4-1/P4-3): Staged en-AU/en-CA/en-IE/en-NZ drafts valid lang, 0 em-dashes, absent from sitemap.xml', { skip: modeSkipReason('disk') }, () => {
    const sitemapXml = readRepoText('website/sitemap.xml');
    for (const geo of ['en-au', 'en-ca', 'en-ie', 'en-nz']) {
      const rel = `website/${geo}/index.html`;
      assert.equal(repoFileExists(rel), true, `${rel} must exist as staged draft`);
      const html = readRepoText(rel);
      assert.match(html, new RegExp(`<html[^>]*\\blang=["']${geo.replace('-', '-')}["']`, 'i'));
      assert.equal(countEmDashes(html), 0);
      assert.doesNotMatch(sitemapXml, new RegExp(`/${geo}\\b`, 'i'));
    }
  });

  test('T2-32 (:4173 Dashboard): JSON import modal invalid JSON, empty reset & unknown-ID ignore boundaries', { skip: modeSkipReason('4173') }, async () => {
    const url = resolveMasterAuditDashboardUrl();
    const origin = new URL(url).origin;
    const page = await browserMgr.ensurePage();
    await browserMgr.setDesktopViewport(page);
    const { audit } = await browserMgr.navigateAndAuditSafe(url, origin);
    assertCleanCdpAudit(audit, 'T2-32 :4173');

    const res = await page.evaluate(`(async () => {
      document.getElementById('btnImportJsonModal').click();
      const modalOpen = document.getElementById('importModal').classList.contains('open');

      // 1. Invalid JSON
      document.getElementById('importJsonText').value = '{bad';
      document.getElementById('btnApplyImport').click();
      const errVisible = document.getElementById('importError').style.display !== 'none';
      const errText = document.getElementById('importError').textContent;

      // 2. Valid with unknown ID
      document.getElementById('importJsonText').value = JSON.stringify({ completedIds: ['P0-1', 'UNKNOWN_ID_999'] });
      document.getElementById('btnApplyImport').click();
      const tasksAfterPartial = document.getElementById('simTasksText')?.textContent?.trim();

      // 3. Empty reset via import
      document.getElementById('btnImportJsonModal').click();
      document.getElementById('importJsonText').value = JSON.stringify({ completedIds: [] });
      document.getElementById('btnApplyImport').click();
      const tasksAfterEmpty = document.getElementById('simTasksText')?.textContent?.trim();

      return { modalOpen, errVisible, errText, tasksAfterPartial, tasksAfterEmpty };
    })()`);

    assert.equal(res.modalOpen, true);
    assert.equal(res.errVisible, true);
    assert.match(res.errText, /Invalid JSON/i);
    assert.equal(res.tasksAfterPartial, '1 / 26');
    assert.equal(res.tasksAfterEmpty, '0 / 26');
  });
});
