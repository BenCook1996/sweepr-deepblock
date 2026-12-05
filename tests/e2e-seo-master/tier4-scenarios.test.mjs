import assert from 'node:assert/strict';
import test, { after, before, describe } from 'node:test';

import {
  AD_PIXEL_LEAK_RE,
  CANONICAL_ORIGIN,
  PILLAR_CONSOLIDATION_TARGETS,
  PIXEL_NETWORK_DOMAIN_RE,
  UNIFIED_SVO_120,
  analyzeHeadings,
  assertCleanCdpAudit,
  auditFooterHub,
  auditImagesInPage,
  computeFkglFromHtml,
  countEmDashes,
  countHtmlComments,
  createMasterBrowserManager,
  extractCanonical,
  extractMainHtml,
  extractRobotsMeta,
  followRedirects,
  httpRequest,
  isLiveProdCheck,
  isRobotsAllowed,
  modeSkipReason,
  normalizePathname,
  parseCssColor,
  parseRobotsTxt,
  readRepoText,
  resolveHttpTarget,
  resolveMasterAuditDashboardUrl,
  shouldRunMode,
  wcagContrastRatio
} from './lib/master-harness.mjs';

describe('Tier 4 — Real-World End-User & Crawler Scenarios (T4-01..T4-15)', () => {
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

  test('T4-01 (Mobile Shopper 360x800): / -> #mobileNavDrawer -> 5-step Demo -> /pricing -> /order', { skip: modeSkipReason('cdp') }, async () => {
    const page = await browserMgr.ensurePage();
    await browserMgr.setMobileViewport(page);

    const homeRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/`, httpTarget.origin);
    assertCleanCdpAudit(homeRes.audit, 'T4-01 mobile /');

    const homeUi = await page.evaluate(`(async () => {
      const overflow = document.documentElement.scrollWidth > window.innerWidth;
      const brand = document.querySelector('nav a[href="/"] span');
      const brandClipped = brand ? brand.scrollWidth > brand.clientWidth + 1 : false;
      const menuBtn = document.getElementById('mobileMenuBtn');
      const menuRect = menuBtn ? menuBtn.getBoundingClientRect() : null;
      if (menuBtn) menuBtn.click();
      await new Promise(r => setTimeout(r, 60));
      const drawer = document.getElementById('mobileNavDrawer');
      const drawerLinks = drawer ? Array.from(drawer.querySelectorAll('a')) : [];
      const visibleDrawerLinks = drawerLinks.filter(a => a.getBoundingClientRect().height >= 47.5);
      const demoSteps = [];
      for (let i = 0; i < 5; i += 1) {
        const b = document.querySelector('.demo-step-btn[data-step="' + i + '"]');
        if (b) {
          b.click();
          await new Promise(r => setTimeout(r, 25));
          demoSteps.push(document.getElementById('demoStepCounter')?.textContent?.trim() || '');
        }
      }
      return {
        overflow,
        brandClipped,
        menuBtnHeight: menuRect ? menuRect.height : 0,
        drawerTotal: drawerLinks.length,
        drawerTallEnough: visibleDrawerLinks.length,
        demoSteps
      };
    })()`);

    assert.equal(homeUi.overflow, false, 'Mobile / has horizontal overflow');
    assert.equal(homeUi.brandClipped, false, 'Mobile / brand text clipped');
    assert.ok(homeUi.menuBtnHeight >= 47.5, `Menu button height=${homeUi.menuBtnHeight}`);
    assert.ok(homeUi.drawerTotal >= 6, `Expected >=6 drawer links, got ${homeUi.drawerTotal}`);
    assert.ok(homeUi.drawerTallEnough >= 6, `Expected >=6 drawer links >=48px, got ${homeUi.drawerTallEnough}`);
    assert.deepEqual(homeUi.demoSteps, ['Step 1 of 5', 'Step 2 of 5', 'Step 3 of 5', 'Step 4 of 5', 'Step 5 of 5']);

    const priceRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/pricing`, httpTarget.origin);
    assertCleanCdpAudit(priceRes.audit, 'T4-01 mobile /pricing');
    const pFont = await page.evaluate("parseFloat(getComputedStyle(document.querySelector('main p')).fontSize)");
    assert.ok(pFont >= 16, `/pricing main p fontSize=${pFont}`);

    const orderRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/order`, httpTarget.origin);
    assertCleanCdpAudit(orderRes.audit, 'T4-01 mobile /order');
    assert.ok(
      Array.isArray(orderRes.audit.networkRequests) && orderRes.audit.networkRequests.length >= 1,
      'T4-01 /order must capture CDP networkRequests'
    );
    const orderPixelHits = orderRes.audit.networkRequests.filter((u) => PIXEL_NETWORK_DOMAIN_RE.test(u));
    assert.deepEqual(orderPixelHits, [], `T4-01 /order fired retired pixel/Clarity requests: ${orderPixelHits.join(', ')}`);
    const orderHtml = await page.evaluate('document.documentElement.outerHTML');
    assert.doesNotMatch(orderHtml, AD_PIXEL_LEAK_RE);
  });

  test('T4-02 (Desktop Researcher 1440x900): /vs/total-adblock & /vs/ublock-origin-lite LongTasks, images, FAQ & Next-Step grid', { skip: modeSkipReason('cdp') }, async () => {
    const page = await browserMgr.ensurePage();
    await browserMgr.setDesktopViewport(page);

    for (const slug of ['/vs/total-adblock', '/vs/ublock-origin-lite']) {
      const { audit } = await browserMgr.navigateAndAuditSafe(
        `${httpTarget.baseUrl}${slug}`,
        httpTarget.origin,
        slug === '/vs/total-adblock' ? { traceLongTasks: true } : {}
      );
      assertCleanCdpAudit(audit, `T4-02 ${slug}`);

      const imgAudit = await auditImagesInPage(page, { timeoutMs: 12000 });
      assert.deepEqual(imgAudit.broken, [], `${slug} broken images`);
      assert.deepEqual(imgAudit.bannedStock, [], `${slug} banned stock images`);

      const metrics = await page.evaluate(`(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const p = document.querySelector('main p');
        const pRect = p ? p.getBoundingClientRect() : null;
        const pStyle = p ? getComputedStyle(p) : null;
        const pSize = pStyle ? parseFloat(pStyle.fontSize) : 16;
        const nextStep = Boolean(document.querySelector('section[aria-labelledby="nextStepHeading"]'));
        const footerLinks = document.querySelectorAll('footer a').length;
        return { overflow, pWidth: pRect ? pRect.width : 0, pSize, nextStep, footerLinks };
      })()`);

      assert.equal(metrics.overflow, false, `${slug} desktop overflow`);
      const maxAllowedProsePx = 75 * metrics.pSize * 0.65 + 40;
      assert.ok(
        metrics.pWidth <= maxAllowedProsePx,
        `${slug} desktop prose width=${metrics.pWidth.toFixed(1)}px exceeds <=75ch limit (${maxAllowedProsePx.toFixed(1)}px at ${metrics.pSize}px)`
      );
      assert.equal(metrics.nextStep, true, `${slug} missing Next-Step 3-card grid`);
      assert.ok(metrics.footerLinks >= 12 && metrics.footerLinks <= 18, `${slug} footerLinks=${metrics.footerLinks}`);
      if (slug === '/vs/total-adblock') {
        assert.equal(audit.longTaskObserverInstalled, true, 'LongTask PerformanceObserver must be installed');
        assert.equal(audit.tracingCaptured, true, 'CDP Tracing must capture devtools.timeline events');
        assert.ok(audit.totalLongTaskMs < 200, `/vs/total-adblock totalLongTaskMs=${audit.totalLongTaskMs}ms`);
        assert.ok(audit.maxLongTaskMs < 200, `/vs/total-adblock maxLongTaskMs=${audit.maxLongTaskMs}ms`);
      }
    }
  });

  test('T4-03 (Search Crawler Googlebot UA): full kept/301/410/noindex crawl & raw HTML drawer parity', { skip: modeSkipReason('http') }, async () => {
    const botHeaders = { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' };
    for (const r of ['/', '/pricing', '/download', '/tools/test-lab', '/solutions/1337x-torrent-indexer-block-video-ads', '/solutions/investing-tradingview-charts-filter-ai-slop-and-scams']) {
      const res = await httpRequest(httpTarget.baseUrl, r, { headers: botHeaders });
      assert.equal(res.status, 200, `Googlebot ${r} -> ${res.status}`);
      assert.match(extractRobotsMeta(res.bodyText), /index,\s*follow/i, `${r} must be index, follow`);
      if (r !== '/solutions/1337x-torrent-indexer-block-video-ads') {
        assert.match(res.bodyText, /id=["']mobileNavDrawer["']/, `${r} raw SSR HTML must include #mobileNavDrawer`);
      }
    }

    const dlInstallBot = await httpRequest(httpTarget.baseUrl, '/download?install=1', { headers: botHeaders });
    assert.equal(dlInstallBot.status, 200, 'Googlebot /download?install=1 must not 302');

    const de = await httpRequest(httpTarget.baseUrl, '/de', { headers: botHeaders });
    assert.equal(de.status, 200);
    assert.match(extractRobotsMeta(de.bodyText), /noindex,\s*follow/i);

    for (const p of ['/welcome', '/uninstall']) {
      const res = await httpRequest(httpTarget.baseUrl, p, { headers: botHeaders });
      assert.equal(res.status, 200);
      assert.match(extractRobotsMeta(res.bodyText), /noindex,\s*nofollow/i);
    }

    assert.equal((await httpRequest(httpTarget.baseUrl, '/site/forbes-com', { headers: botHeaders })).status, 410);
    const labRedir = await httpRequest(httpTarget.baseUrl, '/test-lab', { headers: botHeaders });
    assert.equal(labRedir.status, 301);
    assert.match(labRedir.location || '', /\/tools\/test-lab$/);
  });

  test('T4-04 (AI Answer Engine): OAI-SearchBot/PerplexityBot + Accept: text/markdown vs CCBot block & /llms.txt 410', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const robots = parseRobotsTxt(readRepoText('website/robots.txt'));
      assert.equal(isRobotsAllowed(robots, 'OAI-SearchBot', '/ai-info'), true);
      assert.equal(isRobotsAllowed(robots, 'PerplexityBot', '/benchmarks'), true);
      assert.equal(isRobotsAllowed(robots, 'Claude-SearchBot', '/welcome'), true);
      assert.equal(isRobotsAllowed(robots, 'CCBot', '/'), false);
      assert.equal(isRobotsAllowed(robots, 'GPTBot', '/'), false);
    }
    if (shouldRunMode('http') && httpTarget) {
      const md = await httpRequest(httpTarget.baseUrl, '/ai-info', {
        headers: { 'User-Agent': 'OAI-SearchBot/1.0', Accept: 'text/markdown' }
      });
      assert.equal(md.status, 200);
      assert.match(md.contentType, /text\/markdown/i);
      assert.ok(md.bodyText.includes(UNIFIED_SVO_120));
      assert.match(md.bodyText, /Benjamin Cook/);
      assert.match(md.bodyText, /36,019/);
      assert.match(md.bodyText, /£29\.99/);

      const llms = await httpRequest(httpTarget.baseUrl, '/llms.txt', { headers: { 'User-Agent': 'OAI-SearchBot/1.0' } });
      assert.equal(llms.status, 410);
    }
  });

  test('T4-05 (Interactive Tool User): /test-lab 301 -> /tools/test-lab, 0 empty <video>, RAM calc & SVG share card', { skip: modeSkipReason(['http', 'cdp']) }, async () => {
    if (shouldRunMode('http') && httpTarget) {
      const chain = await followRedirects(httpTarget.baseUrl, '/test-lab', { maxHops: 2 });
      assert.equal(chain.hops.length, 1);
      assert.equal(chain.hops[0].status, 301);
      assert.equal(new URL(chain.finalUrl).pathname, '/tools/test-lab');
      assert.equal(chain.finalStatus, 200);

      const svg = await httpRequest(httpTarget.baseUrl, '/api/test-lab/share-card.svg');
      assert.equal(svg.status, 200);
      assert.match(svg.bodyText, /5 ACTIVE/);
      assert.match(svg.bodyText, /\/tools\/test-lab/);
    }
    if (shouldRunMode('cdp') && browserMgr && httpTarget) {
      const page = await browserMgr.ensurePage();
      await browserMgr.setDesktopViewport(page);
      const labRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/tools/test-lab`, httpTarget.origin);
      assertCleanCdpAudit(labRes.audit, 'T4-05 /tools/test-lab');
      const labDiag = await page.evaluate(`({
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        emptyVideos: Array.from(document.querySelectorAll('video')).filter(v => !v.currentSrc && !v.querySelector('source')).length
      })`);
      assert.equal(labDiag.overflow, false);
      assert.equal(labDiag.emptyVideos, 0);

      await browserMgr.setMobileViewport(page);
      const ramRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/tools/browser-ram-calculator`, httpTarget.origin);
      assertCleanCdpAudit(ramRes.audit, 'T4-05 /tools/browser-ram-calculator');
      const ramOverflow = await page.evaluate('document.documentElement.scrollWidth > window.innerWidth');
      assert.equal(ramOverflow, false);
    }
  });

  test('T4-06 (Extension Onboarding & Offboarding): /welcome & /uninstall forms, beacons & noindex', { skip: modeSkipReason('cdp') }, async () => {
    const page = await browserMgr.ensurePage();
    await browserMgr.setDesktopViewport(page);

    const wRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/welcome`, httpTarget.origin);
    assertCleanCdpAudit(wRes.audit, 'T4-06 /welcome');
    const wOut = await page.evaluate(`(async () => {
      const robots = document.querySelector('meta[name="robots"]')?.content || '';
      const radio = document.querySelector('#welcomeFrictionForm input[type="radio"]');
      if (radio) radio.checked = true;
      document.querySelector('#welcomeFrictionForm button[type="submit"]')?.click();
      await new Promise(r => setTimeout(r, 60));
      const ackVisible = !document.getElementById('welcomeFeedbackAck')?.classList.contains('hidden');
      const prefLink = Boolean(document.querySelector('a[href*="google.com/preferences/source"]'));
      return { robots, ackVisible, prefLink };
    })()`);
    assert.match(wOut.robots, /noindex,\s*nofollow/i);
    assert.equal(wOut.ackVisible, true);
    assert.equal(wOut.prefLink, true);

    const uRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/uninstall`, httpTarget.origin);
    assertCleanCdpAudit(uRes.audit, 'T4-06 /uninstall');
    const uOut = await page.evaluate(`(async () => {
      const robots = document.querySelector('meta[name="robots"]')?.content || '';
      const radio = document.querySelector('#uninstallForm input[type="radio"]');
      if (radio) radio.checked = true;
      const siteInput = document.getElementById('brokenSiteUrl');
      if (siteInput) siteInput.value = 'youtube.com';
      document.querySelector('#uninstallForm button[type="submit"]')?.click();
      await new Promise(r => setTimeout(r, 60));
      const ackVisible = !document.getElementById('uninstallAck')?.classList.contains('hidden');
      const cancelHref = document.querySelector('#uninstallForm a[href="/login"]')?.getAttribute('href') || '';
      return { robots, ackVisible, cancelHref };
    })()`);
    assert.match(uOut.robots, /noindex,\s*nofollow/i);
    assert.equal(uOut.ackVisible, true);
    assert.equal(uOut.cancelHref, '/login');
  });

  test('T4-07 (Support & Refund Sole-Trader Journey): /support & /refund FKGL<=8.5, 0 em-dash, "I" voice, 0 overflow', { skip: modeSkipReason('cdp') }, async () => {
    const page = await browserMgr.ensurePage();
    for (const slug of ['/support', '/refund']) {
      await browserMgr.setDesktopViewport(page);
      const dRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}${slug}`, httpTarget.origin);
      assertCleanCdpAudit(dRes.audit, `T4-07 desktop ${slug}`);

      const html = await page.evaluate('document.documentElement.outerHTML');
      const fk = computeFkglFromHtml(html);
      assert.ok(fk.ok && fk.fkgl <= 8.5, `${slug} FKGL=${fk.fkgl}`);
      assert.equal(countEmDashes(extractMainHtml(html) || html), 0, `${slug} em-dashes`);
      assert.doesNotMatch(html, /\bour\s+engineers\b|\bour\s+engineering\s+team\b/i);

      await browserMgr.setMobileViewport(page);
      const mRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}${slug}`, httpTarget.origin);
      assertCleanCdpAudit(mRes.audit, `T4-07 mobile ${slug}`);
      const mOverflow = await page.evaluate('document.documentElement.scrollWidth > window.innerWidth');
      assert.equal(mOverflow, false, `${slug} mobile overflow`);
    }
  });

  test('T4-08 (Strategic ORM & Deals Journey): /deals, /reddit, /releases at 1440x900 & 360x800', { skip: modeSkipReason('cdp') }, async () => {
    const page = await browserMgr.ensurePage();
    for (const slug of ['/deals', '/reddit', '/releases']) {
      await browserMgr.setDesktopViewport(page);
      const dRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}${slug}`, httpTarget.origin);
      assertCleanCdpAudit(dRes.audit, `T4-08 desktop ${slug}`);
      const html = await page.evaluate('document.documentElement.outerHTML');
      assert.equal(countEmDashes(extractMainHtml(html) || html), 0);
      const fk = computeFkglFromHtml(html);
      assert.ok(fk.ok && fk.fkgl <= 8.5, `${slug} FKGL=${fk.fkgl}`);

      if (slug === '/deals') {
        assert.doesNotMatch(html, /id=["']discountModal["']|countdown/i);
        assert.match(html, /£29\.99(\/yr| a year)/); // P2-12 reworded /deals to "£29.99 a year"
      } else if (slug === '/reddit') {
        assert.match(html, /Lessons from Reddit/i);
        assert.match(html, /7-day/i);
      } else if (slug === '/releases') {
        assert.ok(html.includes(UNIFIED_SVO_120));
        assert.match(html, /1\.4\.0/);
      }

      await browserMgr.setMobileViewport(page);
      const mRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}${slug}`, httpTarget.origin);
      assertCleanCdpAudit(mRes.audit, `T4-08 mobile ${slug}`);
      assert.equal(await page.evaluate('document.documentElement.scrollWidth > window.innerWidth'), false);
    }
  });

  test('T4-09 (:4173 Audit Dashboard Interactive E2E): Desktop 1440x900 & Mobile 360x800 filters, search, drawers, simulator, export/import & reset', { skip: modeSkipReason('4173') }, async () => {
    const url = resolveMasterAuditDashboardUrl();
    const origin = new URL(url).origin;
    const page = await browserMgr.ensurePage();

    // Mobile overflow check
    await browserMgr.setMobileViewport(page);
    const mob = await browserMgr.navigateAndAuditSafe(url, origin);
    assertCleanCdpAudit(mob.audit, 'T4-09 :4173 mobile');
    assert.equal(await page.evaluate('document.documentElement.scrollWidth > window.innerWidth'), false, ':4173 mobile overflow');

    // Desktop full interactive flow
    await browserMgr.setDesktopViewport(page);
    const desk = await browserMgr.navigateAndAuditSafe(url, origin);
    assertCleanCdpAudit(desk.audit, 'T4-09 :4173 desktop');

    const flow = await page.evaluate(`(async () => {
      document.getElementById('btnResetProgress').click();
      const initCounts = {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        contradictions: document.querySelectorAll('#contradictionsTbody tr').length,
        probes: document.querySelectorAll('#probeTbody tr').length,
        pillars: document.querySelectorAll('#pillarGrid .pillar-card').length,
        routes: document.querySelectorAll('#routeTbody tr').length,
        automations: document.querySelectorAll('#autoTbody tr').length,
        illyes: document.querySelectorAll('#illyesTbody tr').length,
        roadmap: document.querySelectorAll('#roadmapList .roadmap-card').length
      };

      // Filter P0 -> 6, back to ALL -> 26
      document.querySelector('[data-prio-filter="P0"]').click();
      const p0Count = document.querySelectorAll('#roadmapList .roadmap-card').length;
      document.querySelector('[data-prio-filter="ALL"]').click();
      const allCount = document.querySelectorAll('#roadmapList .roadmap-card').length;

      // Search 1337x in route matrix
      const rs = document.getElementById('routeSearch');
      rs.value = '1337x';
      rs.dispatchEvent(new Event('input'));
      const search1337x = document.querySelectorAll('#routeTbody tr').length;
      rs.value = '';
      rs.dispatchEvent(new Event('input'));

      // Expand pillar & patch drawer
      const togglePillar = document.querySelector('.toggle-pillar');
      togglePillar.click();
      const pillarOpened = togglePillar.closest('.pillar-card').classList.contains('open');
      const togglePatch = document.querySelector('.toggle-patches-btn');
      togglePatch.click();
      const patchOpened = togglePatch.closest('.roadmap-card').classList.contains('patches-open');

      // Check All -> A+ & GATE CLEARED
      document.getElementById('btnCheckAll').click();
      const simAll = {
        score: document.getElementById('simBarScore').textContent.trim(),
        topGrade: document.getElementById('topProjectedGrade').textContent.trim(),
        pill: document.getElementById('simGradePill').textContent.trim(),
        tasks: document.getElementById('simTasksText').textContent.trim(),
        gate: document.getElementById('pruneGateStatus').textContent.trim(),
        ls: localStorage.getItem('sweeprdeepblock_seo_audit_state_v1') || ''
      };

      // Import JSON modal subset
      document.getElementById('btnImportJsonModal').click();
      document.getElementById('importJsonText').value = JSON.stringify({ completedIds: ['P0-1', 'P0-3'] });
      document.getElementById('btnApplyImport').click();
      const afterImport = {
        tasks: document.getElementById('simTasksText').textContent.trim(),
        gate: document.getElementById('pruneGateStatus').textContent.trim()
      };

      // Reset -> baseline 593 / 1,400 D
      document.getElementById('btnResetProgress').click();
      const afterReset = {
        score: document.getElementById('simBarScore').textContent.trim(),
        tasks: document.getElementById('simTasksText').textContent.trim(),
        gate: document.getElementById('pruneGateStatus').textContent.trim()
      };

      return { initCounts, p0Count, allCount, search1337x, pillarOpened, patchOpened, simAll, afterImport, afterReset };
    })()`);

    assert.equal(flow.initCounts.overflow, false);
    assert.equal(flow.initCounts.contradictions, 12);
    assert.equal(flow.initCounts.probes, 21);
    assert.equal(flow.initCounts.pillars, 14);
    assert.equal(flow.initCounts.routes, 43);
    assert.equal(flow.initCounts.automations, 22);
    assert.equal(flow.initCounts.illyes, 10);
    assert.equal(flow.initCounts.roadmap, 26);

    assert.equal(flow.p0Count, 6);
    assert.equal(flow.allCount, 26);
    assert.ok(flow.search1337x >= 1 && flow.search1337x < 43);
    assert.equal(flow.pillarOpened, true);
    assert.equal(flow.patchOpened, true);

    assert.match(flow.simAll.score, /1,365\s*\/\s*1,400/);
    assert.equal(flow.simAll.topGrade, '97.50 A+');
    assert.equal(flow.simAll.pill, 'A+');
    assert.equal(flow.simAll.tasks, '26 / 26');
    assert.match(flow.simAll.gate, /GATE CLEARED/i);
    assert.match(flow.simAll.ls, /P0-3/);

    assert.equal(flow.afterImport.tasks, '2 / 26');
    assert.match(flow.afterImport.gate, /GATE CLEARED/i);

    assert.match(flow.afterReset.score, /593\s*\/\s*1,400.*42\.36%.*Grade D/);
    assert.equal(flow.afterReset.tasks, '0 / 26');
    assert.match(flow.afterReset.gate, /BLOCKED/i);
  });

  test('T4-10 (Setup & Solutions Unfolded UX): /setup/google-chrome-manifest-v3, /setup/thorium-chromium-browser, /solutions/crunchyroll-...', { skip: modeSkipReason('cdp') }, async () => {
    const page = await browserMgr.ensurePage();
    for (const slug of [
      '/setup/google-chrome-manifest-v3',
      '/setup/thorium-chromium-browser',
      '/solutions/crunchyroll-anime-streams-block-video-ads'
    ]) {
      await browserMgr.setMobileViewport(page);
      const mRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}${slug}`, httpTarget.origin);
      assertCleanCdpAudit(mRes.audit, `T4-10 mobile ${slug}`);
      assert.equal(await page.evaluate('document.documentElement.scrollWidth > window.innerWidth'), false);

      await browserMgr.setDesktopViewport(page);
      const dRes = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}${slug}`, httpTarget.origin);
      assertCleanCdpAudit(dRes.audit, `T4-10 desktop ${slug}`);

      const html = await page.evaluate('document.documentElement.outerHTML');
      assert.doesNotMatch(extractMainHtml(html) || '', /<details\b/i, `${slug} has <details>`);
      assert.equal(analyzeHeadings(html).skips.length, 0, `${slug} heading skips`);
      assert.equal(auditFooterHub(html).ok, true, `${slug} footer hub`);
      assert.match(html, /id=["']glueStatusCard["']/);
      assert.match(html, /aria-labelledby=["']nextStepHeading["']/);
      if (slug.includes('crunchyroll')) {
        assert.match(html, /browser/i);
      }
    }
  });

  test('T4-11 (Benchmarks & Data Export Flow): /benchmarks in CDP + CSV/JSON exports + text/markdown', { skip: modeSkipReason(['http', 'cdp']) }, async () => {
    if (shouldRunMode('cdp') && browserMgr && httpTarget) {
      const page = await browserMgr.ensurePage();
      await browserMgr.setDesktopViewport(page);
      const { audit } = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/benchmarks`, httpTarget.origin);
      assertCleanCdpAudit(audit, 'T4-11 /benchmarks');
      const html = await page.evaluate('document.documentElement.outerHTML');
      assert.equal(countHtmlComments(html), 0, '/benchmarks has HTML comments');
      assert.equal(await page.evaluate('document.documentElement.scrollWidth > window.innerWidth'), false);
    }
    if (shouldRunMode('http') && httpTarget) {
      const csv = await httpRequest(httpTarget.baseUrl, '/api/benchmarks.csv');
      assert.equal(csv.status, 200);
      assert.match(csv.contentType, /text\/csv/i);

      const json = await httpRequest(httpTarget.baseUrl, '/api/benchmarks.json');
      assert.equal(json.status, 200);
      assert.ok(JSON.parse(json.bodyText));

      const md = await httpRequest(httpTarget.baseUrl, '/benchmarks', { headers: { Accept: 'text/markdown' } });
      assert.equal(md.status, 200);
      assert.match(md.contentType, /text\/markdown/i);
    }
  });

  test('T4-12 (Prune Purge & Consolidation Redirect Resilience): 22x 410s + 10x 1-hop 301s', { skip: modeSkipReason('http') }, async () => {
    const goneSample = [
      '/site',
      '/site/forbes-com',
      '/site/allrecipes-com',
      '/site/time-com',
      '/site/variety-com',
      '/site/zdnet-com',
      '/site/polygon-com',
      '/site/chip-de',
      '/site/speedtest-net',
      '/site/macrumors-com',
      '/glossary/acceptable-ads-program',
      '/glossary/ai-slop-search-spam',
      '/glossary/canvas-fingerprinting',
      '/glossary/cname-cloaking-trackers',
      '/glossary/webrtc-ip-leak',
      '/stories',
      '/stories/40-tab-research-workflow-ram-tamer',
      '/stories/blocking-fake-clearance-shops-scam-detector',
      '/stories/de-fr-usercentrics-didomi-cmp-automation',
      '/stories/uk-news-sourcepoint-cookie-wall-elimination',
      '/sweepr-vpn-concepts',
      '/sweepr-vpn-mobile-redesign'
    ];
    for (const g of goneSample) {
      const r = await httpRequest(httpTarget.baseUrl, g);
      assert.equal(r.status, 410, `Expected 410 for ${g}, got ${r.status}`);
    }

    const redirEntries = Array.from(PILLAR_CONSOLIDATION_TARGETS.entries());
    const sampleRedirs = [
      ...redirEntries.slice(0, 7),
      ...redirEntries.slice(-3) // includes the 3 Fandom & SoundCloud 301s
    ];
    for (const [src, dst] of sampleRedirs) {
      const chain = await followRedirects(httpTarget.baseUrl, src, { maxHops: 3 });
      assert.equal(chain.hops.length, 1);
      assert.equal(chain.hops[0].status, 301);
      assert.equal(normalizePathname(new URL(chain.finalUrl).pathname), dst);
      assert.equal(chain.finalStatus, 200);
    }
  });

  test('T4-13 (Zero-Pixel Checkout Audit): /order plan tabs, 0 pixel/clarity requests, >=4.5:1 contrast & <main><h1>', { skip: modeSkipReason('cdp') }, async () => {
    const page = await browserMgr.ensurePage();
    await browserMgr.setDesktopViewport(page);
    const { audit } = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/order`, httpTarget.origin);
    assertCleanCdpAudit(audit, 'T4-13 /order');

    const check = await page.evaluate(`(async () => {
      for (const id of ['planTabMonthly', 'planTabSixMonth', 'planTabAnnual']) {
        document.getElementById(id)?.click();
        await new Promise(r => setTimeout(r, 40));
      }
      await new Promise(r => setTimeout(r, 100));
      const h1InMain = Boolean(document.querySelector('main h1'));
      const html = document.documentElement.outerHTML;
      const tabAnnual = document.getElementById('planTabAnnual');
      const tabStyle = tabAnnual ? getComputedStyle(tabAnnual) : null;
      const hasEmerald700 = Boolean(tabAnnual && tabAnnual.className.includes('bg-emerald-700'));
      const hasClarityScript = Boolean(document.querySelector('script[src*="clarity.ms"]'));
      return {
        h1InMain,
        html,
        hasEmerald700,
        hasClarityScript,
        tabColor: tabStyle ? tabStyle.color : '',
        tabBg: tabStyle ? tabStyle.backgroundColor : ''
      };
    })()`);

    const capturedUrls = [...new Set([...(audit.networkRequests || []), ...browserMgr.getNetworkRequests()])];
    assert.ok(capturedUrls.length >= 1, 'T4-13 /order must capture CDP Network.requestWillBeSent URLs');
    const pixelNetworkHits = capturedUrls.filter((u) => PIXEL_NETWORK_DOMAIN_RE.test(u));
    assert.deepEqual(
      pixelNetworkHits,
      [],
      `T4-13 /order fired pixel/Clarity network requests during load/tab clicks: ${pixelNetworkHits.join(', ')}`
    );

    assert.equal(check.h1InMain, true, '/order must have <h1> inside <main>');
    assert.doesNotMatch(check.html, AD_PIXEL_LEAK_RE, '/order must not load ad pixels');
    assert.equal(check.hasClarityScript, false, '/order must not load Clarity');
    assert.equal(check.hasEmerald700, true, '#planTabAnnual must use bg-emerald-700');
    assert.ok(parseCssColor(check.tabBg), `#planTabAnnual backgroundColor must not be transparent/empty (got "${check.tabBg}")`);
    const tabContrast = wcagContrastRatio(check.tabColor, check.tabBg);
    assert.ok(
      tabContrast >= 4.5,
      `#planTabAnnual computed contrast must be >= 4.5:1, got ${tabContrast} (${check.tabColor} on ${check.tabBg})`
    );
  });

  test('T4-14 (nav.js Beacon & Bot-Filter Isolation): sessionStorage CID, 0 _ga cookie & Claude-SearchBot isolation', { skip: modeSkipReason(['cdp', 'http']) }, async () => {
    if (shouldRunMode('cdp') && browserMgr && httpTarget) {
      const page = await browserMgr.ensurePage();
      await browserMgr.setDesktopViewport(page);
      const { audit } = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/`, httpTarget.origin);
      assertCleanCdpAudit(audit, 'T4-14 /');

      const telemetry = await page.evaluate(`(() => ({
        sessionCid: sessionStorage.getItem('sweepr_session_cid') || '',
        cookieStr: document.cookie || '',
        hasTrackFn: typeof window.sweeprTrackEvent === 'function'
      }))()`);
      assert.ok(telemetry.sessionCid.length > 3, 'nav.js must create sweepr_session_cid in sessionStorage');
      assert.doesNotMatch(telemetry.cookieStr, /_ga=/, 'nav.js must not rely on or create _ga cookie');
      assert.equal(telemetry.hasTrackFn, true);
    }

    if (shouldRunMode('http') && httpTarget) {
      const botEv = await httpRequest(httpTarget.baseUrl, '/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'User-Agent': 'Claude-SearchBot/1.0' },
        body: JSON.stringify({ event: 'page_view_verified', params: { page_path: '/' } })
      });
      assert.equal(botEv.status, 200);
    }
  });

  test('T4-15 (Live Production Verification — Gated by LIVE_PROD_CHECK=1): Cloudflare HIT, TTFB < 0.15s, 410, 301 & 0 pixels', { skip: !isLiveProdCheck() ? 'Skipped unless LIVE_PROD_CHECK=1' : modeSkipReason('http') }, async () => {
    const prodBase = (process.env.E2E_BASE_URL || CANONICAL_ORIGIN).replace(/\/+$/, '');
    for (const route of ['/', '/download']) {
      // Cold/warm pair
      await httpRequest(prodBase, route);
      const t0 = performance.now();
      const warm = await httpRequest(prodBase, route);
      const ttfbSec = (performance.now() - t0) / 1000;
      assert.equal(warm.status, 200);
      assert.equal((warm.headers['cf-cache-status'] || '').toUpperCase(), 'HIT', `${route} cf-cache-status`);
      assert.ok(ttfbSec < 0.15, `${route} warm TTFB ${ttfbSec.toFixed(3)}s >= 0.15s`);
      assert.doesNotMatch(warm.bodyText, AD_PIXEL_LEAK_RE);
      assert.doesNotMatch(warm.bodyText, /images\.unsplash\.com/i);
    }

    const gone = await httpRequest(prodBase, '/site/forbes-com');
    assert.equal(gone.status, 410);

    const redir = await httpRequest(prodBase, '/test-lab');
    assert.equal(redir.status, 301);
    assert.match(redir.location || '', /\/tools\/test-lab$/);
  });
});
