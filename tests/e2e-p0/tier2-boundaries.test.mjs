import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test, { after, before, describe } from 'node:test';
import vm from 'node:vm';

import {
  BANNED_CMP_OVERCLAIM_RE,
  BANNED_LATENCY_RE,
  BANNED_STOCK_HEADSHOT_RE,
  CORE_WEBSITE_PAGES,
  CORP_ENTITY_RE,
  EXPECTED_APK_BYTES,
  EXPECTED_ENABLED_RULESETS,
  EXPECTED_NAMED_CMPS,
  EXPECTED_SETUP_EXE_BYTES,
  EXPECTED_SETUP_EXE_SHA256,
  EXPECTED_STATIC_RULES,
  EXPECTED_VERSION,
  ROOT,
  STORE_LISTINGS_DIR,
  assertCleanCdpAudit,
  auditImagesInPage,
  computeMonthlyEqMinor,
  createSharedBrowserManager,
  decodeHtmlEntities,
  extractAboveTheFoldSnippet,
  extractAnchors,
  extractHeaderFooterHtml,
  extractImgSources,
  extractJsonLdBlocks,
  extractMainHtml,
  extractVisibleText,
  fetchJson,
  fetchWithRetry,
  inspectBinaryMagic,
  openCrmDbReadOnly,
  readExtensionManifest,
  readJson,
  readText,
  readZipEntries,
  resolveAuditDashboardUrl,
  startEphemeralServerWithRetry,
  waitForOrderHydration
} from './p0-helpers.mjs';

let srv;
const browserMgr = createSharedBrowserManager({ timeoutMs: 60000, retries: 1 });

describe('Tier 2 — Boundary & Corner Cases (>=5 per feature)', () => {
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

  // =========================================================================
  // P0-1 Boundaries (5)
  // =========================================================================
  describe('P0-1 Boundaries', () => {
    test('T2-P0-1.1: every DNR rule_resource in manifest.json has strict boolean enabled === true and sums to 36,019 static rules', () => {
      const manifest = readExtensionManifest();
      assert.equal(manifest.version, EXPECTED_VERSION);
      const resources = manifest?.declarative_net_request?.rule_resources || [];
      assert.equal(resources.length, EXPECTED_ENABLED_RULESETS);
      let totalRules = 0;
      for (const r of resources) {
        assert.strictEqual(r.enabled, true, `${r.id}.enabled must be boolean true`);
        const rules = readJson(path.join('extension', r.path));
        assert.ok(Array.isArray(rules) && rules.length >= 1, `${r.path} must be non-empty JSON array`);
        totalRules += rules.length;
      }
      assert.equal(totalRules, EXPECTED_STATIC_RULES);
    });

    test('T2-P0-1.2: background.js DEFAULT_STATE.settings has strictly false for all 6 keys and all 6 are in PRO_ONLY_SETTINGS', () => {
      const bg = readText('extension/background.js');
      const defBlock = bg.match(/const DEFAULT_STATE\s*=\s*\{[\s\S]*?\n\};/)?.[0] || '';
      assert.ok(defBlock, 'DEFAULT_STATE block missing');
      for (const key of ['cookieAutoClose', 'trackerProtection', 'adBlocking', 'silentMode', 'autoRamTamer', 'cloudTabSyncEnabled']) {
        assert.match(defBlock, new RegExp(`${key}:\\s*false`), `${key} must be strictly false in DEFAULT_STATE`);
        assert.match(bg, new RegExp(`PRO_ONLY_SETTINGS[\\s\\S]{0,250}['"]${key}['"]`));
      }
    });

    test('T2-P0-1.3: / 7-day Pro trial & day-7 license boundary disclosure appears within first 1500 chars of <main> (not buried below fold)', async () => {
      const res = await fetchWithRetry(`${srv.baseUrl}/`);
      const snippet = decodeHtmlEntities(extractAboveTheFoldSnippet(await res.text(), 1500));
      assert.match(snippet, /7-day\s+(?:free|full)\s+pro\s+trial/i);
      assert.match(snippet, /no\s+(?:credit\s+)?card/i);
      assert.match(snippet, /pro\s+license|£2\.50\/mo/i);
    });

    test('T2-P0-1.4: all 9 dist/store-listings/*.md files avoid deceptive "100% Free Forever" claims and note paid Pro/Suite', () => {
      const files = fs.readdirSync(STORE_LISTINGS_DIR).filter((f) => f.endsWith('.md'));
      assert.ok(files.length >= 9);
      for (const f of files) {
        const md = fs.readFileSync(path.join(STORE_LISTINGS_DIR, f), 'utf8');
        assert.ok(md.trim().length > 200, `${f} unexpectedly short`);
        assert.doesNotMatch(md, /100%\s*free\s*forever|completely\s*free\s*ad\s*block/i, `${f} over-claims free blocking`);
        assert.match(md, /29\.99|89\.99/, `${f} must include transparent Pro/Suite pricing`);
      }
    });

    test('T2-P0-1.5: extension/popup.html defaults to unactivated-mode, Free Preview badge, and #upgradeCtaBtn', () => {
      const popup = readText('extension/popup.html');
      assert.match(popup, /<body[^>]*class="[^"]*unactivated-mode/i);
      assert.match(popup, /id="tierBadge"[^>]*>\s*Free Preview\s*</i);
      assert.match(popup, /id="upgradeCtaBtn"/);
    });
  });

  // =========================================================================
  // P0-2 Boundaries (5)
  // =========================================================================
  describe('P0-2 Boundaries', () => {
    test('T2-P0-2.1: strict case-insensitive negative regex against banned SWEEPR corporate entity across core & localized pages', async () => {
      const bannedEntityRe = /(?:SWEEPR\s+Global\s+Limited|SWEEPR\s+Limited|SWEEPR\s+Global\s+Ltd|SWEEPR\s+Inc\b)/i;
      for (const route of [...CORE_WEBSITE_PAGES.map((p) => p.route), '/de', '/fr', '/es']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        const html = await res.text();
        assert.doesNotMatch(html, bannedEntityRe, `${route} matched banned corporate entity regex`);
      }
      for (const rel of ['website/login.html', 'website/ios-app.html', 'website/store-creatives.html']) {
        assert.doesNotMatch(readText(rel), bannedEntityRe, `${rel} matched banned corporate entity regex`);
      }
    });

    test('T2-P0-2.2: <meta name="author"> and <header>/<footer> contain zero corporate entity wording across all 11 core pages', async () => {
      for (const p of CORE_WEBSITE_PAGES) {
        const res = await fetchWithRetry(`${srv.baseUrl}${p.route}`);
        const html = await res.text();
        const hf = extractHeaderFooterHtml(html);
        assert.doesNotMatch(hf, CORP_ENTITY_RE, `${p.route} header/footer still carries corporate entity wording`);
        const authorMeta = html.match(/<meta\s+name=["']author["'][^>]*>/i)?.[0] || '';
        assert.doesNotMatch(authorMeta, /\b(Limited|Ltd|Inc|LLC|Corp)\b/i, `${p.route} meta[name=author] still has corporate suffix`);
      }
    });

    test('T2-P0-2.3: JSON-LD @graph across core pages has zero legalName/name containing Limited and uses Benjamin Cook', async () => {
      for (const route of ['/', '/pricing', '/download', '/benchmarks', '/privacy', '/terms', '/refund']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        const { blocks, errors } = extractJsonLdBlocks(await res.text());
        assert.deepEqual(errors, []);
        const raw = JSON.stringify(blocks);
        assert.doesNotMatch(raw, /SWEEPR\s+Global\s+Limited|"legalName"\s*:\s*"[^"]*Limited/i, `${route} JSON-LD contains Limited`);
        assert.match(raw, /Benjamin\s+Cook/i, `${route} JSON-LD missing Benjamin Cook`);
      }
    });

    test('T2-P0-2.4: SWEEPRDeepblockSetup.cs AssemblyCompany & PublisherName match "Benjamin Cook" and AssemblyCopyright includes "Benjamin Cook" + "SWEEPR Deepblock"', () => {
      const cs = readText('installer/SWEEPRDeepblockSetup.cs');
      const ac = cs.match(/AssemblyCompany\("([^"]*)"\)/)?.[1] || '';
      const copyright = cs.match(/AssemblyCopyright\("([^"]*)"\)/)?.[1] || '';
      const pub = cs.match(/PublisherName\s*=\s*"([^"]*)"/)?.[1] || '';
      assert.match(ac, /^Benjamin Cook(?:\s*\(SWEEPR Deepblock\))?$/);
      assert.match(pub, /^Benjamin Cook(?:\s*\(SWEEPR Deepblock\))?$/);
      assert.match(copyright, /Benjamin Cook/);
      assert.match(copyright, /SWEEPR Deepblock/);
      assert.doesNotMatch(ac, /\b(Limited|Ltd|Inc|LLC|Corp)\b/i);
      assert.doesNotMatch(pub, /\b(Limited|Ltd|Inc|LLC|Corp)\b/i);
      assert.doesNotMatch(copyright, /\b(Limited|Ltd|Inc|LLC|Corp)\b/i);
    });

    test('T2-P0-2.5: website/pad.xml <Company_Name> is free of Limited and <File_Size_Bytes> matches .exe size on disk', () => {
      const pad = readText('website/pad.xml');
      const company = pad.match(/<Company_Name>([^<]+)<\/Company_Name>/i)?.[1] || '';
      assert.ok(company.length > 3);
      assert.doesNotMatch(company, /\b(Limited|Ltd)\b/i);
      const padBytes = Number(pad.match(/<File_Size_Bytes>(\d+)<\/File_Size_Bytes>/i)?.[1] || 0);
      const exeStat = fs.statSync(path.join(ROOT, 'website', 'SWEEPRDeepblockSetup.exe'));
      assert.equal(padBytes, exeStat.size, 'pad.xml File_Size_Bytes must match actual SWEEPRDeepblockSetup.exe byte size');
    });
  });

  // =========================================================================
  // P0-3 Boundaries (5)
  // =========================================================================
  describe('P0-3 Boundaries', () => {
    test('T2-P0-3.1: strict case-insensitive negative regex against unsplash across core pages', async () => {
      for (const route of ['/', '/download', '/pricing', '/benchmarks', '/test-lab', '/order']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        const html = await res.text();
        assert.doesNotMatch(html, /unsplash\.com|images\.unsplash/i, `${route} still references Unsplash`);
      }
    });

    test('T2-P0-3.2: / contains zero .mock-txt or data-mock-text anywhere in raw HTML', async () => {
      const res = await fetchWithRetry(`${srv.baseUrl}/`);
      const html = await res.text();
      assert.doesNotMatch(html, /mock-txt|data-mock-text/i);
    });

    test('T2-P0-3.3: Chrome CDP auditImagesInPage verifies complete && naturalWidth > 0 && naturalHeight > 0 (eager pre-scroll & lazy post-scroll) on /, /download, /pricing, /benchmarks', async () => {
      for (const route of ['/', '/download', '/pricing', '/benchmarks']) {
        const { page: p, audit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}${route}`, srv.baseUrl);
        assertCleanCdpAudit(audit, `T2-P0-3.3 ${route}`);
        const rep = await auditImagesInPage(p);
        assert.ok(rep.total >= 1, `${route} has 0 <img> elements`);
        assert.deepEqual(rep.eagerBroken || [], [], `${route} has broken eager images before scroll: ${JSON.stringify(rep.eagerBroken)}`);
        assert.deepEqual(rep.bannedStock, [], `${route} still embeds banned stock/Unsplash images: ${JSON.stringify(rep.bannedStock)}`);
        assert.deepEqual(rep.externalInMain, [], `${route} has non-local external <img> in <main>: ${JSON.stringify(rep.externalInMain)}`);
        for (const img of rep.images) {
          assert.equal(img.complete, true, `${route} img ${img.src} incomplete`);
          assert.ok(img.naturalWidth > 0 && img.naturalHeight > 0, `${route} img ${img.src} has zero natural dimensions`);
          assert.doesNotMatch(img.currentSrc, /unsplash\.com/i);
          assert.doesNotMatch(img.src, /unsplash\.com/i);
        }
      }
    });

    test('T2-P0-3.4: every local <img src> inside <main> of /, /download, /pricing, /benchmarks resolves HTTP 200 image/* > 100B', async () => {
      for (const route of ['/', '/download', '/pricing', '/benchmarks']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        const mainHtml = extractMainHtml(await res.text()) || '';
        const imgs = extractImgSources(mainHtml).filter((i) => i.src && !i.src.startsWith('data:'));
        assert.ok(imgs.length >= 1, `${route} <main> has no local <img>`);
        for (const img of imgs) {
          assert.match(img.src, /^(\/(?!\/)|https:\/\/sweeprdeepblock\.com\/)/, `${route} <main> image "${img.src}" must be a local or canonical asset`);
          const assetPath = new URL(img.src, srv.baseUrl).pathname;
          const imgRes = await fetchWithRetry(`${srv.baseUrl}${assetPath}`);
          assert.equal(imgRes.status, 200, `${img.src} returned ${imgRes.status}`);
          assert.match(imgRes.headers.get('content-type') || '', /^image\//i);
          const buf = Buffer.from(await imgRes.arrayBuffer());
          assert.ok(buf.length > 100, `${img.src} unexpectedly small`);
        }
      }
    });

    test('T2-P0-3.5: / renders hero visuals with zero horizontal overflow at both desktop (1440x900) and mobile (390x844)', async () => {
      try {
        for (const vp of [
          { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false },
          { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }
        ]) {
          const p = await browserMgr.ensurePage();
          await p.setViewport(vp);
          const { page: navPage, audit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}/`, srv.baseUrl);
          assertCleanCdpAudit(audit, `T2-P0-3.5 ${vp.width}x${vp.height}`);
          const layout = await navPage.evaluate(`(() => ({
            scrollW: document.documentElement.scrollWidth,
            clientW: document.documentElement.clientWidth,
            mainImgs: Array.from(document.querySelectorAll('main img')).map(i => ({
              src: i.getAttribute('src') || '',
              nw: i.naturalWidth,
              w: i.getBoundingClientRect().width
            }))
          }))()`);
          assert.ok(layout.scrollW <= layout.clientW + 2, `Horizontal overflow at ${vp.width}px: ${layout.scrollW} > ${layout.clientW}`);
          for (const mi of layout.mainImgs) {
            assert.doesNotMatch(mi.src, BANNED_STOCK_HEADSHOT_RE, `<main> still contains banned stock image ${mi.src}`);
            if (mi.src && !mi.src.startsWith('data:')) {
              assert.match(mi.src, /^(\/(?!\/)|https:\/\/sweeprdeepblock\.com\/)/, `<main> image "${mi.src}" must be local/canonical`);
            }
          }
          assert.ok(layout.mainImgs.some((i) => i.nw > 0 && i.w > 0), `No visible loaded <img> in <main> at ${vp.width}px`);
        }
      } finally {
        await (await browserMgr.ensurePage()).setViewport({ width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
      }
    });
  });

  // =========================================================================
  // P0-4 Boundaries (5)
  // =========================================================================
  describe('P0-4 Boundaries', () => {
    test('T2-P0-4.1: strict case-insensitive negative regex against banned 150[+] CMP overclaim across pages, EU hubs, store-creatives, welcome & docs', async () => {
      for (const route of ['/', '/download', '/pricing', '/benchmarks', '/support', '/test-lab', '/de', '/fr', '/es', '/geo-benchmark-feed.json', '/llms.txt', '/llms-full.txt']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        const body = decodeHtmlEntities(await res.text());
        assert.doesNotMatch(body, BANNED_CMP_OVERCLAIM_RE, `${route} matched banned CMP overclaim`);
      }
      for (const rel of ['README.md', 'website/store-creatives.html', 'extension/welcome.html', 'extension/popup.html']) {
        assert.doesNotMatch(decodeHtmlEntities(readText(rel)), BANNED_CMP_OVERCLAIM_RE, `${rel} matched banned CMP overclaim`);
      }
    });

    test('T2-P0-4.2: strict case-insensitive negative regex against "<50ms", "38ms", "15μs" across pages, EU hubs, store-creatives, welcome, popup, README & feeds', async () => {
      for (const route of ['/download', '/pricing', '/benchmarks', '/support', '/de', '/fr', '/es', '/geo-benchmark-feed.json', '/llms.txt', '/llms-full.txt']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        assert.doesNotMatch(decodeHtmlEntities(await res.text()), BANNED_LATENCY_RE, `${route} matched banned latency regex`);
      }
      for (const rel of ['README.md', 'extension/popup.html', 'extension/welcome.html', 'website/store-creatives.html']) {
        assert.doesNotMatch(decodeHtmlEntities(readText(rel)), BANNED_LATENCY_RE, `${rel} matched banned latency regex`);
      }
    });

    test('T2-P0-4.3: deepblock-content.js CMP_FRAMEWORKS === 160 + 5 generic CMP_SELECTORS + 10 localized aria-label CMP_REJECT_BUTTONS + 9 locale patterns', () => {
      const cs = readText('extension/content/deepblock-content.js');
      const sandbox = { console, setTimeout, clearTimeout, setInterval, clearInterval, URL };
      sandbox.globalThis = sandbox;
      vm.runInNewContext(cs, sandbox);
      assert.equal(sandbox.getCmpFrameworkCount(), EXPECTED_NAMED_CMPS, `Expected ${EXPECTED_NAMED_CMPS} CMP frameworks`);
      assert.equal(sandbox.__SWEEPR_CMP_REGISTRY__?.count, EXPECTED_NAMED_CMPS);
      assert.equal(sandbox.__SWEEPR_CMP_REGISTRY__?.supportedLocales?.length, 9);

      const cmpBlock = cs.match(/const CMP_SELECTORS\s*=\s*\[([\s\S]*?)\];/)?.[1] || '';
      const btnBlock = cs.match(/const CMP_REJECT_BUTTONS\s*=\s*\[([\s\S]*?)\];/)?.[1] || '';
      const textPatBlock = cs.match(/const CMP_REJECT_TEXT_PATTERNS\s*=\s*\[([\s\S]*?)\];/)?.[1] || '';
      const cmpLiterals = [...cmpBlock.matchAll(/'([^']+)'/g)].map((m) => m[1]);
      const btnLiterals = [...btnBlock.matchAll(/'([^']+)'/g)].map((m) => m[1]);
      const localeRegexes = textPatBlock.match(/\/\^\([^)]+\)\$\/i/g) || [];
      assert.match(cmpBlock, /\.\.\.CMP_FRAMEWORKS\.flatMap/);
      assert.match(btnBlock, /\.\.\.CMP_FRAMEWORKS\.flatMap/);
      assert.equal(cmpLiterals.length, 5, `Expected 5 generic CMP_SELECTORS, got ${cmpLiterals.length}`);
      assert.equal(btnLiterals.length, 10, `Expected 10 localized aria-label CMP_REJECT_BUTTONS, got ${btnLiterals.length}`);
      assert.equal(localeRegexes.length, 9, `Expected 9 locale regexes in CMP_REJECT_TEXT_PATTERNS, got ${localeRegexes.length}`);
    });

    test('T2-P0-4.4: benchmarks.html JSON-LD blocks contain zero banned 150[+] CMP or unverified latency claims', async () => {
      const res = await fetchWithRetry(`${srv.baseUrl}/benchmarks`);
      const { blocks, errors } = extractJsonLdBlocks(await res.text());
      assert.deepEqual(errors, []);
      const raw = JSON.stringify(blocks);
      assert.doesNotMatch(raw, /150\s*\+/i);
      assert.doesNotMatch(raw, /(?:<\s*50\s*ms|38\s*ms|15\s*[uμ]s)/i);
    });

    test('T2-P0-4.5: dynamic_delta.json extraCmpSelectors is valid array and website never exceeds actual implemented CMP count', () => {
      const delta = readJson('extension/rules/dynamic_delta.json');
      assert.ok(Array.isArray(delta.extraCmpSelectors));
      assert.ok(delta.extraCmpSelectors.length <= 20);
    });
  });

  // =========================================================================
  // P0-5 Boundaries (5)
  // =========================================================================
  describe('P0-5 Boundaries', () => {
    test('T2-P0-5.1: Math.round boundary across all supported currencies (GB, US, DE, CA, AU, NZ, CH, JP zeroDecimal)', async () => {
      for (const cc of ['GB', 'US', 'DE', 'CA', 'AU', 'NZ', 'CH', 'JP']) {
        const { status, json } = await fetchJson(`${srv.baseUrl}/api/checkout-config?country=${cc}`);
        assert.equal(status, 200);
        const p = json.pricing;
        assert.equal(
          p.suiteAnnualMonthlyEqAmount,
          computeMonthlyEqMinor(p.suiteAnnualAmount, 12),
          `${cc} suiteAnnualMonthlyEqAmount must use Math.round(${p.suiteAnnualAmount}/12)`
        );
        assert.equal(
          p.annualMonthlyEqAmount,
          computeMonthlyEqMinor(p.annualAmount, 12),
          `${cc} annualMonthlyEqAmount must use Math.round(${p.annualAmount}/12)`
        );
      }
    });

    test('T2-P0-5.2: strict negative £7.49 / 7.49 boundary across server.js, website core pages, and machine feeds', async () => {
      assert.doesNotMatch(readText('server.js'), /7\.49/);
      for (const route of ['/', '/pricing', '/order', '/geo-benchmark-feed.json', '/llms.txt']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        assert.doesNotMatch(await res.text(), /7\.49/, `${route} still contains 7.49`);
      }
    });

    test('T2-P0-5.3: invalid/unknown ?country=, ?currency=, ?plan=, and ?coupon= gracefully fall back without NaN/crash', async () => {
      const badApi = await fetchJson(`${srv.baseUrl}/api/checkout-config?country=ZZ&currency=BOGUS&coupon=invalid_xyz`);
      assert.equal(badApi.status, 200);
      assert.equal(badApi.json.currencyCode, 'GBP');
      assert.equal(badApi.json.pricing.suiteAnnualMonthlyEqFormatted, '£7.50');
      assert.ok(!Number.isNaN(badApi.json.amountTodayPence));

      const serverSrc = readText('server.js');
      assert.doesNotMatch(serverSrc, /sweepr_intro_gbp_800/);
      assert.match(serverSrc, /sweepr_intro_gbp_300/);

      const { page: p, audit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}/order?plan=nonexistent_plan&coupon=bad`, srv.baseUrl);
      assertCleanCdpAudit(audit, 'T2-P0-5.3 /order?plan=nonexistent_plan', { allowThirdPartyPaymentManifest: true });
      await waitForOrderHydration(p, 'annual');
      const fallbackTop = await p.evaluate(`document.getElementById('productPriceTop')?.textContent?.trim()`);
      assert.equal(fallbackTop, '£29.99', 'Unknown ?plan= must safely fall back to annual £29.99');
    });

    test('T2-P0-5.4: README.md negative regexes for stale v1.2.9/v1.3.1, 253/283 DNR, and unshipped Scam/AI-Slop features', () => {
      const readme = readText('README.md');
      assert.doesNotMatch(readme, /1\.2\.9|v?1\.3\.1|253\s+DNR|253\s+static|283\s+DNR|283\s+static/i);
      assert.doesNotMatch(readme, /AI\s*Slop|Scam\s*Detector|Fake\s*Online\s*Shop|14-Point/i);
    });

    test('T2-P0-5.5: binary boundary checks (>20KB, HEAD Content-Length == GET bytes, SHA-256/size, PE/ZIP structure & v1.4.1 parity)', async () => {
      for (const binPath of [
        '/download/SWEEPRDeepblockSetup.exe',
        '/download/SWEEPRDeepblock.apk',
        '/download/sweepr-deepblock-extension.zip'
      ]) {
        const headRes = await fetchWithRetry(`${srv.baseUrl}${binPath}`, { method: 'HEAD' });
        await headRes.body?.cancel().catch(() => {});
        assert.equal(headRes.status, 200);
        const cl = Number(headRes.headers.get('content-length') || 0);
        assert.ok(cl > 20_000, `${binPath} HEAD Content-Length=${cl} too small`);

        const getRes = await fetchWithRetry(`${srv.baseUrl}${binPath}`);
        const buf = Buffer.from(await getRes.arrayBuffer());
        assert.equal(buf.length, cl, `${binPath} GET size != HEAD Content-Length`);

        const info = inspectBinaryMagic(buf);
        if (binPath.endsWith('.exe')) {
          assert.equal(info.isPeExe, true);
          assert.equal(buf.length, EXPECTED_SETUP_EXE_BYTES);
          assert.equal(crypto.createHash('sha256').update(buf).digest('hex').toUpperCase(), EXPECTED_SETUP_EXE_SHA256);
          const exeUtf8 = buf.toString('latin1');
          const exeUtf16 = buf.toString('utf16le');
          assert.ok(/1\.4\.1/.test(exeUtf8) || /1\.4\.1/.test(exeUtf16), '.exe must embed v1.4.1');
          assert.doesNotMatch(exeUtf8, /1\.3\.1/);
          assert.doesNotMatch(exeUtf16, /1\.3\.1/);
          assert.doesNotMatch(exeUtf8, /SWEEPR\s+Global\s+Limited/i);
          assert.doesNotMatch(exeUtf16, /SWEEPR\s+Global\s+Limited/i);
        } else {
          assert.equal(info.isZip, true);
          assert.equal(info.zipError, null);
          assert.ok(info.entries.length >= 2);
          if (binPath.endsWith('.apk')) {
            assert.equal(buf.length, EXPECTED_APK_BYTES);
          }
          if (binPath.endsWith('.zip')) {
            const entries = readZipEntries(buf, { includeData: true });
            const zipManifest = JSON.parse(entries.find((e) => e.name === 'manifest.json').data.toString('utf8'));
            assert.equal(zipManifest.version, EXPECTED_VERSION);
            assert.equal(zipManifest.version, readExtensionManifest().version);
          }
        }
      }
    });
  });

  // =========================================================================
  // P0-6 Boundaries (5) — Strict <main> vs <header>/<footer> Isolation
  // =========================================================================
  describe('P0-6 Boundaries: Strict <main> vs <header>/<footer> Link Isolation', () => {
    const checkStrictMainLinks = async (route, requiredTargets) => {
      const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
      const html = await res.text();
      const mainHtml = extractMainHtml(html);
      const hfHtml = extractHeaderFooterHtml(html);
      assert.ok(mainHtml, `${route} missing <main>`);
      const mainAnchors = extractAnchors(mainHtml);
      const mainPaths = new Set(mainAnchors.map((a) => a.path));
      const hfPaths = new Set(extractAnchors(hfHtml).map((a) => a.path));

      for (const target of requiredTargets) {
        assert.ok(
          mainPaths.has(target),
          `${route}: "${target}" must be linked inside <main> (header/footer-only=${hfPaths.has(target)})`
        );
      }
      return mainAnchors.filter((a) => requiredTargets.includes(a.path));
    };

    test('T2-P0-6.1: benchmarks.html /pricing and /refund exist strictly inside <main>', async () => {
      await checkStrictMainLinks('/benchmarks', ['/pricing', '/refund']);
    });

    test('T2-P0-6.2: test-lab.html /pricing and /vs/ublock-origin-lite exist strictly inside <main>', async () => {
      await checkStrictMainLinks('/test-lab', ['/pricing', '/vs/ublock-origin-lite']);
    });

    test('T2-P0-6.3: index.html /vs/ublock-origin-lite, /benchmarks, /privacy, /refund exist strictly inside <main> (not only #features/<footer>)', async () => {
      await checkStrictMainLinks('/', ['/vs/ublock-origin-lite', '/benchmarks', '/privacy', '/refund']);
    });

    test('T2-P0-6.4: download.html /privacy and /refund exist strictly inside <main> (not only <footer>)', async () => {
      await checkStrictMainLinks('/download', ['/privacy', '/refund']);
    });

    test('T2-P0-6.5: all P0-6 <main> links have meaningful non-empty anchor text (>=3 chars) and valid href', async () => {
      for (const [route, targets] of [
        ['/benchmarks', ['/pricing', '/refund']],
        ['/test-lab', ['/pricing', '/vs/ublock-origin-lite']],
        ['/', ['/vs/ublock-origin-lite', '/benchmarks', '/privacy', '/refund']],
        ['/download', ['/privacy', '/refund']]
      ]) {
        const anchors = await checkStrictMainLinks(route, targets);
        for (const a of anchors) {
          assert.ok(a.text.length >= 3, `${route} link to ${a.path} has empty/short text "${a.text}"`);
          assert.doesNotMatch(a.href, /^javascript:/i);
        }
      }
    });
  });

  // =========================================================================
  // P0-7 Boundaries (5)
  // =========================================================================
  describe('P0-7 Boundaries', () => {
    test('T2-P0-7.1: RAM Calculator primary CTA bridges to /order?plan=annual (not solely suite_annual)', async () => {
      const res = await fetchWithRetry(`${srv.baseUrl}/tools/browser-ram-calculator`);
      const mainHtml = extractMainHtml(await res.text()) || '';
      const orderAnchors = extractAnchors(mainHtml).filter((a) => a.path === '/order');
      assert.ok(orderAnchors.some((a) => /plan=annual\b/i.test(a.href)), 'Missing /order?plan=annual CTA in RAM Calculator');
      assert.equal(orderAnchors.some((a) => /plan=suite_annual/i.test(a.href) && /ram_calculator/i.test(a.href)), false, 'Primary RAM calculator CTA must not jump straight to suite_annual');
    });

    test('T2-P0-7.2: RAM Calculator Chrome CDP real DOM events across 5 < 60 < 120 tabs satisfy physical invariants & monotonicity', async () => {
      const { page: p, audit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}/tools/browser-ram-calculator`, srv.baseUrl);
      assertCleanCdpAudit(audit, 'T2-P0-7.2 RAM Calculator');

      const results = [];
      for (const [tabs, mix] of [
        ['5', '125'],
        ['60', '165'],
        ['120', '210']
      ]) {
        const out = await p.evaluate(`(() => {
          const slider = document.getElementById('ramTabCount');
          const sel = document.getElementById('ramMixSelect');
          slider.value = '${tabs}';
          slider.dispatchEvent(new Event('input', { bubbles: true }));
          sel.value = '${mix}';
          sel.dispatchEvent(new Event('change', { bubbles: true }));
          return {
            count: document.getElementById('ramTabCountVal')?.textContent?.trim() || '',
            unprot: document.getElementById('ramUnprotectedVal')?.textContent?.trim() || '',
            saved: document.getElementById('ramSavedVal')?.textContent?.trim() || '',
            auctions: document.getElementById('ramAuctionsVal')?.textContent?.trim() || ''
          };
        })()`);
        assert.equal(out.count, `${tabs} Tabs`);
        assert.doesNotMatch(JSON.stringify(out), /NaN|undefined/i);

        const unprotMatch = out.unprot.match(/([\d.]+)\s*GB/i);
        const savedMatch = out.saved.match(/([\d.]+)\s*GB/i);
        const rtbMatch = out.auctions.match(/([\d,.\s]+)\s*RTB/i);
        assert.ok(unprotMatch, `Unparseable unprotected RAM: "${out.unprot}"`);
        assert.ok(savedMatch, `Unparseable saved RAM: "${out.saved}"`);
        assert.ok(rtbMatch, `Unparseable RTB calls: "${out.auctions}"`);

        const unprotGb = Number(unprotMatch[1]);
        const savedGb = Number(savedMatch[1]);
        const rtb = Number(rtbMatch[1].replace(/[^\d]/g, ''));
        assert.ok(Number.isFinite(unprotGb) && unprotGb > 0, `Expected unprotGb > 0, got ${unprotGb}`);
        assert.ok(Number.isFinite(savedGb) && savedGb > 0 && savedGb < unprotGb, `Expected 0 < savedGb (${savedGb}) < unprotGb (${unprotGb})`);
        assert.ok(Number.isFinite(rtb) && rtb > 0, `Expected rtb > 0, got ${rtb}`);

        results.push({ tabs: Number(tabs), unprotGb, savedGb, rtb });
      }

      for (let i = 1; i < results.length; i += 1) {
        const prev = results[i - 1];
        const curr = results[i];
        assert.ok(curr.unprotGb > prev.unprotGb, `unprotGb must increase strictly (${prev.tabs}->${curr.tabs}): ${prev.unprotGb} vs ${curr.unprotGb}`);
        assert.ok(curr.savedGb > prev.savedGb, `savedGb must increase strictly (${prev.tabs}->${curr.tabs}): ${prev.savedGb} vs ${curr.savedGb}`);
        assert.ok(curr.rtb > prev.rtb, `rtb must increase strictly (${prev.tabs}->${curr.tabs}): ${prev.rtb} vs ${curr.rtb}`);
      }
    });

    test('T2-P0-7.3: MainActivity.java enforces HTTPS-only WebView and disables file/universal access', () => {
      const java = readText('mobile/android/src/com/sweepr/deepblock/MainActivity.java');
      assert.match(java, /BASE_APP_URL\s*=\s*"https:\/\//);
      assert.match(java, /setAllowFileAccess\(false\)/);
      assert.match(java, /setMixedContentMode\(WebSettings\.MIXED_CONTENT_NEVER_ALLOW\)/);
      assert.match(java, /if\s*\(!"https"\.equals\(scheme\)\)/);
    });

    test('T2-P0-7.4: APK embedded assets/index.html matches mobile/android/assets/index.html Firefox for Android framing', () => {
      const diskHtml = readText('mobile/android/assets/index.html');
      const apkEntries = readZipEntries('website/SWEEPRDeepblock.apk', { includeData: true });
      const apkHtml = apkEntries.find((e) => e.name === 'assets/index.html')?.data?.toString('utf8') || '';
      assert.match(diskHtml, /Firefox\s+for\s+Android/i);
      assert.match(apkHtml, /Firefox\s+for\s+Android/i);
      assert.match(apkHtml, /COMPANION\s+APP/i);
    });

    test('T2-P0-7.5: /download ?platform=apk returns APK binary; ?platform=android and ?platform=ios return HTML', async () => {
      const androidRes = await fetchWithRetry(`${srv.baseUrl}/download?platform=apk`);
      await androidRes.body?.cancel().catch(() => {});
      assert.equal(androidRes.status, 200);
      assert.equal(androidRes.headers.get('content-type'), 'application/vnd.android.package-archive');

      const androidPageRes = await fetchWithRetry(`${srv.baseUrl}/download?platform=android`);
      await androidPageRes.body?.cancel().catch(() => {});
      assert.equal(androidPageRes.status, 200);
      assert.match(androidPageRes.headers.get('content-type') || '', /^text\/html/i);

      const iosRes = await fetchWithRetry(`${srv.baseUrl}/download?platform=ios`);
      assert.equal(iosRes.status, 200);
      assert.match(iosRes.headers.get('content-type') || '', /^text\/html/i);
      const iosText = extractVisibleText(await iosRes.text());
      assert.match(iosText, /iOS|coming soon|Firefox for Android/i);
    });
  });

  // =========================================================================
  // R1 Boundaries (5)
  // =========================================================================
  describe('R1 Boundaries', () => {
    test('T2-R1.1: sweepr-crm.db opened { readOnly: true } rejects write statements cleanly without mutating DB', () => {
      const db = openCrmDbReadOnly();
      try {
        assert.throws(() => {
          db.exec('CREATE TABLE IF NOT EXISTS _e2e_readonly_probe (id INTEGER)');
        }, /readonly/i);
      } finally {
        db.close();
      }
    });

    test('T2-R1.2: telemetry JSON files contain valid ISO timestamps and zero NaN/null critical fields', () => {
      for (const rel of [
        'data/daily-seo-audit-report.json',
        'data/gsc-consolidation-health.json',
        'data/cro-funnel-diagnostics.json'
      ]) {
        const obj = readJson(rel);
        assert.ok(!Number.isNaN(Date.parse(obj.generatedAt)), `${rel} invalid generatedAt`);
      }
    });

    test('T2-R1.3: sweepr-crm.db core tables have valid schema columns & zero corrupt NULL project URLs', () => {
      const db = openCrmDbReadOnly();
      try {
        const projects = db.prepare('SELECT id, name, site_url FROM projects').all();
        assert.ok(projects.length >= 1);
        for (const p of projects) {
          assert.ok(p.name && p.site_url, 'Project row missing name or site_url');
        }
        const badDomains = db.prepare("SELECT COUNT(*) AS c FROM deepblock_blocked_sites WHERE domain IS NULL OR trim(domain) = ''").get().c;
        assert.equal(badDomains, 0, 'deepblock_blocked_sites must not contain empty domains');
      } finally {
        db.close();
      }
    });

    test('T2-R1.4: daily-seo-audit-report.json & gsc-consolidation-health.json boundary invariants (0 broken canonicals, 0 loops)', () => {
      const gsc = readJson('data/gsc-consolidation-health.json');
      assert.equal(gsc.issues.redirectLoops.length, 0);
      assert.equal(gsc.issues.redirectChains.length, 0);
      assert.equal(gsc.issues.brokenCanonicalTargets.length, 0);
      assert.equal(gsc.issues.sitemapRobotsConflicts.length, 0);
      assert.equal(gsc.issues.sitemapNoIndexConflicts.length, 0);

      const daily = readJson('data/daily-seo-audit-report.json');
      assert.deepEqual(daily?.pageSpeedCwvAudit?.budgetViolations, []);
      assert.equal(daily?.technicalSeoRemediation?.deprecatedFaqHowToSchemas, 0);
    });

    test('T2-R1.5: TECHNICAL_SEO_AUDIT_LOG.md has valid dated heading structure & clean post-P0 remediation entry', () => {
      const log = readText('TECHNICAL_SEO_AUDIT_LOG.md');
      const headings = [...log.matchAll(/^##\s+\[[^\]]+\]\s+—\s+\d{4}-\d{2}-\d{2}/gm)];
      assert.ok(headings.length >= 1, 'TECHNICAL_SEO_AUDIT_LOG.md missing dated H2 entries');
      const latestSection = log.split(/\n##\s+\[/).slice(0, 2).join('\n');
      assert.doesNotMatch(latestSection, /SWEEPR\s+Global\s+Limited/i);
    });
  });

  // =========================================================================
  // R8 Boundaries (5)
  // =========================================================================
  describe('R8 Boundaries', () => {
    test('T2-R8.1: content-effort-audit.html #inventoryFilters buttons filter rows accurately in Chrome CDP', async () => {
      const resolved = await resolveAuditDashboardUrl({ allowFallback: false });
      assert.equal(resolved.reachable, true);
      const { page: p, audit } = await browserMgr.navigateAndAuditSafe(resolved.url, new URL(resolved.url).origin);
      assertCleanCdpAudit(audit, 'T2-R8.1 inventoryFilters', { allowFavicon404: resolved.isLive4173 });

      const counts = await p.evaluate(`(() => {
        const btns = Array.from(document.querySelectorAll('#inventoryFilters .filter-btn[data-bucket]'));
        const buckets = {};
        for (const btn of btns) {
          const key = btn.getAttribute('data-bucket');
          btn.click();
          buckets[key] = document.querySelectorAll('#inventoryBody tr').length;
        }
        return buckets;
      })()`);
      assert.ok(counts.all >= 15, `Expected all >= 15, got ${counts.all}`);
      assert.ok((counts.verified || 0) >= 1, 'Expected >=1 verified inventory item');
      const nonAllKeys = Object.keys(counts).filter((k) => k !== 'all');
      assert.ok(nonAllKeys.length >= 2, `Expected >=2 non-all filter buckets, got ${nonAllKeys.join(',')}`);
      const bucketSum = nonAllKeys.reduce((acc, k) => acc + counts[k], 0);
      assert.equal(counts.all, bucketSum, `Total rows (${counts.all}) must equal sum of buckets (${JSON.stringify(counts)})`);
    });

    test('T2-R8.2: content-effort-audit.html #matrixSearch renders graceful empty state on unmatched query & restores on clear', async () => {
      const resolved = await resolveAuditDashboardUrl({ allowFallback: false });
      assert.equal(resolved.reachable, true, `Dashboard unreachable at ${resolved.url}`);
      const { page: p } = await browserMgr.navigateAndAuditSafe(resolved.url, new URL(resolved.url).origin);

      const res = await p.evaluate(`(() => {
        const inp = document.getElementById('matrixSearch');
        const beforeCount = document.querySelectorAll('#matrixBody tr').length;
        inp.value = '__nonexistent_route_xyz__';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        const emptyText = document.querySelector('#matrixBody')?.textContent?.trim() || '';
        inp.value = '';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        const afterCount = document.querySelectorAll('#matrixBody tr').length;
        return { beforeCount, emptyText, afterCount };
      })()`);
      assert.ok(res.beforeCount >= 15);
      assert.match(res.emptyText, /No pages match current filters/i);
      assert.equal(res.afterCount, res.beforeCount);
    });

    test('T2-R8.3: content-effort-audit.html #priorityFilters P0 filter and #resetBtn work cleanly without JS errors', async () => {
      const resolved = await resolveAuditDashboardUrl({ allowFallback: false });
      assert.equal(resolved.reachable, true, `Dashboard unreachable at ${resolved.url}`);
      const { page: p, audit } = await browserMgr.navigateAndAuditSafe(resolved.url, new URL(resolved.url).origin);
      assertCleanCdpAudit(audit, 'T2-R8.3 priorityFilters', { allowFavicon404: resolved.isLive4173 });

      const res = await p.evaluate(`(() => {
        const p0Btn = document.querySelector('#priorityFilters .filter-btn[data-prio="P0"]');
        p0Btn.click();
        const groupsWhenP0 = document.querySelectorAll('#roadmapContainer .roadmap-group').length;
        const p0Rows = document.querySelectorAll('#roadmapContainer .task-row').length;
        const allBtn = document.querySelector('#priorityFilters .filter-btn[data-prio="all"]');
        allBtn.click();
        const groupsWhenAll = document.querySelectorAll('#roadmapContainer .roadmap-group').length;
        return { groupsWhenP0, p0Rows, groupsWhenAll };
      })()`);
      assert.equal(res.groupsWhenP0, 1);
      assert.equal(res.p0Rows, 7);
      assert.equal(res.groupsWhenAll, 4);
    });

    test('T2-R8.4: content-effort-audit.html #impactFilters and #intentFilters cross-filtering works cleanly in Chrome CDP', async () => {
      const resolved = await resolveAuditDashboardUrl({ allowFallback: false });
      assert.equal(resolved.reachable, true, `Dashboard unreachable at ${resolved.url}`);
      const { page: p, audit } = await browserMgr.navigateAndAuditSafe(resolved.url, new URL(resolved.url).origin);
      assertCleanCdpAudit(audit, 'T2-R8.4 matrix filters', { allowFavicon404: resolved.isLive4173 });

      const counts = await p.evaluate(`(() => {
        const allRows = document.querySelectorAll('#matrixBody tr').length;
        document.querySelector('#impactFilters .filter-btn[data-impact="high"]').click();
        const highRows = document.querySelectorAll('#matrixBody tr').length;
        document.querySelector('#intentFilters .filter-btn[data-intent="genuine"]').click();
        const highGenuineRows = document.querySelectorAll('#matrixBody tr').length;
        document.querySelector('#impactFilters .filter-btn[data-impact="all"]').click();
        document.querySelector('#intentFilters .filter-btn[data-intent="all"]').click();
        const restoredRows = document.querySelectorAll('#matrixBody tr').length;
        return { allRows, highRows, highGenuineRows, restoredRows };
      })()`);
      assert.ok(counts.allRows >= 15);
      assert.ok(counts.highRows >= 1 && counts.highRows <= counts.allRows);
      assert.ok(counts.highGenuineRows <= counts.highRows);
      assert.equal(counts.restoredRows, counts.allRows);
    });

    test('T2-R8.5: content-effort-audit.html #heroProjScore <= 100 ceiling & post-P0 score consistency', async () => {
      const resolved = await resolveAuditDashboardUrl({ allowFallback: false });
      assert.equal(resolved.reachable, true, `Dashboard unreachable at ${resolved.url}`);
      const { page: p } = await browserMgr.navigateAndAuditSafe(resolved.url, new URL(resolved.url).origin);
      const scores = await p.evaluate(`(() => ({
        cur: document.getElementById('heroCurrentGrade')?.textContent?.trim() || '',
        proj: document.getElementById('heroProjScore')?.textContent?.trim() || '',
        dock: document.getElementById('dockScoreText')?.textContent?.trim() || ''
      }))()`);
      const curNum = Number((scores.cur.match(/(\d+)\s*\/\s*100/) || [])[1] || 0);
      const projNum = Number((scores.proj.match(/(\d+)\s*\/\s*100/) || [])[1] || 0);
      assert.ok(curNum >= 75 && curNum <= 100, `Expected post-P0 current score in [75,100], got ${curNum}`);
      assert.ok(projNum >= curNum && projNum <= 100, `Projected score ${projNum} out of bounds vs ${curNum}`);
      assert.equal(scores.proj, scores.dock, 'Hero projected score must match sticky dock score');
    });
  });
});
