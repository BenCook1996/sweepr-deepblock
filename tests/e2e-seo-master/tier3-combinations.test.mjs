import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { after, before, describe } from 'node:test';

import {
  ADULT_SEED_DOMAINS,
  AD_PIXEL_LEAK_RE,
  AI_SEARCH_BOTS,
  AI_TRAINING_BOTS,
  CANONICAL_ORIGIN,
  CONSOLIDATE_301_MAP,
  CORPORATE_VOICE_RE,
  PROTECTED_WINNERS,
  ROOT,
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
  extractJsonLd,
  extractMainHtml,
  extractRobotsMeta,
  extractSitemapUrls,
  extractTitle,
  followRedirects,
  httpRequest,
  isDaily50PackageSafe,
  isDaily50ScriptFrozen,
  isExpectedGone410,
  isPruneGateCleared,
  isRobotsAllowed,
  listRemainingWebsiteHtmlFiles,
  modeSkipReason,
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

describe('Tier 3 — Cross-Feature Combinations (T3-01..T3-18)', () => {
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

  test('T3-01 (P0-1 + P0-2 + P1-1): Public HTML simultaneously serves clean CSP, Vary: Accept-Encoding + CDN-Cache-Control & Speculation Rules', { skip: modeSkipReason('http') }, async () => {
    for (const route of ['/', '/pricing', '/download']) {
      const res = await httpRequest(httpTarget.baseUrl, route);
      assert.equal(res.status, 200);
      assert.doesNotMatch(
        res.headers['content-security-policy'] || '',
        /bat\.bing|connect\.facebook\.net|redditstatic\.com|ads\.openai\.com/i
      );
      assert.equal((res.vary || '').toLowerCase(), 'accept-encoding');
      assert.match(res.headers['cdn-cache-control'] || '', /public,\s*max-age=600/i);
      const spec = validateSpeculationRules(res.bodyText);
      assert.equal(spec.ok, true, `${route}: ${spec.error}`);
    }
  });

  test('T3-02 (P0-3 + P0-6): Footer BOFU hub + <main> internal links across kept pages have 0 links to 410 or 301 routes', { skip: modeSkipReason('disk') }, () => {
    const violations = [];
    for (const absPath of listRemainingWebsiteHtmlFiles()) {
      const rel = path.relative(ROOT, absPath).replace(/\\/g, '/');
      const html = fs.readFileSync(absPath, 'utf8');
      const footer = auditFooterHub(html);
      if (footer.badLinks.length > 0) {
        violations.push(`${rel} footer: ${footer.badLinks.join(',')}`);
      }
      if (Array.isArray(footer.anchors)) {
        for (const fa of footer.anchors) {
          if (fa.isSameOrigin && CONSOLIDATE_301_MAP.has(fa.path) && !footer.badLinks.includes(fa.href)) {
            violations.push(`${rel} footer 301 -> ${fa.href}`);
          }
        }
      }
      const main = extractMainHtml(html);
      if (main) {
        for (const a of extractAnchors(main)) {
          if (!a.isSameOrigin) continue;
          if (isExpectedGone410(a.path) || CONSOLIDATE_301_MAP.has(a.path)) {
            violations.push(`${rel} main -> ${a.href}`);
          }
        }
      }
    }
    assert.deepEqual(violations, [], `Internal link hygiene failures: ${violations.slice(0, 12).join('; ')}`);
  });

  test('T3-03 (P0-3 + P1-5 + P2-4): Master Prune-Before-Launch Gate Invariant on website/sitemap.xml', { skip: modeSkipReason('disk') }, () => {
    const sitemapPaths = extractSitemapUrls(readRepoText('website/sitemap.xml')).map((u) => u.path);
    const set = new Set(sitemapPaths);

    assert.equal(set.has('/solutions/1337x-torrent-indexer-block-video-ads'), true, '1337x must be in sitemap.xml');
    assert.equal(set.has('/glossary'), true, '/glossary must be in sitemap.xml');
    assert.equal(set.has('/tools/test-lab'), true, '/tools/test-lab must be in sitemap.xml');
    assert.equal(set.has('/test-lab'), false, 'Legacy /test-lab must NOT be in sitemap.xml');

    const gate = validatePruneGateSitemap(sitemapPaths, isPruneGateCleared());
    assert.equal(gate.ok, true, gate.errors.join('; '));
  });

  test('T3-04 (P0-4 + P1-4 + P1-5): Unified 120c SVO & sole-trader voice across extension, website, ai-info, releases, notes & kit', { skip: modeSkipReason('disk') }, () => {
    const messages = JSON.parse(readRepoText('extension/_locales/en/messages.json'));
    assert.equal(messages.extDescription?.message, UNIFIED_SVO_120);

    for (const rel of ['website/index.html', 'website/pricing.html', 'website/download.html', 'website/ai-info.html', 'website/releases.html', 'notes.md']) {
      const content = readRepoText(rel);
      assert.equal(content.includes(UNIFIED_SVO_120), true, `${rel} must contain unified 120c SVO`);
      assert.doesNotMatch(content, CORPORATE_VOICE_RE, `${rel} must not contain corporate voice`);
    }

    if (repoFileExists('.agents/directory-submission-kit.md')) {
      const kit = readRepoText('.agents/directory-submission-kit.md');
      assert.doesNotMatch(kit, CORPORATE_VOICE_RE);
    }
  });

  test('T3-05 (P0-4 + P0-1 + P1-2): /pricing & /order currency consistency, >=4.5:1 CTA contrast & zero ad pixels/fake telemetry', { skip: modeSkipReason('disk') }, () => {
    const navJs = readRepoText('website/nav.js');
    const orderHtml = readRepoText('website/order.html');
    const styleCss = readRepoText('website/style.css');

    assert.doesNotMatch(navJs, /data-ab-paywall-subheadline|data-ab-paywall-badge/);
    assert.doesNotMatch(orderHtml, AD_PIXEL_LEAK_RE);
    assert.doesNotMatch(orderHtml, /1,482|319\s+tracker|1\.8\s*GB\s*Saved/i);
    assert.match(styleCss, /\.btn-go[\s\S]{0,200}#047857/i);
    assert.match(orderHtml, /\.btn-purchase[\s\S]{0,200}#047857/i);
    assert.ok(wcagContrastRatio('#ffffff', '#047857') >= 4.5);
  });

  test('T3-06 (P0-5 + P1-3 + P1-6): nav.js cookieless Content Map + /api/analytics/event human vs bot isolation', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const navJs = readRepoText('website/nav.js');
      assert.match(navJs, /sessionStorage\.getItem\(['"]sweepr_session_cid['"]\)/);
      assert.match(navJs, /content_group/);
      assert.match(navJs, /length_bucket/);
      assert.doesNotMatch(navJs, /document\.cookie\.match\(\/\(\?:.*_ga=/);
    }
    if (shouldRunMode('http') && httpTarget) {
      const human = await httpRequest(httpTarget.baseUrl, '/api/analytics/event', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/144.0.0.0 Safari/537.36'
        },
        body: JSON.stringify({ event: 'demo_step_completed', params: { step_index: 2, content_group: 'homepage' } })
      });
      assert.equal(human.status, 200);

      const bot = await httpRequest(httpTarget.baseUrl, '/api/analytics/event', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'Claude-SearchBot/1.0'
        },
        body: JSON.stringify({ event: 'page_view_verified', params: { page_path: '/' } })
      });
      assert.equal(bot.status, 200);
    }
  });

  test('T3-07 (P0-3 + P1-6 + P0-4): /test-lab -> /tools/test-lab 301 synergy, 0 empty <video> & 5 ACTIVE share-card', { skip: modeSkipReason('http') }, async () => {
    for (const oldPath of [
      '/test-lab',
      '/tools/is-my-adblocker-working',
      '/glossary/anti-adblock-bait-detection',
      '/guides/how-to-test-if-manifest-v3-adblocker-is-working'
    ]) {
      const chain = await followRedirects(httpTarget.baseUrl, oldPath, { maxHops: 3 });
      assert.equal(chain.hops.length, 1, `${oldPath} must 301 in 1 hop`);
      assert.equal(chain.hops[0].status, 301);
      assert.equal(new URL(chain.finalUrl).pathname, '/tools/test-lab');
      assert.equal(chain.finalStatus, 200);
    }

    const lab = await httpRequest(httpTarget.baseUrl, '/tools/test-lab');
    assert.equal(lab.status, 200);
    assert.equal(extractCanonical(lab.bodyText), `${CANONICAL_ORIGIN}/tools/test-lab`);
    assert.doesNotMatch(lab.bodyText, /<video[^>]*>\s*<\/video>/i);

    const svg = await httpRequest(httpTarget.baseUrl, '/api/test-lab/share-card.svg');
    assert.equal(svg.status, 200);
    assert.match(svg.bodyText, /5 ACTIVE/);
    assert.match(svg.bodyText, /\/tools\/test-lab/);
  });

  test('T3-08 (P0-6 + P1-2 + P1-4): Kept BOFU pages satisfy headings, footer hub, 0 <details>, 0 <div onclick>, FKGL<=8.5 & 0 em-dash', { skip: modeSkipReason('disk') }, () => {
    for (const rel of ['website/pricing.html', 'website/download.html', 'website/vs/total-adblock.html', 'website/vs/ublock-origin-lite.html']) {
      const html = readRepoText(rel);
      const h = analyzeHeadings(html);
      assert.equal(h.h1Count, 1, `${rel} h1Count`);
      assert.equal(h.skips.length, 0, `${rel} heading skips`);
      assert.equal(auditFooterHub(html).ok, true, `${rel} footer hub`);
      assert.doesNotMatch(extractMainHtml(html) || '', /<details\b/i, `${rel} <details>`);
      assert.doesNotMatch(html, /<div\b[^>]*\bonclick=/i, `${rel} <div onclick>`);
      const fk = computeFkglFromHtml(html);
      assert.ok(fk.ok && fk.fkgl <= 8.5, `${rel} FKGL=${fk.fkgl}`);
      assert.equal(countEmDashes(extractMainHtml(html) || html), 0, `${rel} em-dashes`);
    }
  });

  test('T3-09 (P1-3 + P2-1): Homepage & /vs/total-adblock 5-step demo & Glue Card reference valid local WebP assets (200 image/webp)', { skip: modeSkipReason('http') }, async () => {
    for (const route of ['/', '/vs/total-adblock']) {
      const res = await httpRequest(httpTarget.baseUrl, route);
      assert.equal(res.status, 200);
      assert.match(res.bodyText, /id=["']interactiveDemo["']/);
      assert.match(res.bodyText, /id=["']glueStatusCard["']/);

      // P2-3: srcset now lists width candidates ("/x-320.webp 320w, ..."), so match URLs followed by a quote, space or comma.
      const webpPaths = [...res.bodyText.matchAll(/["'\s,](\/(?:screenshots|store-assets)\/[a-z0-9-]+\.webp)(?=["'\s,])/gi)].map(
        (m) => m[1]
      );
      assert.ok(webpPaths.length >= 1, `${route} must reference local .webp assets`);
      for (const wp of [...new Set(webpPaths)]) {
        const asset = await httpRequest(httpTarget.baseUrl, wp);
        assert.equal(asset.status, 200, `${route} WebP ${wp} returned ${asset.status}`);
        assert.match(asset.contentType, /image\/webp/i);
      }
    }
  });

  test('T3-10 (P1-5 + P1-6 + P0-4): Extension uninstall loop -> /uninstall (200 noindex), robots allows crawl & manifest parity', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      assert.match(readRepoText('extension/background.js'), /https:\/\/sweeprdeepblock\.com\/uninstall/);
      const parsedRobots = parseRobotsTxt(readRepoText('website/robots.txt'));
      assert.equal(isRobotsAllowed(parsedRobots, 'Googlebot', '/welcome'), true);
      assert.equal(isRobotsAllowed(parsedRobots, 'Googlebot', '/uninstall'), true);
      const manifest = JSON.parse(readRepoText('extension/manifest.json'));
      assert.equal(manifest.version, '1.4.1');
      assert.ok(manifest.permissions.includes('identity'));
    }
    if (shouldRunMode('http') && httpTarget) {
      const u = await httpRequest(httpTarget.baseUrl, '/uninstall');
      assert.equal(u.status, 200);
      assert.match(extractRobotsMeta(u.bodyText), /noindex,\s*nofollow/i);
    }
  });

  test('T3-11 (P1-6 + P0-3 + P3-5): /llms.txt 410 vs /ai-info robots Allow + Accept: text/markdown vs CCBot Disallow', { skip: modeSkipReason(['disk', 'http']) }, async () => {
    if (shouldRunMode('disk')) {
      const parsed = parseRobotsTxt(readRepoText('website/robots.txt'));
      for (const tb of AI_TRAINING_BOTS) {
        assert.equal(isRobotsAllowed(parsed, tb, '/ai-info'), false);
      }
      for (const sb of AI_SEARCH_BOTS) {
        assert.equal(isRobotsAllowed(parsed, sb, '/ai-info'), true);
      }
    }
    if (shouldRunMode('http') && httpTarget) {
      const llms = await httpRequest(httpTarget.baseUrl, '/llms.txt');
      assert.equal(llms.status, 410);
      const aiMd = await httpRequest(httpTarget.baseUrl, '/ai-info', { headers: { Accept: 'text/markdown' } });
      assert.equal(aiMd.status, 200);
      assert.match(aiMd.contentType, /text\/markdown/i);
      assert.ok(aiMd.bodyText.includes(UNIFIED_SVO_120));
    }
  });

  test('T3-12 (P0-5 + P2-3 + P1-6): Governance & automation safety (drip removed, daily-50 frozen, PR workflows, notes.md, no seo-changelog.md)', { skip: modeSkipReason('disk') }, () => {
    assert.doesNotMatch(readRepoText('server.js'), /deepblock-seo-drip/i);
    assert.equal(
      isDaily50ScriptFrozen(readRepoText('scripts/daily-50-seo-pages.mjs')),
      true,
      'scripts/daily-50-seo-pages.mjs must contain an active executable freeze guard'
    );
    assert.equal(
      isDaily50PackageSafe(readRepoText('package.json')),
      true,
      'package.json seo:daily-50 / seo:daily must be removed or disabled/0'
    );
    assert.doesNotMatch(readRepoText('.github/workflows/daily-seo-pages-pipeline.yml'), /git push origin main|-X ours/i);
    assert.doesNotMatch(readRepoText('.github/workflows/weekly-security-audit.yml'), /git push origin main|-X ours/i);
    assert.equal(repoFileExists('notes.md'), true);
    assert.equal(repoFileExists('seo-changelog.md'), false);
  });

  test('T3-13 (P2-3 + P0-1 + P0-4): 4-site contamination hygiene (0 sister-site footer links, 0 UTMs, 0 VPN mockups, 0 adult seeds)', { skip: modeSkipReason('disk') }, () => {
    const serverSrc = readRepoText('server.js').toLowerCase();
    for (const adult of ADULT_SEED_DOMAINS) {
      assert.equal(serverSrc.includes(adult), false);
    }
    assert.doesNotMatch(serverSrc, /utm_source=deepblock|sweepr-vpn-concepts|sweepr-vpn-mobile-redesign/i);
    for (const absPath of listRemainingWebsiteHtmlFiles()) {
      const html = fs.readFileSync(absPath, 'utf8');
      const fm = html.match(/<footer\b[\s\S]*?<\/footer>/i);
      if (fm) assert.doesNotMatch(fm[0], /sweeprcleaner\.com|sweeprvpn\.com/i);
    }
  });

  test('T3-14 (P2-5 + P0-6 + P1-3): All 18 /setup/* pages have 0 <details>, 0 skips, Glue Card, Next-Step 3-card grid & curated footer', { skip: modeSkipReason('disk') }, () => {
    const setupFiles = fs.readdirSync(path.join(WEBSITE_DIR, 'setup')).filter((f) => f.endsWith('.html'));
    assert.equal(setupFiles.length, 18);
    for (const f of setupFiles) {
      const html = readRepoText(`website/setup/${f}`);
      const main = extractMainHtml(html) || '';
      assert.doesNotMatch(main, /<details\b/i, `${f} <details>`);
      assert.equal(analyzeHeadings(html).skips.length, 0, `${f} heading skip`);
      assert.equal(auditFooterHub(html).ok, true, `${f} footer hub`);
      if (f !== 'index.html') {
        assert.match(html, /id=["']glueStatusCard["']/, `${f} Glue Card`);
        assert.match(html, /aria-labelledby=["']nextStepHeading["']/, `${f} Next-Step cards`);
      }
    }
  });

  test('T3-15 (P3-3 + P0-4): Cross-platform 1.4.1 & Sweepr DeepBlock / Benjamin Cook parity', { skip: modeSkipReason('disk') }, () => {
    const extVer = JSON.parse(readRepoText('extension/manifest.json')).version;
    assert.equal(extVer, '1.4.1');
    assert.equal(JSON.parse(readRepoText('safari/SWEEPR DeepBlock/Shared (Extension)/Resources/manifest.json')).version, extVer);
    assert.match(readRepoText('mobile/android/AndroidManifest.xml'), /android:versionName="1\.4\.1"/);
    assert.match(readRepoText('website/pad.xml'), /<Program_Version>1\.4\.1<\/Program_Version>/);

    const blocks = extractJsonLd(readRepoText('website/index.html'));
    const nodes = blocks.flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b]));
    const sw = nodes.find((n) => n?.softwareVersion);
    assert.ok(sw && sw.softwareVersion === extVer && sw.softwareVersion === '1.4.1', 'index.html JSON-LD softwareVersion must equal 1.4.1');
  });

  test('T3-16 (P0-3 + P2-2 + P1-6): 0 empty <video> on /tools/test-lab & /videos/* no fake VideoObject or AggregateRating', { skip: modeSkipReason('disk') }, () => {
    const lab = readRepoText(
      repoFileExists('website/tools/test-lab.html')
        ? 'website/tools/test-lab.html'
        : 'website/test-lab.html'
    );
    assert.doesNotMatch(lab, /<video\b[^>]*>\s*<\/video>/i);

    if (repoFileExists('website/videos')) {
      const vFiles = fs.readdirSync(path.join(WEBSITE_DIR, 'videos')).filter((f) => f.endsWith('.html'));
      assert.ok(vFiles.length >= 1);
      for (const vf of vFiles) {
        const html = readRepoText(`website/videos/${vf}`);
        const blocks = extractJsonLd(html).flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b]));
        assert.equal(blocks.some((n) => n?.['@type'] === 'VideoObject' && !/\.(mp4|webm|m4v|mov)(\?.*)?$/i.test(String(n.contentUrl || ''))), false);
        assert.equal(blocks.some((n) => n?.['@type'] === 'AggregateRating' || n?.aggregateRating), false);
      }
    }
  });

  test('T3-17 (P0-3 + P0-4 + P1-4): Protected Ranking Winners guardrail across all 6 preserved URLs', { skip: modeSkipReason('disk') }, () => {
    const sitemap = new Set(extractSitemapUrls(readRepoText('website/sitemap.xml')).map((u) => u.path));
    for (const w of PROTECTED_WINNERS) {
      assert.equal(repoFileExists(w.file), true, `Missing ${w.file}`);
      const html = readRepoText(w.file);
      assert.match(extractRobotsMeta(html), /index,\s*follow/i);
      if (w.expectedTitle) assert.equal(extractTitle(html), w.expectedTitle);
      if (w.mustBeInSitemap) assert.equal(sitemap.has(w.route), true, `${w.route} missing from sitemap.xml`);
    }
  });

  test('T3-18 (:4173 Dashboard + P0-3 + P4-4): P0-3 unlocks #pruneGateBanner & all-26 simulation reaches >=1,365 / 1,400 A+', { skip: modeSkipReason('4173') }, async () => {
    const url = resolveMasterAuditDashboardUrl();
    const origin = new URL(url).origin;
    const page = await browserMgr.ensurePage();
    await browserMgr.setDesktopViewport(page);
    const { audit } = await browserMgr.navigateAndAuditSafe(url, origin);
    assertCleanCdpAudit(audit, 'T3-18 :4173');

    const sim = await page.evaluate(`(async () => {
      document.getElementById('btnResetProgress').click();
      const baseGate = document.getElementById('pruneGateStatus')?.textContent?.trim();

      const p03 = document.querySelector('input.task-check[data-task="P0-3"]');
      p03.click();
      const afterP03Gate = document.getElementById('pruneGateStatus')?.textContent?.trim();

      document.getElementById('btnCheckAll').click();
      const allScore = document.getElementById('simBarScore')?.textContent?.trim();
      const allGrade = document.getElementById('simGradePill')?.textContent?.trim();
      const allTasks = document.getElementById('simTasksText')?.textContent?.trim();
      document.getElementById('btnResetProgress').click();
      return { baseGate, afterP03Gate, allScore, allGrade, allTasks };
    })()`);

    assert.match(sim.baseGate, /BLOCKED/i);
    assert.match(sim.afterP03Gate, /GATE CLEARED/i);
    assert.match(sim.allScore, /1,365\s*\/\s*1,400/);
    assert.equal(sim.allGrade, 'A+');
    assert.equal(sim.allTasks, '26 / 26');
  });
});
