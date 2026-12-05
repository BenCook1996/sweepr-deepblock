import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { describe, it, before, after } from 'node:test';
import {
  REPO_ROOT,
  WEBSITE_DIR,
  DIST_DIR,
  WORKFLOWS_DIR,
  CANONICAL_ORIGIN,
  BOT_USER_AGENTS,
  HUMAN_USER_AGENTS,
  startIsolatedServer,
  stopIsolatedServer,
  httpRequest,
  followRedirects,
  listWebsiteHtmlFiles,
  isIndexableHtml,
  relPathToUrlPath,
  parseSitemapXml,
  parseRobotsTxt,
  isPathDisallowedForUa,
  validateDisavowFile,
  extractMainText,
  countWords,
  computeGroupJaccardStats,
  findH2SlugLeaks,
  findLiteralBackticksOutsideCode,
  findZeroOtaBadges,
  extractMetaRobots,
  extractHreflangs,
  extractStylesheets,
  extractScripts,
  extractLinks,
  extractJsonLd,
  createSandboxWorkspaceAsync,
  runScriptInSandbox
} from './lib/harness.mjs';
import {
  CONSOLIDATE_301_MAP,
  normalizeUrlPath
} from '../../scripts/lib/m1-decisions.mjs';

function isPkZipBuffer(buf) {
  return Boolean(buf && buf.length >= 2 && buf[0] === 0x50 && buf[1] === 0x4b);
}

function isDisallowedUtilityPath(p) {
  return (
    /^\/(order|login|checkout)(\/|$|\.html$)/i.test(p) ||
    /^\/(?:download\/)?[^/]+\.(exe|apk|xpi|zip|command|mobileconfig|idsig)$/i.test(p)
  );
}

describe('Tier 4 — Real-World End-to-End Crawl & Pipeline Scenarios (Scenario 1–6)', { concurrency: 1 }, () => {
  let srv;

  before(async () => {
    srv = await startIsolatedServer();
  });

  after(async () => {
    await stopIsolatedServer(srv);
  });

  it(
    'Scenario 1: Smartphone Googlebot Full Discovery & Crawl-Budget Journey (depth <= 3 across canonicalSet, /download* HTML, /site* 200 noindex, 301s)',
    { timeout: 360000 },
    async () => {
      const mainSm = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap.xml'));
      const canonicalUrls = [...mainSm.locs];
      const sitesPath = path.join(WEBSITE_DIR, 'sitemap-sites.xml');
      if (fs.existsSync(sitesPath)) {
        const sitesSm = parseSitemapXml(sitesPath);
        assert.equal(sitesSm.locs.length, 0, 'Retired sitemap-sites.xml must have 0 URLs');
      }

      const canonicalSet = new Set(
        canonicalUrls.map((u) => normalizeUrlPath(new URL(u).pathname || '/'))
      );
      assert.ok(canonicalSet.size >= 80 && canonicalSet.size <= 125);

      // BFS crawl from '/' over HTTP as Smartphone Googlebot across canonicalSet
      const depth = new Map([['/'.toLowerCase(), 0]]);
      const queue = ['/'];
      const pageBodies = new Map();

      while (queue.length > 0) {
        const cur = queue.shift();
        const curDepth = depth.get(cur);
        const res = await httpRequest(srv.baseUrl, cur, {
          headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
        });
        assert.equal(res.status, 200, `Smartphone Googlebot GET ${cur} returned ${res.status}`);
        pageBodies.set(cur, res.bodyText);

        for (const l of extractLinks(res.bodyText)) {
          if (l.nofollow) continue;
          let targetPath = null;
          if (l.href.startsWith('/') && !l.href.startsWith('//')) {
            targetPath = l.href.split('#')[0].split('?')[0];
          } else if (l.href.startsWith(CANONICAL_ORIGIN)) {
            targetPath = new URL(l.href).pathname || '/';
          }
          if (!targetPath) continue;
          targetPath = normalizeUrlPath(targetPath);
          if (canonicalSet.has(targetPath) && !depth.has(targetPath)) {
            depth.set(targetPath, curDepth + 1);
            queue.push(targetPath);
          }
        }
      }

      for (const p of canonicalSet) {
        const d = depth.get(p);
        assert.ok(d !== undefined && d <= 3, `Canonical URL ${p} unreachable or click depth ${d} > 3`);
      }

      // Verify /download variants for Smartphone Googlebot always return HTML + Vary: User-Agent
      for (const dl of ['/download', '/download?install=1', '/download?direct=1']) {
        const res = await httpRequest(srv.baseUrl, dl, {
          headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
        });
        assert.equal(res.status, 200, dl);
        assert.match(res.contentType, /^text\/html\b/i, dl);
        assert.match(res.vary, /\buser-agent\b/i, dl);
        assert.equal(isPkZipBuffer(res.bodyBuffer), false, dl);
      }

      // Verify /site and sampled /site/* return 200 + X-Robots-Tag: noindex, nofollow (no 301 hijack)
      for (const siteRoute of ['/site', '/site/allrecipes-com', '/site/forbes-com', '/site/zdnet-com']) {
        const res = await httpRequest(srv.baseUrl, siteRoute, {
          headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
        });
        assert.equal(res.status, 200, siteRoute);
        assert.match(res.xRobotsTag, /noindex,\s*nofollow/i, siteRoute);
      }

      // Verify sampled CONSOLIDATE_301 routes resolve in 1 hop to canonical 200 target
      for (const [src, expectedTarget] of [...CONSOLIDATE_301_MAP.entries()].slice(0, 8)) {
        const r = await followRedirects(srv.baseUrl, src, {
          headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
        });
        assert.equal(r.hops.length, 1, src);
        assert.equal(r.hops[0].status, 301, src);
        assert.equal(new URL(r.finalUrl).pathname, expectedTarget, src);
        assert.equal(r.finalStatus, 200, src);
      }
    }
  );

  it(
    'Scenario 2: Desktop Googlebot & AI Search Crawler (GPTBot / ClaudeBot) Audit',
    { timeout: 360000 },
    async () => {
      const robotsRes = await httpRequest(srv.baseUrl, '/robots.txt', {
        headers: { 'User-Agent': BOT_USER_AGENTS.gptbot }
      });
      assert.equal(robotsRes.status, 200);
      assert.doesNotMatch(robotsRes.bodyText, /sitemap-sites\.xml/i);

      const robots = parseRobotsTxt(path.join(WEBSITE_DIR, 'robots.txt'));
      for (const ua of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot']) {
        assert.equal(isPathDisallowedForUa(robots, ua, '/'), false);
        assert.equal(isPathDisallowedForUa(robots, ua, '/llms.txt'), false);
      }

      for (const llmsRoute of ['/llms.txt', '/llms-full.txt']) {
        const r = await httpRequest(srv.baseUrl, llmsRoute, {
          headers: { 'User-Agent': BOT_USER_AGENTS.claudebot }
        });
        assert.equal(r.status, 200, llmsRoute);
        assert.match(r.bodyText, /\bv?1\.4\.0\b/i, llmsRoute);
        assert.match(r.bodyText, /\b36,?019\b/, llmsRoute);
        assert.match(r.bodyText, /\b100\b/, llmsRoute);
        assert.match(r.bodyText, /\b160\b/, llmsRoute);
        assert.match(r.bodyText, /Apple\s+Safari/i, llmsRoute);
        assert.doesNotMatch(r.bodyText, /\b1\.3\.1\b|\b283\b/, llmsRoute);
        assert.doesNotMatch(r.bodyText, /SWEEPR\s+(?:Global\s+)?Limited/i, llmsRoute);
      }

      const idxRes = await httpRequest(srv.baseUrl, '/sitemap-index.xml');
      assert.equal(idxRes.status, 200);
      const idx = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap-index.xml'));
      assert.ok(idx.sitemaps.every((s) => s.lastmod > '2026-11-17'));

      const auditRoutes = ['/', '/pricing', '/download', '/benchmarks', '/test-lab', '/vs/total-adblock', '/setup/google-chrome-manifest-v3'];
      for (const route of auditRoutes) {
        const r = await httpRequest(srv.baseUrl, route, {
          headers: { 'User-Agent': BOT_USER_AGENTS.googlebotDesktop }
        });
        assert.equal(r.status, 200, route);
        const rel = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
        assert.deepEqual(findH2SlugLeaks(r.bodyText, rel), [], route);
        assert.deepEqual(findLiteralBackticksOutsideCode(r.bodyText), [], route);
        assert.deepEqual(findZeroOtaBadges(r.bodyText), [], route);

        const jsonLdNodes = extractJsonLd(r.bodyText).flatMap((b) =>
          Array.isArray(b) ? b : b['@graph'] || [b]
        );
        for (const node of jsonLdNodes) {
          const t = node['@type'];
          assert.notEqual(t, 'FAQPage', `${route} has deprecated FAQPage`);
          assert.notEqual(t, 'HowTo', `${route} has deprecated HowTo`);
          if (node.aggregateRating) {
            const countStr = String(node.aggregateRating.reviewCount || '');
            assert.ok(countStr !== '1280' && countStr !== '428', `${route} unverified rating stub`);
          }
        }
      }
    }
  );

  it(
    'Scenario 3: Human Desktop Chromium/Firefox & Android Mobile User Journey',
    { timeout: 360000 },
    async () => {
      const dlHtml = await httpRequest(srv.baseUrl, '/download', {
        headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopChrome }
      });
      assert.equal(dlHtml.status, 200);
      assert.ok(countWords(extractMainText(dlHtml.bodyText)) >= 450);
      assert.ok(extractStylesheets(dlHtml.bodyText).some((s) => s.includes('/sweepr-tailwind.min.css')));

      const cssRes = await httpRequest(srv.baseUrl, '/sweepr-tailwind.min.css');
      assert.equal(cssRes.status, 200);
      assert.match(cssRes.contentType, /^text\/css\b/i);

      const chromeInstall = await httpRequest(srv.baseUrl, '/download?install=1', {
        headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopChrome }
      });
      assert.equal(chromeInstall.status, 302);
      assert.match(chromeInstall.location, /chromewebstore\.google\.com/i);
      assert.match(chromeInstall.vary, /\buser-agent\b/i);

      const ffInstall = await httpRequest(srv.baseUrl, '/download?install=1', {
        headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopFirefox }
      });
      assert.equal(ffInstall.status, 302);
      assert.match(ffInstall.location, /addons\.mozilla\.org/i);
      assert.match(ffInstall.vary, /\buser-agent\b/i);

      const androidPage = await httpRequest(srv.baseUrl, '/download?platform=android', {
        headers: { 'User-Agent': HUMAN_USER_AGENTS.androidChrome }
      });
      assert.equal(androidPage.status, 200);
      assert.match(androidPage.contentType, /^text\/html\b/i);

      for (const androidUrl of ['/download?platform=apk', '/download?direct=1']) {
        const res = await httpRequest(srv.baseUrl, androidUrl, {
          headers: { 'User-Agent': HUMAN_USER_AGENTS.androidChrome }
        });
        assert.equal(res.status, 200, androidUrl);
        assert.match(res.contentType, /application\/vnd\.android\.package-archive/i, androidUrl);
        assert.equal(isPkZipBuffer(res.bodyBuffer), true, androidUrl);
      }

      const iosRes = await httpRequest(srv.baseUrl, '/download?platform=ios', {
        headers: { 'User-Agent': HUMAN_USER_AGENTS.iosSafari }
      });
      assert.equal(iosRes.status, 200);
      assert.match(iosRes.contentType, /^text\/html\b/i);

      const pricingRes = await httpRequest(srv.baseUrl, '/pricing', {
        headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopChrome }
      });
      assert.equal(pricingRes.status, 200);
      assert.ok(countWords(extractMainText(pricingRes.bodyText)) >= 500);
      assert.doesNotMatch(pricingRes.bodyText, /cdn\.tailwindcss\.com/i);

      const supportRes = await httpRequest(srv.baseUrl, '/support', {
        headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopChrome }
      });
      assert.equal(supportRes.status, 200);
      assert.ok(countWords(extractMainText(supportRes.bodyText)) >= 420);
      assert.match(supportRes.bodyText, /Reinstall SWEEPR Deepblock[\s\S]*?href=["']\/download["']/i);
    }
  );

  it(
    'Scenario 4: EU Localized Compliance & Commercial Funnel Journey (/de, /fr, /es, hreflang, /pricing, /support)',
    { timeout: 360000 },
    async () => {
      const euSpecs = [
        { route: '/de', marker: /TDDDG\s*§\s*25|Usercentrics/i },
        { route: '/fr', marker: /CNIL|Didomi/i },
        { route: '/es', marker: /AEPD|TCF\s*v2\.2/i }
      ];

      for (const spec of euSpecs) {
        const res = await httpRequest(srv.baseUrl, spec.route, {
          headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopChrome }
        });
        assert.equal(res.status, 200, spec.route);
        assert.ok(countWords(extractMainText(res.bodyText)) >= 350, spec.route);
        assert.match(res.bodyText, /\bv?1\.4\.0\b/i, spec.route);
        assert.match(res.bodyText, /\b36(?:[.,\s\u00a0\u202f])?019\b/, spec.route);
        assert.doesNotMatch(res.bodyText, /\b(?:1\.3\.1|283)\b/, spec.route);
        assert.match(res.bodyText, spec.marker, `${spec.route} compliance marker`);
        assert.match(res.bodyText, /34,99\s*€|€\s*34[.,]99/, `${spec.route} EUR pricing`);
        assert.match(res.bodyText, /\/metrics\/js\?id=G-/i, spec.route);

        const langs = new Set(extractHreflangs(res.bodyText).map((h) => h.hreflang.toLowerCase()));
        for (const l of ['en', 'de', 'fr', 'es', 'x-default']) {
          assert.ok(langs.has(l), `${spec.route} missing hreflang ${l}`);
        }
      }

      for (const [stub, target] of [
        ['/de/usercentrics-cookie-banner-blockieren', '/de'],
        ['/fr/bloquer-bandeau-cookie-didomi', '/fr']
      ]) {
        const redir = await followRedirects(srv.baseUrl, stub);
        assert.equal(redir.hops.length, 1);
        assert.equal(redir.hops[0].status, 301);
        assert.equal(new URL(redir.finalUrl).pathname, target);
        assert.equal(redir.finalStatus, 200);
      }

      const sitesPath = path.join(WEBSITE_DIR, 'sitemap-sites.xml');
      if (fs.existsSync(sitesPath)) {
        assert.equal(parseSitemapXml(sitesPath).locs.length, 0);
      }
    }
  );

  it(
    'Scenario 5: Full Isolated Generator -> Guard -> technical-seo-audit.mjs --strict CI Pipeline Simulation',
    { timeout: 900000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      try {
        const steps = [
          ['scripts/build-verified-site-reports.mjs', []],
          ['scripts/build-localized-eu-hubs.mjs', []],
          ['scripts/build-customer-stories.mjs', []],
          ['scripts/enrich-pillars-with-live-proof.mjs', ['--force-proof']],
          ['scripts/apply-technical-seo-audit-fixes.mjs', ['--no-crm', '--local-only']],
          ['scripts/consolidate-and-optimize-gsc.mjs', []],
          ['scripts/gsc-consolidation-redirect-guard.mjs', []],
          ['scripts/build-category-hubs.mjs', []],
          ['scripts/sculpt-internal-links.mjs', []],
          ['scripts/daily-50-seo-pages.mjs', ['0']],
          ['scripts/technical-seo-audit.mjs', ['--strict']]
        ];

        for (const [scriptRel, args] of steps) {
          const res = await runScriptInSandbox(sb.rootDir, scriptRel, args, {
            blockFetch: true,
            timeoutMs: 240000
          });
          assert.equal(
            res.exitCode,
            0,
            `Pipeline step ${scriptRel} ${args.join(' ')} exited ${res.exitCode}:\n${res.stdout}\n${res.stderr}`
          );
          assert.deepEqual(
            res.blockedFetchUrls,
            [],
            `Pipeline step ${scriptRel} attempted external fetch: ${res.blockedFetchUrls.join(', ')}`
          );
          assert.equal(res.secretLeakDetected, false, `Secret leak detected in ${scriptRel}`);
        }

        const workflow = fs.readFileSync(
          path.join(WORKFLOWS_DIR, 'daily-seo-pages-pipeline.yml'),
          'utf8'
        );
        assert.match(workflow, /node\s+scripts\/technical-seo-audit\.mjs/);
        assert.match(workflow, /default:\s*['"]0['"]/);
      } finally {
        await sb.cleanup();
      }
    }
  );

  it(
    'Scenario 6: Domain Authority, Link Equity, Jaccard & Disavow Hygiene Verification',
    { timeout: 360000 },
    async () => {
      const mainSm = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap.xml'));
      const canonicalSet = new Set(
        mainSm.locs.map((u) => normalizeUrlPath(new URL(u).pathname || '/'))
      );

      const toDiskHtml = (urlPath) => {
        if (urlPath === '/') return path.join(WEBSITE_DIR, 'index.html');
        const clean = urlPath.replace(/^\/+/, '');
        const p1 = path.join(WEBSITE_DIR, `${clean}.html`);
        if (fs.existsSync(p1)) return p1;
        const p2 = path.join(WEBSITE_DIR, clean, 'index.html');
        if (fs.existsSync(p2)) return p2;
        return null;
      };

      const followedInlinks = new Map([...canonicalSet].map((p) => [p, new Set()]));
      for (const srcPath of canonicalSet) {
        const abs = toDiskHtml(srcPath);
        assert.ok(abs, `Missing disk file for sitemap route ${srcPath}`);
        const html = fs.readFileSync(abs, 'utf8');
        for (const link of extractLinks(html)) {
          let targetPath = null;
          if (link.href.startsWith('/') && !link.href.startsWith('//')) {
            targetPath = link.href.split('#')[0].split('?')[0];
          } else if (/^https?:\/\/(?:www\.)?sweeprdeepblock\.com(?:\/|$|\?|#)/i.test(link.href)) {
            targetPath = new URL(link.href).pathname || '/';
          }
          if (!targetPath) continue;
          targetPath = normalizeUrlPath(targetPath);

          if (isDisallowedUtilityPath(targetPath)) {
            assert.equal(
              link.nofollow,
              true,
              `${srcPath} has followed link to disallowed utility path ${targetPath}`
            );
          }
          if (!link.nofollow && targetPath !== srcPath && canonicalSet.has(targetPath)) {
            followedInlinks.get(targetPath).add(srcPath);
          }
        }
      }

      for (const p of canonicalSet) {
        if (p === '/') continue;
        const count = followedInlinks.get(p).size;
        assert.ok(count >= 4, `Sitemap URL ${p} has only ${count} followed inlinks (< 4)`);
      }

      const maxUtilityInlinks = Math.max(
        followedInlinks.get('/privacy')?.size ?? 0,
        followedInlinks.get('/glossary')?.size ?? 0
      );
      for (const moneyRoute of ['/download', '/pricing', '/vs']) {
        const moneyInlinks = followedInlinks.get(moneyRoute)?.size ?? 0;
        assert.ok(
          moneyInlinks > maxUtilityInlinks,
          `Money route ${moneyRoute} (${moneyInlinks}) must exceed utility max (${maxUtilityInlinks})`
        );
      }

      // Verify surviving cluster Jaccard targets
      const indexableRecords = listWebsiteHtmlFiles(WEBSITE_DIR)
        .map((rel) => ({ rel, html: fs.readFileSync(path.join(WEBSITE_DIR, rel), 'utf8') }))
        .filter((r) => isIndexableHtml(r.html, r.rel));

      const guidesStats = computeGroupJaccardStats(
        indexableRecords
          .filter((r) => r.rel.startsWith('guides/') && r.rel !== 'guides/index.html')
          .map((r) => ({ label: r.rel, text: extractMainText(r.html) }))
      );
      assert.ok(guidesStats.avg <= 0.22 && guidesStats.max <= 0.35);

      const solutionsStats = computeGroupJaccardStats(
        indexableRecords
          .filter((r) => r.rel.startsWith('solutions/') && r.rel !== 'solutions/index.html')
          .map((r) => ({ label: r.rel, text: extractMainText(r.html) }))
      );
      assert.ok(solutionsStats.avg <= 0.22 && solutionsStats.max <= 0.35);

      const vsStats = computeGroupJaccardStats(
        indexableRecords
          .filter((r) => r.rel.startsWith('vs/') && r.rel !== 'vs/index.html')
          .map((r) => ({ label: r.rel, text: extractMainText(r.html) }))
      );
      assert.ok(vsStats.avg <= 0.20 && vsStats.max <= 0.32);

      // Verify sitemap-sites.xml retired & sitemap-consolidations.xml 0 overlap
      const idx = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap-index.xml'));
      assert.equal(idx.sitemaps.some((s) => s.loc.includes('sitemap-sites.xml')), false);
      const consolPath = path.join(WEBSITE_DIR, 'sitemap-consolidations.xml');
      if (fs.existsSync(consolPath)) {
        const consolSm = parseSitemapXml(consolPath);
        assert.equal(consolSm.locs.length, 0);
      }

      // Disavow hygiene
      const disavow = validateDisavowFile(path.join(DIST_DIR, 'disavow-sweeprdeepblock.txt'));
      assert.equal(disavow.valid, true, disavow.errors.join('; '));
      assert.equal(disavow.domains.length, 3);
    }
  );
});
