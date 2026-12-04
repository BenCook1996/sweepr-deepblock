import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { describe, it, before, after } from 'node:test';
import {
  WEBSITE_DIR,
  DIST_DIR,
  SCRIPTS_DIR,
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
  validateDisavowFile,
  extractMainText,
  countWords,
  findH2SlugLeaks,
  findLiteralBackticksOutsideCode,
  findZeroOtaBadges,
  extractMetaRobots,
  extractHreflangs,
  extractLinks,
  createSandboxWorkspaceAsync,
  runScriptInSandbox
} from './lib/harness.mjs';
import {
  CONSOLIDATE_301_MAP,
  isNoIndexPrunePath,
  normalizeUrlPath
} from '../../scripts/lib/m1-decisions.mjs';

function isPkZipBuffer(buf) {
  return Boolean(buf && buf.length >= 2 && buf[0] === 0x50 && buf[1] === 0x4b);
}

describe('Tier 3 — Cross-Feature Pairwise Combinations (T3-1 to T3-11)', { concurrency: 1 }, () => {
  let srv;

  before(async () => {
    srv = await startIsolatedServer();
  });

  after(async () => {
    await stopIsolatedServer(srv);
  });

  it('T3-1: Bot UAs × /download?install=1 & ?direct=1 across indexable /download?install=1 pages + nav.js', async () => {
    const pagesWithInstallLink = listWebsiteHtmlFiles(WEBSITE_DIR).filter((rel) => {
      const html = fs.readFileSync(path.join(WEBSITE_DIR, rel), 'utf8');
      if (!isIndexableHtml(html, rel)) return false;
      return extractLinks(html).some((l) => l.href === '/download?install=1');
    });
    assert.ok(pagesWithInstallLink.length >= 9, `Expected >= 9 indexable pages with /download?install=1`);

    for (const [name, ua] of [
      ['googlebotSmartphone', BOT_USER_AGENTS.googlebotSmartphone],
      ['googlebotDesktop', BOT_USER_AGENTS.googlebotDesktop],
      ['gptbot', BOT_USER_AGENTS.gptbot],
      ['bingbot', BOT_USER_AGENTS.bingbot]
    ]) {
      for (const query of ['/download?install=1', '/download?direct=1']) {
        const res = await httpRequest(srv.baseUrl, query, { headers: { 'User-Agent': ua } });
        assert.equal(res.status, 200, `${name} ${query}`);
        assert.match(res.contentType, /^text\/html\b/i, `${name} ${query}`);
        assert.match(res.vary, /\buser-agent\b/i, `${name} ${query}`);
        assert.equal(isPkZipBuffer(res.bodyBuffer), false, `${name} ${query}`);
      }
    }

    const navJs = fs.readFileSync(path.join(WEBSITE_DIR, 'nav.js'), 'utf8');
    assert.match(navJs, /isBot[\s\S]*!isBot[\s\S]*\/download\?install=1/);
  });

  it('T3-2: Human UAs (Chrome, Firefox, Edge, Android, iOS) × /download vs ?install=1 vs ?platform=android|ios', async () => {
    const matrix = [
      { ua: HUMAN_USER_AGENTS.desktopChrome, path: '/download', status: 200, type: /^text\/html\b/i, pk: false },
      { ua: HUMAN_USER_AGENTS.desktopChrome, path: '/download?install=1', status: 302, loc: /chromewebstore\.google\.com/i },
      { ua: HUMAN_USER_AGENTS.desktopFirefox, path: '/download?install=1', status: 302, loc: /addons\.mozilla\.org/i },
      { ua: HUMAN_USER_AGENTS.desktopEdge, path: '/download?install=1', status: 200, type: /^text\/html\b/i, pk: false },
      { ua: HUMAN_USER_AGENTS.androidChrome, path: '/download', status: 200, type: /^text\/html\b/i, pk: false },
      { ua: HUMAN_USER_AGENTS.androidChrome, path: '/download?platform=android', status: 200, type: /vnd\.android\.package-archive/i, pk: true },
      { ua: HUMAN_USER_AGENTS.androidChrome, path: '/download?direct=1', status: 200, type: /vnd\.android\.package-archive/i, pk: true },
      { ua: HUMAN_USER_AGENTS.iosSafari, path: '/download?platform=ios', status: 200, type: /^text\/html\b/i, pk: false }
    ];

    for (const c of matrix) {
      const res = await httpRequest(srv.baseUrl, c.path, { headers: { 'User-Agent': c.ua } });
      assert.equal(res.status, c.status, `${c.path}`);
      assert.match(res.vary, /\buser-agent\b/i, `${c.path} Vary`);
      if (c.type) assert.match(res.contentType, c.type, `${c.path} Content-Type`);
      if (c.loc) assert.match(res.location, c.loc, `${c.path} Location`);
      if (typeof c.pk === 'boolean') assert.equal(isPkZipBuffer(res.bodyBuffer), c.pk, `${c.path} PK`);
    }
  });

  it(
    'T3-3: Sandbox enrich-pillars-with-live-proof.mjs --force-proof -> technical-seo-audit.mjs --strict exits 0 with 0 slop',
    { timeout: 720000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      try {
        const enrichRes = await runScriptInSandbox(
          sb.rootDir,
          'scripts/enrich-pillars-with-live-proof.mjs',
          ['--force-proof'],
          { timeoutMs: 300000 }
        );
        assert.equal(enrichRes.exitCode, 0, enrichRes.stderr);

        const auditRes = await runScriptInSandbox(
          sb.rootDir,
          'scripts/technical-seo-audit.mjs',
          ['--strict'],
          { timeoutMs: 240000 }
        );
        assert.equal(auditRes.exitCode, 0, `${auditRes.stdout}\n${auditRes.stderr}`);

        for (const rel of listWebsiteHtmlFiles(sb.websiteDir)) {
          const html = fs.readFileSync(path.join(sb.websiteDir, rel), 'utf8');
          if (!isIndexableHtml(html, rel)) continue;
          assert.doesNotMatch(html, /id=["']deepblock-live-rule-proof["']/i, rel);
          assert.deepEqual(findH2SlugLeaks(html, rel), [], rel);
          assert.deepEqual(findZeroOtaBadges(html), [], rel);
        }
      } finally {
        await sb.cleanup();
      }
    }
  );

  it(
    'T3-4: Sandbox build-verified-site-reports.mjs + apply-technical-seo-audit-fixes.mjs --no-crm --local-only -> 0 backticks & 0 sitemap overlap',
    { timeout: 720000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      try {
        const r1 = await runScriptInSandbox(
          sb.rootDir,
          'scripts/build-verified-site-reports.mjs',
          [],
          { timeoutMs: 240000 }
        );
        assert.equal(r1.exitCode, 0, r1.stderr);

        const r2 = await runScriptInSandbox(
          sb.rootDir,
          'scripts/apply-technical-seo-audit-fixes.mjs',
          ['--no-crm', '--local-only'],
          { timeoutMs: 300000 }
        );
        assert.equal(r2.exitCode, 0, r2.stderr);

        for (const rel of listWebsiteHtmlFiles(sb.websiteDir)) {
          if (!rel.startsWith('site/') && !rel.startsWith('setup/')) continue;
          const html = fs.readFileSync(path.join(sb.websiteDir, rel), 'utf8');
          assert.deepEqual(findLiteralBackticksOutsideCode(html), [], rel);
        }

        const mainSet = new Set(parseSitemapXml(path.join(sb.websiteDir, 'sitemap.xml')).locs);
        for (const optName of ['sitemap-sites.xml', 'sitemap-consolidations.xml']) {
          const optPath = path.join(sb.websiteDir, optName);
          if (!fs.existsSync(optPath)) continue;
          const opt = parseSitemapXml(optPath);
          assert.equal(opt.locs.length, 0, `${optName} must remain empty`);
          for (const loc of opt.locs) {
            assert.equal(mainSet.has(loc), false, `Overlap ${loc}`);
          }
        }
      } finally {
        await sb.cleanup();
      }
    }
  );

  it(
    'T3-5: Sandbox build-localized-eu-hubs.mjs -> /de, /fr, /es >= 350w, v1.4.1, 36,019 rules, 160 CMPs, 5-way hreflang & /de/* /fr/* 301s',
    { timeout: 720000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      let sbSrv = null;
      try {
        const res = await runScriptInSandbox(
          sb.rootDir,
          'scripts/build-localized-eu-hubs.mjs',
          [],
          { timeoutMs: 180000 }
        );
        assert.equal(res.exitCode, 0, res.stderr);

        sbSrv = await startIsolatedServer({ cwd: sb.rootDir });

        for (const route of ['/de', '/fr', '/es']) {
          const r = await httpRequest(sbSrv.baseUrl, route);
          assert.equal(r.status, 200, route);
          assert.ok(countWords(extractMainText(r.bodyText)) >= 350, route);
          assert.match(r.bodyText, /\bv?1\.4\.1\b/i, route);
          assert.match(r.bodyText, /\b36(?:[.,\s\u00a0\u202f])?019\b/, route);
          assert.match(r.bodyText, /\b160\b/, route);
          assert.doesNotMatch(r.bodyText, /\b(?:1\.3\.1|283)\b/, route);
          assert.match(r.bodyText, /\/metrics\/js\?id=G-/i, route);
          const langs = new Set(extractHreflangs(r.bodyText).map((h) => h.hreflang.toLowerCase()));
          for (const l of ['en', 'de', 'fr', 'es', 'x-default']) {
            assert.ok(langs.has(l), `${route} missing hreflang ${l}`);
          }
        }

        for (const [stub, target] of [
          ['/de/usercentrics-cookie-banner-blockieren', '/de'],
          ['/fr/bloquer-bandeau-cookie-didomi', '/fr']
        ]) {
          const redir = await followRedirects(sbSrv.baseUrl, stub);
          assert.equal(redir.hops.length, 1, stub);
          assert.equal(redir.hops[0].status, 301, stub);
          assert.equal(new URL(redir.finalUrl).pathname, target);
          assert.equal(redir.finalStatus, 200);
        }
      } finally {
        await stopIsolatedServer(sbSrv);
        await sb.cleanup();
      }
    }
  );

  it(
    'T3-6: Sandbox consolidate-and-optimize-gsc.mjs + gsc-consolidation-redirect-guard.mjs -> 0 re-promotions & healthy JSON',
    { timeout: 720000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      try {
        const r1 = await runScriptInSandbox(
          sb.rootDir,
          'scripts/consolidate-and-optimize-gsc.mjs',
          [],
          { timeoutMs: 240000 }
        );
        assert.equal(r1.exitCode, 0, r1.stderr);

        const r2 = await runScriptInSandbox(
          sb.rootDir,
          'scripts/gsc-consolidation-redirect-guard.mjs',
          [],
          { blockFetch: true, timeoutMs: 240000 }
        );
        assert.equal(r2.exitCode, 0, `${r2.stdout}\n${r2.stderr}`);

        const mainSm = parseSitemapXml(path.join(sb.websiteDir, 'sitemap.xml'));
        for (const loc of mainSm.locs) {
          const p = normalizeUrlPath(new URL(loc).pathname || '/');
          assert.equal(CONSOLIDATE_301_MAP.has(p), false, `Circular re-promotion of CONSOLIDATE_301: ${p}`);
          assert.equal(isNoIndexPrunePath(p), false, `Circular re-promotion of NOINDEX_PRUNE: ${p}`);
        }

        const consolPath = path.join(sb.websiteDir, 'sitemap-consolidations.xml');
        if (fs.existsSync(consolPath)) {
          const consolSm = parseSitemapXml(consolPath);
          const mainSet = new Set(mainSm.locs);
          for (const loc of consolSm.locs) {
            assert.equal(mainSet.has(loc), false, `Overlap ${loc}`);
          }
        }

        const health = JSON.parse(
          fs.readFileSync(path.join(sb.dataDir, 'gsc-consolidation-health.json'), 'utf8')
        );
        assert.equal(health.healthy, true);
        assert.equal(health.counts.redirectLoops, 0);
        assert.equal(health.counts.redirectChains, 0);
        assert.equal(health.counts.brokenCanonicalTargets, 0);
        assert.equal(health.counts.sitemapRobotsConflicts, 0);
        assert.equal(health.counts.sitemapNoIndexConflicts, 0);
      } finally {
        await sb.cleanup();
      }
    }
  );

  it(
    'T3-7: Sandbox build-category-hubs.mjs + sculpt-internal-links.mjs -> technical-seo-audit.mjs --strict exits 0',
    { timeout: 720000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      try {
        const hubs = await runScriptInSandbox(
          sb.rootDir,
          'scripts/build-category-hubs.mjs',
          [],
          { timeoutMs: 180000 }
        );
        assert.equal(hubs.exitCode, 0, hubs.stderr);

        const sculpt = await runScriptInSandbox(
          sb.rootDir,
          'scripts/sculpt-internal-links.mjs',
          [],
          { timeoutMs: 240000 }
        );
        assert.equal(sculpt.exitCode, 0, sculpt.stderr);

        const audit = await runScriptInSandbox(
          sb.rootDir,
          'scripts/technical-seo-audit.mjs',
          ['--strict'],
          { timeoutMs: 240000 }
        );
        assert.equal(audit.exitCode, 0, `${audit.stdout}\n${audit.stderr}`);
        assert.match(audit.stdout, /Total Errors \/ Issues:\s*0\b/);
      } finally {
        await sb.cleanup();
      }
    }
  );

  it('T3-8: /glossary hub + consolidated/pruned /glossary/* + /site* NOINDEX_PRUNE + robots.txt + optional sitemap-consolidations.xml consistency', async () => {
    const hub = await httpRequest(srv.baseUrl, '/glossary');
    assert.equal(hub.status, 200);
    assert.ok(countWords(extractMainText(hub.bodyText)) >= 400);
    assert.doesNotMatch(extractMetaRobots(hub.bodyText), /\bnoindex\b/i);

    const consol = await followRedirects(srv.baseUrl, '/glossary/anti-adblock-bait-detection');
    assert.equal(consol.hops.length, 1);
    assert.equal(consol.hops[0].status, 301);
    assert.equal(consol.finalStatus, 200);

    for (const p of ['/glossary/canvas-fingerprinting', '/site', '/site/forbes-com']) {
      const res = await httpRequest(srv.baseUrl, p);
      assert.equal(res.status, 200, p);
      assert.match(res.xRobotsTag, /noindex,\s*nofollow/i, p);
    }

    const robots = parseRobotsTxt(path.join(WEBSITE_DIR, 'robots.txt'));
    assert.equal(robots.sitemaps.some((s) => s.includes('sitemap-sites.xml')), false);

    const consolPath = path.join(WEBSITE_DIR, 'sitemap-consolidations.xml');
    if (fs.existsSync(consolPath)) {
      const consolSm = parseSitemapXml(consolPath);
      if (consolSm.locs.length === 0) {
        assert.equal(robots.sitemaps.some((s) => s.includes('sitemap-consolidations.xml')), false);
      }
    }
  });

  it(
    'T3-9: Sandbox daily-50-seo-pages.mjs 0 + gsc-ga4-cloud-sync.mjs --dry-run --skip-crm with blockFetch exits 0 & 0 overlap',
    { timeout: 720000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      try {
        const d50 = await runScriptInSandbox(
          sb.rootDir,
          'scripts/daily-50-seo-pages.mjs',
          ['0'],
          { blockFetch: true, timeoutMs: 240000 }
        );
        assert.equal(d50.exitCode, 0, `${d50.stdout}\n${d50.stderr}`);
        assert.deepEqual(d50.blockedFetchUrls, []);
        assert.equal(d50.secretLeakDetected, false);

        const sync = await runScriptInSandbox(
          sb.rootDir,
          'scripts/gsc-ga4-cloud-sync.mjs',
          ['--dry-run', '--skip-crm'],
          { blockFetch: true, timeoutMs: 180000 }
        );
        assert.equal(sync.exitCode, 0, `${sync.stdout}\n${sync.stderr}`);
        assert.deepEqual(sync.blockedFetchUrls, []);
        assert.equal(sync.secretLeakDetected, false);

        const mainSet = new Set(parseSitemapXml(path.join(sb.websiteDir, 'sitemap.xml')).locs);
        const consolPath = path.join(sb.websiteDir, 'sitemap-consolidations.xml');
        if (fs.existsSync(consolPath)) {
          for (const loc of parseSitemapXml(consolPath).locs) {
            assert.equal(mainSet.has(loc), false);
          }
        }
      } finally {
        await sb.cleanup();
      }
    }
  );

  it(
    'T3-10: Sandbox build-customer-stories.mjs -> 36,019 static + 100 OTA + v1.4.1, 0 stale v1.2/v1.3.1/242/271/283 across /stories/* & indexable /vs/*',
    { timeout: 720000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      try {
        const r = await runScriptInSandbox(
          sb.rootDir,
          'scripts/build-customer-stories.mjs',
          [],
          { timeoutMs: 180000 }
        );
        assert.equal(r.exitCode, 0, r.stderr);

        const checkFiles = listWebsiteHtmlFiles(sb.websiteDir).filter((rel) => {
          if (rel.startsWith('stories/')) return true;
          if (rel.startsWith('vs/')) {
            return isIndexableHtml(fs.readFileSync(path.join(sb.websiteDir, rel), 'utf8'), rel);
          }
          return false;
        });

        assert.ok(checkFiles.length >= 12);
        for (const rel of checkFiles) {
          const html = fs.readFileSync(path.join(sb.websiteDir, rel), 'utf8');
          assert.match(html, /\bv?1\.4\.1\b/i, `${rel} missing v1.4.1`);
          if (rel !== 'stories/index.html') {
            assert.match(html, /\b36,?019\b/, `${rel} missing 36,019 static rules`);
          }
          assert.doesNotMatch(html, /\bv?1\.2\.\d+\b/i, `${rel} stale v1.2.x`);
          assert.doesNotMatch(html, /\bv?1\.3\.1\b/i, `${rel} stale v1.3.1`);
          assert.doesNotMatch(
            html,
            /\b(?:242|271|283)\s+(?:static\s+)?(?:C\+\+\s+)?(?:declarativeNetRequest|DNR)\s+rules/i,
            `${rel} stale 242/271/283 rules`
          );
          assert.doesNotMatch(html, /SWEEPR\s+(?:Global\s+)?Limited/i, `${rel} stale corporate entity`);
          if (rel === 'stories/index.html') {
            assert.match(extractMetaRobots(html), /noindex,\s*nofollow/i);
          }
        }
      } finally {
        await sb.cleanup();
      }
    }
  );

  it('T3-11: Cross-check Option B indexable count, sitemap-index lastmod, retired sitemap-sites.xml, disavow, and robots.txt', () => {
    const mainSm = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap.xml'));
    assert.ok(mainSm.locs.length >= 80 && mainSm.locs.length <= 125);

    const idx = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap-index.xml'));
    assert.ok(idx.sitemaps.every((s) => s.lastmod > '2026-11-17'));
    assert.equal(idx.sitemaps.some((s) => s.loc.includes('sitemap-sites.xml')), false);

    const sitesPath = path.join(WEBSITE_DIR, 'sitemap-sites.xml');
    if (fs.existsSync(sitesPath)) {
      assert.equal(parseSitemapXml(sitesPath).locs.length, 0);
    }

    const robots = parseRobotsTxt(path.join(WEBSITE_DIR, 'robots.txt'));
    assert.equal(robots.sitemaps.some((s) => s.includes('sitemap-sites.xml')), false);

    const disavow = validateDisavowFile(path.join(DIST_DIR, 'disavow-sweeprdeepblock.txt'));
    assert.equal(disavow.valid, true, disavow.errors.join('; '));
  });
});
