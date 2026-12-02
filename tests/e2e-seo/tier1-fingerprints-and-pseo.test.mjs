import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';
import { describe, it, before, after } from 'node:test';
import {
  REPO_ROOT,
  WEBSITE_DIR,
  SCRIPTS_DIR,
  EXTENSION_DIR,
  DIST_DIR,
  WORKFLOWS_DIR,
  CANONICAL_ORIGIN,
  BOT_USER_AGENTS,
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
  extractCanonical,
  extractLinks,
  createSandboxWorkspaceAsync,
  runScriptInSandbox,
  runScriptInRepo
} from './lib/harness.mjs';
import {
  ALL_INDEXABLE_SET,
  CONSOLIDATE_301_MAP,
  isNoIndexPrunePath,
  normalizeUrlPath
} from '../../scripts/lib/m1-decisions.mjs';

function readWebsiteHtmlRecords(rootWebsiteDir = WEBSITE_DIR) {
  const files = listWebsiteHtmlFiles(rootWebsiteDir);
  return files.map((rel) => {
    const abs = path.join(rootWebsiteDir, rel);
    const html = fs.readFileSync(abs, 'utf8');
    const urlPath = relPathToUrlPath(rel);
    const robots = extractMetaRobots(html);
    const canonical = extractCanonical(html);
    return {
      rel,
      abs,
      html,
      urlPath,
      robots,
      canonical,
      indexable: isIndexableHtml(html, rel)
    };
  });
}

function getSummaryAnswerTruncationIssues(html) {
  const issues = [];
  const match = String(html || '').match(
    /<(?:section|div|p)[^>]*>[\s\S]*?Summary Answer:?[\s\S]*?<\/(?:section|div|p)>/i
  );
  if (!match) return issues;
  const text = match[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (/auto-rejects\s+c\b/i.test(text) || /\b[a-z]{1,2}$/i.test(text.replace(/[.!?)]+$/, ''))) {
    // Only flag obvious truncated endings without terminal punctuation
    if (!/[.!?]$/.test(text)) {
      issues.push(text.slice(-60));
    }
  }
  return issues;
}

describe('Tier 1 — Fingerprints, PSEO Pruning, Sitemaps, Disavow & Safety (F3–F5, F7–F11)', () => {
  let srv;
  let allRecords;
  let indexableRecords;

  before(async () => {
    allRecords = readWebsiteHtmlRecords(WEBSITE_DIR);
    indexableRecords = allRecords.filter((r) => r.indexable);
    srv = await startIsolatedServer();
  });

  after(async () => {
    await stopIsolatedServer(srv);
  });

  // ==========================================================================
  // F3: <h2> Raw Filename Slug Elimination (5 tests)
  // ==========================================================================

  it('F3.1: 0 indexable HTML files in website/ contain raw filename slugs inside <h2>', () => {
    const leaks = [];
    for (const rec of indexableRecords) {
      const hits = findH2SlugLeaks(rec.html, rec.rel);
      if (hits.length > 0) leaks.push({ file: rec.rel, hits });
    }
    assert.deepEqual(leaks, [], `Found <h2> raw slug leaks: ${JSON.stringify(leaks.slice(0, 5))}`);
  });

  it('F3.2: 0 indexable /guides/* and /solutions/* files leak (<slug>) in <h2>', () => {
    const targets = indexableRecords.filter(
      (r) => r.rel.startsWith('guides/') || r.rel.startsWith('solutions/')
    );
    assert.ok(targets.length >= 20, 'Expected indexable guides & solutions pages');
    const leaks = [];
    for (const rec of targets) {
      const hits = findH2SlugLeaks(rec.html, rec.rel);
      if (hits.length > 0) leaks.push({ file: rec.rel, hits });
    }
    assert.deepEqual(leaks, []);
  });

  it('F3.3: 0 indexable /vs/* and /setup/* files leak (<slug>) in <h2>', () => {
    const targets = indexableRecords.filter(
      (r) => r.rel.startsWith('vs/') || r.rel.startsWith('setup/')
    );
    assert.ok(targets.length >= 15, 'Expected indexable vs & setup pages');
    const leaks = [];
    for (const rec of targets) {
      const hits = findH2SlugLeaks(rec.html, rec.rel);
      if (hits.length > 0) leaks.push({ file: rec.rel, hits });
    }
    assert.deepEqual(leaks, []);
  });

  it('F3.4: Live HTTP GET across sampled indexable /guides, /solutions, /vs, /setup routes returns 200 with 0 <h2> slug leaks', async () => {
    const samples = ['guides/', 'solutions/', 'vs/', 'setup/'].map((prefix) => {
      const match = indexableRecords.find(
        (r) => r.rel.startsWith(prefix) && !r.rel.endsWith('/index.html')
      );
      assert.ok(match, `Missing indexable sample under ${prefix}`);
      return match;
    });

    for (const rec of samples) {
      const res = await httpRequest(srv.baseUrl, rec.urlPath, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotDesktop }
      });
      assert.equal(res.status, 200, `${rec.urlPath} status`);
      assert.deepEqual(findH2SlugLeaks(res.bodyText, rec.rel), [], `${rec.urlPath} live <h2> slug leaks`);
    }
  });

  it(
    'F3.5: Sandbox enrich-pillars-with-live-proof.mjs --force-proof keeps 0 <h2> slug leaks across all indexable pages',
    { timeout: 480000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      try {
        const res = await runScriptInSandbox(
          sb.rootDir,
          'scripts/enrich-pillars-with-live-proof.mjs',
          ['--force-proof'],
          { timeoutMs: 360000 }
        );
        assert.equal(res.exitCode, 0, `Script failed:\n${res.stderr}`);
        assert.equal(res.secretLeakDetected, false);

        const sbRecords = readWebsiteHtmlRecords(sb.websiteDir).filter((r) => r.indexable);
        const leaks = [];
        for (const rec of sbRecords) {
          const hits = findH2SlugLeaks(rec.html, rec.rel);
          if (hits.length > 0) leaks.push({ file: rec.rel, hits });
        }
        assert.deepEqual(leaks, [], `Sandbox enrich-pillars reintroduced <h2> slug leaks`);
      } finally {
        await sb.cleanup();
      }
    }
  );

  // ==========================================================================
  // F4: Literal Markdown Backtick Conversion (<code>) (5 tests)
  // ==========================================================================

  it('F4.1: 0 indexable HTML files contain literal Markdown backticks outside <code>/<pre>', () => {
    const leaks = [];
    for (const rec of indexableRecords) {
      const hits = findLiteralBackticksOutsideCode(rec.html);
      if (hits.length > 0) leaks.push({ file: rec.rel, count: hits.length, sample: hits[0] });
    }
    assert.deepEqual(leaks, [], `Backticks outside <code>/<pre>: ${JSON.stringify(leaks.slice(0, 5))}`);
  });

  it('F4.2: All 151 /site & /site/* (NOINDEX_PRUNE) files contain 0 literal backticks outside <code>/<pre> and /site/* emit <code> tags', () => {
    const siteFiles = allRecords.filter((r) => r.rel === 'site/index.html' || r.rel.startsWith('site/'));
    assert.equal(siteFiles.length, 151, `Expected 151 /site* files, found ${siteFiles.length}`);

    const leaks = [];
    let reportsWithCode = 0;
    for (const rec of siteFiles) {
      const hits = findLiteralBackticksOutsideCode(rec.html);
      if (hits.length > 0) leaks.push({ file: rec.rel, hits: hits.slice(0, 2) });
      if (rec.rel !== 'site/index.html' && /<code\b/i.test(rec.html)) {
        reportsWithCode += 1;
      }
    }
    assert.deepEqual(leaks, []);
    assert.ok(reportsWithCode >= 100, `Expected /site/* reports to emit <code> tags, found ${reportsWithCode}`);
  });

  it('F4.3: All /setup/* HTML files (indexable & consolidated) contain 0 literal backticks outside <code>/<pre>', () => {
    const setupFiles = allRecords.filter((r) => r.rel.startsWith('setup/'));
    assert.ok(setupFiles.length >= 15);
    const leaks = [];
    for (const rec of setupFiles) {
      const hits = findLiteralBackticksOutsideCode(rec.html);
      if (hits.length > 0) leaks.push({ file: rec.rel, hits: hits.slice(0, 2) });
    }
    assert.deepEqual(leaks, []);
  });

  it('F4.4: All /guides/* HTML files (incl. how-to-fix-twitch-purple-screen-adblock-2026.html) contain 0 literal backticks outside <code>/<pre>', () => {
    const guideFiles = allRecords.filter((r) => r.rel.startsWith('guides/'));
    assert.ok(guideFiles.some((r) => r.rel === 'guides/how-to-fix-twitch-purple-screen-adblock-2026.html'));
    const leaks = [];
    for (const rec of guideFiles) {
      const hits = findLiteralBackticksOutsideCode(rec.html);
      if (hits.length > 0) leaks.push({ file: rec.rel, hits: hits.slice(0, 2) });
    }
    assert.deepEqual(leaks, []);
  });

  it(
    'F4.5: Sandbox build-verified-site-reports.mjs + apply-technical-seo-audit-fixes.mjs --no-crm --local-only --setup-only emit 0 backticks & are idempotent',
    { timeout: 600000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      try {
        const siteRes = await runScriptInSandbox(
          sb.rootDir,
          'scripts/build-verified-site-reports.mjs',
          [],
          { timeoutMs: 240000 }
        );
        assert.equal(siteRes.exitCode, 0, `build-verified-site-reports failed:\n${siteRes.stderr}`);
        assert.equal(siteRes.secretLeakDetected, false);

        const fix1 = await runScriptInSandbox(
          sb.rootDir,
          'scripts/apply-technical-seo-audit-fixes.mjs',
          ['--no-crm', '--local-only', '--setup-only'],
          { timeoutMs: 240000 }
        );
        assert.equal(fix1.exitCode, 0, `apply-technical-seo-audit-fixes (pass 1) failed:\n${fix1.stderr}`);
        assert.equal(fix1.secretLeakDetected, false);

        const sbRecords = readWebsiteHtmlRecords(sb.websiteDir).filter(
          (r) => r.rel.startsWith('site/') || r.rel.startsWith('setup/')
        );
        const leaks = [];
        for (const rec of sbRecords) {
          const hits = findLiteralBackticksOutsideCode(rec.html);
          if (hits.length > 0) leaks.push({ file: rec.rel, hits: hits.slice(0, 2) });
        }
        assert.deepEqual(leaks, [], 'Sandbox /site/* and /setup/* must have 0 literal backticks');

        const setupSnapshotBefore = new Map(
          sbRecords.filter((r) => r.rel.startsWith('setup/')).map((r) => [r.rel, r.html])
        );

        const fix2 = await runScriptInSandbox(
          sb.rootDir,
          'scripts/apply-technical-seo-audit-fixes.mjs',
          ['--no-crm', '--local-only', '--setup-only'],
          { timeoutMs: 240000 }
        );
        assert.equal(fix2.exitCode, 0, `apply-technical-seo-audit-fixes (pass 2) failed:\n${fix2.stderr}`);

        for (const [rel, prevHtml] of setupSnapshotBefore.entries()) {
          const nextHtml = fs.readFileSync(path.join(sb.websiteDir, rel), 'utf8');
          assert.equal(nextHtml, prevHtml, `--setup-only second run mutated ${rel} (not idempotent)`);
        }
      } finally {
        await sb.cleanup();
      }
    }
  );

  // ==========================================================================
  // F5: Zeroed OTA Delta Removal & Static/OTA Telemetry (5 tests)
  // ==========================================================================

  it('F5.1: 0 indexable HTML files match findZeroOtaBadges()', () => {
    const hits = [];
    for (const rec of indexableRecords) {
      const found = findZeroOtaBadges(rec.html);
      if (found.length > 0) hits.push({ file: rec.rel, found });
    }
    assert.deepEqual(hits, []);
  });

  it('F5.2: download.html and setup/google-chrome-manifest-v3.html have 0 zero-OTA badges and cite 1.4.0 & 36,019 static rules', () => {
    for (const rel of ['download.html', 'setup/google-chrome-manifest-v3.html']) {
      const html = fs.readFileSync(path.join(WEBSITE_DIR, rel), 'utf8');
      assert.deepEqual(findZeroOtaBadges(html), [], `${rel} must have 0 zero-OTA badges`);
      assert.match(html, /\bv?1\.4\.0\b/i, `${rel} must cite v1.4.0`);
      assert.match(html, /\b36,?019\b/, `${rel} must cite 36,019 static rules`);
      assert.doesNotMatch(html, /SWEEPR\s+Global\s+Limited/i, `${rel} must not cite SWEEPR Global Limited`);
      assert.doesNotMatch(html, /150\+\s*CMP|<\s*50\s*ms/i, `${rel} must not contain stale 150+ CMP or <50ms claims`);
    }
  });

  it('F5.3: extension/manifest.json & Safari manifest.json are 1.4.0 and extension/rules/ totals 36,019 static rules across 5 enabled rulesets + 100 dynamicDnrRules', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(EXTENSION_DIR, 'manifest.json'), 'utf8'));
    assert.equal(manifest.version, '1.4.0');

    const safariManifest = JSON.parse(
      fs.readFileSync(
        path.join(REPO_ROOT, 'safari', 'SWEEPR DeepBlock', 'Shared (Extension)', 'Resources', 'manifest.json'),
        'utf8'
      )
    );
    assert.equal(safariManifest.version, '1.4.0');

    const enabledRulesets = (manifest?.declarative_net_request?.rule_resources || []).filter((r) => r.enabled === true);
    assert.equal(enabledRulesets.length, 5);

    const ads = JSON.parse(fs.readFileSync(path.join(EXTENSION_DIR, 'rules', 'static_ads_and_trackers.json'), 'utf8'));
    const easy = JSON.parse(fs.readFileSync(path.join(EXTENSION_DIR, 'rules', 'easyprivacy_trackers.json'), 'utf8'));
    const eu = JSON.parse(fs.readFileSync(path.join(EXTENSION_DIR, 'rules', 'regional_eu_filters.json'), 'utf8'));
    const crypto = JSON.parse(fs.readFileSync(path.join(EXTENSION_DIR, 'rules', 'cryptominers.json'), 'utf8'));
    const params = JSON.parse(fs.readFileSync(path.join(EXTENSION_DIR, 'rules', 'tracker_params.json'), 'utf8'));
    const delta = JSON.parse(fs.readFileSync(path.join(EXTENSION_DIR, 'rules', 'dynamic_delta.json'), 'utf8'));

    assert.equal(ads.length, 20000);
    assert.equal(easy.length, 12000);
    assert.equal(eu.length, 4000);
    assert.equal(crypto.length, 18);
    assert.equal(params.length, 1);
    assert.equal(ads.length + easy.length + eu.length + crypto.length + params.length, 36019);
    assert.equal(Array.isArray(delta.dynamicDnrRules) ? delta.dynamicDnrRules.length : 0, 100);
    assert.equal(Array.isArray(delta.extraCosmeticSelectors) ? delta.extraCosmeticSelectors.length : 0, 100);
  });

  it('F5.4: Live GET /api/filters/delta returns 200 JSON with 100 dynamicDnrRules and 0 explicit/adult domains', async () => {
    const res = await httpRequest(srv.baseUrl, '/api/filters/delta');
    assert.equal(res.status, 200);
    assert.match(res.contentType, /application\/json/i);
    const data = JSON.parse(res.bodyText);
    assert.equal(data.ok, true);
    assert.equal(data.latestExtensionVersion, '1.4.0');
    assert.equal(Array.isArray(data.dynamicDnrRules) ? data.dynamicDnrRules.length : 0, 100);
    const serialized = JSON.stringify(data.dynamicDnrRules).toLowerCase();
    assert.doesNotMatch(serialized, /\b(?:pornhub|xvideos|xnxx|onlyfans|chaturbate)\b/);
  });

  it(
    'F5.5: Option B [Slop Cleanup] removes #deepblock-live-rule-proof & enforces strict audit pass after enrich-pillars',
    { timeout: 480000 },
    async () => {
      for (const rec of indexableRecords) {
        assert.doesNotMatch(rec.html, /id=["']deepblock-live-rule-proof["']/i, `${rec.rel} retains slop block`);
        assert.deepEqual(findH2SlugLeaks(rec.html, rec.rel), []);
        assert.deepEqual(findZeroOtaBadges(rec.html), []);
      }

      const sb = await createSandboxWorkspaceAsync();
      try {
        const enrichRes = await runScriptInSandbox(
          sb.rootDir,
          'scripts/enrich-pillars-with-live-proof.mjs',
          ['--force-proof'],
          { timeoutMs: 240000 }
        );
        assert.equal(enrichRes.exitCode, 0, enrichRes.stderr);

        const sbIndexable = readWebsiteHtmlRecords(sb.websiteDir).filter((r) => r.indexable);
        for (const rec of sbIndexable) {
          assert.doesNotMatch(rec.html, /id=["']deepblock-live-rule-proof["']/i, `Sandbox ${rec.rel} slop block`);
        }

        const auditRes = await runScriptInSandbox(
          sb.rootDir,
          'scripts/technical-seo-audit.mjs',
          ['--strict'],
          { timeoutMs: 180000 }
        );
        assert.equal(auditRes.exitCode, 0, `Sandbox --strict audit failed:\n${auditRes.stdout}\n${auditRes.stderr}`);
      } finally {
        await sb.cleanup();
      }
    }
  );

  // ==========================================================================
  // F7: PSEO Pruning, /site* NOINDEX_PRUNE & Single-Hop 301s (5 tests)
  // ==========================================================================

  it('F7.1: Total indexable HTML pages in website/ is >= 80 and <= 125 (Option B kept set + 4 hubs)', () => {
    assert.ok(
      indexableRecords.length >= 80 && indexableRecords.length <= 125,
      `Expected 80..125 indexable pages, found ${indexableRecords.length}`
    );
    const diskSet = new Set(indexableRecords.map((r) => r.urlPath));
    assert.equal(diskSet.size, ALL_INDEXABLE_SET.size, 'Indexable set size should match ALL_INDEXABLE_SET');
    for (const p of ALL_INDEXABLE_SET) {
      assert.ok(diskSet.has(p), `Missing indexable page for ${p}`);
    }
  });

  it('F7.2: Consolidated (noindex, follow) pages point canonical to existing indexable routes; NOINDEX_PRUNE (/site*) self-canonicalize', () => {
    const indexableSet = new Set(indexableRecords.map((r) => r.urlPath));
    const consolDirs = /^(?:guides|solutions|vs|setup|glossary)\//i;

    for (const rec of allRecords) {
      if (rec.indexable) continue;
      const isNoFollow = /\bnofollow\b/i.test(rec.robots);
      const canonicalPath = rec.canonical
        ? normalizeUrlPath(rec.canonical.replace(/^https?:\/\/(?:www\.)?sweeprdeepblock\.com/i, '') || '/')
        : null;

      if (isNoIndexPrunePath(rec.urlPath)) {
        assert.match(rec.robots, /\bnoindex\b/i, `${rec.rel} must be noindex`);
        assert.match(rec.robots, /\bnofollow\b/i, `${rec.rel} NOINDEX_PRUNE must be noindex, nofollow`);
        assert.equal(
          canonicalPath,
          rec.urlPath,
          `NOINDEX_PRUNE ${rec.rel} must self-canonicalize to ${rec.urlPath}, got ${canonicalPath}`
        );
      } else if (!isNoFollow && consolDirs.test(rec.rel)) {
        assert.ok(canonicalPath, `Consolidated ${rec.rel} missing canonical`);
        assert.notEqual(canonicalPath, rec.urlPath, `Consolidated ${rec.rel} must not self-canonicalize`);
        assert.ok(
          indexableSet.has(canonicalPath),
          `Consolidated ${rec.rel} canonical "${canonicalPath}" must point to an indexable route`
        );
      }
    }
  });

  it('F7.3: Live HTTP followRedirects across CONSOLIDATE_301 routes returns single-hop 301 + Link canonical; /site* returns 200 noindex, nofollow', async () => {
    const sampleConsol = [
      '/solutions/youtube-ad-blocker',
      '/guides/how-to-auto-reject-axeptio-and-cookiebot-banners',
      '/setup/chrome-mv3-adblocker',
      '/vs/total-adblock-cancel-subscription'
    ].filter((p) => CONSOLIDATE_301_MAP.has(p));

    // Also include at least 1 entry per prefix directly from CONSOLIDATE_301_MAP
    for (const prefix of ['/solutions/', '/guides/', '/setup/', '/vs/']) {
      if (!sampleConsol.some((p) => p.startsWith(prefix))) {
        const found = [...CONSOLIDATE_301_MAP.keys()].find((k) => k.startsWith(prefix));
        if (found) sampleConsol.push(found);
      }
    }
    assert.ok(sampleConsol.length >= 4);

    for (const route of sampleConsol) {
      const res = await followRedirects(srv.baseUrl, route, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
      });
      assert.equal(res.hops.length, 1, `${route} expected single-hop 301, got ${res.hops.length} hops`);
      assert.equal(res.hops[0].status, 301, `${route} expected 301`);
      assert.match(res.hops[0].headers.link || '', /rel=["']?canonical["']?/i, `${route} 301 Link header`);
      assert.equal(res.finalStatus, 200, `${route} target expected 200`);
    }

    const siteSamples = ['/site', '/site/allrecipes-com', '/site/forbes-com', '/site/zdnet-com'];
    for (const route of siteSamples) {
      const res = await httpRequest(srv.baseUrl, route, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
      });
      assert.equal(res.status, 200, `${route} must return HTTP 200 (no 301 hijack)`);
      assert.match(res.xRobotsTag, /noindex,\s*nofollow/i, `${route} X-Robots-Tag`);
      assert.match(extractMetaRobots(res.bodyText), /noindex,\s*nofollow/i, `${route} meta robots`);
    }
  });

  it('F7.4: Consolidated /glossary/* routes return single-hop 301, while NOINDEX_PRUNE /glossary/* return 200 noindex, nofollow', async () => {
    const consolidatedGlossary = [
      ['/glossary/anti-adblock-bait-detection', '/test-lab'],
      ['/glossary/url-tracking-parameters-utm-fbclid-gclid', '/guides/strip-utm-fbclid-gclid-tracking-links']
    ];
    for (const [src, target] of consolidatedGlossary) {
      const res = await followRedirects(srv.baseUrl, src, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotDesktop }
      });
      assert.equal(res.hops.length, 1, `${src} must redirect in 1 hop`);
      assert.equal(res.hops[0].status, 301);
      assert.equal(new URL(res.finalUrl).pathname, target);
      assert.equal(res.finalStatus, 200);
    }

    const prunedGlossary = ['/glossary/canvas-fingerprinting', '/glossary/cname-cloaking-trackers'];
    for (const src of prunedGlossary) {
      const res = await httpRequest(srv.baseUrl, src, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotDesktop }
      });
      assert.equal(res.status, 200, `${src} NOINDEX_PRUNE must return 200`);
      assert.match(res.xRobotsTag, /noindex,\s*nofollow/i, `${src} X-Robots-Tag`);
    }
  });

  it('F7.5: All 4 category directory hubs (/vs, /solutions, /setup, /guides) return 200 index, follow and link only to indexable cluster routes', async () => {
    const indexableSet = new Set(indexableRecords.map((r) => r.urlPath));
    for (const hub of ['/vs', '/solutions', '/setup', '/guides']) {
      const res = await httpRequest(srv.baseUrl, hub, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotDesktop }
      });
      assert.equal(res.status, 200, `${hub} status`);
      const robots = extractMetaRobots(res.bodyText);
      assert.match(robots, /\bindex\b/i, `${hub} must be index`);
      assert.doesNotMatch(robots, /\bnoindex\b/i, `${hub} must not be noindex`);

      const links = extractLinks(res.bodyText);
      for (const l of links) {
        if (!l.href.startsWith('/') || l.href.startsWith('//')) continue;
        const clean = l.href.split('#')[0].split('?')[0];
        if (/^\/(?:vs|solutions|setup|guides|glossary|site)\//i.test(clean)) {
          assert.ok(
            indexableSet.has(clean),
            `Hub ${hub} links to non-indexable/pruned route "${clean}"`
          );
        }
      }
    }
  });

  // ==========================================================================
  // F8: PSEO De-templating, Jaccard, Holographic Shell & Word Counts (5 tests)
  // ==========================================================================

  it('F8.1: Surviving indexable /guides/* <main> 5-gram Jaccard is <= 22% avg and <= 35% max', () => {
    const items = indexableRecords
      .filter((r) => r.rel.startsWith('guides/') && r.rel !== 'guides/index.html')
      .map((r) => ({ label: r.rel, text: extractMainText(r.html) }));
    assert.ok(items.length >= 10, `Expected >= 10 surviving guides, found ${items.length}`);
    const stats = computeGroupJaccardStats(items);
    assert.ok(stats.avg <= 0.22, `/guides avg Jaccard ${(stats.avg * 100).toFixed(2)}% > 22%`);
    assert.ok(stats.max <= 0.35, `/guides max Jaccard ${(stats.max * 100).toFixed(2)}% > 35%`);
  });

  it('F8.2: Surviving indexable /solutions/* <main> 5-gram Jaccard is <= 22% avg and <= 35% max', () => {
    const items = indexableRecords
      .filter((r) => r.rel.startsWith('solutions/') && r.rel !== 'solutions/index.html')
      .map((r) => ({ label: r.rel, text: extractMainText(r.html) }));
    assert.ok(items.length >= 20, `Expected >= 20 surviving solutions, found ${items.length}`);
    const stats = computeGroupJaccardStats(items);
    assert.ok(stats.avg <= 0.22, `/solutions avg Jaccard ${(stats.avg * 100).toFixed(2)}% > 22%`);
    assert.ok(stats.max <= 0.35, `/solutions max Jaccard ${(stats.max * 100).toFixed(2)}% > 35%`);
  });

  it('F8.3: Surviving indexable /vs/* <main> 5-gram Jaccard is <= 20% avg and <= 32% max', () => {
    const items = indexableRecords
      .filter((r) => r.rel.startsWith('vs/') && r.rel !== 'vs/index.html')
      .map((r) => ({ label: r.rel, text: extractMainText(r.html) }));
    assert.ok(items.length >= 6, `Expected >= 6 surviving vs pages, found ${items.length}`);
    const stats = computeGroupJaccardStats(items);
    assert.ok(stats.avg <= 0.20, `/vs avg Jaccard ${(stats.avg * 100).toFixed(2)}% > 20%`);
    assert.ok(stats.max <= 0.32, `/vs max Jaccard ${(stats.max * 100).toFixed(2)}% > 32%`);
  });

  it('F8.4: /glossary hub >= 400w; consolidated /glossary/* are noindex, follow; pruned /glossary/* are noindex, nofollow', () => {
    const glossaryRecords = allRecords.filter(
      (r) => r.rel === 'glossary/index.html' || r.rel.startsWith('glossary/')
    );
    const indexableGlossary = glossaryRecords.filter((r) => r.indexable);
    assert.ok(indexableGlossary.some((r) => r.rel === 'glossary/index.html'));
    for (const rec of indexableGlossary) {
      const words = countWords(extractMainText(rec.html));
      assert.ok(words >= 400, `${rec.rel} word count ${words} < 400`);
    }

    for (const rec of glossaryRecords) {
      if (rec.indexable) continue;
      if (CONSOLIDATE_301_MAP.has(rec.urlPath)) {
        assert.match(rec.robots, /noindex,\s*follow/i, `${rec.rel} should be noindex, follow`);
      } else {
        assert.match(rec.robots, /noindex,\s*nofollow/i, `${rec.rel} should be noindex, nofollow`);
      }
    }
  });

  it('F8.5: 0 surviving indexable PSEO pages have truncated Summary Answer, and all fit <= 14 KB Brotli & <= 65 KB raw HTML', () => {
    const pseoRecords = indexableRecords.filter((r) =>
      /^(?:guides|solutions|vs|setup)\//.test(r.rel) && !r.rel.endsWith('/index.html')
    );
    assert.ok(pseoRecords.length >= 60);
    for (const rec of pseoRecords) {
      const trunc = getSummaryAnswerTruncationIssues(rec.html);
      assert.deepEqual(trunc, [], `${rec.rel} truncated Summary Answer: ${trunc}`);

      const rawBytes = Buffer.byteLength(rec.html, 'utf8');
      const brotliBytes = zlib.brotliCompressSync(Buffer.from(rec.html, 'utf8')).length;
      assert.ok(rawBytes <= 65 * 1024, `${rec.rel} raw HTML ${rawBytes} > 65 KB`);
      assert.ok(brotliBytes <= 14 * 1024, `${rec.rel} Brotli ${brotliBytes} > 14 KB`);
    }
  });

  // ==========================================================================
  // F9: Sitemap Index, sitemap-sites.xml Retired, 0-Overlap & Retirement (5 tests)
  // ==========================================================================

  it('F9.1: website/sitemap-index.xml lists sitemap.xml, omits sitemap-sites.xml, and has lastmod > 2026-11-17', () => {
    const idx = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap-index.xml'));
    assert.equal(idx.isSitemapIndex, true);
    const locs = idx.sitemaps.map((s) => s.loc);
    assert.ok(locs.includes(`${CANONICAL_ORIGIN}/sitemap.xml`));
    assert.equal(locs.some((l) => l.includes('sitemap-sites.xml')), false, 'sitemap-sites.xml must be omitted');
    for (const sm of idx.sitemaps) {
      assert.ok(sm.lastmod > '2026-11-17', `Stale sitemap-index lastmod ${sm.lastmod} for ${sm.loc}`);
    }
  });

  it('F9.2: sitemap.xml matches indexable count (80..125); optional sitemap-sites.xml & sitemap-consolidations.xml have 0 URLs and 0 overlap', () => {
    const mainSm = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap.xml'));
    assert.ok(mainSm.locs.length >= 80 && mainSm.locs.length <= 125);
    assert.equal(mainSm.locs.length, indexableRecords.length, 'sitemap.xml count must equal indexable HTML count');

    const mainSet = new Set(mainSm.locs);
    assert.equal(mainSet.size, mainSm.locs.length, 'sitemap.xml must not contain duplicate URLs');

    for (const optionalName of ['sitemap-sites.xml', 'sitemap-consolidations.xml']) {
      const optPath = path.join(WEBSITE_DIR, optionalName);
      if (!fs.existsSync(optPath)) continue;
      const optSm = parseSitemapXml(optPath);
      assert.equal(optSm.locs.length, 0, `${optionalName} on disk must have 0 URLs under Option B`);
      for (const u of optSm.locs) {
        assert.equal(mainSet.has(u), false, `Overlap between sitemap.xml and ${optionalName}: ${u}`);
      }
    }
  });

  it('F9.3: Every URL in sitemap.xml uses canonical origin without .html, returns HTTP 200, and is allowed by robots.txt', async () => {
    const mainSm = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap.xml'));
    const robots = parseRobotsTxt(path.join(WEBSITE_DIR, 'robots.txt'));

    for (const loc of mainSm.locs) {
      assert.ok(loc.startsWith(CANONICAL_ORIGIN), `Sitemap URL must use ${CANONICAL_ORIGIN}: ${loc}`);
      const urlObj = new URL(loc);
      assert.equal(urlObj.pathname.endsWith('.html'), false, `Sitemap URL must not end with .html: ${loc}`);
      assert.equal(
        isPathDisallowedForUa(robots, '*', urlObj.pathname),
        false,
        `robots.txt * disallows sitemap URL ${urlObj.pathname}`
      );
      assert.equal(
        isPathDisallowedForUa(robots, BOT_USER_AGENTS.googlebotSmartphone, urlObj.pathname),
        false,
        `robots.txt Googlebot disallows sitemap URL ${urlObj.pathname}`
      );

      const res = await httpRequest(srv.baseUrl, urlObj.pathname, {
        method: 'HEAD',
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
      });
      assert.equal(res.status, 200, `Sitemap URL ${urlObj.pathname} returned ${res.status}`);
    }
  });

  it('F9.4: website/robots.txt parses cleanly, allows AI crawlers, disallows utility/binary paths, and omits sitemap-sites.xml', () => {
    const robotsPath = path.join(WEBSITE_DIR, 'robots.txt');
    const raw = fs.readFileSync(robotsPath, 'utf8');
    const robots = parseRobotsTxt(robotsPath);

    for (const aiUa of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot']) {
      assert.equal(isPathDisallowedForUa(robots, aiUa, '/'), false, `${aiUa} must be allowed on /`);
      assert.equal(isPathDisallowedForUa(robots, aiUa, '/llms.txt'), false, `${aiUa} must be allowed on /llms.txt`);
    }

    for (const blocked of ['/api/healthz', '/order', '/login', '/download/SWEEPRDeepblock.apk']) {
      assert.equal(isPathDisallowedForUa(robots, '*', blocked), true, `* must disallow ${blocked}`);
    }

    assert.equal(
      robots.sitemaps.some((s) => s.includes('sitemap-sites.xml')),
      false,
      'robots.txt must omit retired sitemap-sites.xml'
    );
    assert.doesNotMatch(raw, /sitemap-sites\.xml/i);
  });

  it('F9.5: Consolidation sitemap retirement consistency & gating (date >= 2026-12-16 + consolidationRetirementApproved)', () => {
    const consolPath = path.join(WEBSITE_DIR, 'sitemap-consolidations.xml');
    const idx = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap-index.xml'));
    const robots = parseRobotsTxt(path.join(WEBSITE_DIR, 'robots.txt'));

    const consolLocs = fs.existsSync(consolPath) ? parseSitemapXml(consolPath).locs : [];
    const inIdx = idx.sitemaps.some((s) => s.loc.includes('sitemap-consolidations.xml'));
    const inRobots = robots.sitemaps.some((s) => s.includes('sitemap-consolidations.xml'));

    if (consolLocs.length === 0) {
      assert.equal(inIdx, false, 'Empty/absent sitemap-consolidations.xml must be omitted from sitemap-index.xml');
      assert.equal(inRobots, false, 'Empty/absent sitemap-consolidations.xml must be omitted from robots.txt');
    } else {
      assert.equal(inRobots, true, 'Non-empty sitemap-consolidations.xml must be referenced in robots.txt');
    }

    const consolScript = fs.readFileSync(path.join(SCRIPTS_DIR, 'consolidate-and-optimize-gsc.mjs'), 'utf8');
    assert.match(consolScript, /2026-12-16/, 'consolidate-and-optimize-gsc.mjs must enforce retirement date gate');
  });

  // ==========================================================================
  // F10: Disavow File Syntax & GSC Action Readiness (5 tests)
  // ==========================================================================

  it('F10.1: dist/disavow-sweeprdeepblock.txt passes strict validateDisavowFile()', () => {
    const disavowPath = path.join(DIST_DIR, 'disavow-sweeprdeepblock.txt');
    assert.equal(fs.existsSync(disavowPath), true);
    const res = validateDisavowFile(disavowPath);
    assert.equal(res.valid, true, `Disavow validation errors: ${res.errors.join('; ')}`);
  });

  it('F10.2: Disavow directives are strict domain: rules containing otorented.com, sitewiki.org, rankvance.com', () => {
    const res = validateDisavowFile(path.join(DIST_DIR, 'disavow-sweeprdeepblock.txt'));
    assert.equal(res.valid, true);
    assert.deepEqual([...res.domains].sort(), ['otorented.com', 'rankvance.com', 'sitewiki.org']);
    assert.equal(res.urls.length, 0);
  });

  it('F10.3: Disavow file has 0 duplicate directives and 0 unescaped invalid lines', () => {
    const res = validateDisavowFile(path.join(DIST_DIR, 'disavow-sweeprdeepblock.txt'));
    assert.equal(res.valid, true);
    const unique = new Set(res.directives);
    assert.equal(unique.size, res.directives.length, 'Duplicate disavow directives found');
  });

  it('F10.4: disavow-sweeprdeepblock.txt is NOT exposed publicly under website/ (HTTP 404)', async () => {
    assert.equal(fs.existsSync(path.join(WEBSITE_DIR, 'disavow-sweeprdeepblock.txt')), false);
    const res = await httpRequest(srv.baseUrl, '/disavow-sweeprdeepblock.txt');
    assert.equal(res.status, 404);
  });

  it('F10.5: Disavow comments document GSC audit provenance without leaking secrets', () => {
    const raw = fs.readFileSync(path.join(DIST_DIR, 'disavow-sweeprdeepblock.txt'), 'utf8');
    assert.match(raw, /Google Search Console Disavow List/i);
    assert.match(raw, /Generated:\s*2026-11-20/i);
    assert.doesNotMatch(raw, /\b(?:AIza|ya29\.|sk_live_|whsec_|PRIVATE KEY)\b/);
  });

  // ==========================================================================
  // F11: Generator Pipeline Safety, --strict Audit Gate & Zero Secrets (5 tests)
  // ==========================================================================

  it('F11.1: technical-seo-audit.mjs --strict exits 0 with 0 errors, 0 warnings, and 0 secret leaks', { timeout: 180000 }, async () => {
    const res = await runScriptInRepo('scripts/technical-seo-audit.mjs', ['--strict'], {
      timeoutMs: 120000
    });
    assert.equal(res.exitCode, 0, `--strict audit failed:\n${res.stdout}\n${res.stderr}`);
    assert.equal(res.secretLeakDetected, false);
    assert.match(res.stdout, /Total Errors \/ Issues:\s*0\b/);
    assert.match(res.stdout, /Total Warnings \/ Non-Optimized:\s*0\b/);
  });

  it('F11.2: node --check passes across all scripts/*.mjs files', { timeout: 120000 }, async () => {
    const { spawnSync } = await import('node:child_process');
    const scriptFiles = fs
      .readdirSync(SCRIPTS_DIR)
      .filter((f) => f.endsWith('.mjs'))
      .map((f) => path.join(SCRIPTS_DIR, f));
    assert.ok(scriptFiles.length >= 15);
    for (const file of scriptFiles) {
      const check = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8', windowsHide: true });
      assert.equal(check.status, 0, `node --check failed on ${path.basename(file)}: ${check.stderr}`);
    }
  });

  it('F11.3: CI workflows enforce technical-seo-audit.mjs and default batch_size to 0', () => {
    const daily = fs.readFileSync(path.join(WORKFLOWS_DIR, 'daily-seo-pages-pipeline.yml'), 'utf8');
    const weekly = fs.readFileSync(path.join(WORKFLOWS_DIR, 'weekly-security-audit.yml'), 'utf8');
    assert.match(daily, /default:\s*['"]0['"]/);
    assert.match(daily, /node\s+scripts\/technical-seo-audit\.mjs/);
    assert.match(weekly, /node\s+scripts\/technical-seo-audit\.mjs/);
  });

  it('F11.4: Static scan across scripts/*.mjs confirms 0 calls/references to paid DataForSEO APIs', () => {
    const files = fs.readdirSync(SCRIPTS_DIR).filter((f) => f.endsWith('.mjs'));
    const hits = [];
    for (const f of files) {
      const content = fs.readFileSync(path.join(SCRIPTS_DIR, f), 'utf8');
      if (/dataforseo/i.test(content)) {
        hits.push(f);
      }
    }
    assert.deepEqual(hits, [], `Unexpected dataforseo references in: ${hits.join(', ')}`);
  });

  it(
    'F11.5: Sandbox gsc-ga4-cloud-sync.mjs --dry-run --skip-crm with scrubbed env & blockFetch exits 0 with 0 network egress',
    { timeout: 180000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      try {
        const res = await runScriptInSandbox(
          sb.rootDir,
          'scripts/gsc-ga4-cloud-sync.mjs',
          ['--dry-run', '--skip-crm'],
          { blockFetch: true, timeoutMs: 120000 }
        );
        assert.equal(res.exitCode, 0, `gsc-ga4-cloud-sync failed:\n${res.stdout}\n${res.stderr}`);
        assert.deepEqual(res.blockedFetchUrls, [], `Blocked network calls: ${res.blockedFetchUrls.join(', ')}`);
        assert.equal(res.secretLeakDetected, false);
        assert.equal(
          fs.existsSync(path.join(REPO_ROOT, 'tests', 'e2e-seo', 'tier1-fingerprints-and-pseo.test.mjs')),
          true
        );
      } finally {
        await sb.cleanup();
      }
    }
  );
});
