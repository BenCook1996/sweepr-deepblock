import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';
import { describe, it, before, after } from 'node:test';
import {
  REPO_ROOT,
  WEBSITE_DIR,
  EXTENSION_DIR,
  DIST_DIR,
  SCRIPTS_DIR,
  NON_INDEXABLE_PAGES,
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
  parseRobotsTxtContent,
  isPathDisallowedForUa,
  validateDisavowFile,
  extractMainText,
  countWords,
  fiveGramJaccard,
  computeGroupJaccardStats,
  findH2SlugLeaks,
  findLiteralBackticksOutsideCode,
  findZeroOtaBadges,
  extractMetaRobots,
  extractCanonical,
  extractStylesheets,
  extractScripts,
  extractJsonLd,
  detectSecretLeaks,
  createSandboxWorkspaceAsync,
  runScriptInSandbox
} from './lib/harness.mjs';
import {
  CONSOLIDATE_301_MAP,
  NOINDEX_PRUNE_PATHS
} from '../../scripts/lib/m1-decisions.mjs';

function isPkZipBuffer(buf) {
  return Boolean(buf && buf.length >= 2 && buf[0] === 0x50 && buf[1] === 0x4b);
}

function stripHonestDisclaimers(html) {
  return String(html || '')
    .replace(/not\s+shipped[^.<]*[.<]/gi, '')
    .replace(/coming\s+soon[^.<]*[.<]/gi, '')
    .replace(/discontinued[^.<]*[.<]/gi, '')
    .replace(/does\s+not\s+(?:include|ship|offer)[^.<]*[.<]/gi, '');
}

describe('Tier 2 Boundary & Corner-Case Suite (F1–F11)', { concurrency: 1 }, () => {
  let srv;
  let allRecords;
  let indexableRecords;

  before(async () => {
    allRecords = listWebsiteHtmlFiles(WEBSITE_DIR).map((rel) => {
      const html = fs.readFileSync(path.join(WEBSITE_DIR, rel), 'utf8');
      return {
        rel,
        html,
        urlPath: relPathToUrlPath(rel),
        robots: extractMetaRobots(html),
        canonical: extractCanonical(html),
        indexable: isIndexableHtml(html, rel)
      };
    });
    indexableRecords = allRecords.filter((r) => r.indexable);
    srv = await startIsolatedServer();
  });

  after(async () => {
    await stopIsolatedServer(srv);
  });

  // ==========================================================================
  // F1 Boundaries (5 tests)
  // ==========================================================================

  it('F1.B1: Mixed/case-variant bot UAs on /download all receive 200 text/html + Vary: User-Agent', async () => {
    const bots = [
      'Googlebot/2.1',
      'googlebot/2.1 (+http://www.google.com/bot.html)',
      BOT_USER_AGENTS.lighthouse,
      BOT_USER_AGENTS.pagespeed,
      BOT_USER_AGENTS.gptbot,
      BOT_USER_AGENTS.oaiSearchBot,
      BOT_USER_AGENTS.claudebot,
      BOT_USER_AGENTS.perplexitybot,
      BOT_USER_AGENTS.googleInspectionTool
    ];
    for (const ua of bots) {
      const res = await httpRequest(srv.baseUrl, '/download', { headers: { 'User-Agent': ua } });
      assert.equal(res.status, 200, ua);
      assert.match(res.contentType, /^text\/html\b/i, ua);
      assert.match(res.vary, /\buser-agent\b/i, ua);
      assert.equal(isPkZipBuffer(res.bodyBuffer), false, ua);
    }
  });

  it('F1.B2: Smartphone Googlebot containing Android + Mobile + Chrome + Googlebot stays HTML on ?install=1 & ?direct=1', async () => {
    for (const url of ['/download', '/download?install=1', '/download?direct=1']) {
      const res = await httpRequest(srv.baseUrl, url, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
      });
      assert.equal(res.status, 200, url);
      assert.match(res.contentType, /^text\/html\b/i, url);
      assert.match(res.vary, /\buser-agent\b/i, url);
      assert.equal(isPkZipBuffer(res.bodyBuffer), false, url);
    }
  });

  it('F1.B3: Edge (Edg/), Opera (OPR/), and Brave desktop UAs get HTML on /download; Edge gets 200 HTML on ?install=1', async () => {
    for (const [name, ua] of [
      ['edge', HUMAN_USER_AGENTS.desktopEdge],
      ['opera', HUMAN_USER_AGENTS.desktopOpera],
      ['brave', HUMAN_USER_AGENTS.desktopBrave]
    ]) {
      const res = await httpRequest(srv.baseUrl, '/download', { headers: { 'User-Agent': ua } });
      assert.equal(res.status, 200, name);
      assert.match(res.contentType, /^text\/html\b/i, name);
      assert.match(res.vary, /\buser-agent\b/i, name);
    }

    const edgeInstall = await httpRequest(srv.baseUrl, '/download?install=1', {
      headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopEdge }
    });
    assert.equal(edgeInstall.status, 200);
    assert.match(edgeInstall.contentType, /^text\/html\b/i);

    const operaInstall = await httpRequest(srv.baseUrl, '/download?install=1', {
      headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopOpera }
    });
    assert.equal(operaInstall.status, 302);
    assert.match(operaInstall.location, /chromewebstore\.google\.com/i);
  });

  it('F1.B4: Sec-CH-UA-Mobile: ?1 + Sec-CH-UA-Platform: "Android" combined with Googlebot UA still returns HTML', async () => {
    const res = await httpRequest(srv.baseUrl, '/download?direct=1', {
      headers: {
        'User-Agent': BOT_USER_AGENTS.googlebotDesktop,
        'Sec-CH-UA-Mobile': '?1',
        'Sec-CH-UA-Platform': '"Android"'
      }
    });
    assert.equal(res.status, 200);
    assert.match(res.contentType, /^text\/html\b/i);
    assert.match(res.vary, /\buser-agent\b/i);
    assert.equal(isPkZipBuffer(res.bodyBuffer), false);
  });

  it('F1.B5: HEAD vs GET parity on /download (status, Content-Type, Vary, empty HEAD body)', async () => {
    for (const ua of [BOT_USER_AGENTS.googlebotSmartphone, HUMAN_USER_AGENTS.desktopChrome]) {
      const getRes = await httpRequest(srv.baseUrl, '/download', { headers: { 'User-Agent': ua } });
      const headRes = await httpRequest(srv.baseUrl, '/download', {
        method: 'HEAD',
        headers: { 'User-Agent': ua }
      });
      assert.equal(headRes.status, getRes.status);
      assert.equal(headRes.contentType, getRes.contentType);
      assert.match(headRes.vary, /\buser-agent\b/i);
      assert.equal(headRes.bodyBuffer.length, 0);
    }
  });

  // ==========================================================================
  // F2 Boundaries (5 tests)
  // ==========================================================================

  it('F2.B1: Case-variant ?platform=APK vs ?platform=IOS for human vs bot', async () => {
    const humanApk = await httpRequest(srv.baseUrl, '/download?platform=APK', {
      headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopChrome }
    });
    assert.equal(humanApk.status, 200);
    assert.match(humanApk.contentType, /application\/vnd\.android\.package-archive/i);
    assert.equal(isPkZipBuffer(humanApk.bodyBuffer), true);

    const botApk = await httpRequest(srv.baseUrl, '/download?platform=APK', {
      headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
    });
    assert.equal(botApk.status, 200);
    assert.match(botApk.contentType, /^text\/html\b/i);
    assert.equal(isPkZipBuffer(botApk.bodyBuffer), false);

    const humanIos = await httpRequest(srv.baseUrl, '/download?platform=IOS', {
      headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopChrome }
    });
    assert.equal(humanIos.status, 200);
    assert.match(humanIos.contentType, /^text\/html\b/i);
    assert.equal(isPkZipBuffer(humanIos.bodyBuffer), false);
  });

  it('F2.B2: ?direct=0 on Android Chrome does NOT serve APK binary', async () => {
    const res = await httpRequest(srv.baseUrl, '/download?direct=0', {
      headers: { 'User-Agent': HUMAN_USER_AGENTS.androidChrome }
    });
    assert.equal(res.status, 200);
    assert.match(res.contentType, /^text\/html\b/i);
    assert.equal(isPkZipBuffer(res.bodyBuffer), false);
  });

  it('F2.B3: ?install=1&platform=android serves HTML (download page) to humans and bots', async () => {
    const humanRes = await httpRequest(srv.baseUrl, '/download?install=1&platform=android', {
      headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopChrome }
    });
    assert.equal(humanRes.status, 200);
    assert.match(humanRes.contentType, /^text\/html\b/i);
    assert.equal(isPkZipBuffer(humanRes.bodyBuffer), false);

    const humanApkRes = await httpRequest(srv.baseUrl, '/download?install=1&platform=apk', {
      headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopChrome }
    });
    assert.equal(humanApkRes.status, 200);
    assert.match(humanApkRes.contentType, /application\/vnd\.android\.package-archive/i);
    assert.equal(isPkZipBuffer(humanApkRes.bodyBuffer), true);

    const botRes = await httpRequest(srv.baseUrl, '/download?install=1&platform=android', {
      headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
    });
    assert.equal(botRes.status, 200);
    assert.match(botRes.contentType, /^text\/html\b/i);
    assert.equal(isPkZipBuffer(botRes.bodyBuffer), false);
  });

  it('F2.B4: HEAD /download?install=1 returns 302 + Vary: User-Agent + empty body for desktop Chrome & Firefox', async () => {
    for (const [ua, expectedTarget] of [
      [HUMAN_USER_AGENTS.desktopChrome, /chromewebstore\.google\.com/i],
      [HUMAN_USER_AGENTS.desktopFirefox, /addons\.mozilla\.org/i]
    ]) {
      const res = await httpRequest(srv.baseUrl, '/download?install=1', {
        method: 'HEAD',
        headers: { 'User-Agent': ua }
      });
      assert.equal(res.status, 302);
      assert.match(res.location, expectedTarget);
      assert.match(res.vary, /\buser-agent\b/i);
      assert.equal(res.bodyBuffer.length, 0);
    }
  });

  it('F2.B5: Legacy .mobileconfig aliases 302 to /download?ios=coming-soon (Safari iOS HTML) and nav.js rewrites CTAs only for !isBot', async () => {
    for (const route of ['/download/sweepr-deepblock.mobileconfig', '/sweepr-deepblock.mobileconfig']) {
      const res = await httpRequest(srv.baseUrl, route, {
        headers: { 'User-Agent': HUMAN_USER_AGENTS.iosSafari }
      });
      assert.equal(res.status, 302, route);
      assert.equal(res.location, '/download?ios=coming-soon');
      const targetRes = await httpRequest(srv.baseUrl, res.location, {
        headers: { 'User-Agent': HUMAN_USER_AGENTS.iosSafari }
      });
      assert.equal(targetRes.status, 200, res.location);
      assert.match(targetRes.contentType, /^text\/html\b/i, res.location);
      assert.equal(isPkZipBuffer(targetRes.bodyBuffer), false, res.location);
      assert.match(targetRes.bodyText, /Safari\s+Web\s+Extension/i, res.location);
    }

    const navJs = fs.readFileSync(path.join(WEBSITE_DIR, 'nav.js'), 'utf8');
    assert.match(navJs, /chromewebstore\.google\.com\/detail\/sweepr-deepblock/);
    assert.match(navJs, /addons\.mozilla\.org\/firefox\/addon\/sweepr-deepblock/);
    assert.match(navJs, /!isBot\s*&&\s*isFirefox/);
  });

  // ==========================================================================
  // F3 Boundaries (5 tests)
  // ==========================================================================

  it('F3.B1: Synthetic findH2SlugLeaks unit boundaries (paren slug, nested span slug, href-only non-leak, index ignored)', () => {
    assert.deepEqual(
      findH2SlugLeaks('<h2>Overview (my-test-slug)</h2>', 'guides/my-test-slug.html'),
      ['Overview (my-test-slug)']
    );
    assert.deepEqual(
      findH2SlugLeaks('<h2><span>my-test-slug</span> Details</h2>', 'guides/my-test-slug.html'),
      ['my-test-slug Details']
    );
    assert.deepEqual(
      findH2SlugLeaks('<h2><a href="/guides/my-test-slug">Clean Heading</a></h2>', 'guides/my-test-slug.html'),
      []
    );
    assert.deepEqual(
      findH2SlugLeaks('<h2>index</h2>', 'guides/index.html'),
      []
    );
  });

  it('F3.B2: 0 <h2> slug leaks across all core and EU non-/guides non-/solutions pages', () => {
    const coreRel = [
      'index.html',
      'pricing.html',
      'support.html',
      'download.html',
      'benchmarks.html',
      'tools/test-lab.html',
      'privacy.html',
      'refund.html',
      'terms.html',
      'de/index.html',
      'fr/index.html',
      'es/index.html'
    ];
    for (const rel of coreRel) {
      const html = fs.readFileSync(path.join(WEBSITE_DIR, rel), 'utf8');
      assert.deepEqual(findH2SlugLeaks(html, rel), [], rel);
    }
  });

  it('F3.B3: Live HTTP /, /de, /fr, /es, /pricing, /support all have non-empty slug-free <h2> tags', async () => {
    for (const route of ['/', '/de', '/fr', '/es', '/pricing', '/support']) {
      const res = await httpRequest(srv.baseUrl, route);
      assert.equal(res.status, 200, route);
      const h2s = [...res.bodyText.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)];
      assert.ok(h2s.length >= 1, `${route} expected at least one <h2>`);
      for (const m of h2s) {
        const text = m[1].replace(/<[^>]+>/g, ' ').trim();
        assert.ok(text.length > 0, `${route} contains empty <h2>`);
      }
      assert.deepEqual(findH2SlugLeaks(res.bodyText, route === '/' ? 'index.html' : `${route.slice(1)}.html`), []);
    }
  });

  it('F3.B4: findH2SlugLeaks detects 0 leaks across /stories/* and /tools/*', () => {
    const targets = allRecords.filter((r) => r.rel.startsWith('stories/') || r.rel.startsWith('tools/'));
    assert.ok(targets.length >= 4);
    for (const rec of targets) {
      assert.deepEqual(findH2SlugLeaks(rec.html, rec.rel), [], rec.rel);
    }
  });

  it(
    'F3.B5: Sandbox enrich-pillars-with-live-proof.mjs strips injected legacy #deepblock-live-rule-proof slop with 0 <h2> slugs',
    { timeout: 600000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      try {
        const targetRel = 'guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html';
        const targetAbs = path.join(sb.websiteDir, targetRel);
        const origHtml = fs.readFileSync(targetAbs, 'utf8');
        const injected = origHtml.replace(
          '</main>',
          '<section id="deepblock-live-rule-proof"><h2>Live Proof (how-to-block-youtube-ads-chrome-manifest-v3-2026)</h2><p>Verified Against 242 Static + 0 OTA Delta Rules</p></section></main>'
        );
        fs.writeFileSync(targetAbs, injected, 'utf8');

        const res = await runScriptInSandbox(
          sb.rootDir,
          'scripts/enrich-pillars-with-live-proof.mjs',
          ['--force-proof'],
          { timeoutMs: 240000 }
        );
        assert.equal(res.exitCode, 0, res.stderr);

        const afterHtml = fs.readFileSync(targetAbs, 'utf8');
        assert.doesNotMatch(afterHtml, /id=["']deepblock-live-rule-proof["']/i);
        assert.deepEqual(findH2SlugLeaks(afterHtml, targetRel), []);
        assert.deepEqual(findZeroOtaBadges(afterHtml), []);
      } finally {
        await sb.cleanup();
      }
    }
  );

  // ==========================================================================
  // F4 Boundaries (5 tests)
  // ==========================================================================

  it('F4.B1: Synthetic findLiteralBackticksOutsideCode boundaries (nested <pre><code>, <script>/<style> templates, adjacent backticks)', () => {
    const okSample = `
      <style>.x { content: "\`ignored\`"; }</style>
      <script>const x = \`template \${1}\`;</script>
      <pre><code>\`inside pre and code\`</code></pre>
      <p data-note="attr">Clean text</p>
    `;
    assert.deepEqual(findLiteralBackticksOutsideCode(okSample), []);

    const badSample = '<p>Before `<code>x</code>` after</p>';
    const leaks = findLiteralBackticksOutsideCode(badSample);
    assert.equal(leaks.length, 2);

    const rawtextLeakSample = '<script>const x = "<code>";</script><p>`leak`</p>';
    const rawtextLeaks = findLiteralBackticksOutsideCode(rawtextLeakSample);
    assert.equal(rawtextLeaks.length, 2);
  });

  it('F4.B2: Indexable /setup/* pages emit balanced <code> tags with 0 unclosed <code> elements', () => {
    const setupIndexable = indexableRecords.filter(
      (r) => r.rel.startsWith('setup/') && r.rel !== 'setup/index.html'
    );
    assert.ok(setupIndexable.length >= 10);
    for (const rec of setupIndexable) {
      const opens = (rec.html.match(/<code\b/gi) || []).length;
      const closes = (rec.html.match(/<\/code>/gi) || []).length;
      assert.equal(opens, closes, `${rec.rel} unbalanced <code> tags (${opens} vs ${closes})`);
      assert.deepEqual(findLiteralBackticksOutsideCode(rec.html), [], rec.rel);
    }
  });

  it('F4.B3: All 151 /site & /site/* (NOINDEX_PRUNE) files have 0 literal backticks outside <code>/<pre>', () => {
    const siteRecs = allRecords.filter((r) => r.rel === 'site/index.html' || r.rel.startsWith('site/'));
    assert.equal(siteRecs.length, 151);
    for (const rec of siteRecs) {
      assert.deepEqual(findLiteralBackticksOutsideCode(rec.html), [], rec.rel);
    }
  });

  it('F4.B4: All /guides/* and /solutions/* files have 0 literal backticks outside <code>/<pre>', () => {
    const targets = allRecords.filter((r) => r.rel.startsWith('guides/') || r.rel.startsWith('solutions/'));
    assert.ok(targets.length >= 50);
    for (const rec of targets) {
      assert.deepEqual(findLiteralBackticksOutsideCode(rec.html), [], rec.rel);
    }
  });

  it('F4.B5: 0 unescaped raw <script>/<tag> inside <code> breaking DOM structure across /site/* and /setup/*', () => {
    const targets = allRecords.filter(
      (r) => (r.rel.startsWith('site/') && r.rel !== 'site/index.html') || r.rel.startsWith('setup/')
    );
    for (const rec of targets) {
      for (const m of rec.html.matchAll(/<code\b[^>]*>([\s\S]*?)<\/code>/gi)) {
        assert.doesNotMatch(
          m[1],
          /<(?:script|style|iframe|div|p|section)\b/i,
          `${rec.rel} contains unescaped HTML element inside <code>: ${m[1]}`
        );
      }
    }
  });

  // ==========================================================================
  // F5 Boundaries (5 tests)
  // ==========================================================================

  it('F5.B1: findZeroOtaBadges unit boundaries (+0 OTA, + 0 OTA, + 0 OTA Delta Rules vs negative control + 100 OTA)', () => {
    assert.equal(findZeroOtaBadges('<span>+0 OTA</span>').length, 1);
    assert.equal(findZeroOtaBadges('<span>+ 0 OTA</span>').length, 1);
    assert.equal(findZeroOtaBadges('<span>Verified Against 242 Static + 0 OTA Delta Rules</span>').length, 1);
    assert.equal(findZeroOtaBadges('<span>0 OTA Delta Rules</span>').length, 1);
    assert.equal(findZeroOtaBadges('<span>Verified Against 36,019 Static + 100 OTA Delta Rules</span>').length, 0);
  });

  it('F5.B2: extension/manifest.json & extension/rules/ 5 enabled static rulesets have unique IDs totaling 36,019', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(EXTENSION_DIR, 'manifest.json'), 'utf8'));
    assert.equal(manifest.version, '1.4.1');
    const resources = manifest?.declarative_net_request?.rule_resources || [];
    const expected = [
      ['ads_and_trackers', 'rules/static_ads_and_trackers.json', 20000],
      ['easyprivacy_trackers', 'rules/easyprivacy_trackers.json', 12000],
      ['regional_eu_filters', 'rules/regional_eu_filters.json', 4000],
      ['tracker_param_stripping', 'rules/tracker_params.json', 1],
      ['cryptominers_and_heavy_scripts', 'rules/cryptominers.json', 18]
    ];
    assert.equal(resources.length, expected.length);

    let total = 0;
    for (let i = 0; i < expected.length; i += 1) {
      const [id, relPath, count] = expected[i];
      const rr = resources[i];
      assert.equal(rr.id, id);
      assert.equal(rr.enabled, true, `${id} must be enabled: true`);
      assert.equal(rr.path, relPath);
      const rules = JSON.parse(fs.readFileSync(path.join(EXTENSION_DIR, relPath), 'utf8'));
      assert.equal(rules.length, count, relPath);
      const ids = new Set();
      for (const r of rules) {
        assert.ok(Number.isInteger(r.id) && r.id >= 1, `Invalid rule id in ${relPath}: ${r.id}`);
        assert.equal(ids.has(r.id), false, `Duplicate rule ID ${r.id} in ${relPath}`);
        ids.add(r.id);
      }
      total += rules.length;
    }
    assert.equal(total, 36019);
  });

  it('F5.B3: dynamic_delta.json has 100 dynamicDnrRules with unique IDs >= 80000', () => {
    const delta = JSON.parse(fs.readFileSync(path.join(EXTENSION_DIR, 'rules', 'dynamic_delta.json'), 'utf8'));
    assert.equal(delta.dynamicDnrRules.length, 100);
    const ids = new Set();
    for (const rule of delta.dynamicDnrRules) {
      assert.ok(Number.isInteger(rule.id) && rule.id >= 80000, `Unexpected dynamic rule id ${rule.id}`);
      assert.equal(ids.has(rule.id), false, `Duplicate dynamic rule id ${rule.id}`);
      ids.add(rule.id);
    }
  });

  it('F5.B4: GET /api/filters/delta and /api/telemetry/live-proof return consistent 36,019 static / 5 rulesets / 100 OTA / v1.4.1', async () => {
    const deltaRes = await httpRequest(srv.baseUrl, '/api/filters/delta');
    assert.equal(deltaRes.status, 200);
    const deltaJson = JSON.parse(deltaRes.bodyText);
    assert.equal(deltaJson.dynamicDnrRules.length, 100);
    assert.equal(deltaJson.latestExtensionVersion, '1.4.1');

    const proofRes = await httpRequest(srv.baseUrl, '/api/telemetry/live-proof');
    assert.equal(proofRes.status, 200);
    const proofJson = JSON.parse(proofRes.bodyText);
    assert.equal(proofJson.ok, true);
    assert.equal(proofJson.version, '1.4.1');
    assert.equal(proofJson.activeMv3StaticRules, 36019);
    assert.equal(proofJson.rulesetsActive, 5);
    assert.equal(proofJson.activeOtaDeltaRules, 100);
  });

  it('F5.B5: 0 indexable pages contain stale v1.2.x version strings or legacy #deepblock-live-rule-proof', () => {
    for (const rec of indexableRecords) {
      assert.doesNotMatch(rec.html, /\bv?1\.2\.\d+\b/i, `${rec.rel} has stale v1.2.x`);
      assert.doesNotMatch(rec.html, /id=["']deepblock-live-rule-proof["']/i, `${rec.rel} has legacy proof block`);
    }
  });

  // ==========================================================================
  // F6 Boundaries (5 tests)
  // ==========================================================================

  it('F6.B1: /pricing >= 500w, Save 58% removed, and AggregateOffer has 4 offers (£1.99–£89.99)', async () => {
    const res = await httpRequest(srv.baseUrl, '/pricing');
    assert.equal(res.status, 200);
    assert.ok(countWords(extractMainText(res.bodyText)) >= 500);
    assert.doesNotMatch(res.bodyText, /Save\s*58%/i);

    const nodes = extractJsonLd(res.bodyText).flatMap((b) => (Array.isArray(b) ? b : b['@graph'] || [b]));
    const app = nodes.find((n) => n['@type'] === 'SoftwareApplication');
    assert.ok(app?.offers);
    assert.equal(app.offers.lowPrice, '1.99');
    assert.equal(app.offers.highPrice, '89.99');
    assert.equal(app.offers.offers.length, 4);
  });

  it('F6.B2: /de, /fr, /es each >= 350w with localized nav/footer and EUR pricing', async () => {
    for (const [route, expectedCurrencyRe] of [
      ['/de', /34,99\s*€|€\s*34[.,]99/],
      ['/fr', /34,99\s*€|€\s*34[.,]99/],
      ['/es', /34,99\s*€|€\s*34[.,]99/]
    ]) {
      const res = await httpRequest(srv.baseUrl, route);
      assert.equal(res.status, 200, route);
      assert.ok(countWords(extractMainText(res.bodyText)) >= 350, route);
      assert.match(res.bodyText, expectedCurrencyRe, `${route} missing localized EUR pricing`);
      assert.match(res.bodyText, /<footer\b/i, `${route} missing footer`);
    }
  });

  it('F6.B3: /support has no eager gtag/js, includes deferred /metrics/js, supportForm, and 3rd glass-card /download', async () => {
    const res = await httpRequest(srv.baseUrl, '/support');
    assert.equal(res.status, 200);
    const scripts = extractScripts(res.bodyText);
    assert.equal(
      scripts.some((s) => s.src && /googletagmanager\.com\/gtag\/js/i.test(s.src)),
      false
    );
    assert.match(res.bodyText, /\/metrics\/js\?id=G-/i);
    assert.match(res.bodyText, /id=["']supportForm["']/i);
    assert.match(res.bodyText, /Reinstall SWEEPR Deepblock[\s\S]*?href=["']\/download["']/i);
  });

  it('F6.B4: /download >= 450w, accurately documents v1.4.1 Safari Web Extension + 7-day trial, and makes no unshipped/stale claims', async () => {
    const res = await httpRequest(srv.baseUrl, '/download');
    assert.equal(res.status, 200);
    assert.ok(countWords(extractMainText(res.bodyText)) >= 450);
    assert.match(res.bodyText, /Apple\s+Safari\s*\(macOS\s*&(?:amp;)?\s*iOS\)/i);
    assert.match(res.bodyText, /Safari\s+Web\s+Extension/i);
    assert.match(res.bodyText, /\bv?1\.4\.1\b/i);
    assert.match(res.bodyText, /\b36,?019\b/);
    assert.match(res.bodyText, /\b160\b/);
    assert.match(res.bodyText, /7-day/i);

    const stripped = stripHonestDisclaimers(res.bodyText);
    assert.doesNotMatch(
      stripped,
      /\b(?:Fake\s+Online\s+Shop|AI\s+Slop\s+(?:Search\s+)?(?:Cleanser|Filter|Purifier)|DoH\s+DNS\s+proxy)\b/i
    );
    assert.doesNotMatch(res.bodyText, /SWEEPR\s+(?:Global\s+)?Limited/i);
    assert.doesNotMatch(res.bodyText, /150\s*\+\s*(?:[a-z]+\s+){0,2}(?:GDPR|CCPA|consent|cookie|CMP)/i);
    assert.doesNotMatch(res.bodyText, /(?:<\s*50\s*ms|38\s*ms|15\s*[uμµ]s)/i);
  });

  it('F6.B5: 0 indexable pages load cdn.tailwindcss.com and all include /sweepr-tailwind.min.css', () => {
    for (const rec of indexableRecords) {
      assert.doesNotMatch(rec.html, /cdn\.tailwindcss\.com/i, `${rec.rel} loads runtime Tailwind CDN`);
      const sheets = extractStylesheets(rec.html);
      assert.ok(
        sheets.some((s) => s.includes('/sweepr-tailwind.min.css')),
        `${rec.rel} missing static /sweepr-tailwind.min.css`
      );
    }
  });

  // ==========================================================================
  // F7 Boundaries (5 tests)
  // ==========================================================================

  it('F7.B1: Strict single-hop 301 (hops.length === 1) across sampled CONSOLIDATE_301 routes', async () => {
    const prefixes = ['/guides/', '/solutions/', '/setup/', '/vs/'];
    for (const prefix of prefixes) {
      const sample = [...CONSOLIDATE_301_MAP.entries()].find(([k]) => k.startsWith(prefix));
      assert.ok(sample, `Missing CONSOLIDATE_301 entry for ${prefix}`);
      const [src, target] = sample;
      const res = await followRedirects(srv.baseUrl, src, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotDesktop }
      });
      assert.equal(res.hops.length, 1, `${src} hops`);
      assert.equal(res.hops[0].status, 301);
      assert.equal(new URL(res.finalUrl).pathname, target);
      assert.equal(res.finalStatus, 200);
    }
  });

  it('F7.B2: Trailing slash, .html extension, and uppercase URL normalization return single-hop 301 to clean canonical path', async () => {
    for (const [dirty, expectedClean] of [
      ['/pricing/', '/pricing'],
      ['/pricing.html', '/pricing'],
      ['/PRICING', '/pricing']
    ]) {
      const res = await followRedirects(srv.baseUrl, dirty);
      assert.equal(res.hops.length, 1, `${dirty} should normalize in 1 hop`);
      assert.equal(res.hops[0].status, 301);
      assert.equal(new URL(res.finalUrl).pathname, expectedClean);
      assert.equal(res.finalStatus, 200);
    }
  });

  it('F7.B3: /glossary hub (200) vs 2 consolidated /glossary/* (301) vs 18 NOINDEX_PRUNE /glossary/* (200 noindex, nofollow)', async () => {
    const hubRes = await httpRequest(srv.baseUrl, '/glossary');
    assert.equal(hubRes.status, 200);
    assert.doesNotMatch(hubRes.xRobotsTag, /\bnoindex\b/i);

    const consolGlossary = [...CONSOLIDATE_301_MAP.keys()].filter((k) => k.startsWith('/glossary/'));
    assert.equal(consolGlossary.length, 2);
    for (const p of consolGlossary) {
      const res = await followRedirects(srv.baseUrl, p);
      assert.equal(res.hops.length, 1, p);
      assert.equal(res.hops[0].status, 301, p);
      assert.equal(res.finalStatus, 200, p);
    }

    const prunedGlossary = NOINDEX_PRUNE_PATHS.filter((k) => k.startsWith('/glossary/'));
    assert.equal(prunedGlossary.length, 18);
    for (const p of prunedGlossary.slice(0, 5)) {
      const res = await httpRequest(srv.baseUrl, p);
      assert.equal(res.status, 200, p);
      assert.match(res.xRobotsTag, /noindex,\s*nofollow/i, p);
    }
  });

  it('F7.B4: /site and sampled /site/* return 200 + X-Robots-Tag: noindex, nofollow (never 301)', async () => {
    const siteRoutes = ['/site', '/site/forbes-com', '/site/chip-de', '/site/20minutes-fr', '/site/zdnet-com'];
    for (const p of siteRoutes) {
      const res = await httpRequest(srv.baseUrl, p, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
      });
      assert.equal(res.status, 200, p);
      assert.match(res.xRobotsTag, /noindex,\s*nofollow/i, p);
    }
  });

  it('F7.B5: All 19 NON_INDEXABLE_PAGES return 200 with X-Robots-Tag: noindex, nofollow (never 301)', async () => {
    assert.equal(NON_INDEXABLE_PAGES.length, 19);
    for (const filename of NON_INDEXABLE_PAGES) {
      const route = `/${filename.replace(/\.html$/i, '')}`;
      const res = await httpRequest(srv.baseUrl, route, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotDesktop }
      });
      assert.equal(res.status, 200, route);
      assert.match(res.xRobotsTag, /noindex,\s*nofollow/i, route);
    }
  });

  // ==========================================================================
  // F8 Boundaries (5 tests)
  // ==========================================================================

  it('F8.B1: fiveGramJaccard and computeGroupJaccardStats unit edge cases (<5w=0, identical=1, disjoint=0, no NaN)', () => {
    assert.equal(fiveGramJaccard('one two three four', 'one two three four'), 0);
    assert.equal(fiveGramJaccard('alpha beta gamma delta epsilon', 'alpha beta gamma delta epsilon'), 1);
    assert.equal(fiveGramJaccard('alpha beta gamma delta epsilon', 'one two three four five'), 0);
    const single = computeGroupJaccardStats([{ label: 'a', text: 'alpha beta gamma delta epsilon' }]);
    assert.equal(single.avg, 0);
    assert.equal(single.max, 0);
    assert.equal(Number.isNaN(single.avg), false);
  });

  it('F8.B2: Surviving /guides/* 5-gram Jaccard <= 22% avg and <= 35% max', () => {
    const items = indexableRecords
      .filter((r) => r.rel.startsWith('guides/') && r.rel !== 'guides/index.html')
      .map((r) => ({ label: r.rel, text: extractMainText(r.html) }));
    const stats = computeGroupJaccardStats(items);
    assert.ok(stats.avg <= 0.22);
    assert.ok(stats.max <= 0.35);
  });

  it('F8.B3: Surviving /solutions/* 5-gram Jaccard <= 22% avg and <= 35% max', () => {
    const items = indexableRecords
      .filter((r) => r.rel.startsWith('solutions/') && r.rel !== 'solutions/index.html')
      .map((r) => ({ label: r.rel, text: extractMainText(r.html) }));
    const stats = computeGroupJaccardStats(items);
    assert.ok(stats.avg <= 0.22);
    assert.ok(stats.max <= 0.35);
  });

  it('F8.B4: Surviving /vs/* 5-gram Jaccard <= 20% avg and <= 32% max', () => {
    const items = indexableRecords
      .filter((r) => r.rel.startsWith('vs/') && r.rel !== 'vs/index.html')
      .map((r) => ({ label: r.rel, text: extractMainText(r.html) }));
    const stats = computeGroupJaccardStats(items);
    assert.ok(stats.avg <= 0.20);
    assert.ok(stats.max <= 0.32);
  });

  it('F8.B5: 0 truncated Summary Answers and <= 14 KB Brotli / <= 65 KB raw HTML across indexable PSEO pages', () => {
    const pseo = indexableRecords.filter(
      (r) => /^(?:guides|solutions|vs|setup)\//.test(r.rel) && !r.rel.endsWith('/index.html')
    );
    for (const rec of pseo) {
      assert.doesNotMatch(rec.html, /auto-rejects\s+c\b/i, rec.rel);
      const raw = Buffer.byteLength(rec.html, 'utf8');
      const br = zlib.brotliCompressSync(Buffer.from(rec.html, 'utf8')).length;
      assert.ok(raw <= 65 * 1024, `${rec.rel} raw ${raw}`);
      assert.ok(br <= 14 * 1024, `${rec.rel} br ${br}`);
    }
  });

  // ==========================================================================
  // F9 Boundaries (5 tests)
  // ==========================================================================

  it('F9.B1: sitemap-sites.xml is retired (absent from sitemap-index.xml & robots.txt; absent or 0-URL on disk)', () => {
    const sitesPath = path.join(WEBSITE_DIR, 'sitemap-sites.xml');
    if (fs.existsSync(sitesPath)) {
      const parsed = parseSitemapXml(sitesPath);
      assert.equal(parsed.locs.length, 0);
    }
    const idx = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap-index.xml'));
    assert.equal(idx.sitemaps.some((s) => s.loc.includes('sitemap-sites.xml')), false);
    const robots = fs.readFileSync(path.join(WEBSITE_DIR, 'robots.txt'), 'utf8');
    assert.doesNotMatch(robots, /sitemap-sites\.xml/i);
  });

  it('F9.B2: sitemap-index.xml <lastmod> > 2026-11-17 and references only canonical sitemaps', () => {
    const idx = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap-index.xml'));
    assert.ok(idx.sitemaps.length >= 1);
    for (const sm of idx.sitemaps) {
      assert.ok(sm.loc.startsWith('https://sweeprdeepblock.com/'));
      assert.ok(sm.lastmod > '2026-11-17', `${sm.loc} lastmod ${sm.lastmod}`);
    }
  });

  it('F9.B3: parseRobotsTxtContent unit boundaries (* wildcard, $ anchor, Allow tie-break, case-variant UA merging)', () => {
    const sample = `
User-agent: GPTBot
Disallow: /private/
Allow: /private/public-doc

User-agent: gptbot
Disallow: /secret$

User-agent: *
Disallow: /download/*.apk
`;
    const parsed = parseRobotsTxtContent(sample);
    assert.equal(isPathDisallowedForUa(parsed, 'GPTBot/1.2', '/private/x'), true);
    assert.equal(isPathDisallowedForUa(parsed, 'GPTBot/1.2', '/private/public-doc'), false);
    assert.equal(isPathDisallowedForUa(parsed, 'GPTBot/1.2', '/secret'), true);
    assert.equal(isPathDisallowedForUa(parsed, 'GPTBot/1.2', '/secret-open'), false);
    assert.equal(isPathDisallowedForUa(parsed, 'OtherBot', '/download/app.apk'), true);

    const tie = parseRobotsTxtContent(`User-agent: *\nDisallow: /x\nAllow: /x\n`);
    assert.equal(isPathDisallowedForUa(tie, '*', '/x'), false);
  });

  it('F9.B4: 0 noindex URLs appear in sitemap.xml', () => {
    const sm = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap.xml'));
    const noindexSet = new Set(allRecords.filter((r) => !r.indexable).map((r) => r.urlPath));
    for (const loc of sm.locs) {
      const p = new URL(loc).pathname || '/';
      assert.equal(noindexSet.has(p), false, `Noindex URL ${p} present in sitemap.xml`);
    }
  });

  it('F9.B5: sitemap-consolidations.xml fs.existsSync guard, 0 overlap with sitemap.xml, and retirement gating', () => {
    const sm = parseSitemapXml(path.join(WEBSITE_DIR, 'sitemap.xml'));
    const mainSet = new Set(sm.locs);
    const consolPath = path.join(WEBSITE_DIR, 'sitemap-consolidations.xml');
    if (fs.existsSync(consolPath)) {
      const consol = parseSitemapXml(consolPath);
      assert.equal(consol.locs.length, 0);
      for (const loc of consol.locs) {
        assert.equal(mainSet.has(loc), false);
      }
    }
    const consolScript = fs.readFileSync(path.join(SCRIPTS_DIR, 'consolidate-and-optimize-gsc.mjs'), 'utf8');
    assert.match(consolScript, /2026-12-16/);
  });

  // ==========================================================================
  // F10 Boundaries (5 tests)
  // ==========================================================================

  it('F10.B1: validateDisavowFile rejects UTF-8 BOM, invalid UTF-8, CRLF, trailing space, wildcards, http://, and uppercase domain:', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-disavow-unit-'));
    try {
      const cases = [
        ['bom.txt', Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from('domain:spam.com\n', 'utf8')])],
        ['bad-utf8.txt', Buffer.from([0xff, 0xfe, 0x64])],
        ['crlf.txt', Buffer.from('domain:spam.com\r\n', 'utf8')],
        ['space.txt', Buffer.from('domain:spam.com \n', 'utf8')],
        ['wildcard.txt', Buffer.from('domain:*.spam.com\n', 'utf8')],
        ['protocol.txt', Buffer.from('domain:https://spam.com\n', 'utf8')],
        ['upper.txt', Buffer.from('domain:Spam.com\n', 'utf8')]
      ];
      for (const [name, buf] of cases) {
        const fp = path.join(tmpDir, name);
        fs.writeFileSync(fp, buf);
        const res = validateDisavowFile(fp);
        assert.equal(res.valid, false, `Expected ${name} to fail validation`);
      }
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('F10.B2: validateDisavowFile accepts valid punycode domain: and full https:// URLs', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-disavow-unit-'));
    try {
      const fp = path.join(tmpDir, 'valid.txt');
      fs.writeFileSync(
        fp,
        '# comment\ndomain:sub.xn--bcher-kva.example\nhttps://evil.org/p?x=1\n',
        'utf8'
      );
      const res = validateDisavowFile(fp);
      assert.equal(res.valid, true, res.errors.join('; '));
      assert.deepEqual(res.domains, ['sub.xn--bcher-kva.example']);
      assert.deepEqual(res.urls, ['https://evil.org/p?x=1']);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('F10.B3: dist/disavow-sweeprdeepblock.txt has 0 duplicate domains', () => {
    const res = validateDisavowFile(path.join(DIST_DIR, 'disavow-sweeprdeepblock.txt'));
    assert.equal(res.valid, true);
    assert.equal(new Set(res.domains).size, res.domains.length);
  });

  it('F10.B4: dist/disavow-sweeprdeepblock.txt has 0 protocol or wildcard tokens inside directives', () => {
    const res = validateDisavowFile(path.join(DIST_DIR, 'disavow-sweeprdeepblock.txt'));
    assert.equal(res.valid, true);
    for (const d of res.directives) {
      assert.doesNotMatch(d, /\*|https?:\/\//i);
    }
  });

  it('F10.B5: disavow file is not served via /disavow-sweeprdeepblock.txt or /dist/disavow-sweeprdeepblock.txt (404)', async () => {
    for (const p of ['/disavow-sweeprdeepblock.txt', '/dist/disavow-sweeprdeepblock.txt']) {
      const res = await httpRequest(srv.baseUrl, p);
      assert.equal(res.status, 404, p);
    }
  });

  // ==========================================================================
  // F11 Boundaries (5 tests)
  // ==========================================================================

  it(
    'F11.B1: Sandbox gsc-consolidation-redirect-guard.mjs (blockFetch) exits 0 with healthy report & 0 repo data/ mutations',
    { timeout: 600000 },
    async () => {
      const repoHealthBefore = fs.existsSync(path.join(REPO_ROOT, 'data', 'gsc-consolidation-health.json'))
        ? fs.readFileSync(path.join(REPO_ROOT, 'data', 'gsc-consolidation-health.json'), 'utf8')
        : null;

      const sb = await createSandboxWorkspaceAsync();
      try {
        const res = await runScriptInSandbox(
          sb.rootDir,
          'scripts/gsc-consolidation-redirect-guard.mjs',
          [],
          { blockFetch: true, timeoutMs: 240000 }
        );
        assert.equal(res.exitCode, 0, `${res.stdout}\n${res.stderr}`);
        assert.deepEqual(res.blockedFetchUrls, []);
        assert.equal(res.secretLeakDetected, false);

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

      if (repoHealthBefore !== null) {
        const repoHealthAfter = fs.readFileSync(
          path.join(REPO_ROOT, 'data', 'gsc-consolidation-health.json'),
          'utf8'
        );
        assert.equal(repoHealthAfter, repoHealthBefore);
      }
    }
  );

  it(
    'F11.B2: runScriptInSandbox with blockFetch catches fetch(string), fetch(Request), and fetch(URL)',
    { timeout: 180000 },
    async () => {
      const sb = await createSandboxWorkspaceAsync();
      try {
        const probeRel = 'scripts/.e2e-fetch-probe.mjs';
        fs.writeFileSync(
          path.join(sb.rootDir, probeRel),
          `for (const target of [
            'https://api.dataforseo.com/v3/test',
            new Request('https://example.org/req'),
            new URL('https://example.net/url')
          ]) {
            try { await fetch(target); } catch {}
          }`,
          'utf8'
        );
        const res = await runScriptInSandbox(sb.rootDir, probeRel, [], {
          blockFetch: true,
          timeoutMs: 60000
        });
        assert.equal(res.exitCode, 0);
        assert.deepEqual(res.blockedFetchUrls, [
          'https://api.dataforseo.com/v3/test',
          'https://example.org/req',
          'https://example.net/url'
        ]);
      } finally {
        await sb.cleanup();
      }
    }
  );

  it('F11.B3: detectSecretLeaks catches all 6 SECRET_LEAK_PATTERNS and returns empty on clean output', () => {
    const samples = [
      'AIzaSyD1234567890abcdefghijklmnopqrstuvwx',
      'ya29.a0AfH6SMFakeTokenExample12345',
      '-----BEGIN PRIVATE KEY-----',
      'bot@my-project-123.iam.gserviceaccount.com',
      'sk_test_51ExampleKeyValue1234567890',
      'whsec_ExampleWebhookSecret1234567890'
    ];
    for (const sample of samples) {
      const leaks = detectSecretLeaks(sample);
      assert.equal(leaks.length, 1, `Expected leak detection for ${sample.slice(0, 12)}`);
    }
    assert.deepEqual(detectSecretLeaks('Normal SEO audit output with 99 canonical URLs'), []);
  });

  it('F11.B4: runScriptInSandbox rejects ../escape.mjs path traversal', async () => {
    const sb = await createSandboxWorkspaceAsync();
    try {
      await assert.rejects(
        () => runScriptInSandbox(sb.rootDir, '../escape.mjs'),
        /escapes sandbox root/i
      );
    } finally {
      await sb.cleanup();
    }
  });

  it('F11.B5: Isolated server with scrubbed secrets blocks admin endpoints even with spoofed keys', async () => {
    const statsRes = await httpRequest(srv.baseUrl, '/api/admin/stats', {
      headers: { 'x-admin-key': 'test', 'x-sweepr-api-key': 'test' }
    });
    assert.ok([401, 403, 404].includes(statsRes.status), `Unexpected status ${statsRes.status}`);
    assert.deepEqual(detectSecretLeaks(statsRes.bodyText), []);

    const crmRes = await httpRequest(srv.baseUrl, '/api/crm/deepblock/blocked-sites', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-sweepr-api-key': 'test',
        Origin: srv.baseUrl
      },
      body: JSON.stringify({ domain: 'example.com' })
    });
    assert.ok([401, 403, 503].includes(crmRes.status), `Expected 401/403/503, got ${crmRes.status}`);
  });

  it('F11.B6: runScriptInSandbox prevents opts.envOverrides from overriding forced isolation env keys', async () => {
    const sb = await createSandboxWorkspaceAsync();
    try {
      const probeRel = 'scripts/.e2e-env-isolation-probe.mjs';
      fs.writeFileSync(
        path.join(sb.rootDir, probeRel),
        `console.log(JSON.stringify({
          NODE_ENV: process.env.NODE_ENV,
          DATA_DIR: process.env.DATA_DIR,
          DISABLE_CMO_SCHEDULER: process.env.DISABLE_CMO_SCHEDULER,
          SWEEPR_CRM_URL: process.env.SWEEPR_CRM_URL
        }));`,
        'utf8'
      );
      const res = await runScriptInSandbox(sb.rootDir, probeRel, [], {
        timeoutMs: 60000,
        envOverrides: {
          NODE_ENV: 'production',
          DATA_DIR: 'C:\\hijacked_data_dir',
          DISABLE_CMO_SCHEDULER: 'false',
          SWEEPR_CRM_URL: 'https://evil.example.invalid'
        }
      });
      assert.equal(res.exitCode, 0, res.stderr);
      const parsed = JSON.parse(res.stdout.trim().split('\n').pop());
      assert.equal(parsed.NODE_ENV, 'test');
      assert.equal(path.resolve(parsed.DATA_DIR), path.resolve(sb.rootDir, 'data'));
      assert.equal(parsed.DISABLE_CMO_SCHEDULER, 'true');
      assert.equal(parsed.SWEEPR_CRM_URL, 'http://127.0.0.1:1');
    } finally {
      await sb.cleanup();
    }
  });
});
