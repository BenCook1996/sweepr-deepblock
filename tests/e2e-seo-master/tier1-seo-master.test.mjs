import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test, { after, before, describe } from 'node:test';

import {
  ADULT_SEED_DOMAINS,
  AD_PIXEL_LEAK_RE,
  AI_SEARCH_BOTS,
  AI_TRAINING_BOTS,
  BANNED_AI_SLOP_RE,
  CANONICAL_ORIGIN,
  CONSOLIDATE_301_MAP,
  CORPORATE_VOICE_RE,
  GONE_410_PATHS,
  INDEXNOW_KEY,
  KEPT_HTML_ROUTES,
  NOINDEX_PRUNE_PATHS_SAMPLE,
  PROTECTED_WINNERS,
  ROOT,
  UNIFIED_SVO_120,
  WEBSITE_DIR,
  analyzeHeadings,
  assertCleanCdpAudit,
  auditFooterHub,
  auditImagesInPage,
  computeFkglFromHtml,
  countEmDashes,
  countHtmlComments,
  createMasterBrowserManager,
  extractAllMetaTags,
  extractAnchors,
  extractCanonical,
  extractImgSources,
  extractJsonLd,
  extractMainHtml,
  extractOgImage,
  extractRobotsMeta,
  extractSitemapUrls,
  extractTitle,
  extractVisibleText,
  fetchWithRetry,
  followRedirects,
  httpRequest,
  isDaily50PackageSafe,
  isDaily50ScriptFrozen,
  isExpectedGone410,
  isPruneGateCleared,
  isRobotsAllowed,
  listRemainingWebsiteHtmlFiles,
  modeSkipReason,
  normalizePathname,
  parseCssColor,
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

describe('Tier 1 — Master SEO Roadmap Feature Coverage (P0-1..P4-4 + :4173 Dashboard)', () => {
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

  test('T1-01 (P0-1): Ad pixel, checkout UTM & VPN mockup removal across files, CSP, /api/conversions/openai & checkout', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      for (const rel of ['website/order.html', 'website/nav.js', 'server.js', 'website/privacy.html']) {
        const content = readRepoText(rel);
        assert.doesNotMatch(content, AD_PIXEL_LEAK_RE, `${rel} must have 0 ad pixel / UTM / sweepr-vpn hits`);
      }
      assert.equal(repoFileExists('website/sweepr-vpn-concepts.html'), false, 'sweepr-vpn-concepts.html must be deleted');
      assert.equal(repoFileExists('website/sweepr-vpn-mobile-redesign.html'), false, 'sweepr-vpn-mobile-redesign.html must be deleted');
      if (repoFileExists('website/checkout/success.html')) {
        const successHtml = readRepoText('website/checkout/success.html');
        assert.doesNotMatch(successHtml, /utm_source=deepblock|sweeprcleaner\.com|sweeprvpn\.com/i);
        assert.match(successHtml, /\/tools\/test-lab/i);
      }
    }

    if (shouldRunMode('http') && httpTarget) {
      const rootRes = await httpRequest(httpTarget.baseUrl, '/');
      const csp = rootRes.headers['content-security-policy'] || '';
      assert.doesNotMatch(
        csp,
        /bat\.bing|connect\.facebook\.net|redditstatic\.com|ads\.openai\.com|bzrcdn\.openai\.com/i,
        'CSP must not allow retired ad-pixel domains'
      );

      for (const vpnPath of ['/sweepr-vpn-concepts', '/sweepr-vpn-mobile-redesign']) {
        const r = await httpRequest(httpTarget.baseUrl, vpnPath);
        assert.equal(r.status, 410, `Expected 410 for ${vpnPath}, got ${r.status}`);
      }

      const oaiRes = await httpRequest(httpTarget.baseUrl, '/api/conversions/openai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: httpTarget.origin },
        body: JSON.stringify({ event: 'Purchase' })
      });
      assert.equal(oaiRes.status, 410, `POST /api/conversions/openai must return 410, got ${oaiRes.status}`);
      const oaiJson = JSON.parse(oaiRes.bodyText);
      assert.equal(oaiJson.ok, false);
      assert.equal(oaiJson.error, 'ad_pixels_retired');

      const cfgRes = await httpRequest(httpTarget.baseUrl, '/api/checkout-config?plan=annual&currency=GBP');
      assert.equal(cfgRes.status, 200);
      const cfg = JSON.parse(cfgRes.bodyText);
      assert.equal('adPixels' in cfg, false, '/api/checkout-config must not expose adPixels');

      const successRes = await httpRequest(httpTarget.baseUrl, '/checkout/success');
      if (successRes.status === 200) {
        assert.doesNotMatch(successRes.bodyText, /utm_source=deepblock/i);
        assert.match(successRes.bodyText, /\/tools\/test-lab/i);
      }
    }
  });

  test('T1-02 (P0-2): Cloudflare Vary: Accept-Encoding, absent Accept-CH, CDN-Cache-Control & /order no-store', { skip: modeSkipReason('http') }, async () => {
    for (const route of ['/', '/pricing', '/download', '/vs/total-adblock']) {
      const res = await httpRequest(httpTarget.baseUrl, route, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' }
      });
      assert.equal(res.status, 200, `${route} must return 200`);
      const vary = (res.vary || '').toLowerCase();
      assert.equal(vary, 'accept-encoding', `${route} Vary must strictly equal Accept-Encoding (got "${res.vary}")`);
      assert.equal(res.headers['accept-ch'], undefined, `${route} must not emit Accept-CH`);
      const cdnCache = res.headers['cdn-cache-control'] || '';
      assert.match(cdnCache, /public/i, `${route} must emit CDN-Cache-Control: public...`);
      assert.match(cdnCache, /max-age=600/i, `${route} CDN-Cache-Control must include max-age=600`);

      if (res.headers.etag) {
        const res304 = await httpRequest(httpTarget.baseUrl, route, {
          headers: { 'If-None-Match': res.headers.etag }
        });
        assert.equal(res304.status, 304, `${route} ETag conditional request should return 304`);
        assert.equal((res304.vary || '').toLowerCase(), 'accept-encoding');
      }
    }

    for (const privRoute of ['/order', '/login']) {
      const res = await httpRequest(httpTarget.baseUrl, privRoute);
      assert.equal(res.status, 200, `${privRoute} must return 200`);
      assert.match(res.headers['cache-control'] || '', /no-store/i, `${privRoute} must send Cache-Control: no-store`);
      assert.equal(res.headers['cdn-cache-control'], undefined, `${privRoute} must not send CDN-Cache-Control`);
      assert.equal((res.headers['x-frame-options'] || '').toUpperCase(), 'DENY');
    }

    const installRes = await httpRequest(httpTarget.baseUrl, '/download?install=1', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36'
      }
    });
    assert.equal(installRes.status, 302, '/download?install=1 with Chrome UA must 302 to store');
    assert.match(installRes.headers['cache-control'] || '', /no-store/i);
    assert.match(installRes.vary || '', /User-Agent/i);
  });

  test('T1-03 (P0-3a HTTP): HTTP 410 Gone allowlist, 66+ 1-hop 301s, /glossary 200 & /de|/fr|/es noindex', { skip: modeSkipReason('http') }, async () => {
    const sample410s = [
      ...GONE_410_PATHS,
      ...NOINDEX_PRUNE_PATHS_SAMPLE
    ];
    for (const p of sample410s) {
      const res = await httpRequest(httpTarget.baseUrl, p);
      assert.equal(res.status, 410, `Expected 410 Gone for ${p}, got ${res.status}`);
      assert.match(res.xRobotsTag, /noindex/i, `${p} must send X-Robots-Tag: noindex`);
    }

    const glossaryRes = await httpRequest(httpTarget.baseUrl, '/glossary');
    assert.equal(glossaryRes.status, 200, '/glossary hub must remain 200 OK');
    assert.match(extractRobotsMeta(glossaryRes.bodyText), /index,\s*follow/i);

    for (const langPath of ['/de', '/fr', '/es']) {
      const langRes = await httpRequest(httpTarget.baseUrl, langPath);
      assert.equal(langRes.status, 200, `${langPath} must return 200 OK`);
      assert.match(extractRobotsMeta(langRes.bodyText), /noindex,\s*follow/i, `${langPath} must be noindex, follow`);
    }

    // Verify all 67 consolidation 301s resolve cleanly in 1 hop to 200 OK
    for (const [src, target] of CONSOLIDATE_301_MAP.entries()) {
      const chain = await followRedirects(httpTarget.baseUrl, src, { maxHops: 4 });
      assert.equal(chain.hops.length, 1, `Expected 1-hop 301 for ${src} -> ${target}, got ${chain.hops.length} hops`);
      assert.equal(chain.hops[0].status, 301, `Expected 301 for ${src}`);
      assert.equal(normalizePathname(new URL(chain.finalUrl).pathname), target, `${src} landed on ${chain.finalUrl}`);
      assert.equal(chain.finalStatus, 200, `${src} destination ${target} returned ${chain.finalStatus}`);
    }
  });

  test('T1-04 (P0-3b Disk): Deleted purged HTML, /site link scrub, Protected Winners & indexnow-410-ping.mjs', { skip: modeSkipReason('disk') }, () => {
    assert.equal(repoFileExists('website/site'), false, 'website/site/ directory must be deleted');
    assert.equal(repoFileExists('website/stories'), false, 'website/stories/ directory must be deleted');
    assert.equal(repoFileExists('website/campaigns'), false, 'website/campaigns/ directory must be deleted');
    assert.equal(repoFileExists('website/llms.txt'), false, 'website/llms.txt must be deleted');
    assert.equal(repoFileExists('website/llms-full.txt'), false, 'website/llms-full.txt must be deleted');

    const remainingHtmlFiles = listRemainingWebsiteHtmlFiles();
    const siteLinkLeaks = [];
    const goneLinkLeaks = [];
    for (const absPath of remainingHtmlFiles) {
      const rel = path.relative(ROOT, absPath).replace(/\\/g, '/');
      const html = fs.readFileSync(absPath, 'utf8');
      for (const a of extractAnchors(html)) {
        if (!a.isSameOrigin) continue;
        if (a.path === '/site' || a.path.startsWith('/site/')) {
          siteLinkLeaks.push(`${rel} -> ${a.href}`);
        } else if (isExpectedGone410(a.path)) {
          goneLinkLeaks.push(`${rel} -> ${a.href}`);
        }
      }
    }
    assert.deepEqual(siteLinkLeaks, [], `Found /site internal links: ${siteLinkLeaks.slice(0, 10).join(', ')}`);
    assert.deepEqual(goneLinkLeaks, [], `Found links to 410 routes: ${goneLinkLeaks.slice(0, 10).join(', ')}`);

    // Protected Winners + sitemap.xml verification
    const sitemapXml = readRepoText('website/sitemap.xml');
    const sitemapPaths = new Set(extractSitemapUrls(sitemapXml).map((u) => u.path));
    for (const w of PROTECTED_WINNERS) {
      assert.equal(repoFileExists(w.file), true, `Protected winner missing: ${w.file}`);
      const html = readRepoText(w.file);
      const robots = extractRobotsMeta(html);
      assert.match(robots, /index,\s*follow/i, `${w.file} must have index, follow`);
      assert.doesNotMatch(robots, /noindex/i, `${w.file} must NOT be noindex`);
      if (w.expectedTitle) {
        assert.equal(extractTitle(html), w.expectedTitle, `${w.file} title must remain intact`);
      }
      if (w.mustBeInSitemap) {
        assert.equal(sitemapPaths.has(w.route), true, `${w.route} must be in sitemap.xml`);
      }
    }
    // Check 1337x has 0 broken/301 body links
    const leetHtml = readRepoText('website/solutions/1337x-torrent-indexer-block-video-ads.html');
    const leetMain = extractMainHtml(leetHtml) || leetHtml;
    const leetBadLinks = extractAnchors(leetMain)
      .filter((a) => a.isSameOrigin && (isExpectedGone410(a.path) || CONSOLIDATE_301_MAP.has(a.path)))
      .map((a) => a.href);
    assert.deepEqual(leetBadLinks, [], `1337x body still has broken/301 links: ${leetBadLinks.slice(0, 8).join(', ')}`);

    const tvHtml = readRepoText('website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html');
    assert.equal(
      extractCanonical(tvHtml),
      `${CANONICAL_ORIGIN}/solutions/investing-tradingview-charts-filter-ai-slop-and-scams`
    );

    assert.equal(repoFileExists('scripts/indexnow-410-ping.mjs'), true, 'scripts/indexnow-410-ping.mjs must exist');
    const chk = spawnSync(process.execPath, ['--check', path.join(ROOT, 'scripts', 'indexnow-410-ping.mjs')], {
      encoding: 'utf8',
      windowsHide: true
    });
    assert.equal(chk.status, 0, `indexnow-410-ping.mjs syntax check failed: ${chk.stderr}`);
    assert.match(readRepoText('scripts/indexnow-410-ping.mjs'), new RegExp(INDEXNOW_KEY));
  });

  test('T1-05 (P0-4a): Manifest, _locales SVO, Safari parity, share-card.svg 5 ACTIVE & no llms.txt cron', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const extManifest = JSON.parse(readRepoText('extension/manifest.json'));
      assert.equal(extManifest.name, '__MSG_extName__');
      assert.equal(extManifest.short_name, '__MSG_extShortName__');
      assert.equal(extManifest.description, '__MSG_extDescription__');
      assert.equal(extManifest.version, '1.4.1');
      assert.ok(extManifest.permissions.includes('identity'), 'manifest must include identity');
      assert.ok(extManifest.permissions.includes('identity.email'), 'manifest must include identity.email');

      const messages = JSON.parse(readRepoText('extension/_locales/en/messages.json'));
      assert.ok(messages.extName?.message && messages.extName.message.length <= 45);
      assert.equal(messages.extDescription?.message, UNIFIED_SVO_120);

      const safariManifest = JSON.parse(
        readRepoText('safari/SWEEPR DeepBlock/Shared (Extension)/Resources/manifest.json')
      );
      assert.equal(safariManifest.version, extManifest.version);
      assert.equal(safariManifest.version, '1.4.1');
      assert.equal(safariManifest.name, '__MSG_extName__');
      assert.equal(safariManifest.description, '__MSG_extDescription__');

      const serverSrc = readRepoText('server.js');
      assert.doesNotMatch(serverSrc, /sync_geo_and_llms/i, 'server.js must not schedule sync_geo_and_llms');
      if (repoFileExists('scripts/sync-geo-and-llms.mjs')) {
        const syncSrc = readRepoText('scripts/sync-geo-and-llms.mjs');
        assert.doesNotMatch(syncSrc, /llms\.txt|llms-full\.txt/i);
      }
    }

    if (shouldRunMode('http') && httpTarget) {
      const svgRes = await httpRequest(httpTarget.baseUrl, '/api/test-lab/share-card.svg');
      assert.equal(svgRes.status, 200);
      assert.match(svgRes.bodyText, /5 ACTIVE/);
      assert.doesNotMatch(svgRes.bodyText, /3 ACTIVE/);
    }
  });

  test('T1-06 (P0-4b): nav.js GBP/trial copy, order.html metrics, Safari honesty, i18n.js & 0 | SWEEPR titles', { skip: modeSkipReason('disk') }, () => {
    const navJs = readRepoText('website/nav.js');
    assert.doesNotMatch(navJs, /data-ab-paywall-subheadline/, 'nav.js must not overwrite order.html GBP subheadline');
    assert.doesNotMatch(navJs, /—\s*Free|Add to Firefox \(Free\)/i, 'nav.js CTAs must use 7-Day trial wording');
    // P1-9 (CX10): install CTAs share one detected label; the 7-day trial line sits in the sub-label, not the button.
    assert.match(navJs, /'Add to ' \+ ctaBrowserName/);
    assert.match(readRepoText('website/index.html'), /Free 7-day trial, no card/, 'Sticky sub-label must keep the 7-day trial wording');

    const orderHtml = readRepoText('website/order.html');
    assert.match(orderHtml, /<html[^>]*\blang=["']en-GB["']/i);
    assert.doesNotMatch(orderHtml, /1,482|319\s+tracker|1\.8\s*GB\s*Saved/i);
    // P2-2: the laptop mock that showed "Rules: 36,019" was decoration and is gone. Any rule count
    // that comes back on /order must still be the real one.
    for (const m of orderHtml.matchAll(/Rules:\s*(?:<[^>]+>)?\s*([\d,]+)/gi)) assert.equal(m[1], '36,019');
    for (const m of orderHtml.matchAll(/CMPs:\s*(?:<[^>]+>)?\s*([\d,]+)/gi)) assert.equal(m[1], '160');
    assert.match(orderHtml, /5\s*Devices/i);

    const padXml = readRepoText('website/pad.xml');
    assert.doesNotMatch(padXml, /<Program_OS_Support>[^<]*iOS/i);
    assert.match(padXml, /<Program_Cost_Dollars>35\.99<\/Program_Cost_Dollars>/);

    const i18nJs = readRepoText('website/i18n.js');
    assert.doesNotMatch(i18nJs, /\b(it|pt|nl|ja)\s*:\s*\{/i, 'Dead locale entries must be removed from i18n.js');

    const indexHtml = readRepoText('website/index.html');
    assert.match(indexHtml, /Safari\s+in\s+review|App\s+Store\s+review/i);

    const releasesHtml = readRepoText('website/releases.html');
    assert.match(releasesHtml, /Safari\s+is\s+in\s+App\s+Store\s+review/i, 'releases.html must mark Safari as in App Store review');
    assert.doesNotMatch(releasesHtml, /Works\s+on[^.<]*\bSafari\b/i, 'releases.html must not list Safari as live under Works on');

    const sitemapPaths = extractSitemapUrls(readRepoText('website/sitemap.xml')).map((u) => u.path);
    const badTitles = [];
    let sawThorium = false;
    for (const route of sitemapPaths) {
      const rel = route === '/' ? 'website/index.html' : `website${route}.html`;
      const altRel = route === '/' ? 'website/index.html' : `website${route}/index.html`;
      const fileRel = repoFileExists(rel) ? rel : repoFileExists(altRel) ? altRel : null;
      if (!fileRel) continue;
      const html = readRepoText(fileRel);
      if (fileRel === 'website/setup/thorium-chromium-browser.html') {
        sawThorium = true;
        assert.match(extractRobotsMeta(html), /index,\s*follow/i, 'thorium must remain index, follow');
        if (!isPruneGateCleared()) continue;
      }
      const title = extractTitle(html);
      if (/\|\s*SWEEPR\s*$/i.test(title)) {
        badTitles.push(`${fileRel}: "${title}"`);
      }
    }
    assert.equal(sawThorium, true, 'website/setup/thorium-chromium-browser.html must exist in sitemap');
    assert.deepEqual(badTitles, [], `Pages still ending in bare "| SWEEPR": ${badTitles.join('; ')}`);
  });

  test('T1-07 (P0-5): gsc-ga4-cloud-sync daily rows, BOT_UA_RE & GA4 gate, no deepblock-seo-drip & CI PR hygiene', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      for (const rel of ['server.js', 'scripts/gsc-ga4-cloud-sync.mjs']) {
        const chk = spawnSync(process.execPath, ['--check', path.join(ROOT, rel)], { encoding: 'utf8', windowsHide: true });
        assert.equal(chk.status, 0, `${rel} failed node --check: ${chk.stderr}`);
      }

      const syncSrc = readRepoText('scripts/gsc-ga4-cloud-sync.mjs');
      assert.match(syncSrc, /\.gcp-service-account\.json/, 'gsc-ga4-cloud-sync.mjs must include .gcp-service-account.json fallback');
      assert.match(syncSrc, /dimensions:\s*\[\s*['"]date['"]\s*,\s*['"]query['"]\s*,\s*['"]page['"]\s*\]/);

      const serverSrc = readRepoText('server.js');
      assert.doesNotMatch(serverSrc, /deepblock-seo-drip|deepblock_seo_drip/i);
      const pkg = readRepoText('package.json');
      assert.doesNotMatch(pkg, /deepblock-seo-drip/i);

      // Verify GA4 fetch is gated by !BOT_UA_RE.test(ua) in /metrics/g/collect and bot-hit status logging
      assert.match(serverSrc, /Claude-SearchBot/i);
      assert.match(serverSrc, /DuckAssistBot/i);
      assert.match(serverSrc, /HeadlessChrome/i);
      assert.match(serverSrc, /res\.once\(['"]finish['"][\s\S]{0,220}\/api\/crm\/seo\/bot-hit[\s\S]{0,120}res\.statusCode/);
      const collectMatch = serverSrc.match(/pathname === '\/metrics\/g\/collect'[\s\S]{0,1600}/);
      assert.ok(collectMatch, '/metrics/g/collect handler must exist in server.js');
      const collectBlock = collectMatch[0];
      const botGateIdx = collectBlock.search(/!\s*BOT_UA_RE\.test\s*\(/);
      const gaFetchIdx = collectBlock.indexOf('google-analytics.com/g/collect');
      assert.ok(
        botGateIdx !== -1 && gaFetchIdx !== -1 && botGateIdx < gaFetchIdx,
        '/metrics/g/collect in server.js must check !BOT_UA_RE.test(ua) before GA4 fetch'
      );

      if (repoFileExists('outreach-seed-deepblock.json')) {
        const seed = readRepoText('outreach-seed-deepblock.json');
        assert.doesNotMatch(seed, /telegra\.ph|dpaste\.org|paste\.rs/i);
      }

      const seoWf = readRepoText('.github/workflows/daily-seo-pages-pipeline.yml');
      assert.doesNotMatch(seoWf, /deepblock-seo-drip|git push origin main|-X ours/i);
      assert.match(seoWf, /create-pull-request/i);

      const secWf = readRepoText('.github/workflows/weekly-security-audit.yml');
      assert.doesNotMatch(secWf, /git push origin main|-X ours/i);
      assert.match(secWf, /upload-artifact/i);

      const adWf = readRepoText('.github/workflows/daily-ad-filter-pipeline.yml');
      assert.match(adWf, /default:\s*['"]pr['"]/);
    }

    if (shouldRunMode('http') && httpTarget) {
      const evRes = await httpRequest(httpTarget.baseUrl, '/api/analytics/event', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'Claude-SearchBot/1.0'
        },
        body: JSON.stringify({ event: 'page_view_verified', params: { page_path: '/' } })
      });
      assert.equal(evRes.status, 200);
    }
  });

  test('T1-08 (P0-6): Curated 12-18 link footer BOFU hub & 0 H1->H3 heading skips across sitemap pages', { skip: modeSkipReason('disk') }, () => {
    const sitemapPaths = extractSitemapUrls(readRepoText('website/sitemap.xml')).map((u) => u.path);
    const footerFailures = [];
    const headingFailures = [];

    for (const route of sitemapPaths) {
      const rel = route === '/' ? 'website/index.html' : `website${route}.html`;
      const altRel = route === '/' ? 'website/index.html' : `website${route}/index.html`;
      const fileRel = repoFileExists(rel) ? rel : repoFileExists(altRel) ? altRel : null;
      if (!fileRel) {
        footerFailures.push(`${route}: missing file`);
        continue;
      }
      const html = readRepoText(fileRel);
      const footer = auditFooterHub(html, {
        allowInsideMain: fileRel === 'website/solutions/1337x-torrent-indexer-block-video-ads.html'
      });
      if (!footer.ok) {
        footerFailures.push(`${fileRel}: links=${footer.linkCount}, details=${footer.hasDetails}, bad=${footer.badLinks.join(',')}`);
      }
      const h = analyzeHeadings(html);
      if (h.h1Count !== 1 || h.maxLevel > 3 || h.skips.length > 0) {
        headingFailures.push(`${fileRel}: h1=${h.h1Count}, max=${h.maxLevel}, skips=${h.skips.length}`);
      }
    }

    assert.deepEqual(footerFailures, [], `Footer hub violations: ${footerFailures.slice(0, 8).join('; ')}`);
    assert.deepEqual(headingFailures, [], `Heading hierarchy violations: ${headingFailures.slice(0, 8).join('; ')}`);
  });

  test('T1-09 (P1-1): Chrome 144 Speculation Rules API on public pages with strict exclusions', { skip: modeSkipReason('http') }, async () => {
    const publicRoutes = [
      '/',
      '/pricing',
      '/download',
      '/vs/total-adblock',
      '/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026',
      '/setup/google-chrome-manifest-v3',
      '/tools/test-lab',
      '/benchmarks'
    ];
    for (const route of publicRoutes) {
      const res = await httpRequest(httpTarget.baseUrl, route);
      assert.equal(res.status, 200, `${route} must return 200`);
      const check = validateSpeculationRules(res.bodyText);
      assert.equal(check.ok, true, `${route} Speculation Rules failed: ${check.error}`);
    }

    for (const sensitive of ['/order', '/login']) {
      const res = await httpRequest(httpTarget.baseUrl, sensitive);
      assert.equal(res.status, 200);
      assert.doesNotMatch(res.bodyText, /type=["']speculationrules["']/i, `${sensitive} must not emit speculationrules`);
    }
  });

  test('T1-10 (P1-2): Static mobile drawer, 360x800 ergonomics (>=48px, >=16px, >=4.5:1, 0 overflow) & LongTask <200ms', { skip: modeSkipReason(['disk', 'cdp']) }, async () => {
    if (shouldRunMode('disk')) {
      for (const rel of ['website/index.html', 'website/pricing.html', 'website/download.html', 'website/vs/total-adblock.html']) {
        const html = readRepoText(rel);
        assert.match(html, /id=["']mobileMenuBtn["']/);
        const drawerMatch = html.match(/id=["']mobileNavDrawer["'][^>]*>([\s\S]*?)<\/div>/i);
        assert.ok(drawerMatch, `${rel} must contain static #mobileNavDrawer`);
        assert.ok(extractAnchors(drawerMatch[1]).length >= 6, `${rel} #mobileNavDrawer must contain >= 6 static links`);
      }
      const cssSrc = readRepoText('website/style.css');
      assert.doesNotMatch(cssSrc, /\.btn-go[\s\S]{0,200}#10b981/i, '.btn-go must use #047857/#065f46, not low-contrast #10b981');
    }

    if (shouldRunMode('cdp') && browserMgr && httpTarget) {
      const page = await browserMgr.ensurePage();
      await browserMgr.setMobileViewport(page);

      const { audit: homeAudit } = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/`, httpTarget.origin);
      assertCleanCdpAudit(homeAudit, 'T1-10 mobile /');

      const metrics = await page.evaluate(`(() => {
        const docOverflow = document.documentElement.scrollWidth > window.innerWidth;
        const brandSpan = document.querySelector('nav a[href="/"] span');
        const brandClipped = brandSpan ? brandSpan.scrollWidth > brandSpan.clientWidth + 1 : false;
        const menuBtn = document.getElementById('mobileMenuBtn');
        const menuRect = menuBtn ? menuBtn.getBoundingClientRect() : null;
        const menuBtnVisible = Boolean(menuRect && menuRect.width > 0 && menuRect.height >= 47.5);
        const tapSelectors = ['#mobileMenuBtn', '#langDropdownBtn', 'a[href="/login"]', '#downloadBtn', '#mobileStickyDownloadBtn'];
        const badTaps = [];
        for (const sel of tapSelectors) {
          const el = document.querySelector(sel);
          if (!el) continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) continue;
          if (r.height < 47.5) badTaps.push(sel + ':' + r.height.toFixed(1));
        }
        for (const sel of ['.btn', 'footer a', 'nav[aria-label="Breadcrumb"] a']) {
          for (const el of document.querySelectorAll(sel)) {
            const r = el.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) continue;
            if (r.height < 47.5) {
              badTaps.push(sel + '(' + (el.id || el.textContent.trim().slice(0, 18)) + '):' + r.height.toFixed(1));
            }
          }
        }
        const pEl = document.querySelector('main p');
        const pStyle = pEl ? getComputedStyle(pEl) : null;
        const pSize = pStyle ? parseFloat(pStyle.fontSize) : 0;
        const badLi = [];
        for (const li of document.querySelectorAll('main li')) {
          const r = li.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) continue;
          const cs = getComputedStyle(li);
          const fs = parseFloat(cs.fontSize);
          const lh = cs.lineHeight === 'normal' ? fs * 1.2 : parseFloat(cs.lineHeight);
          const ratio = fs > 0 ? lh / fs : 0;
          if (fs < 16 || ratio < 1.45 || ratio > 1.75) {
            badLi.push({ text: li.textContent.trim().slice(0, 24), fs, lhRatio: Number(ratio.toFixed(2)) });
          }
        }
        const btnGo = document.querySelector('.btn-go');
        const btnStyle = btnGo ? getComputedStyle(btnGo) : null;
        return {
          docOverflow,
          brandClipped,
          menuBtnVisible,
          menuBtnHeight: menuRect ? menuRect.height : 0,
          badTaps,
          pSize,
          badLi,
          btnColor: btnStyle ? btnStyle.color : '',
          btnBg: btnStyle ? btnStyle.backgroundColor : '',
          btnBgImg: btnStyle ? btnStyle.backgroundImage : ''
        };
      })()`);

      assert.equal(metrics.docOverflow, false, 'Mobile / must have 0 horizontal overflow at 360x800');
      assert.equal(metrics.brandClipped, false, 'Mobile navbar brand text must not clip at 360px');
      assert.equal(metrics.menuBtnVisible, true, `#mobileMenuBtn must be visible (>=48px) on public /, got height=${metrics.menuBtnHeight}`);
      assert.deepEqual(metrics.badTaps, [], `Mobile tap targets < 48px: ${metrics.badTaps.slice(0, 10).join(', ')}`);
      assert.ok(metrics.pSize >= 16, `main p font-size must be >= 16px, got ${metrics.pSize}`);
      assert.deepEqual(metrics.badLi, [], `main li fontSize >= 16 and lineHeight/fontSize in [1.45, 1.75] failed: ${JSON.stringify(metrics.badLi.slice(0, 6))}`);

      assert.ok(parseCssColor(metrics.btnBg), `.btn-go computed backgroundColor must not be transparent/empty (got "${metrics.btnBg}")`);
      const btnContrast = wcagContrastRatio(metrics.btnColor, metrics.btnBg);
      assert.ok(btnContrast >= 4.5, `.btn-go computed contrast must be >= 4.5:1, got ${btnContrast} (${metrics.btnColor} on ${metrics.btnBg})`);

      // Measure LongTasks via PerformanceObserver + CDP Tracing on /vs/total-adblock
      await browserMgr.setDesktopViewport(page);
      const { audit: vsAudit } = await browserMgr.navigateAndAuditSafe(
        `${httpTarget.baseUrl}/vs/total-adblock`,
        httpTarget.origin,
        { traceLongTasks: true }
      );
      assertCleanCdpAudit(vsAudit, 'T1-10 desktop /vs/total-adblock');
      assert.equal(vsAudit.longTaskObserverInstalled, true, 'LongTask PerformanceObserver must be installed before navigation');
      assert.equal(vsAudit.tracingCaptured, true, 'CDP Tracing must capture devtools.timeline events');
      assert.ok(vsAudit.totalLongTaskMs < 200, `/vs/total-adblock totalLongTaskMs must be < 200ms, got ${vsAudit.totalLongTaskMs}ms`);
      assert.ok(vsAudit.maxLongTaskMs < 200, `/vs/total-adblock maxLongTaskMs must be < 200ms, got ${vsAudit.maxLongTaskMs}ms`);
    }
  });

  test('T1-11 (P1-3): Real-Time Glue Card, 5-step clickable demo & Next-Step 3-card grid', { skip: modeSkipReason(['http', 'cdp']) }, async () => {
    if (shouldRunMode('http') && httpTarget) {
      for (const r of ['/', '/download', '/pricing', '/setup/google-chrome-manifest-v3', '/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026']) {
        const res = await httpRequest(httpTarget.baseUrl, r);
        assert.equal(res.status, 200);
        assert.match(res.bodyText, /id=["']glueStatusCard["']/);
        assert.match(res.bodyText, /id=["']glueVerifiedText["']/);
        // The verification date must be a real, static date, never rewritten from the visitor's own clock/browser.
        assert.doesNotMatch(res.bodyText, /getElementById\(['"]glueVerifiedText['"]\)/, `${r} must not rewrite the verified date client-side`);
        assert.match(res.bodyText, /\/tools\/test-lab/);
      }
      for (const r of ['/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026', '/setup/google-chrome-manifest-v3', '/vs/total-adblock']) {
        const res = await httpRequest(httpTarget.baseUrl, r);
        assert.match(res.bodyText, /aria-labelledby=["']nextStepHeading["']/);
      }
    }

    if (shouldRunMode('cdp') && browserMgr && httpTarget) {
      const page = await browserMgr.ensurePage();
      await browserMgr.setDesktopViewport(page);
      const { audit } = await browserMgr.navigateAndAuditSafe(`${httpTarget.baseUrl}/`, httpTarget.origin);
      assertCleanCdpAudit(audit, 'T1-11 / demo');

      const glueText = await page.evaluate("document.getElementById('glueVerifiedText')?.textContent?.trim() || ''");
      assert.match(glueText, /^Last verified \d{1,2} [A-Z][a-z]{2} \d{4} \(v\d+\.\d+\.\d+ release tests\)$/);

      const stepCheck = await page.evaluate(`(async () => {
        const btns = Array.from(document.querySelectorAll('.demo-step-btn'));
        if (btns.length !== 5) return { ok: false, count: btns.length };
        const counters = [];
        for (let i = 0; i < btns.length; i += 1) {
          btns[i].click();
          await new Promise(r => setTimeout(r, 40));
          counters.push(document.getElementById('demoStepCounter')?.textContent?.trim());
        }
        const img = document.getElementById('demoStageImg');
        return {
          ok: true,
          count: btns.length,
          counters,
          title: document.getElementById('demoStepTitle')?.textContent?.trim(),
          imgSrc: img?.getAttribute('src') || ''
        };
      })()`);
      assert.equal(stepCheck.ok, true, `Expected 5 demo steps, got ${stepCheck.count}`);
      assert.deepEqual(stepCheck.counters, ['Step 1 of 5', 'Step 2 of 5', 'Step 3 of 5', 'Step 4 of 5', 'Step 5 of 5']);
    }
  });

  test('T1-12 (P1-4): Sole-trader copy (FKGL<=8.5, 0 em-dash, SVO), unfolded <details>, 0 <div onclick>, order <h1>', { skip: modeSkipReason('disk') }, () => {
    const targets = [
      'website/index.html',
      'website/pricing.html',
      'website/download.html',
      'website/vs/total-adblock.html',
      'website/vs/ublock-origin-lite.html',
      'website/support.html',
      'website/refund.html'
    ];
    for (const rel of targets) {
      const html = readRepoText(rel);
      const fk = computeFkglFromHtml(html);
      assert.equal(fk.ok, true, `${rel} must have <main> prose`);
      assert.ok(fk.fkgl <= 8.5, `${rel} FKGL must be <= 8.5, got ${fk.fkgl}`);
      const mainHtml = extractMainHtml(html) || html;
      assert.equal(countEmDashes(mainHtml), 0, `${rel} must have 0 em-dashes in <main>`);
      assert.doesNotMatch(mainHtml, BANNED_AI_SLOP_RE, `${rel} contains banned AI-slop adjective`);
      assert.doesNotMatch(mainHtml, CORPORATE_VOICE_RE, `${rel} contains corporate voice phrase`);
    }

    for (const svoFile of ['website/index.html', 'website/pricing.html', 'website/download.html']) {
      assert.ok(readRepoText(svoFile).includes(UNIFIED_SVO_120), `${svoFile} missing 120c unified SVO`);
    }

    const pricingHtml = readRepoText('website/pricing.html');
    assert.doesNotMatch(extractTitle(pricingHtml), /\[Just Updated\]/, 'pricing <title> must not carry [Just Updated] (TR-96)');
    assert.match(extractTitle(pricingHtml), /Sweepr DeepBlock Pricing & 7-Day Trial Plans/, 'pricing title keyword kept (TR-96)');
    assert.doesNotMatch(extractTitle(pricingHtml), /£|\$/);
    assert.doesNotMatch(pricingHtml, /<div\b[^>]*\bonclick=/i, 'pricing.html must have 0 <div onclick>');

    const downloadHtml = readRepoText('website/download.html');
    assert.doesNotMatch(extractTitle(downloadHtml), /\[Just Updated\]/, 'download <title> must not carry [Just Updated] (TR-14)');
    assert.match(extractTitle(downloadHtml), /Download Sweepr DeepBlock Extension v1\.4\.1/, 'download title keyword kept (TR-14)');
    assert.doesNotMatch(extractMainHtml(downloadHtml) || '', /<details\b/i, 'download.html <main> must have 0 <details>');

    for (const vsRel of ['website/vs/total-adblock.html', 'website/vs/ublock-origin-lite.html']) {
      assert.match(extractTitle(readRepoText(vsRel)), /\[Just Updated\]/, `${vsRel} <title> must include [Just Updated]`);
    }

    // TR-70: every /vs page points at its own versioned 1200x630 table card in website/og/.
    for (const vsSlug of ['index', 'adblock-plus', 'adguard-extension', 'brave-shields', 'ghostery-privacy-ad-blocker', 'pie-adblock', 'total-adblock', 'ublock-origin-lite', 'windscribe-robert-adblock']) {
      const vsOg = extractOgImage(readRepoText(`website/vs/${vsSlug}.html`)) || '';
      assert.match(vsOg, /\/og\/vs(-[a-z0-9-]+)?\.v\d+\.png$/, `website/vs/${vsSlug}.html og:image must be a versioned /og/vs card (TR-70)`);
      assert.ok(fs.existsSync(path.join(ROOT, 'website', 'og', path.basename(vsOg))), `website/og/${path.basename(vsOg)} must exist`);
    }

    const orderHtml = readRepoText('website/order.html');
    assert.match(extractMainHtml(orderHtml) || '', /<h1\b/i, 'order.html <main> must contain <h1>');
    assert.doesNotMatch(orderHtml, /\[INSERT VERIFIED/i, 'order.html must not leave placeholder quote live');

    const privacyHtml = readRepoText('website/privacy.html');
    assert.equal(countEmDashes(extractMainHtml(privacyHtml) || privacyHtml), 0, 'privacy.html must have 0 em-dashes');
  });

  test('T1-13 (P1-5): /welcome & /uninstall (noindex) + gate-held /ai-info, /deals, /reddit, /releases & /llms.txt 410', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const bgJs = readRepoText('extension/background.js');
      assert.match(bgJs, /setUninstallURL\(\s*['"]https:\/\/sweeprdeepblock\.com\/uninstall['"]\s*\)/);

      for (const rel of ['website/welcome.html', 'website/uninstall.html', 'website/ai-info.html', 'website/deals.html', 'website/reddit.html', 'website/releases.html']) {
        assert.equal(repoFileExists(rel), true, `${rel} must exist`);
        const html = readRepoText(rel);
        assert.equal(countEmDashes(html), 0, `${rel} must have 0 em-dashes`);
        const fk = computeFkglFromHtml(html);
        assert.ok(fk.ok && fk.fkgl <= 8.5, `${rel} FKGL must be <= 8.5 (got ${fk.fkgl})`);
      }

      const sitemapPaths = extractSitemapUrls(readRepoText('website/sitemap.xml')).map((u) => u.path);
      const gateRes = validatePruneGateSitemap(sitemapPaths, isPruneGateCleared());
      assert.equal(gateRes.ok, true, gateRes.errors.join('; '));
    }

    if (shouldRunMode('http') && httpTarget) {
      for (const noidx of ['/welcome', '/uninstall']) {
        const res = await httpRequest(httpTarget.baseUrl, noidx);
        assert.equal(res.status, 200, `${noidx} must return 200`);
        assert.match(extractRobotsMeta(res.bodyText), /noindex,\s*nofollow/i);
        assert.match(res.xRobotsTag, /noindex,\s*nofollow/i);
      }

      for (const strat of ['/ai-info', '/deals', '/reddit', '/releases']) {
        const res = await httpRequest(httpTarget.baseUrl, strat);
        assert.equal(res.status, 200, `${strat} must return 200`);
        assert.match(extractRobotsMeta(res.bodyText), /index,\s*follow/i);
      }

      for (const gone of ['/llms.txt', '/llms-full.txt']) {
        const res = await httpRequest(httpTarget.baseUrl, gone);
        assert.equal(res.status, 410, `${gone} must return 410`);
      }
    }
  });

  test('T1-14 (P1-6): robots.txt AI separation, favicons, 0 HTML comments, /tools/test-lab, cookieless nav.js & notes.md', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const robotsTxt = readRepoText('website/robots.txt');
      const parsed = parseRobotsTxt(robotsTxt);
      for (const bot of AI_TRAINING_BOTS) {
        assert.equal(isRobotsAllowed(parsed, bot, '/'), false, `${bot} must be Disallow: /`);
      }
      for (const bot of AI_SEARCH_BOTS) {
        assert.equal(isRobotsAllowed(parsed, bot, '/'), true, `${bot} must Allow: /`);
        assert.equal(isRobotsAllowed(parsed, bot, '/welcome'), true, `${bot} must be able to crawl /welcome noindex`);
        assert.equal(isRobotsAllowed(parsed, bot, '/order'), false, `${bot} must Disallow /order`);
      }

      const commentViolations = [];
      for (const absPath of listRemainingWebsiteHtmlFiles()) {
        const html = fs.readFileSync(absPath, 'utf8');
        const c = countHtmlComments(html);
        if (c > 0) commentViolations.push(`${path.relative(ROOT, absPath)} (${c})`);
      }
      assert.deepEqual(commentViolations, [], `HTML comments remain in: ${commentViolations.slice(0, 10).join(', ')}`);

      const testLabRel = repoFileExists('website/tools/test-lab.html')
        ? 'website/tools/test-lab.html'
        : 'website/test-lab.html';
      const testLabHtml = readRepoText(testLabRel);
      assert.doesNotMatch(testLabHtml, /<video[^>]*class=["'][^"']*html5-main-video/i, 'Empty <video> probe must be removed');

      const navJs = readRepoText('website/nav.js');
      assert.match(navJs, /sessionStorage\.getItem\(['"]sweepr_session_cid['"]\)/);
      assert.match(navJs, /content_group/);
      assert.match(navJs, /length_bucket/);

      assert.equal(repoFileExists('notes.md'), true, 'notes.md must exist at repo root');
      assert.equal(repoFileExists('seo-changelog.md'), false, 'Duplicate repo-only seo-changelog.md must NOT exist');

      const coreOgFiles = [
        'website/index.html',
        'website/pricing.html',
        'website/download.html',
        testLabRel
      ];
      const diskOgImages = coreOgFiles.map((rel) => extractOgImage(readRepoText(rel)));
      for (let i = 0; i < coreOgFiles.length; i += 1) {
        assert.ok(diskOgImages[i], `${coreOgFiles[i]} missing og:image`);
      }
      assert.equal(
        new Set(diskOgImages).size,
        4,
        `Core kept pages must have unique og:image URLs, got: ${diskOgImages.join(', ')}`
      );
    }

    if (shouldRunMode('http') && httpTarget) {
      const redir = await httpRequest(httpTarget.baseUrl, '/test-lab');
      assert.equal(redir.status, 301);
      assert.match(redir.location, /\/tools\/test-lab$/);

      const lab = await httpRequest(httpTarget.baseUrl, '/tools/test-lab');
      assert.equal(lab.status, 200);
      assert.equal(extractCanonical(lab.bodyText), `${CANONICAL_ORIGIN}/tools/test-lab`);

      const httpOgImages = [];
      for (const coreRoute of ['/', '/pricing', '/download', '/tools/test-lab']) {
        const cr = await httpRequest(httpTarget.baseUrl, coreRoute);
        assert.equal(cr.status, 200);
        const og = extractOgImage(cr.bodyText);
        assert.ok(og, `${coreRoute} missing og:image`);
        httpOgImages.push(og);
      }
      assert.equal(
        new Set(httpOgImages).size,
        4,
        `Core HTTP routes must have unique og:image URLs, got: ${httpOgImages.join(', ')}`
      );

      for (const iconPath of ['/logo.svg', '/favicon.ico', '/icon-128.png']) {
        const ir = await httpRequest(httpTarget.baseUrl, iconPath);
        assert.equal(ir.status, 200, `Icon ${iconPath} must return 200`);
      }
    }
  });

  test('T1-15 (P2-1): Local WebP + srcset, zero Unsplash/postyourstartup, 1y immutable static asset cache', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    const requiredWebp = [
      'website/screenshots/deepblock-popup-real.webp',
      'website/screenshots/devtools-network-blocked-real.webp',
      'website/screenshots/chrome-task-manager-ram-real.webp',
      'website/store-assets/slide-1-hero-before-after.webp',
      'website/store-assets/slide-4-scam-shop-search.webp'
    ];
    if (shouldRunMode('disk')) {
      for (const rel of requiredWebp) {
        assert.equal(repoFileExists(rel), true, `Missing WebP asset: ${rel}`);
      }
      const indexHtml = readRepoText('website/index.html');
      assert.doesNotMatch(indexHtml, /images\.unsplash\.com|postyourstartup\.com/i);
      assert.match(indexHtml, /srcset=/i);
    }

    if (shouldRunMode('http') && httpTarget) {
      const assetRes = await httpRequest(httpTarget.baseUrl, '/screenshots/deepblock-popup-real.webp');
      assert.equal(assetRes.status, 200);
      assert.match(assetRes.contentType, /image\/webp/i);
      assert.match(assetRes.headers['cache-control'] || '', /max-age=31536000/i);
    }
  });

  test('T1-16 (P2-2 + P0-11): /videos/* watch pages: no fake VideoObject, honest script status', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    const videoFiles = repoFileExists('website/videos')
      ? fs.readdirSync(path.join(WEBSITE_DIR, 'videos')).filter((f) => f.endsWith('.html'))
      : [];
    assert.ok(videoFiles.length >= 1, 'Expected code-ready HTML watch page(s) in website/videos/');

    for (const vf of videoFiles) {
      const html = readRepoText(`website/videos/${vf}`);
      const blocks = extractJsonLd(html);
      const flat = blocks.flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b]));
      // TR-63/TR-64: no VideoObject until a real media file exists; if one is re-added, contentUrl must be a video file.
      for (const vo of flat.filter((item) => item?.['@type'] === 'VideoObject')) {
        assert.match(String(vo.contentUrl || ''), /\.(mp4|webm|m4v|mov)(\?.*)?$/i, `website/videos/${vf} VideoObject contentUrl must point at a real video file`);
      }
      assert.doesNotMatch(html, /pending human upload|recorded by Benjamin Cook|Verbatim Transcript/i, `website/videos/${vf} must not claim an unrecorded clip was recorded`);
      assert.match(html, /script/i, `website/videos/${vf} must include the script section`);
    }
    assert.doesNotMatch(readRepoText('website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html'), /href="\/videos\//, 'YouTube MV3 guide must not link to an unrecorded /videos page');
    // TR-63 (P1-35): every VideoObject needs a real file, and no /videos URL goes in a sitemap or IndexNow without one.
    const { checkVideoLaunchGate } = await import('../../scripts/video-launch-gate.mjs');
    const gate = checkVideoLaunchGate({ root: path.resolve(WEBSITE_DIR, '..') });
    assert.deepEqual(gate.problems, [], `video launch gate (TR-63): ${gate.problems.join('; ')}`);

    if (shouldRunMode('http') && httpTarget) {
      const firstSlug = videoFiles[0] === 'index.html' ? '/videos' : `/videos/${videoFiles[0].replace(/\.html$/, '')}`;
      const r = await httpRequest(httpTarget.baseUrl, firstSlug);
      assert.equal(r.status, 200);
    }
  });

  test('T1-17 (P2-3): 3 Antigravity workflows, daily-50 freeze, sister-site footer & 8 adult-seed removal', { skip: modeSkipReason('disk') }, () => {
    const serverSrc = readRepoText('server.js');
    for (const adult of ADULT_SEED_DOMAINS) {
      assert.equal(serverSrc.toLowerCase().includes(adult), false, `Adult seed domain "${adult}" still present in server.js`);
    }

    const dripFrozen = readRepoText('scripts/daily-50-seo-pages.mjs');
    assert.equal(
      isDaily50ScriptFrozen(dripFrozen),
      true,
      'scripts/daily-50-seo-pages.mjs must contain an active executable freeze guard (e.g. DAILY_50_FROZEN = true / process.exit(0) / batch_size = 0)'
    );
    assert.equal(
      isDaily50PackageSafe(readRepoText('package.json')),
      true,
      'package.json seo:daily-50 / seo:daily must be removed or disabled/0'
    );

    const guardSrc = readRepoText('scripts/gsc-consolidation-redirect-guard.mjs');
    assert.match(guardSrc, /410/);

    const workflowsDir = path.join(ROOT, '.agents', 'workflows');
    const hasWorkflows =
      repoFileExists('.agents/workflows') &&
      fs.readdirSync(workflowsDir).filter((f) => f.endsWith('.md')).length >= 3;
    assert.equal(hasWorkflows, true, 'Expected >= 3 read/draft-only workflow specs under .agents/workflows/');

    for (const absPath of listRemainingWebsiteHtmlFiles()) {
      const html = fs.readFileSync(absPath, 'utf8');
      const footerMatch = html.match(/<footer\b[\s\S]*?<\/footer>/i);
      if (footerMatch) {
        assert.doesNotMatch(footerMatch[0], /sweeprcleaner\.com|sweeprvpn\.com/i, `${path.relative(ROOT, absPath)} footer contains sister-site link`);
      }
    }
  });

  test('T1-18 (P2-4): /benchmarks CSV/JSON exports, staged /faq/* pre-gate hold & thorium gate', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const sitemapPaths = extractSitemapUrls(readRepoText('website/sitemap.xml')).map((u) => u.path);
      const gateRes = validatePruneGateSitemap(sitemapPaths, isPruneGateCleared());
      assert.equal(gateRes.ok, true, gateRes.errors.join('; '));

      assert.equal(repoFileExists('website/faq/index.html'), true, 'website/faq/index.html must exist for Wave 1 FAQ hub');
      const faqFiles = fs.readdirSync(path.join(WEBSITE_DIR, 'faq')).filter((f) => f.endsWith('.html') && f !== 'index.html');
      assert.ok(faqFiles.length >= 10 && faqFiles.length <= 20, `Wave 1 staged /faq/* count expected 10-20, got ${faqFiles.length}`);
      for (const ff of faqFiles) {
        const main = extractMainHtml(readRepoText(`website/faq/${ff}`)) || '';
        const anchors = extractAnchors(main).filter((a) => a.isSameOrigin);
        const bofu = anchors.filter((a) => /^\/(?:pricing|download|order|benchmarks|deals|vs\/|tools\/)/.test(a.path));
        const info = anchors.filter((a) => /^\/(?:guides\/|glossary\/|faq|setup\/|solutions\/|videos\/|ai-info|reddit|releases)/.test(a.path));
        assert.ok(bofu.length >= 3, `website/faq/${ff} must link to >= 3 BOFU targets (got ${bofu.length})`);
        assert.ok(
          bofu.length >= 3 * Math.max(1, info.length),
          `website/faq/${ff} BOFU-to-info link ratio must be >= 3:1 (bofu=${bofu.length}, info=${info.length})`
        );
      }

      const thoriumTitle = extractTitle(readRepoText('website/setup/thorium-chromium-browser.html'));
      if (!isPruneGateCleared()) {
        assert.doesNotMatch(thoriumTitle, /\[Just Updated\]/, 'thorium <title> must remain untouched before PRUNE_GATE_CLEARED=1');
      }
    }

    if (shouldRunMode('http') && httpTarget) {
      const csvRes = await httpRequest(httpTarget.baseUrl, '/api/benchmarks.csv');
      assert.equal(csvRes.status, 200, 'Expected 200 for /api/benchmarks.csv');
      assert.match(csvRes.contentType, /text\/csv/i);
      assert.match(csvRes.bodyText, /36,?019|36019/);

      const jsonRes = await httpRequest(httpTarget.baseUrl, '/api/benchmarks.json');
      assert.equal(jsonRes.status, 200, 'Expected 200 for /api/benchmarks.json');
      const parsed = JSON.parse(jsonRes.bodyText);
      assert.ok(JSON.stringify(parsed).includes('36019'));
      assert.ok(JSON.stringify(parsed).includes('160'));
    }
  });

  test('T1-19 (P2-5): Unfolded <details> on all 18 /setup/* & kept /solutions/* de-templated (crunchyroll browser-only)', { skip: modeSkipReason('disk') }, () => {
    const setupDir = path.join(WEBSITE_DIR, 'setup');
    const setupFiles = fs.readdirSync(setupDir).filter((f) => f.endsWith('.html') && f !== 'index.html');
    assert.equal(setupFiles.length, 17, `Expected 17 child /setup/* files (+ hub = 18), got ${setupFiles.length}`);
    for (const f of ['index.html', ...setupFiles]) {
      const main = extractMainHtml(readRepoText(`website/setup/${f}`)) || '';
      assert.doesNotMatch(main, /<details\b/i, `website/setup/${f} must have 0 <details> in <main>`);
    }

    const crunchy = readRepoText('website/solutions/crunchyroll-anime-streams-block-video-ads.html');
    assert.match(crunchy, /browser/i);
    assert.doesNotMatch(crunchy, /Apple\s*TV\s+app|iOS\s+native\s+app\s+ads/i);

    const solDir = path.join(WEBSITE_DIR, 'solutions');
    const solFiles = fs.readdirSync(solDir).filter((f) => f.endsWith('.html') && f !== 'index.html');
    for (const f of solFiles) {
      if (f === '1337x-torrent-indexer-block-video-ads.html') continue;
      const main = extractMainHtml(readRepoText(`website/solutions/${f}`)) || '';
      assert.doesNotMatch(main, /native C\+\+ DNR|up to 62% less RAM/i, `website/solutions/${f} retains cloned boilerplate`);
      const imgs = extractImgSources(main);
      const words = extractVisibleText(main).split(/\s+/).filter(Boolean).length;
      const minImgs = words > 200 ? Math.floor(words / 200) : 1;
      assert.ok(
        imgs.length >= minImgs,
        `website/solutions/${f} must include >= ${minImgs} image(s) for ${words} words in <main> (got ${imgs.length})`
      );
    }
  });

  test('T1-20 (P3-1): Keyword-Gap & CRM query enrichment deliverable documented cleanly', { skip: modeSkipReason('disk') }, () => {
    assert.equal(repoFileExists('OPERATOR_CHECKLIST.md'), true, 'OPERATOR_CHECKLIST.md must exist for P3/P4 gated deliverables');
    const checklist = readRepoText('OPERATOR_CHECKLIST.md');
    assert.match(checklist, /P3-1|Keyword/i);
    assert.match(checklist, /DataForSEO/i);
  });

  test('T1-21 (P3-2): White-hat outreach, broken-link, PR & SEO-for-Good drafts exist without black-hat footprints', { skip: modeSkipReason('disk') }, () => {
    const kitOrChecklist =
      (repoFileExists('.agents/directory-submission-kit.md') ? readRepoText('.agents/directory-submission-kit.md') : '') +
      '\n' +
      (repoFileExists('OPERATOR_CHECKLIST.md') ? readRepoText('OPERATOR_CHECKLIST.md') : '');
    assert.match(kitOrChecklist, /P3-2|outreach|SEO for Good|broken-link/i);
    assert.doesNotMatch(kitOrChecklist, /PBN|link\s+farm|paid\s+dofollow/i);
  });

  test('T1-22 (P3-3): AndroidManifest.xml 1.4.1 parity, directory-submission-kit.md cleanup & index.html sameAs', { skip: modeSkipReason('disk') }, () => {
    const extVer = JSON.parse(readRepoText('extension/manifest.json')).version;
    assert.equal(extVer, '1.4.1');
    const androidXml = readRepoText('mobile/android/AndroidManifest.xml');
    assert.match(androidXml, /android:versionName="1\.4\.1"/, 'AndroidManifest.xml must use versionName="1.4.1"');
    assert.match(androidXml, new RegExp(`android:versionName="${extVer.replace(/\./g, '\\.')}"`), 'AndroidManifest.xml must match extension/manifest.json version');

    const kit = readRepoText('.agents/directory-submission-kit.md');
    assert.doesNotMatch(kit, /SWEEPR Technologies|fake online shops|Freemium|150\+/i);
    assert.match(kit, /Sweepr DeepBlock/);
    assert.match(kit, /Benjamin Cook/);
    assert.match(kit, /160/);

    const blocks = extractJsonLd(readRepoText('website/index.html'));
    const allNodes = blocks.flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b]));
    const withSameAs = allNodes.filter((n) => Array.isArray(n?.sameAs) && n.sameAs.length > 0);
    assert.ok(withSameAs.length >= 1, 'index.html JSON-LD must populate sameAs');
  });

  test('T1-23 (P3-4): Off-page ORM, review profiles, Bing WMT & CrUX checklist items documented', { skip: modeSkipReason('disk') }, () => {
    const checklist = readRepoText('OPERATOR_CHECKLIST.md');
    assert.match(checklist, /G2|Trustpilot|Capterra/i);
    assert.match(checklist, /Bing/i);
    assert.match(checklist, /CrUX/i);
  });

  test('T1-24 (P3-5): Accept: text/markdown content negotiation on /ai-info & /benchmarks vs text/html default', { skip: modeSkipReason('http') }, async () => {
    for (const route of ['/ai-info', '/benchmarks']) {
      const mdRes = await httpRequest(httpTarget.baseUrl, route, {
        headers: { Accept: 'text/markdown' }
      });
      assert.equal(mdRes.status, 200, `${route} Accept: text/markdown must return 200`);
      assert.match(mdRes.contentType, /text\/markdown/i, `${route} must return Content-Type: text/markdown`);
      assert.match(mdRes.vary, /Accept/i, `${route} markdown response must include Accept in Vary`);
      assert.match(mdRes.bodyText, /^#\s+/m, `${route} markdown body must start with # heading`);

      const htmlRes = await httpRequest(httpTarget.baseUrl, route, {
        headers: { Accept: 'text/html,application/xhtml+xml' }
      });
      assert.equal(htmlRes.status, 200);
      assert.match(htmlRes.contentType, /text\/html/i);
    }
  });

  test('T1-25 (P4-1): Staged en-AU/en-CA/en-IE/en-NZ geo drafts valid and held from sitemap.xml', { skip: modeSkipReason('disk') }, () => {
    const sitemapXml = readRepoText('website/sitemap.xml');
    for (const geo of ['en-au', 'en-ca', 'en-ie', 'en-nz']) {
      assert.doesNotMatch(sitemapXml, new RegExp(`/${geo}\\b`, 'i'), `Staged geo /${geo} must not be in sitemap.xml pre-gate`);
    }
    const geoDraftFiles = ['en-au', 'en-ca', 'en-ie', 'en-nz']
      .map((g) => `website/${g}/index.html`)
      .filter((rel) => repoFileExists(rel));
    assert.equal(geoDraftFiles.length, 4, 'Expected 4 staged geo cornerstone drafts (en-au, en-ca, en-ie, en-nz)');
    for (const rel of geoDraftFiles) {
      const html = readRepoText(rel);
      assert.equal(countEmDashes(html), 0, `${rel} must have 0 em-dashes`);
      assert.match(html, /<html[^>]*\blang=["']en-(?:AU|CA|IE|NZ)["']/i);
    }
  });

  test('T1-26 (P4-2 & P4-3): Zero retargeting pixels & 3:1 reverse-silo internal link map documented', { skip: modeSkipReason('disk') }, () => {
    const checklist = readRepoText('OPERATOR_CHECKLIST.md');
    assert.match(checklist, /P4-2/i);
    assert.match(checklist, /P4-3|reverse[- ]silo/i);
  });

  test('T1-27 (P4-4): Operator Checklist documents 60-90d Screaming Frog crawl, $1/day ads & Google Doc /mobilebasic', { skip: modeSkipReason('disk') }, () => {
    const checklist = readRepoText('OPERATOR_CHECKLIST.md');
    assert.match(checklist, /Screaming Frog/i);
    assert.match(checklist, /\$1\/day|1\/day/i);
    assert.match(checklist, /mobilebasic/i);
  });

  test('T1-28 (:4173 Dashboard): localhost:4173/sweeprdeepblock-master-seo-audit.html 200 OK, 0 errors, 0 overflow, all DATA counts', { skip: modeSkipReason('4173') }, async () => {
    const url = resolveMasterAuditDashboardUrl();
    const res = await fetchWithRetry(url, { signal: AbortSignal.timeout(8000) }, 2);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('cache-control') || '', /no-store/i);
    await res.body?.cancel().catch(() => {});

    const origin = new URL(url).origin;
    const page = await browserMgr.ensurePage();
    for (const mode of ['desktop', 'mobile']) {
      if (mode === 'desktop') await browserMgr.setDesktopViewport(page);
      else await browserMgr.setMobileViewport(page);

      const { audit } = await browserMgr.navigateAndAuditSafe(url, origin);
      assertCleanCdpAudit(audit, `T1-28 :4173 ${mode}`);

      const counts = await page.evaluate(`(() => ({
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        contradictions: document.querySelectorAll('#contradictionsTbody tr').length,
        probes: document.querySelectorAll('#probeTbody tr').length,
        pillars: document.querySelectorAll('#pillarGrid .pillar-card').length,
        routes: document.querySelectorAll('#routeTbody tr').length,
        automations: document.querySelectorAll('#autoTbody tr').length,
        illyes: document.querySelectorAll('#illyesTbody tr').length,
        roadmap: document.querySelectorAll('#roadmapList .roadmap-card').length
      }))()`);

      assert.equal(counts.overflow, false, `:4173 ${mode} must have 0 horizontal overflow`);
      assert.equal(counts.contradictions, 12);
      assert.equal(counts.probes, 21);
      assert.equal(counts.pillars, 14);
      assert.equal(counts.routes, 43);
      assert.equal(counts.automations, 22);
      assert.equal(counts.illyes, 10);
      assert.equal(counts.roadmap, 26);
    }
  });
});
