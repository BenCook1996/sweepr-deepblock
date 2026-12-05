import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { describe, it, before, after } from 'node:test';
import {
  WEBSITE_DIR,
  CANONICAL_ORIGIN,
  BOT_USER_AGENTS,
  HUMAN_USER_AGENTS,
  startIsolatedServer,
  stopIsolatedServer,
  httpRequest,
  listWebsiteHtmlFiles,
  isIndexableHtml,
  relPathToUrlPath,
  extractMainText,
  countWords,
  extractHreflangs,
  extractStylesheets,
  extractScripts,
  extractLinks,
  extractJsonLd
} from './lib/harness.mjs';

function isPkZipBuffer(buf) {
  return Boolean(buf && buf.length >= 2 && buf[0] === 0x50 && buf[1] === 0x4b);
}

function assertVaryHasUserAgent(varyHeader, context) {
  assert.match(
    String(varyHeader || ''),
    /\buser-agent\b/i,
    `${context}: expected Vary header to include User-Agent, got "${varyHeader}"`
  );
}

function stripHonestDisclaimers(html) {
  return String(html || '')
    .replace(/not\s+shipped[^.<]*[.<]/gi, '')
    .replace(/coming\s+soon[^.<]*[.<]/gi, '')
    .replace(/discontinued[^.<]*[.<]/gi, '')
    .replace(/does\s+not\s+(?:include|ship|offer)[^.<]*[.<]/gi, '');
}

function hasEagerGtagScript(html) {
  const scripts = extractScripts(html);
  return scripts.some(
    (s) => s.src && /googletagmanager\.com\/gtag\/js/i.test(s.src)
  );
}

describe('Tier 1 — /download, Bot Guard & Core/EU Page Expansion (F1, F2, F6)', () => {
  let srv;

  before(async () => {
    srv = await startIsolatedServer();
  });

  after(async () => {
    await stopIsolatedServer(srv);
  });

  // ==========================================================================
  // F1: /download Default HTML & Bot UA Guard (5 tests)
  // ==========================================================================

  it('F1.1: GET /download with Smartphone Googlebot returns 200 text/html + Vary: User-Agent (never APK)', async () => {
    const res = await httpRequest(srv.baseUrl, '/download', {
      headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
    });
    assert.equal(res.status, 200);
    assert.match(res.contentType, /^text\/html\b/i);
    assertVaryHasUserAgent(res.vary, 'F1.1 googlebotSmartphone');
    assert.equal(isPkZipBuffer(res.bodyBuffer), false, 'Must not serve APK ZIP binary to Smartphone Googlebot');
    assert.match(res.bodyText, /<html\b/i);
  });

  it('F1.2: GET /download with Desktop Googlebot, Bingbot, Applebot, and GPTBot returns 200 text/html + Vary: User-Agent', async () => {
    for (const [name, ua] of [
      ['googlebotDesktop', BOT_USER_AGENTS.googlebotDesktop],
      ['bingbot', BOT_USER_AGENTS.bingbot],
      ['applebot', BOT_USER_AGENTS.applebot],
      ['gptbot', BOT_USER_AGENTS.gptbot]
    ]) {
      const res = await httpRequest(srv.baseUrl, '/download', {
        headers: { 'User-Agent': ua }
      });
      assert.equal(res.status, 200, `${name} status`);
      assert.match(res.contentType, /^text\/html\b/i, `${name} content-type`);
      assertVaryHasUserAgent(res.vary, `F1.2 ${name}`);
      assert.equal(isPkZipBuffer(res.bodyBuffer), false, `${name} must receive HTML, not PK binary`);
    }
  });

  it('F1.3: GET /download with human mobile/desktop UAs returns 200 text/html + Vary: User-Agent', async () => {
    for (const [name, ua] of [
      ['androidChrome', HUMAN_USER_AGENTS.androidChrome],
      ['iosSafari', HUMAN_USER_AGENTS.iosSafari],
      ['desktopChrome', HUMAN_USER_AGENTS.desktopChrome]
    ]) {
      const res = await httpRequest(srv.baseUrl, '/download', {
        headers: { 'User-Agent': ua }
      });
      assert.equal(res.status, 200, `${name} status`);
      assert.match(res.contentType, /^text\/html\b/i, `${name} content-type`);
      assertVaryHasUserAgent(res.vary, `F1.3 ${name}`);
      assert.equal(isPkZipBuffer(res.bodyBuffer), false, `${name} unparameterized /download must be HTML`);
    }
  });

  it('F1.4: HEAD /download matches GET status 200, text/html, Vary: User-Agent, and empty body', async () => {
    for (const [name, ua] of [
      ['googlebotSmartphone', BOT_USER_AGENTS.googlebotSmartphone],
      ['androidChrome', HUMAN_USER_AGENTS.androidChrome]
    ]) {
      const res = await httpRequest(srv.baseUrl, '/download', {
        method: 'HEAD',
        headers: { 'User-Agent': ua }
      });
      assert.equal(res.status, 200, `HEAD ${name} status`);
      assert.match(res.contentType, /^text\/html\b/i, `HEAD ${name} content-type`);
      assertVaryHasUserAgent(res.vary, `F1.4 HEAD ${name}`);
      assert.equal(res.bodyBuffer.length, 0, `HEAD ${name} body must be empty`);
    }
  });

  it('F1.5: GET /download?install=1 and ?direct=1 with Googlebot UAs return 200 text/html + Vary: User-Agent (!BOT_UA_RE guard)', async () => {
    for (const query of ['/download?install=1', '/download?direct=1']) {
      for (const [name, ua] of [
        ['googlebotSmartphone', BOT_USER_AGENTS.googlebotSmartphone],
        ['googlebotDesktop', BOT_USER_AGENTS.googlebotDesktop]
      ]) {
        const res = await httpRequest(srv.baseUrl, query, {
          headers: { 'User-Agent': ua }
        });
        assert.equal(res.status, 200, `${query} ${name} status`);
        assert.match(res.contentType, /^text\/html\b/i, `${query} ${name} content-type`);
        assertVaryHasUserAgent(res.vary, `F1.5 ${query} ${name}`);
        assert.equal(isPkZipBuffer(res.bodyBuffer), false, `${query} ${name} must not serve binary`);
      }
    }
  });

  // ==========================================================================
  // F2: Explicit Binary Params, Store 302s, CSS & /download?install=1 Links (5 tests)
  // ==========================================================================

  it('F2.1: GET /download?platform=apk serves .apk for non-bot UAs; ?platform=android serves the download page', async () => {
    const pageRes = await httpRequest(srv.baseUrl, '/download?platform=android', {
      headers: { 'User-Agent': HUMAN_USER_AGENTS.androidChrome }
    });
    assert.equal(pageRes.status, 200, '/download?platform=android (androidChrome) status');
    assert.match(pageRes.contentType, /^text\/html\b/i, '/download?platform=android must be the download page');
    assert.equal(isPkZipBuffer(pageRes.bodyBuffer), false, '/download?platform=android must not return the .apk');

    for (const [query, uaName, ua] of [
      ['/download?platform=apk', 'androidChrome', HUMAN_USER_AGENTS.androidChrome],
      ['/download?platform=apk', 'desktopChrome', HUMAN_USER_AGENTS.desktopChrome]
    ]) {
      const res = await httpRequest(srv.baseUrl, query, {
        headers: { 'User-Agent': ua }
      });
      assert.equal(res.status, 200, `${query} (${uaName}) status`);
      assert.match(
        res.contentType,
        /application\/vnd\.android\.package-archive/i,
        `${query} content-type`
      );
      assert.match(
        res.headers['content-disposition'] || '',
        /SWEEPRDeepblock\.apk/i,
        `${query} Content-Disposition`
      );
      assert.match(res.xRobotsTag, /noindex,\s*nofollow/i, `${query} X-Robots-Tag`);
      assertVaryHasUserAgent(res.vary, `F2.1 ${query}`);
      assert.equal(isPkZipBuffer(res.bodyBuffer), true, `${query} must return PK ZIP/APK payload`);
    }
  });

  it('F2.2: Bot UAs on ?platform=android&direct=1 and ?direct=1 get HTML, while human androidChrome ?direct=1 gets APK', async () => {
    for (const query of ['/download?platform=android&direct=1', '/download?direct=1']) {
      const botRes = await httpRequest(srv.baseUrl, query, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
      });
      assert.equal(botRes.status, 200);
      assert.match(botRes.contentType, /^text\/html\b/i);
      assertVaryHasUserAgent(botRes.vary, `F2.2 bot ${query}`);
      assert.equal(isPkZipBuffer(botRes.bodyBuffer), false);
    }

    const humanRes = await httpRequest(srv.baseUrl, '/download?direct=1', {
      headers: { 'User-Agent': HUMAN_USER_AGENTS.androidChrome }
    });
    assert.equal(humanRes.status, 200);
    assert.match(humanRes.contentType, /application\/vnd\.android\.package-archive/i);
    assert.equal(isPkZipBuffer(humanRes.bodyBuffer), true);
  });

  it('F2.3: GET /download?platform=ios returns 200 text/html (Safari iOS page, never APK)', async () => {
    for (const [name, ua] of [
      ['iosSafari', HUMAN_USER_AGENTS.iosSafari],
      ['desktopChrome', HUMAN_USER_AGENTS.desktopChrome]
    ]) {
      const res = await httpRequest(srv.baseUrl, '/download?platform=ios', {
        headers: { 'User-Agent': ua }
      });
      assert.equal(res.status, 200, `F2.3 ${name}`);
      assert.match(res.contentType, /^text\/html\b/i, `F2.3 ${name} content-type`);
      assert.equal(isPkZipBuffer(res.bodyBuffer), false, `F2.3 ${name} must not return APK`);
      assert.match(res.bodyText, /Safari\s+Web\s+Extension/i, `F2.3 ${name} must describe Safari Web Extension`);
    }
  });

  it('F2.4: GET /download?install=1 returns 302 + Vary: User-Agent for non-Edge Chrome & Firefox, and 200 HTML for Edge', async () => {
    const chromeRes = await httpRequest(srv.baseUrl, '/download?install=1', {
      headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopChrome }
    });
    assert.equal(chromeRes.status, 302);
    assert.match(chromeRes.location, /chromewebstore\.google\.com/i);
    assertVaryHasUserAgent(chromeRes.vary, 'F2.4 desktopChrome');

    const ffRes = await httpRequest(srv.baseUrl, '/download?install=1', {
      headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopFirefox }
    });
    assert.equal(ffRes.status, 302);
    assert.match(ffRes.location, /addons\.mozilla\.org/i);
    assertVaryHasUserAgent(ffRes.vary, 'F2.4 desktopFirefox');

    // server.js:7185 explicitly excludes Edg/ from isDesktopChromium -> serves download.html 200
    const edgeRes = await httpRequest(srv.baseUrl, '/download?install=1', {
      headers: { 'User-Agent': HUMAN_USER_AGENTS.desktopEdge }
    });
    assert.equal(edgeRes.status, 200);
    assert.match(edgeRes.contentType, /^text\/html\b/i);
    assertVaryHasUserAgent(edgeRes.vary, 'F2.4 desktopEdge');
  });

  it('F2.5: download.html links /sweepr-tailwind.min.css (200 text/css) and indexable /download?install=1 pages + nav.js are valid', async () => {
    const downloadHtml = fs.readFileSync(path.join(WEBSITE_DIR, 'download.html'), 'utf8');
    const sheets = extractStylesheets(downloadHtml);
    assert.ok(
      sheets.some((href) => href.includes('/sweepr-tailwind.min.css')),
      'download.html must reference /sweepr-tailwind.min.css'
    );

    const cssRes = await httpRequest(srv.baseUrl, '/sweepr-tailwind.min.css');
    assert.equal(cssRes.status, 200);
    assert.match(cssRes.contentType, /^text\/css\b/i);
    assert.ok(cssRes.bodyBuffer.length > 5000, 'sweepr-tailwind.min.css should be non-trivial');

    const expectedPages = [
      'index.html',
      'pricing.html',
      'support.html',
      'benchmarks.html',
      'tools/test-lab.html',
      'privacy.html',
      'refund.html',
      'terms.html',
      'vs/total-adblock.html'
    ];
    for (const rel of expectedPages) {
      const html = fs.readFileSync(path.join(WEBSITE_DIR, rel), 'utf8');
      assert.equal(isIndexableHtml(html, rel), true, `${rel} must be indexable`);
      const links = extractLinks(html);
      assert.ok(
        links.some((l) => l.href === '/download?install=1'),
        `${rel} must retain a /download?install=1 CTA link`
      );
      const route = relPathToUrlPath(rel);
      const pageRes = await httpRequest(srv.baseUrl, route, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotSmartphone }
      });
      assert.equal(pageRes.status, 200, `${route} must return 200`);
    }

    const navJs = fs.readFileSync(path.join(WEBSITE_DIR, 'nav.js'), 'utf8');
    assert.match(navJs, /\bisBot\b/, 'nav.js must define isBot');
    assert.match(navJs, /!isBot[\s\S]*\/download\?install=1/, 'nav.js must guard /download?install=1 rewriting with !isBot');
  });

  // ==========================================================================
  // F6: Thin Core & EU Landing Page Expansion (5 tests)
  // ==========================================================================

  it('F6.1: /pricing >= 500w, static Tailwind CSS, no eager gtag, and valid SoftwareApplication + AggregateOffer JSON-LD', async () => {
    const res = await httpRequest(srv.baseUrl, '/pricing', {
      headers: { 'User-Agent': BOT_USER_AGENTS.googlebotDesktop }
    });
    assert.equal(res.status, 200);
    const words = countWords(extractMainText(res.bodyText));
    assert.ok(words >= 500, `/pricing main word count expected >= 500, got ${words}`);

    const sheets = extractStylesheets(res.bodyText);
    assert.ok(sheets.some((s) => s.includes('/sweepr-tailwind.min.css')));
    assert.doesNotMatch(res.bodyText, /cdn\.tailwindcss\.com/i);
    assert.equal(hasEagerGtagScript(res.bodyText), false, '/pricing must not load eager googletagmanager.com/gtag/js');

    const jsonLdBlocks = extractJsonLd(res.bodyText);
    const nodes = jsonLdBlocks.flatMap((b) => (Array.isArray(b) ? b : b['@graph'] || [b]));
    const softwareApp = nodes.find((n) => n['@type'] === 'SoftwareApplication');
    assert.ok(softwareApp, '/pricing must include SoftwareApplication JSON-LD');
    assert.equal(softwareApp.softwareVersion, '1.4.1');
    assert.equal(softwareApp.publisher?.['@type'], 'Person');
    assert.equal(softwareApp.publisher?.name, 'Benjamin Cook');
    assert.equal(softwareApp.offers?.['@type'], 'AggregateOffer');
    assert.equal(softwareApp.offers?.priceCurrency, 'GBP');
    assert.equal(String(softwareApp.offers?.lowPrice), '1.99');
    assert.equal(String(softwareApp.offers?.highPrice), '89.99');
    assert.equal(String(softwareApp.offers?.offerCount), '4');
    assert.doesNotMatch(res.bodyText, /SWEEPR\s+Global\s+Limited/i);
  });

  it('F6.2: /support >= 420w, static CSS, no eager gtag, and 3rd glass-card (Reinstall SWEEPR Deepblock) links /download with v1.4.1', async () => {
    const res = await httpRequest(srv.baseUrl, '/support', {
      headers: { 'User-Agent': BOT_USER_AGENTS.googlebotDesktop }
    });
    assert.equal(res.status, 200);
    const words = countWords(extractMainText(res.bodyText));
    assert.ok(words >= 420, `/support main word count expected >= 420, got ${words}`);

    const sheets = extractStylesheets(res.bodyText);
    assert.ok(sheets.some((s) => s.includes('/sweepr-tailwind.min.css')));
    assert.equal(hasEagerGtagScript(res.bodyText), false, '/support must not load eager googletagmanager.com/gtag/js');

    // Tightly scope ONLY to the 3rd glass-card containing "Reinstall SWEEPR Deepblock"
    const cardMatch = res.bodyText.match(
      /<div\b[^>]*class=["'][^"']*\bglass-card\b[^"']*["'][^>]*>(?:(?!<div\b[^>]*class=["'][^"']*\bglass-card\b)[\s\S])*?Reinstall SWEEPR Deepblock(?:(?!<div\b[^>]*class=["'][^"']*\bglass-card\b)[\s\S])*?<a\b[^>]*href=["']\/download["'][^>]*>[\s\S]*?<\/a>\s*<\/div>/i
    );
    assert.ok(cardMatch, 'Must locate the 3rd glass-card containing "Reinstall SWEEPR Deepblock"');
    const downloadCard = cardMatch[0];

    assert.match(downloadCard, /Reinstall SWEEPR Deepblock/i);
    assert.match(downloadCard, /\bv1\.4\.1\b/i, 'Reinstall card must cite v1.4.1');
    assert.doesNotMatch(downloadCard, /Activation\s*&\amp;\s*Portal\s*Login|Cancel\s+or\s+Manage\s+Billing/i);
    assert.doesNotMatch(res.bodyText, /SWEEPR\s+Global\s+Limited/i);

    const cardLinks = extractLinks(downloadCard);
    assert.ok(cardLinks.some((l) => l.href === '/download'), 'Reinstall card must link href="/download"');
    for (const link of cardLinks) {
      assert.doesNotMatch(
        link.href,
        /^\/(?:site|tools|test-lab)(?:\/|$|\?)/i,
        `Reinstall card must not contain stray link "${link.href}"`
      );
    }
  });

  it('F6.3: /download >= 450w, static CSS, no Tailwind CDN, no unverified 1280/428 rating stubs', async () => {
    const res = await httpRequest(srv.baseUrl, '/download', {
      headers: { 'User-Agent': BOT_USER_AGENTS.googlebotDesktop }
    });
    assert.equal(res.status, 200);
    const words = countWords(extractMainText(res.bodyText));
    assert.ok(words >= 450, `/download main word count expected >= 450, got ${words}`);

    const sheets = extractStylesheets(res.bodyText);
    assert.ok(sheets.some((s) => s.includes('/sweepr-tailwind.min.css')));
    assert.doesNotMatch(res.bodyText, /cdn\.tailwindcss\.com/i);
    assert.doesNotMatch(res.bodyText, /"ratingCount"\s*:\s*"?(?:1280|428)"?/i);
    assert.doesNotMatch(res.bodyText, /\b1,?280\s+reviews\b/i);
  });

  it('F6.4: /de, /fr, /es each >= 350w, cite v1.4.1 & 36,019 static rules, static CSS, deferred /metrics/js, zero unshipped claims', async () => {
    for (const route of ['/de', '/fr', '/es']) {
      const res = await httpRequest(srv.baseUrl, route, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotDesktop }
      });
      assert.equal(res.status, 200, `${route} status`);
      const words = countWords(extractMainText(res.bodyText));
      assert.ok(words >= 350, `${route} main word count expected >= 350, got ${words}`);
      assert.match(res.bodyText, /\bv?1\.4\.1\b/i, `${route} must cite version 1.4.1`);
      assert.match(res.bodyText, /\b36(?:[.,\u00a0\u202f ]?)019\b/, `${route} must cite 36,019 static rules`);

      const sheets = extractStylesheets(res.bodyText);
      assert.ok(sheets.some((s) => s.includes('/sweepr-tailwind.min.css')), `${route} static CSS`);
      assert.doesNotMatch(res.bodyText, /cdn\.tailwindcss\.com/i, `${route} no Tailwind CDN`);
      assert.equal(hasEagerGtagScript(res.bodyText), false, `${route} no eager gtag.js`);
      assert.match(res.bodyText, /\/metrics\/js\?id=G-/i, `${route} deferred /metrics/js`);

      const stripped = stripHonestDisclaimers(res.bodyText);
      assert.doesNotMatch(
        stripped,
        /\b(?:Fake\s+Online\s+Shop|AI\s+Slop\s+(?:Search\s+)?(?:Cleanser|Filter|Purifier)|Recipe[^<]{0,40}Clutter\s+Stripper|DoH\s+DNS\s+proxy)\b/i,
        `${route} must not claim unshipped features`
      );
      assert.doesNotMatch(res.bodyText, /\bv?1\.2\.\d+\b/i, `${route} must not cite stale v1.2.x`);
      assert.doesNotMatch(res.bodyText, /\b(?:1\.3\.1|283)\b/, `${route} must not cite stale v1.3.1/283`);
      assert.doesNotMatch(res.bodyText, /SWEEPR\s+Global\s+Limited/i, `${route} must not cite SWEEPR Global Limited`);
    }
  });

  it('F6.5: /, /de, /fr, /es declare all 5 reciprocal hreflang alternates pointing to canonical URLs', async () => {
    const expectedAlternates = new Map([
      ['en', `${CANONICAL_ORIGIN}/`],
      ['de', `${CANONICAL_ORIGIN}/de`],
      ['fr', `${CANONICAL_ORIGIN}/fr`],
      ['es', `${CANONICAL_ORIGIN}/es`],
      ['x-default', `${CANONICAL_ORIGIN}/`]
    ]);

    for (const route of ['/', '/de', '/fr', '/es']) {
      const res = await httpRequest(srv.baseUrl, route, {
        headers: { 'User-Agent': BOT_USER_AGENTS.googlebotDesktop }
      });
      assert.equal(res.status, 200, `${route} status`);
      const hreflangs = extractHreflangs(res.bodyText);
      const map = new Map(hreflangs.map((h) => [h.hreflang.toLowerCase(), h.href]));
      for (const [lang, expectedHref] of expectedAlternates.entries()) {
        assert.equal(
          map.get(lang),
          expectedHref,
          `${route} hreflang="${lang}" expected "${expectedHref}", got "${map.get(lang)}"`
        );
      }
    }
  });
});
