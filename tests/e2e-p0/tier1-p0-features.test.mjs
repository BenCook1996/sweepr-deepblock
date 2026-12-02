import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test, { after, before, describe } from 'node:test';
import vm from 'node:vm';

import {
  BANNED_CMP_OVERCLAIM_RE,
  BANNED_FAKE_BIO_RE,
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
  WEBSITE_DIR,
  assertCleanCdpAudit,
  auditContentEffortDashboard,
  auditImagesInPage,
  collectJsonLdTypes,
  createSharedBrowserManager,
  decodeHtmlEntities,
  extractAboveTheFoldSnippet,
  extractAnchors,
  extractImgSources,
  extractJsonLdBlocks,
  extractMainHtml,
  extractVisibleText,
  fetchJson,
  fetchWithRetry,
  inspectBinaryMagic,
  listRepoFilesRecursive,
  openCrmDbReadOnly,
  readExtensionManifest,
  readJson,
  readText,
  readZipEntries,
  resolveAuditDashboardUrl,
  startEphemeralServerWithRetry,
  waitForOrderHydration
} from './p0-helpers.mjs';
import {
  extractEmbeddedZipsFromDotNetExe,
  readZipEntryHashes
} from '../e2e-competitive-gaps/helpers.mjs';

let srv;
const browserMgr = createSharedBrowserManager({ timeoutMs: 60000, retries: 1 });

describe('Tier 1 — P0-1..P0-7, R1, R8 Feature Coverage', () => {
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
  // P0-1: 7-Day No-Card Pro Trial, Expiry Gating & Above-the-Fold Clarity
  // =========================================================================
  describe('P0-1: 7-Day No-Card Pro Trial, Expiry Gating & Above-the-Fold Clarity', () => {
    test('T1-P0-1.1: extension/manifest.json v1.4.0 ships all 5 DNR rule_resources (36,019 rules) enabled: true', () => {
      const manifest = readExtensionManifest();
      assert.equal(manifest.version, EXPECTED_VERSION, `Expected manifest version ${EXPECTED_VERSION}`);
      const resources = manifest?.declarative_net_request?.rule_resources;
      assert.ok(
        Array.isArray(resources) && resources.length === EXPECTED_ENABLED_RULESETS,
        `Expected ${EXPECTED_ENABLED_RULESETS} DNR rule_resources`
      );
      const expectedIds = [
        'ads_and_trackers',
        'easyprivacy_trackers',
        'regional_eu_filters',
        'tracker_param_stripping',
        'cryptominers_and_heavy_scripts'
      ];
      assert.deepEqual(
        resources.map((r) => r.id),
        expectedIds,
        'DNR rule_resources IDs must match v1.4.0 5-ruleset architecture'
      );
      let totalRules = 0;
      for (const r of resources) {
        assert.equal(r.enabled, true, `DNR ruleset "${r.id}" must ship enabled: true for automatic 7-day Pro trial`);
        const relPath = path.join('extension', r.path);
        assert.ok(fs.existsSync(path.join(ROOT, relPath)), `Missing ruleset file ${r.path}`);
        const rules = readJson(relPath);
        assert.ok(Array.isArray(rules) && rules.length >= 1, `Ruleset ${r.path} must be a non-empty JSON array`);
        totalRules += rules.length;
      }
      assert.equal(totalRules, EXPECTED_STATIC_RULES, `Expected ${EXPECTED_STATIC_RULES} total static DNR rules`);
    });

    test('T1-P0-1.2: extension/background.js gates all 6 PRO_ONLY_SETTINGS, defaults proActive: false, starts 7-day trial, and revokes all 5 rulesets on expiry', () => {
      const bg = readText('extension/background.js');
      for (const key of [
        'adBlocking',
        'cookieAutoClose',
        'trackerProtection',
        'silentMode',
        'autoRamTamer',
        'cloudTabSyncEnabled'
      ]) {
        assert.match(bg, new RegExp(`PRO_ONLY_SETTINGS[\\s\\S]{0,300}['"]${key}['"]`), `${key} must be in PRO_ONLY_SETTINGS`);
        assert.match(bg, new RegExp(`DEFAULT_STATE[\\s\\S]{0,700}${key}:\\s*false`), `${key} must default to false`);
      }
      assert.match(bg, /DEFAULT_STATE\s*=\s*\{[\s\S]*?proActive:\s*false/);
      assert.match(bg, /subscriptionStatus:\s*'unactivated'/);
      assert.match(bg, /TRIAL_START_ENDPOINTS[\s\S]{0,250}\/api\/trial\/start/);
      assert.match(bg, /async\s+function\s+startAutomatic7DayTrial/);
      assert.match(bg, /function\s+isLocalTrialExpired/);
      assert.match(bg, /revokeProState[\s\S]{0,1200}syncExtensionProtectionRules\(false,\s*false\)/);
      assert.match(bg, /ALL_STATIC_RULESET_IDS\s*=\s*\[\s*\.\.\.ADS_RULESET_IDS,\s*\.\.\.TRACKER_RULESET_IDS\s*\]/);
    });

    test('T1-P0-1.3: extension/content/deepblock-content.js enforces hasActiveProEntitlement & skips cosmetic hiding / cookie rejection on expiry or unactivated state', () => {
      const cs = readText('extension/content/deepblock-content.js');
      assert.match(cs, /function\s+hasActiveProEntitlement\s*\(\s*res\s*\)/);
      assert.match(cs, /hasActiveProEntitlement[\s\S]{0,700}isTrialExpired/);
      assert.match(cs, /hasActiveProEntitlement[\s\S]{0,900}hasValidCredential/);
      assert.match(cs, /isPaidEntitled\s*=\s*hasActiveProEntitlement\(res\)/);
      assert.match(cs, /if\s*\(!isPaidEntitled[\s\S]{0,450}processCookieBanners\(false/);
      assert.match(cs, /removeUniversalAdCosmeticStyle\(\)/);
      assert.match(cs, /removeYouTubeCosmeticStyle\(\)/);
    });

    test('T1-P0-1.4: / above-the-fold <main> (first 1500 chars) explicitly states 7-day no-card Pro trial & day-7 Pro license boundary', async () => {
      const res = await fetchWithRetry(`${srv.baseUrl}/`);
      assert.equal(res.status, 200);
      const html = await res.text();
      const fold = decodeHtmlEntities(extractAboveTheFoldSnippet(html, 1500));
      assert.match(fold, /7-day\s+(?:free|full)\s+pro\s+trial/i, 'Homepage above-the-fold must state 7-day Pro trial');
      assert.match(fold, /no\s+(?:credit\s+)?card/i, 'Homepage must state no credit card required');
      assert.match(fold, /after\s+7\s+days[\s\S]{0,120}pro\s+license|pro\s+license/i, 'Homepage must explain Pro license requirement after 7 days');
      assert.doesNotMatch(fold, /100%\s*free\s*forever/i, 'Must not claim 100% free forever blocking');
    });

    test('T1-P0-1.5: /download and dist/store-listings/*.md accurately state 7-day no-card Pro trial & expiry gating', async () => {
      const res = await fetchWithRetry(`${srv.baseUrl}/download`);
      assert.equal(res.status, 200);
      const downloadMain = decodeHtmlEntities(extractVisibleText(extractMainHtml(await res.text()) || ''));
      assert.match(downloadMain, /7-day\s+(?:full|free)\s+pro\s+trial/i, '/download must disclose 7-day Pro trial');
      assert.match(downloadMain, /no\s+(?:account\s+or\s+)?(?:credit\s+)?card/i, '/download must disclose no card required');
      assert.match(downloadMain, /after\s+7\s+days[\s\S]{0,160}(?:gate|activate\s+a\s+license\s+key)/i, '/download must disclose day-7 Pro module gating');
      assert.match(downloadMain, /pro\s*(?:license|key|plan|subscription|edition)|£29\.99|£2\.50/i, '/download must disclose paid Pro unlock');
      assert.doesNotMatch(downloadMain, /100%\s*free\s*forever/i);

      const mdFiles = fs.readdirSync(STORE_LISTINGS_DIR).filter((f) => f.endsWith('.md'));
      assert.ok(mdFiles.length >= 9, `Expected >=9 store listing markdown files, got ${mdFiles.length}`);
      for (const f of mdFiles) {
        const content = fs.readFileSync(path.join(STORE_LISTINGS_DIR, f), 'utf8');
        assert.doesNotMatch(content, /100%\s*free\s*forever/i, `${f} must not claim 100% free forever`);
        assert.match(content, /£29\.99|29\.99|pro/i, `${f} must reference Pro tier`);
      }
    });
  });

  // =========================================================================
  // P0-2: UK Sole-Trader Identity & Corporate Entity Removal
  // =========================================================================
  describe('P0-2: UK Sole-Trader Identity & Corporate Entity Removal', () => {
    test('T1-P0-2.1: zero banned SWEEPR corporate entity references across all core pages and all website/**/*.html files', async () => {
      for (const p of CORE_WEBSITE_PAGES) {
        const res = await fetchWithRetry(`${srv.baseUrl}${p.route}`);
        assert.equal(res.status, 200, `${p.route} failed`);
        const html = await res.text();
        assert.doesNotMatch(html, /SWEEPR\s+Global\s+Limited/i, `${p.route} still contains banned SWEEPR corporate entity`);
        assert.doesNotMatch(html, /SWEEPR\s+Limited/i, `${p.route} still contains banned SWEEPR corporate entity`);
      }

      const allHtmlFiles = listRepoFilesRecursive('website', '.html');
      assert.ok(allHtmlFiles.length >= 100, `Expected >=100 HTML files in website/, got ${allHtmlFiles.length}`);
      const hits = [];
      for (const abs of allHtmlFiles) {
        const content = fs.readFileSync(abs, 'utf8');
        if (/SWEEPR\s+(?:Global\s+)?Limited/i.test(content)) {
          hits.push(path.relative(ROOT, abs));
        }
      }
      assert.deepEqual(hits, [], `Found banned SWEEPR corporate entity in ${hits.length} website HTML files: ${hits.slice(0, 10).join(', ')}`);
    });

    test('T1-P0-2.2: core pages expose authentic UK sole-trader Benjamin Cook identity, Person JSON-LD, and zero fake bios/stock headshots', async () => {
      for (const route of ['/', '/pricing', '/download', '/benchmarks', '/privacy', '/terms', '/refund']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        assert.equal(res.status, 200);
        const html = await res.text();
        const visible = extractVisibleText(html);
        assert.match(visible, /Benjamin\s+Cook/i, `${route} must display sole-trader Benjamin Cook`);
        assert.doesNotMatch(html, BANNED_STOCK_HEADSHOT_RE, `${route} must not include stock headshot URLs`);
        assert.doesNotMatch(visible, BANNED_FAKE_BIO_RE, `${route} must not include fake corporate team bios`);

        const { blocks, errors } = extractJsonLdBlocks(html);
        assert.deepEqual(errors, [], `${route} JSON-LD parse errors`);
        assert.ok(blocks.length >= 1, `${route} must include JSON-LD`);
        const jsonText = JSON.stringify(blocks);
        assert.doesNotMatch(jsonText, CORP_ENTITY_RE, `${route} JSON-LD must not reference corporate entity names`);
        const types = collectJsonLdTypes(blocks);
        assert.ok(types.includes('Person'), `${route} JSON-LD must include "@type": "Person"`);

        const checkNodeNames = (node) => {
          if (!node || typeof node !== 'object') return;
          if (Array.isArray(node)) {
            node.forEach(checkNodeNames);
            return;
          }
          for (const key of ['name', 'legalName']) {
            if (typeof node[key] === 'string') {
              assert.doesNotMatch(node[key], /\b(Limited|Ltd|Inc|LLC)\b/i, `${route} JSON-LD ${key}="${node[key]}" has corporate suffix`);
            }
          }
          Object.values(node).forEach(checkNodeNames);
        };
        checkNodeNames(blocks);

        const findPerson = (node) => {
          if (!node || typeof node !== 'object') return null;
          if (Array.isArray(node)) {
            for (const item of node) {
              const found = findPerson(item);
              if (found) return found;
            }
            return null;
          }
          const t = node['@type'];
          const isPerson = t === 'Person' || (Array.isArray(t) && t.includes('Person'));
          if (isPerson && /Benjamin\s+Cook/i.test(String(node.name || ''))) return node;
          for (const v of Object.values(node)) {
            const found = findPerson(v);
            if (found) return found;
          }
          return null;
        };
        const personNode = findPerson(blocks);
        assert.ok(personNode, `${route} JSON-LD must include Person node for Benjamin Cook`);
        assert.equal(personNode.name, 'Benjamin Cook');
        assert.equal(personNode.alternateName, 'SWEEPR Deepblock');
        assert.equal(personNode.email, 'support@sweeprdeepblock.com');
        assert.match(String(personNode.url || ''), /^https:\/\/sweeprdeepblock\.com\/?$/);
      }
    });

    test('T1-P0-2.3: installer/SWEEPRDeepblockSetup.cs removes banned corporate entity and uses "Benjamin Cook" / "Copyright (c) 2026 Benjamin Cook (SWEEPR Deepblock)"', () => {
      const cs = readText('installer/SWEEPRDeepblockSetup.cs');
      assert.doesNotMatch(cs, CORP_ENTITY_RE);
      const company = cs.match(/AssemblyCompany\("([^"]*)"\)/)?.[1] || '';
      const copyright = cs.match(/AssemblyCopyright\("([^"]*)"\)/)?.[1] || '';
      const publisher = cs.match(/PublisherName\s*=\s*"([^"]*)"/)?.[1] || '';
      assert.match(company, /^Benjamin Cook(?:\s*\(SWEEPR Deepblock\))?$/);
      assert.match(publisher, /^Benjamin Cook(?:\s*\(SWEEPR Deepblock\))?$/);
      assert.match(copyright, /Benjamin Cook/);
      assert.match(copyright, /SWEEPR Deepblock/);
      for (const fieldVal of [company, copyright, publisher]) {
        assert.doesNotMatch(fieldVal, /\b(Limited|Ltd|Inc|LLC|Corp)\b/i);
      }
    });

    test('T1-P0-2.4: /geo-benchmark-feed.json and /pad.xml use UK sole-trader Benjamin Cook without corporate entity wording', async () => {
      const { status, json } = await fetchJson(`${srv.baseUrl}/geo-benchmark-feed.json`);
      assert.equal(status, 200);
      assert.doesNotMatch(JSON.stringify(json), /SWEEPR\s+Global\s+Limited/i);
      assert.match(String(json?.creator?.name || ''), /Benjamin\s+Cook/i);

      const padRes = await fetchWithRetry(`${srv.baseUrl}/pad.xml`);
      assert.equal(padRes.status, 200);
      const padXml = await padRes.text();
      assert.doesNotMatch(padXml, /SWEEPR\s+Global\s+Limited/i);
      assert.match(padXml, /<Company_Name>[^<]*Benjamin\s+Cook[^<]*<\/Company_Name>/i);
    });

    test('T1-P0-2.5: all scripts/**/*.mjs emit zero banned SWEEPR corporate entity strings (exempting audit-detection regexes)', () => {
      const allScripts = listRepoFilesRecursive('scripts', '.mjs');
      assert.ok(allScripts.length >= 20, `Expected >=20 .mjs scripts, got ${allScripts.length}`);
      const auditDetectorRegexLineRe = /\/[^/\n]*SWEEPR[^/\n]*Limited[^/\n]*\/[gimsuydv]*\.test\(/gi;
      const hits = [];
      for (const abs of allScripts) {
        const src = fs.readFileSync(abs, 'utf8');
        const lines = src.split(/\r?\n/);
        for (let idx = 0; idx < lines.length; idx += 1) {
          const line = lines[idx];
          const lineWithoutDetectorRegex = line.replace(auditDetectorRegexLineRe, '');
          if (/SWEEPR\s+(?:Global\s+)?Limited/i.test(lineWithoutDetectorRegex)) {
            hits.push(`${path.relative(ROOT, abs)}:${idx + 1}`);
          }
        }
      }
      assert.deepEqual(hits, [], `Scripts still emit banned SWEEPR corporate entity: ${hits.join(', ')}`);
    });
  });

  // =========================================================================
  // P0-3: Real Product Visuals (Zero Unsplash / CSS Mock Player)
  // =========================================================================
  describe('P0-3: Real Product Visuals (Zero Unsplash / CSS Mock Player)', () => {
    test('T1-P0-3.1: / and website/store-creatives.html contain zero images.unsplash.com URLs', async () => {
      const res = await fetchWithRetry(`${srv.baseUrl}/`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.doesNotMatch(html, /images\.unsplash\.com/i, '/ must not load Unsplash images');
      assert.doesNotMatch(readText('website/store-creatives.html'), /images\.unsplash\.com/i, 'store-creatives.html must not reference Unsplash');
    });

    test('T1-P0-3.2: / contains zero CSS mock YouTube player markup (.mock-txt / data-mock-text)', async () => {
      const res = await fetchWithRetry(`${srv.baseUrl}/`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.doesNotMatch(html, /\bmock-txt\b/i, '/ must not contain .mock-txt CSS mock player');
      assert.doesNotMatch(html, /data-mock-text/i, '/ must not contain data-mock-text CSS mock player');
    });

    test('T1-P0-3.3: local product & captured screenshots exist and serve HTTP 200 with valid image/* headers', async () => {
      const expectedAssets = [
        '/pre-vs-post-inpage.jpg',
        '/pre-vs-post-popup.jpg',
        '/store-assets/slide-1-hero-before-after.png',
        '/screenshots/deepblock-popup-real.png',
        '/screenshots/chrome-task-manager-ram-real.png',
        '/screenshots/devtools-network-blocked-real.png'
      ];
      for (const asset of expectedAssets) {
        const res = await fetchWithRetry(`${srv.baseUrl}${asset}`);
        assert.equal(res.status, 200, `${asset} must return HTTP 200`);
        assert.match(res.headers.get('content-type') || '', /^image\//i, `${asset} must have image/* Content-Type`);
        const bytes = Buffer.from(await res.arrayBuffer());
        assert.ok(bytes.length > 5_000, `${asset} unexpectedly small (${bytes.length} B)`);
      }
    });

    test('T1-P0-3.4: /, /download, /pricing, /benchmarks reference real local & captured screenshots in <main> and exclude legacy pre-vs-post-*.jpg', async () => {
      const combinedSrcs = [];
      for (const route of ['/', '/download', '/pricing', '/benchmarks']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        assert.equal(res.status, 200);
        const mainHtml = extractMainHtml(await res.text());
        assert.ok(mainHtml, `${route} missing <main>`);
        const imgs = extractImgSources(mainHtml).filter((img) => img.src && !img.src.startsWith('data:'));
        assert.ok(imgs.length >= 1, `${route} <main> must embed at least 1 real product <img>`);
        for (const img of imgs) {
          assert.doesNotMatch(img.src, /unsplash\.com/i, `${route} <main> <img> still points to Unsplash`);
          assert.doesNotMatch(img.src, /pre-vs-post-(?:inpage|popup)\.jpg/i, `${route} <main> must exclude legacy pre-vs-post-*.jpg`);
          combinedSrcs.push(img.src);
        }
      }
      for (const reqShot of [
        '/screenshots/deepblock-popup-real.png',
        '/screenshots/chrome-task-manager-ram-real.png',
        '/screenshots/devtools-network-blocked-real.png',
        '/store-assets/slide-1-hero-before-after.png'
      ]) {
        assert.ok(
          combinedSrcs.some((s) => s.includes(reqShot)),
          `Real capture ${reqShot} must be deployed across /, /download, /pricing, or /benchmarks`
        );
      }
    });

    test('T1-P0-3.5: Chrome CDP confirms all <img> elements (eager pre-scroll & lazy post-scroll) on /, /download, /pricing, /benchmarks load with naturalWidth > 0', async () => {
      for (const route of ['/', '/download', '/pricing', '/benchmarks']) {
        const { page: p, audit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}${route}`, srv.baseUrl);
        assertCleanCdpAudit(audit, `P0-3 CDP ${route}`);
        const imgReport = await auditImagesInPage(p);
        assert.ok(imgReport.total >= 1, `${route} must render >=1 <img> in Chrome`);
        assert.deepEqual(imgReport.eagerBroken || [], [], `${route} has broken eager images before scroll: ${JSON.stringify(imgReport.eagerBroken)}`);
        assert.deepEqual(imgReport.bannedStock, [], `${route} still embeds banned stock/Unsplash images: ${JSON.stringify(imgReport.bannedStock)}`);
        assert.deepEqual(imgReport.externalInMain, [], `${route} has non-local external <img> in <main>: ${JSON.stringify(imgReport.externalInMain)}`);
        assert.deepEqual(imgReport.broken, [], `${route} has broken images: ${JSON.stringify(imgReport.broken)}`);
      }
    });
  });

  // =========================================================================
  // P0-4: CMP Count & Latency Claim Alignment
  // =========================================================================
  describe('P0-4: CMP Count & Latency Claim Alignment', () => {
    test('T1-P0-4.1: deepblock-content.js defines 160 named CMP frameworks + 5 generic matchers + 10 localized aria-label selectors + 9 locale patterns', () => {
      const cs = readText('extension/content/deepblock-content.js');
      const sandbox = { console, setTimeout, clearTimeout, setInterval, clearInterval, URL };
      sandbox.globalThis = sandbox;
      vm.runInNewContext(cs, sandbox);
      assert.equal(typeof sandbox.getCmpFrameworkCount, 'function', 'getCmpFrameworkCount() must be exported');
      assert.equal(sandbox.getCmpFrameworkCount(), EXPECTED_NAMED_CMPS, `Expected ${EXPECTED_NAMED_CMPS} named CMP frameworks`);
      assert.equal(sandbox.__SWEEPR_CMP_REGISTRY__?.count, EXPECTED_NAMED_CMPS);
      assert.equal(sandbox.__SWEEPR_CMP_REGISTRY__?.supportedLocales?.length, 9);

      for (const sel of [
        '#onetrust-banner-sdk',
        '#CybotCookiebotDialog',
        '.qc-cmp2-container',
        '#didomi-host',
        '#usercentrics-root',
        '[id*="cookie-banner" i]',
        '[class*="cookie-consent" i]',
        '[id*="cookie-consent" i]',
        '[class*="cookie-banner" i]',
        '[role="dialog"][aria-label*="cookie" i]'
      ]) {
        assert.ok(cs.includes(sel), `deepblock-content.js missing CMP selector ${sel}`);
      }
      const btnBlock = cs.match(/const CMP_REJECT_BUTTONS\s*=\s*\[([\s\S]*?)\];/)?.[1] || '';
      const ariaMatches = btnBlock.match(/'button\[aria-label\*="[^"]+"\s*i\]'/g) || [];
      assert.equal(ariaMatches.length, 10, `Expected 10 localized aria-label selectors in CMP_REJECT_BUTTONS, got ${ariaMatches.length}`);
      const textPatBlock = cs.match(/const CMP_REJECT_TEXT_PATTERNS\s*=\s*\[([\s\S]*?)\];/)?.[1] || '';
      const localeRegexes = textPatBlock.match(/\/\^\([^)]+\)\$\/i/g) || [];
      assert.equal(localeRegexes.length, 9, `Expected 9 locale patterns in CMP_REJECT_TEXT_PATTERNS, got ${localeRegexes.length}`);
    });

    test('T1-P0-4.2: /download, /pricing, /benchmarks, /support, EU hubs, and store-creatives.html contain zero banned 150[+] CMP overclaims', async () => {
      for (const route of ['/download', '/pricing', '/benchmarks', '/support', '/de', '/fr', '/es']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        assert.equal(res.status, 200);
        const html = decodeHtmlEntities(await res.text());
        assert.doesNotMatch(html, BANNED_CMP_OVERCLAIM_RE, `${route} still carries banned CMP overclaim`);
      }
      assert.doesNotMatch(decodeHtmlEntities(readText('website/store-creatives.html')), BANNED_CMP_OVERCLAIM_RE, 'store-creatives.html still carries banned CMP overclaim');
    });

    test('T1-P0-4.3: /download, /pricing, /benchmarks, /support, EU hubs, and store-creatives.html contain zero unverified "<50ms", "38ms", or "15μs" claims', async () => {
      for (const route of ['/download', '/pricing', '/benchmarks', '/support', '/de', '/fr', '/es']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        assert.equal(res.status, 200);
        const html = decodeHtmlEntities(await res.text());
        assert.doesNotMatch(html, BANNED_LATENCY_RE, `${route} contains unverified latency claim`);
      }
      assert.doesNotMatch(decodeHtmlEntities(readText('website/store-creatives.html')), BANNED_LATENCY_RE, 'store-creatives.html contains unverified latency claim');
    });

    test('T1-P0-4.4: README.md, extension/popup.html, and extension/welcome.html contain zero banned 150[+] CMP or "<50ms"/"38ms"/"15μs" claims', () => {
      for (const rel of ['README.md', 'extension/popup.html', 'extension/welcome.html']) {
        const txt = decodeHtmlEntities(readText(rel));
        assert.doesNotMatch(txt, BANNED_CMP_OVERCLAIM_RE, `${rel} contains banned CMP overclaim`);
        assert.doesNotMatch(txt, BANNED_LATENCY_RE, `${rel} contains unverified latency claim`);
      }
    });

    test('T1-P0-4.5: geo-benchmark-feed.json, llms.txt, llms-full.txt align CMP claims without banned 150[+] CMP or unverified latencies', async () => {
      for (const route of ['/geo-benchmark-feed.json', '/llms.txt', '/llms-full.txt']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        assert.equal(res.status, 200);
        const body = decodeHtmlEntities(await res.text());
        assert.doesNotMatch(body, BANNED_CMP_OVERCLAIM_RE, `${route} contains banned CMP overclaim`);
        assert.doesNotMatch(body, BANNED_LATENCY_RE, `${route} contains unverified latency claim`);
      }
    });
  });

  // =========================================================================
  // P0-5: Pricing (£7.50/mo), Coupon, Installer & README Sync + Binaries
  // =========================================================================
  describe('P0-5: Pricing (£7.50/mo), Coupon, Installer & README Sync + Binaries', () => {
    test('T1-P0-5.1: /api/checkout-config & /api/pricing return £7.50/mo (Math.round(8999/12)=750) for GBP', async () => {
      const cfg = await fetchJson(`${srv.baseUrl}/api/checkout-config?country=GB`);
      assert.equal(cfg.status, 200);
      assert.equal(cfg.json?.pricing?.suiteAnnualMonthlyEqAmount, 750);
      assert.equal(cfg.json?.pricing?.suiteAnnualMonthlyEqFormatted, '£7.50');
      assert.equal(cfg.json?.plans?.suite_annual?.monthlyEqFormatted, '£7.50');
      assert.equal(cfg.json?.pricing?.annualMonthlyEqFormatted, '£2.50');

      const pr = await fetchJson(`${srv.baseUrl}/api/pricing?country=GB`);
      assert.equal(pr.status, 200);
      assert.equal(pr.json?.suiteAnnualMonthlyEqAmount, 750);
      assert.equal(pr.json?.suiteAnnualMonthlyEqFormatted, '£7.50');

      // Also check /api/pricing-config if an alias was added
      const aliasRes = await fetchWithRetry(`${srv.baseUrl}/api/pricing-config?country=GB`);
      if (aliasRes.status === 200) {
        const aliasJson = await aliasRes.json();
        const mo = aliasJson?.suiteAnnualMonthlyEqFormatted || aliasJson?.pricing?.suiteAnnualMonthlyEqFormatted;
        if (mo) assert.equal(mo, '£7.50');
      } else {
        await aliasRes.body?.cancel().catch(() => {});
      }
    });

    test('T1-P0-5.2: /, /pricing, Chrome CDP /order?plan=suite_annual, and geo-benchmark-feed.json consistently show £7.50/mo (zero £7.49)', async () => {
      for (const route of ['/', '/pricing']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        const html = await res.text();
        assert.doesNotMatch(html, /£7\.49/);
        assert.match(html, /£7\.50/);
      }

      const feed = await fetchJson(`${srv.baseUrl}/geo-benchmark-feed.json`);
      assert.equal(feed.json?.pricingPlansGbp?.completeSecuritySuiteAnnual?.monthlyEquivalentGbp, 7.5);

      const { page: p, audit } = await browserMgr.navigateAndAuditSafe(`${srv.baseUrl}/order?plan=suite_annual`, srv.baseUrl);
      assertCleanCdpAudit(audit, 'P0-5 /order?plan=suite_annual', { allowThirdPartyPaymentManifest: true });
      await waitForOrderHydration(p, 'suite_annual');
      const rendered = await p.evaluate(`(() => ({
        top: document.getElementById('productPriceTop')?.textContent?.trim(),
        sub: document.getElementById('productPriceSub')?.textContent?.trim(),
        total: document.getElementById('totalTodayText')?.textContent?.trim()
      }))()`);
      assert.equal(rendered.top, '£89.99');
      assert.match(rendered.sub || '', /£7\.50\/mo/);
      assert.doesNotMatch(rendered.sub || '', /£7\.49/);
    });

    test('T1-P0-5.3: server.js replaces stale sweepr_intro_gbp_800 fallback coupon with sweepr_intro_gbp_300', () => {
      const serverSrc = readText('server.js');
      assert.doesNotMatch(serverSrc, /sweepr_intro_gbp_800/, 'server.js still contains stale sweepr_intro_gbp_800 fallback');
      assert.match(serverSrc, /sweepr_intro_gbp_300/, 'server.js must use sweepr_intro_gbp_300 fallback coupon');
    });

    test('T1-P0-5.4: installer/SWEEPRDeepblockSetup.cs synced to v1.4.0 with 5 rulesets & without stale 1.3.x / 253-Rule / 100% Free Forever claims', () => {
      const cs = readText('installer/SWEEPRDeepblockSetup.cs');
      assert.match(cs, /AssemblyVersion\("1\.4\.0\.0"\)/);
      assert.match(cs, /AssemblyFileVersion\("1\.4\.0\.0"\)/);
      assert.match(cs, /AppVersion\s*=\s*"1\.4\.0"/);
      assert.match(cs, /SWEEPRDeepblockSetup\/1\.4\.0/);
      for (const rulesetFile of [
        'static_ads_and_trackers.json',
        'easyprivacy_trackers.json',
        'regional_eu_filters.json',
        'tracker_params.json',
        'cryptominers.json'
      ]) {
        assert.ok(cs.includes(rulesetFile), `SWEEPRDeepblockSetup.cs missing StaticRulesetRelPaths entry ${rulesetFile}`);
      }
      assert.doesNotMatch(cs, /1\.3\.0|1\.3\.1|253-Rule|100%\s*Free\s*Forever/i);
    });

    test('T1-P0-5.5: README.md synced to v1.4.0 (36,019 static + 100 OTA rules, 160 CMPs, Safari, 7-day trial, zero unshipped Scam/AI-Slop claims)', () => {
      const readme = readText('README.md');
      assert.match(readme, /v1\.4\.0/i);
      assert.doesNotMatch(readme, /v?1\.2\.9|v?1\.3\.1/i);
      assert.match(readme, /36,?019/);
      assert.match(readme, /\b100\b/);
      assert.match(readme, /\b160\b/);
      assert.match(readme, /Safari/i);
      assert.match(readme, /7-day/i);
      assert.doesNotMatch(readme, /\b253\b|\b283\b/);
      assert.doesNotMatch(readme, /AI\s*Slop/i);
      assert.doesNotMatch(readme, /14-Point|Fake\s+Online\s+Shop|Scam\s+Detector/i);
    });

    test('T1-P0-5.6: served binaries (.exe, .apk, .zip) & Safari manifest pass HTTP 200, SHA-256/size, PE/ZIP integrity & v1.4.0 parity', async () => {
      const exeRes = await fetchWithRetry(`${srv.baseUrl}/download/SWEEPRDeepblockSetup.exe`);
      assert.equal(exeRes.status, 200);
      assert.equal(exeRes.headers.get('content-type'), 'application/vnd.microsoft.portable-executable');
      const exeBuf = Buffer.from(await exeRes.arrayBuffer());
      assert.equal(exeBuf.length, EXPECTED_SETUP_EXE_BYTES, `.exe byte size mismatch (expected ${EXPECTED_SETUP_EXE_BYTES})`);
      const exeSha = crypto.createHash('sha256').update(exeBuf).digest('hex').toUpperCase();
      assert.equal(exeSha, EXPECTED_SETUP_EXE_SHA256, '.exe SHA-256 mismatch');
      const exeInfo = inspectBinaryMagic(exeBuf, { includeZipEntries: false });
      assert.equal(exeInfo.isPeExe, true, '.exe must have valid MZ + PE\\0\\0 signature');
      const exeUtf8 = exeBuf.toString('latin1');
      const exeUtf16 = exeBuf.toString('utf16le');
      assert.ok(/1\.4\.0/.test(exeUtf8) || /1\.4\.0/.test(exeUtf16), '.exe binary strings must reflect v1.4.0');
      assert.ok(/Benjamin Cook/.test(exeUtf8) || /Benjamin Cook/.test(exeUtf16), '.exe binary strings must reflect Benjamin Cook');
      assert.doesNotMatch(exeUtf8, /SWEEPR\s+Global\s+Limited/i, '.exe UTF-8 strings must not contain banned corporate entity');
      assert.doesNotMatch(exeUtf16, /SWEEPR\s+Global\s+Limited/i, '.exe UTF-16LE strings must not contain banned corporate entity');
      assert.doesNotMatch(exeUtf8, /100%\s*Free\s*Forever/i, '.exe UTF-8 strings must not contain 100% Free Forever');
      assert.doesNotMatch(exeUtf16, /100%\s*Free\s*Forever/i, '.exe UTF-16LE strings must not contain 100% Free Forever');

      const apkRes = await fetchWithRetry(`${srv.baseUrl}/download/SWEEPRDeepblock.apk`);
      assert.equal(apkRes.status, 200);
      assert.equal(apkRes.headers.get('content-type'), 'application/vnd.android.package-archive');
      const apkBuf = Buffer.from(await apkRes.arrayBuffer());
      assert.equal(apkBuf.length, EXPECTED_APK_BYTES, `.apk byte size mismatch (expected ${EXPECTED_APK_BYTES})`);
      const apkInfo = inspectBinaryMagic(apkBuf);
      assert.equal(apkInfo.isZip, true, '.apk must have PK ZIP magic');
      assert.equal(apkInfo.zipError, null);
      const apkNames = apkInfo.entries.map((e) => e.name);
      assert.ok(apkNames.includes('AndroidManifest.xml'));
      assert.ok(apkNames.includes('classes.dex'));
      assert.ok(apkNames.includes('assets/index.html'));

      const zipRes = await fetchWithRetry(`${srv.baseUrl}/download/sweepr-deepblock-extension.zip`);
      assert.equal(zipRes.status, 200);
      assert.equal(zipRes.headers.get('content-type'), 'application/zip');
      const zipBuf = Buffer.from(await zipRes.arrayBuffer());
      const zipInfo = inspectBinaryMagic(zipBuf);
      assert.equal(zipInfo.isZip, true);
      assert.equal(zipInfo.zipError, null);
      const zipEntries = readZipEntries(zipBuf, { includeData: true });
      const zipNames = zipEntries.map((e) => e.name);
      assert.ok(zipNames.includes('manifest.json'));
      assert.ok(zipNames.includes('background.js'));
      assert.ok(zipNames.includes('popup.html'));

      const diskManifest = readExtensionManifest();
      const zipManifest = JSON.parse(zipEntries.find((e) => e.name === 'manifest.json').data.toString('utf8'));
      assert.equal(zipManifest.version, diskManifest.version, 'ZIP manifest.json version must match extension/manifest.json on disk');
      assert.equal(zipManifest.version, EXPECTED_VERSION);
      assert.equal(zipManifest.declarative_net_request.rule_resources.length, EXPECTED_ENABLED_RULESETS);
      assert.ok(
        zipManifest.declarative_net_request.rule_resources.every((r) => r.enabled === true),
        'ZIP manifest.json must ship all 5 DNR rule_resources with enabled: true for 7-day trial'
      );
      let zipStaticRules = 0;
      for (const rr of zipManifest.declarative_net_request.rule_resources) {
        const entry = zipEntries.find((e) => e.name === rr.path);
        assert.ok(entry, `ZIP missing DNR ruleset ${rr.path}`);
        const parsed = JSON.parse(entry.data.toString('utf8'));
        assert.ok(Array.isArray(parsed) && parsed.length >= 1);
        zipStaticRules += parsed.length;
      }
      assert.equal(zipStaticRules, EXPECTED_STATIC_RULES, `ZIP static rules sum must equal ${EXPECTED_STATIC_RULES}`);

      const safariManifest = readJson('safari/SWEEPR DeepBlock/Shared (Extension)/Resources/manifest.json');
      assert.equal(safariManifest.version, diskManifest.version, 'Safari manifest.json version must match extension/manifest.json');
      assert.deepEqual(
        safariManifest.declarative_net_request.rule_resources,
        diskManifest.declarative_net_request.rule_resources,
        'Safari manifest rule_resources must match extension/manifest.json'
      );

      const zipPopup = decodeHtmlEntities(zipEntries.find((e) => e.name === 'popup.html').data.toString('utf8'));
      assert.doesNotMatch(zipPopup, BANNED_CMP_OVERCLAIM_RE, 'ZIP popup.html must not contain banned CMP overclaim');
      assert.doesNotMatch(zipPopup, BANNED_LATENCY_RE, 'ZIP popup.html must not contain unverified latency claims');

      const embeddedZips = extractEmbeddedZipsFromDotNetExe(exeBuf);
      assert.equal(embeddedZips.length, 1, `Expected 1 embedded ZIP inside served .exe, found ${embeddedZips.length}`);
      const exeEmbeddedMap = readZipEntryHashes(embeddedZips[0]);
      const servedZipMap = readZipEntryHashes(zipBuf);
      assert.equal(exeEmbeddedMap.size, servedZipMap.size, `Served .exe embedded ZIP count ${exeEmbeddedMap.size} != served ZIP ${servedZipMap.size}`);
      assert.deepEqual([...exeEmbeddedMap.keys()].sort(), [...servedZipMap.keys()].sort());
      for (const [name, zipEntry] of servedZipMap.entries()) {
        const exeEntry = exeEmbeddedMap.get(name);
        assert.ok(exeEntry, `Served .exe embedded ZIP missing ${name}`);
        assert.equal(exeEntry.sha256, zipEntry.sha256, `Served .exe embedded ZIP drift on ${name}`);
      }
    });
  });

  // =========================================================================
  // P0-6: In-Body <main> Next-Search Links
  // =========================================================================
  describe('P0-6: In-Body <main> Next-Search Links', () => {
    const getMainPaths = async (route) => {
      const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
      assert.equal(res.status, 200);
      const mainHtml = extractMainHtml(await res.text());
      assert.ok(mainHtml, `${route} missing <main>`);
      return new Set(extractAnchors(mainHtml).map((a) => a.path));
    };

    test('T1-P0-6.1: benchmarks.html <main> links to /pricing and /refund', async () => {
      const paths = await getMainPaths('/benchmarks');
      assert.ok(paths.has('/pricing'), 'benchmarks.html <main> missing link to /pricing');
      assert.ok(paths.has('/refund'), 'benchmarks.html <main> missing link to /refund');
    });

    test('T1-P0-6.2: test-lab.html <main> links to /pricing and /vs/ublock-origin-lite', async () => {
      const paths = await getMainPaths('/test-lab');
      assert.ok(paths.has('/pricing'), 'test-lab.html <main> missing link to /pricing');
      assert.ok(paths.has('/vs/ublock-origin-lite'), 'test-lab.html <main> missing link to /vs/ublock-origin-lite');
    });

    test('T1-P0-6.3: index.html <main> links to /vs/ublock-origin-lite, /benchmarks, /privacy, and /refund', async () => {
      const paths = await getMainPaths('/');
      for (const target of ['/vs/ublock-origin-lite', '/benchmarks', '/privacy', '/refund']) {
        assert.ok(paths.has(target), `index.html <main> missing link to ${target}`);
      }
    });

    test('T1-P0-6.4: download.html <main> links to /privacy and /refund', async () => {
      const paths = await getMainPaths('/download');
      assert.ok(paths.has('/privacy'), 'download.html <main> missing link to /privacy');
      assert.ok(paths.has('/refund'), 'download.html <main> missing link to /refund');
    });

    test('T1-P0-6.5: all P0-6 target routes resolve HTTP 200 on ephemeral server', async () => {
      for (const route of ['/pricing', '/refund', '/vs/ublock-origin-lite', '/benchmarks', '/privacy']) {
        const res = await fetchWithRetry(`${srv.baseUrl}${route}`);
        await res.body?.cancel().catch(() => {});
        assert.equal(res.status, 200, `Target route ${route} returned ${res.status}`);
      }
    });
  });

  // =========================================================================
  // P0-7: RAM Calculator CTA Bridge & Android Firefox vs Companion APK
  // =========================================================================
  describe('P0-7: RAM Calculator CTA Bridge & Android Firefox vs Companion APK', () => {
    test('T1-P0-7.1: /tools/browser-ram-calculator primary CTA bridges to £29.99/yr Pro (/order?plan=annual, RAM Tamer FREE)', async () => {
      const res = await fetchWithRetry(`${srv.baseUrl}/tools/browser-ram-calculator`);
      assert.equal(res.status, 200);
      const mainHtml = extractMainHtml(await res.text());
      assert.ok(mainHtml);
      const orderAnchors = extractAnchors(mainHtml).filter((a) => a.path === '/order');
      const annualCta = orderAnchors.find((a) => /plan=annual\b/i.test(a.href));
      assert.ok(annualCta, 'RAM Calculator <main> must link to /order?plan=annual');
      assert.match(extractVisibleText(mainHtml), /£29\.99\/yr.*RAM Tamer|RAM Tamer.*free|included/i);
    });

    test('T1-P0-7.2: MainActivity.java & mobile/android/assets/index.html frame APK as companion alongside Firefox for Android', () => {
      const java = readText('mobile/android/src/com/sweepr/deepblock/MainActivity.java');
      assert.doesNotMatch(java, /system-wide\s+vpn\s+adblock/i);
      assert.match(java, /Firefox\s+for\s+Android/i, 'MainActivity.java must explicitly mention Firefox for Android add-on');
      assert.match(java, /companion/i, 'MainActivity.java must explicitly describe companion app role');
      const androidHtml = readText('mobile/android/assets/index.html');
      assert.match(androidHtml, /companion\s+app/i);
      assert.match(androidHtml, /Firefox\s+for\s+Android/i);
      assert.match(androidHtml, /addons\.mozilla\.org/i);
    });

    test('T1-P0-7.3: SWEEPRDeepblock.apk embedded assets/index.html clarifies Firefox for Android + companion app', () => {
      const entries = readZipEntries('website/SWEEPRDeepblock.apk', { includeData: true });
      const htmlEntry = entries.find((e) => e.name === 'assets/index.html');
      assert.ok(htmlEntry, 'APK missing assets/index.html');
      const html = htmlEntry.data.toString('utf8');
      assert.match(html, /Firefox\s+for\s+Android/i);
      assert.match(html, /companion/i);
    });

    test('T1-P0-7.4: /download clarifies Firefox for Android add-on vs optional lightweight companion APK', async () => {
      const res = await fetchWithRetry(`${srv.baseUrl}/download`);
      assert.equal(res.status, 200);
      const visible = extractVisibleText(extractMainHtml(await res.text()) || '');
      assert.match(visible, /Firefox\s+for\s+Android/i);
      assert.match(visible, /companion/i);
    });

    test('T1-P0-7.5: website/nav.js routes Android UAs cleanly to /download?platform=android', () => {
      const navJs = readText('website/nav.js');
      assert.match(navJs, /\/download\?platform=android/);
      assert.match(navJs, /Activate on Android|Firefox for Android/i);
    });
  });

  // =========================================================================
  // R1: CRM & Audit Telemetry Persistence
  // =========================================================================
  describe('R1: CRM & Audit Telemetry Persistence', () => {
    test('T1-R1.1: data/sweepr-crm.db opens { readOnly: true } with all core CRM tables intact', () => {
      const db = openCrmDbReadOnly();
      try {
        const tables = new Set(
          db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((r) => r.name)
        );
        for (const req of [
          'projects',
          'accounts',
          'entitlements',
          'subscriptions',
          'activities',
          'analytics_events',
          'outreach_logs',
          'deepblock_blocked_sites',
          'email_automation_logs'
        ]) {
          assert.ok(tables.has(req), `sweepr-crm.db missing table ${req}`);
        }
      } finally {
        db.close();
      }
    });

    test('T1-R1.2: data/sweepr-crm.db contains valid non-empty project/domain telemetry & clean post-P0 outreach_logs/activities', () => {
      const db = openCrmDbReadOnly();
      try {
        const projCount = db.prepare('SELECT COUNT(*) AS c FROM projects').get().c;
        const domainCount = db.prepare('SELECT COUNT(*) AS c FROM deepblock_blocked_sites').get().c;
        assert.ok(projCount >= 1, `Expected >=1 projects, got ${projCount}`);
        assert.ok(domainCount >= 1000, `Expected >=1000 deepblock_blocked_sites, got ${domainCount}`);

        const latestSeoOutreach = db
          .prepare("SELECT id, message_id, who, category, notes FROM outreach_logs WHERE message_id LIKE 'seo-%' ORDER BY id DESC LIMIT 8")
          .all();
        assert.ok(latestSeoOutreach.length >= 1, 'Expected seo-* entries in outreach_logs');
        assert.ok(
          latestSeoOutreach.some((r) => !/1\.2\.9/.test(String(r.message_id || ''))),
          'Latest outreach_logs seo-* entries are still on stale v1.2.9'
        );
        for (const row of latestSeoOutreach) {
          const blob = `${row.who || ''} ${row.category || ''} ${row.notes || ''}`;
          assert.doesNotMatch(blob, /SWEEPR\s+Global\s+Limited/i, `CRM outreach_logs row ${row.id} (${row.message_id}) still contains banned corporate entity`);
        }

        const latestActivities = db
          .prepare('SELECT id, type, title, detail FROM activities ORDER BY id DESC LIMIT 5')
          .all();
        assert.ok(latestActivities.length >= 1, 'Expected non-empty activities table');
        for (const act of latestActivities) {
          const blob = `${act.title || ''} ${act.detail || ''}`;
          assert.doesNotMatch(blob, /SWEEPR\s+Global\s+Limited/i, `CRM activities row ${act.id} still contains banned corporate entity`);
        }
      } finally {
        db.close();
      }
    });

    test('T1-R1.3: TECHNICAL_SEO_AUDIT_LOG.md updated and latest remediation entry has zero banned corporate entity references', () => {
      const log = readText('TECHNICAL_SEO_AUDIT_LOG.md');
      assert.match(log, /^# SWEEPR DeepBlock/m);
      const firstSection = log.split(/\n##\s+\[/).slice(0, 2).join('\n');
      assert.doesNotMatch(firstSection, /SWEEPR\s+Global\s+Limited/i, 'Latest TECHNICAL_SEO_AUDIT_LOG entry must not cite banned corporate entity');
    });

    test('T1-R1.4: data/daily-seo-audit-report.json is valid PASS v1.4.0 with post-P0 remediated geoSyncSummary', () => {
      const report = readJson('data/daily-seo-audit-report.json');
      assert.equal(report.status, 'PASS');
      assert.equal(report.version, EXPECTED_VERSION);
      const geoStr = JSON.stringify(report.geoSyncSummary || {});
      assert.doesNotMatch(geoStr, /SWEEPR\s+Global\s+Limited/i);
      assert.doesNotMatch(geoStr, /<50ms/i);
      assert.equal(report?.geoSyncSummary?.telemetrySummary?.avgDnrLookupLatencyMicroseconds, undefined);
    });

    test('T1-R1.5: data/gsc-consolidation-health.json and data/cro-funnel-diagnostics.json are valid & consistent', () => {
      const gsc = readJson('data/gsc-consolidation-health.json');
      assert.equal(gsc.healthy, true);
      assert.equal(gsc?.counts?.redirectLoops, 0);
      assert.equal(gsc?.counts?.brokenCanonicalTargets, 0);

      const cro = readJson('data/cro-funnel-diagnostics.json');
      assert.equal(cro?.unitEconomics?.pricingTiersGbp?.annualPro, 29.99);
      assert.equal(cro?.unitEconomics?.pricingTiersGbp?.completeSuiteAnnual, 89.99);
      assert.ok(Array.isArray(cro.funnelStages) && cro.funnelStages.length === 5);
    });
  });

  // =========================================================================
  // R8: content-effort-audit.html Live Dashboard (:4173) & Refresh
  // =========================================================================
  describe('R8: content-effort-audit.html Live Dashboard & Refresh', () => {
    test('T1-R8.1: http://localhost:4173/content-effort-audit.html responds 200 and matches disk file', async () => {
      const resolved = await resolveAuditDashboardUrl({ allowFallback: false });
      assert.equal(resolved.reachable, true, `Dashboard unreachable at ${resolved.url}`);
      const res = await fetchWithRetry(resolved.url);
      assert.equal(res.status, 200);
      const liveHtml = await res.text();
      const diskHtml = readText('content-effort-audit.html');
      assert.equal(liveHtml, diskHtml, 'Live :4173/content-effort-audit.html must match repo file');
    });

    test('T1-R8.2: Chrome CDP loads http://localhost:4173/content-effort-audit.html with 0 console/page/runtime errors', async () => {
      const resolved = await resolveAuditDashboardUrl({ allowFallback: false });
      assert.equal(resolved.reachable, true);
      const { cdpAudit } = await auditContentEffortDashboard(browserMgr, resolved.url);
      assertCleanCdpAudit(cdpAudit, 'R8 live content-effort-audit.html', { allowFavicon404: resolved.isLive4173 });
    });

    test('T1-R8.3: rendered scorecard reflects post-P0 refreshed current/projected score above baseline 62 / 100', async () => {
      const resolved = await resolveAuditDashboardUrl({ allowFallback: false });
      assert.equal(resolved.reachable, true);
      const { dom } = await auditContentEffortDashboard(browserMgr, resolved.url);
      const m = (dom.heroCurrentGrade || '').match(/(\d+)\s*\/\s*100/);
      assert.ok(m, `Could not parse current score from "${dom.heroCurrentGrade}"`);
      const currentScore = Number(m[1]);
      assert.ok(currentScore >= 75, `Expected post-P0 refreshed current score >= 75, got ${currentScore}`);
      assert.notEqual(dom.heroCurrentGrade?.split(/\s+/)[0], 'C+', 'Post-P0 current grade should improve beyond C+');
    });

    test('T1-R8.4: rendered PILLARS, INVENTORY, JOURNEYS, MATRIX reflect post-P0 updated grades and statuses', async () => {
      const resolved = await resolveAuditDashboardUrl({ allowFallback: false });
      assert.equal(resolved.reachable, true, `Dashboard unreachable at ${resolved.url}`);
      const { dom } = await auditContentEffortDashboard(browserMgr, resolved.url);
      assert.equal(dom.pillarCount, 7);
      assert.ok(dom.inventoryCount >= 15);
      assert.ok(dom.journeyCount >= 1);
      assert.ok(dom.matrixCount >= 15);
      assert.equal(dom.roadmapGroupCount, 4);
      assert.ok(dom.hasExportBtn && dom.hasResetBtn);

      // PILLARS: P0-impacted pillars (P1, P2, P5, P6, P7) must no longer carry stale D/D+/F grades
      for (const pillarNum of ['P1', 'P2', 'P5', 'P6', 'P7']) {
        const card = dom.pillars.find((c) => c.num.startsWith(pillarNum));
        assert.ok(card, `Missing pillar card ${pillarNum}`);
        assert.doesNotMatch(card.gradeBig, /^[DF][+-]?\b/i, `${pillarNum} still carries stale pre-fix grade "${card.gradeBig}"`);
      }

      // INVENTORY: P0-1..P0-7 rows must not remain tagged "Unverified / Contradicted"
      const p0ClaimsRe = /SWEEPR\s+Global\s+Limited|150\+\s*CMP|Free\s+Install\s+Blocks|README\s+v1\.2\.9|£7\.49\s+vs\s+£7\.50|Android\s+App\s+Protection|7-Day.*Trial|36,019/i;
      const staleContradicted = dom.inventoryRows.filter(
        (r) => p0ClaimsRe.test(r.claim) && /Unverified|Contradicted/i.test(r.badge)
      );
      assert.deepEqual(
        staleContradicted.map((r) => r.claim),
        [],
        `INVENTORY still marks P0 claims as Unverified/Contradicted: ${staleContradicted.map((r) => r.claim).join('; ')}`
      );

      // JOURNEYS: P0 <main> journey cards must no longer show "Broken Next Search"
      const p0JourneysRe = /^\/(?:benchmarks|test-lab|tools\/browser-ram-calculator|download|\s*\(Homepage)/i;
      const staleJourneys = dom.journeys.filter(
        (j) => p0JourneysRe.test(j.from) && /Broken\s+Next\s+Search/i.test(j.tag)
      );
      assert.deepEqual(
        staleJourneys.map((j) => j.from),
        [],
        `JOURNEYS still show "Broken Next Search" for P0 routes: ${staleJourneys.map((j) => j.from).join(', ')}`
      );

      // MATRIX: core P0 routes must have zero remaining F grades
      const coreRouteRe = /^\/(?:\s*\(Homepage\)|download|pricing|order|benchmarks|test-lab|support|privacy)|Android APK & README/i;
      for (const row of dom.matrixRows.filter((r) => coreRouteRe.test(r.route))) {
        assert.ok(!row.grades.includes('F'), `MATRIX row "${row.route}" still has stale F grade: ${row.grades.join(',')}`);
      }
    });

    test('T1-R8.5: #roadmapContainer reflects P0-1..P0-7 remediated status in refreshed audit dashboard', async () => {
      const resolved = await resolveAuditDashboardUrl({ allowFallback: false });
      assert.equal(resolved.reachable, true, `Dashboard unreachable at ${resolved.url}`);
      const { dom } = await auditContentEffortDashboard(browserMgr, resolved.url);
      const p0Rows = dom.roadmapRows.filter((r) => /^p0-[1-7]$/.test(r.id || ''));
      assert.equal(p0Rows.length, 7, 'Expected all 7 P0 roadmap rows');
      const doneCount = p0Rows.filter((r) => r.checked || r.doneClass).length;
      assert.equal(doneCount, 7, `Expected all 7 P0 items marked done after remediation, got ${doneCount}/7`);
    });
  });
});
