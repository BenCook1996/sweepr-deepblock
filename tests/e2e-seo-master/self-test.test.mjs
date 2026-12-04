import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import test, { describe } from 'node:test';

import {
  KEPT_HTML_ROUTES,
  ROOT,
  SECRET_SCRUB_KEYS,
  WEBSITE_DIR,
  analyzeHeadings,
  assertCleanCdpAudit,
  auditFooterHub,
  buildScrubbedEnv,
  computeFkglFromHtml,
  countEmDashes,
  countHtmlComments,
  createMasterBrowserManager,
  extractLongTasksFromTraceEvents,
  fetchAuditDashboardHtml,
  fetchJson,
  findBrowserBinary,
  getFreePort,
  isDaily50PackageSafe,
  isDaily50ScriptFrozen,
  isRobotsAllowed,
  parseRobotsTxt,
  resolveHttpTarget,
  resolveMasterAuditDashboardUrl,
  validatePruneGateSitemap,
  validateSpeculationRules,
  wcagContrastRatio
} from './lib/master-harness.mjs';

describe('E2E-SEO-Master Harness & Validator Self-Test', () => {
  test('M-S1: zero conflict with tests/e2e-p0 & tests/e2e-seo, runner scans __dirname, --list & invalid flags behave accurately', async () => {
    const p0Runner = fs.readFileSync(path.join(ROOT, 'tests', 'e2e-p0', 'run-all.mjs'), 'utf8');
    const seoRunner = fs.readFileSync(path.join(ROOT, 'tests', 'e2e-seo', 'run-all.mjs'), 'utf8');
    const masterRunner = fs.readFileSync(path.join(ROOT, 'tests', 'e2e-seo-master', 'run-all.mjs'), 'utf8');

    assert.doesNotMatch(p0Runner, /e2e-seo-master/);
    assert.doesNotMatch(seoRunner, /e2e-seo-master/);
    assert.match(masterRunner, /fs\s*\.\s*readdirSync\(__dirname\)/);
    assert.ok(KEPT_HTML_ROUTES.has('/releases'), 'KEPT_HTML_ROUTES must include /releases');
    assert.ok(KEPT_HTML_ROUTES.has('/glossary'), 'KEPT_HTML_ROUTES must include /glossary');
    assert.ok(fs.existsSync(WEBSITE_DIR), 'WEBSITE_DIR must exist');

    const listRes = spawnSync(process.execPath, [path.join(ROOT, 'tests', 'e2e-seo-master', 'run-all.mjs'), '--list'], {
      cwd: ROOT,
      encoding: 'utf8',
      windowsHide: true
    });
    assert.equal(listRes.status, 0, `--list exited ${listRes.status}: ${listRes.stderr}`);
    assert.match(listRes.stdout, /self-test\.test\.mjs/);
    assert.match(listRes.stdout, /tier1-seo-master\.test\.mjs/);
    assert.match(listRes.stdout, /tier2-boundaries\.test\.mjs/);
    assert.match(listRes.stdout, /tier3-combinations\.test\.mjs/);
    assert.match(listRes.stdout, /tier4-scenarios\.test\.mjs/);

    for (const badArg of ['--tier=', '--tier=99', '--mode=', '--mode=bogus']) {
      const badRes = spawnSync(process.execPath, [path.join(ROOT, 'tests', 'e2e-seo-master', 'run-all.mjs'), badArg], {
        cwd: ROOT,
        encoding: 'utf8',
        windowsHide: true
      });
      assert.equal(badRes.status, 2, `Expected exit 2 for "${badArg}", got ${badRes.status}`);
    }
  });

  test('M-S2: .env empty-string scrub blocks process.loadEnvFile repopulation, getFreePort & E2E_BASE_URL resolver work', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-seo-master-env-'));
    const envFile = path.join(tmpDir, 'synthetic.env');
    const prevKey = process.env.SWEEPR_TEST_SCRUB_VAR;
    const prevUnset = process.env.SWEEPR_TEST_UNSET_VAR;
    const prevBase = process.env.E2E_BASE_URL;
    try {
      fs.writeFileSync(envFile, 'SWEEPR_TEST_SCRUB_VAR=secret_value_123\nSWEEPR_TEST_UNSET_VAR=from_env_456\n', 'utf8');
      process.env.SWEEPR_TEST_SCRUB_VAR = '';
      delete process.env.SWEEPR_TEST_UNSET_VAR;
      process.loadEnvFile(envFile);

      assert.equal(process.env.SWEEPR_TEST_SCRUB_VAR, '', 'Empty-string var must NOT be overwritten by process.loadEnvFile');
      assert.equal(process.env.SWEEPR_TEST_UNSET_VAR, 'from_env_456', 'Unset var is populated by process.loadEnvFile');

      const scrubbed = buildScrubbedEnv();
      for (const k of ['STRIPE_SECRET_KEY', 'META_PIXEL_ID', 'REDDIT_PIXEL_ID', 'SWEEPR_CRM_API_KEY']) {
        assert.ok(SECRET_SCRUB_KEYS.includes(k));
        assert.equal(scrubbed[k], '', `${k} must be scrubbed to empty string`);
      }

      const freePort = await getFreePort();
      assert.ok(Number.isInteger(freePort) && freePort > 0 && freePort < 65536);

      process.env.E2E_BASE_URL = 'https://sweeprdeepblock.com/';
      const target = await resolveHttpTarget();
      assert.equal(target.baseUrl, 'https://sweeprdeepblock.com');
      assert.equal(target.isExternal, true);
      assert.equal(target.isProductionHost, true);
      assert.equal(target.tempDataDir, null);
      await target.stop();
    } finally {
      if (prevKey === undefined) delete process.env.SWEEPR_TEST_SCRUB_VAR;
      else process.env.SWEEPR_TEST_SCRUB_VAR = prevKey;
      if (prevUnset === undefined) delete process.env.SWEEPR_TEST_UNSET_VAR;
      else process.env.SWEEPR_TEST_UNSET_VAR = prevUnset;
      if (prevBase === undefined) delete process.env.E2E_BASE_URL;
      else process.env.E2E_BASE_URL = prevBase;
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  test('M-S3: resolveHttpTarget boots isolated server.js, serves /api/healthz & /api/pricing, and cleans up on stop()', async () => {
    const prevBase = process.env.E2E_BASE_URL;
    delete process.env.E2E_BASE_URL;
    let target;
    let dataDir;
    try {
      target = await resolveHttpTarget();
      dataDir = target.tempDataDir;
      assert.equal(target.isExternal, false);
      assert.ok(dataDir && fs.existsSync(dataDir), 'tempDataDir must exist while isolated server runs');

      const health = await fetchJson(`${target.baseUrl}/api/healthz`);
      assert.equal(health.status, 200);
      assert.equal(health.json.ok, true);
      assert.equal(health.json.service, 'sweepr-deepblock');

      const pricing = await fetchJson(`${target.baseUrl}/api/pricing`);
      assert.equal(pricing.status, 200);
      assert.ok(pricing.json && typeof pricing.json === 'object');

      const autoStatus = await fetchJson(`${target.baseUrl}/api/automations/status`);
      assert.equal(autoStatus.status, 200);
      assert.equal(autoStatus.json.schedulerActive, false, 'CMO scheduler must remain disabled in test server');
    } finally {
      if (prevBase !== undefined) process.env.E2E_BASE_URL = prevBase;
      await target?.stop().catch(() => {});
    }
    assert.ok(dataDir, 'tempDataDir should have been assigned');
    assert.equal(fs.existsSync(dataDir), false, 'stop() must remove tempDataDir');
  });

  test('M-S4: createMasterBrowserManager launches Chrome CDP at 1440x900 & 360x800 and renders cleanly', async () => {
    const bin = findBrowserBinary();
    assert.ok(fs.existsSync(bin), `Browser binary must exist at ${bin}`);

    const prevBase = process.env.E2E_BASE_URL;
    delete process.env.E2E_BASE_URL;
    let target;
    let mgr;
    try {
      target = await resolveHttpTarget();
      mgr = createMasterBrowserManager({ timeoutMs: 60000, retries: 1, targetBaseUrl: target.baseUrl });
      const p0 = await mgr.ensurePage();
      await mgr.setDesktopViewport(p0);
      const homeDesktop = await mgr.navigateAndAuditSafe(`${target.baseUrl}/`, target.origin);
      assertCleanCdpAudit(homeDesktop.audit, 'M-S4 desktop /');
      const desktopDims = await homeDesktop.page.evaluate('({ w: window.innerWidth, h: window.innerHeight })');
      assert.deepEqual(desktopDims, { w: 1440, h: 900 });

      await mgr.setMobileViewport(homeDesktop.page);
      const homeMobile = await mgr.navigateAndAuditSafe(`${target.baseUrl}/pricing`, target.origin);
      assertCleanCdpAudit(homeMobile.audit, 'M-S4 mobile /pricing');
      const mobileDims = await homeMobile.page.evaluate('({ w: window.innerWidth, h: window.innerHeight })');
      assert.deepEqual(mobileDims, { w: 360, h: 800 });
    } finally {
      if (prevBase !== undefined) process.env.E2E_BASE_URL = prevBase;
      await mgr?.close().catch(() => {});
      await target?.stop().catch(() => {});
    }
  });

  test('M-S5: resolveMasterAuditDashboardUrl & fetchAuditDashboardHtml verify audit dashboard with 200 OK and Cache-Control: no-store', async () => {
    const prevAuditUrl = process.env.AUDIT_DASHBOARD_URL;
    delete process.env.AUDIT_DASHBOARD_URL;
    assert.equal(
      resolveMasterAuditDashboardUrl(),
      'http://localhost:4173/sweeprdeepblock-master-seo-audit.html',
      'Default dashboard URL must point to localhost:4173'
    );

    const auditHtmlPath = path.join(ROOT, 'sweeprdeepblock-master-seo-audit.html');
    assert.equal(fs.existsSync(auditHtmlPath), true, 'sweeprdeepblock-master-seo-audit.html must exist at repo root');

    const port = await getFreePort();
    const srv = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      if (reqPath === '/sweeprdeepblock-master-seo-audit.html') {
        const buf = fs.readFileSync(auditHtmlPath);
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
          'Content-Length': String(buf.length)
        });
        res.end(buf);
        return;
      }
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end('Not found');
    });
    await new Promise((resolve, reject) => {
      srv.once('error', reject);
      srv.listen(port, '127.0.0.1', () => resolve());
    });

    try {
      process.env.AUDIT_DASHBOARD_URL = `http://127.0.0.1:${port}/sweeprdeepblock-master-seo-audit.html`;
      const resolved = resolveMasterAuditDashboardUrl();
      assert.equal(resolved, process.env.AUDIT_DASHBOARD_URL);
      const fetched = await fetchAuditDashboardHtml(resolved);
      assert.equal(fetched.status, 200, `Expected 200 from ${resolved}, got ${fetched.status}`);
      assert.match(fetched.contentType, /text\/html/i);
      assert.match(fetched.cacheControl, /no-store/i);
      assert.match(fetched.body, /Sweepr DeepBlock/i);
      assert.match(fetched.body, /const DATA\s*=/);
    } finally {
      if (prevAuditUrl === undefined) delete process.env.AUDIT_DASHBOARD_URL;
      else process.env.AUDIT_DASHBOARD_URL = prevAuditUrl;
      await new Promise((resolve) => {
        srv.closeAllConnections?.();
        srv.close(() => resolve());
      });
    }
  });

  test('M-S6: computeFkglFromHtml unit checks (positive plain prose <=8.5 vs negative jargon >12, version & code protection)', () => {
    const plainHtml = `
      <html><body>
        <nav><p>Ignore nav text with polysyllabic terminology.</p></nav>
        <main>
          <p>Sweepr DeepBlock v1.4.0 blocks YouTube ads and cookie pop-ups.</p>
          <p>Plans start at £29.99 per year across 5 devices, e.g. Chrome 128.0+ and Firefox.</p>
          <ul><li>Email support@sweeprdeepblock.com for fast help.</li><li>Cancel anytime in 1 click.</li></ul>
          <code>const extraordinaryMultisyllabicIdentifier = implementationDetails;</code>
          <nav><nav>Inner nested nav</nav><p>Notwithstanding unprecedented infrastructural complexities.</p></nav>
          <div aria-hidden="true"><div class="inner">Nested hidden</div><p>Extraterritorial telecommunications infrastructure obfuscation.</p></div>
          <span class="sr-only"><span>Nested sr-only</span><p>Antidisestablishmentarianism.</p></span>
        </main>
      </body></html>
    `;
    const plainRes = computeFkglFromHtml(plainHtml);
    assert.equal(plainRes.ok, true);
    assert.ok(plainRes.fkgl <= 8.5, `Expected plain prose FKGL <= 8.5, got ${plainRes.fkgl}`);
    assert.equal(plainRes.sentences, 4, 'Protected v1.4.0, £29.99, e.g., 128.0+, and email must not split sentences');
    assert.doesNotMatch(plainRes.text, /Notwithstanding|Extraterritorial|Antidisestablishmentarianism/i, 'Nested nav/aria-hidden/sr-only blocks must not leak into FKGL prose');

    const denseHtml = `
      <main>
        <p>Notwithstanding unprecedented infrastructural architectural complexities, multidimensional algorithmic obfuscation systematically undermines epistemological comprehension across decentralized institutional conglomerates.</p>
      </main>
    `;
    const denseRes = computeFkglFromHtml(denseHtml);
    assert.equal(denseRes.ok, true);
    assert.ok(denseRes.fkgl > 12, `Expected dense jargon FKGL > 12, got ${denseRes.fkgl}`);
  });

  test('M-S7: WCAG contrast, heading skip, and footer BOFU hub validators catch failures and pass compliant HTML', () => {
    assert.ok(wcagContrastRatio('#ffffff', '#047857') >= 4.5, '#fff on #047857 must pass 4.5:1');
    assert.ok(wcagContrastRatio('rgb(255, 255, 255)', 'rgb(6, 95, 70)') >= 4.5, '#fff on #065f46 must pass');
    assert.ok(wcagContrastRatio('#ffffff', '#10b981') < 4.5, '#fff on #10b981 must fail 4.5:1');
    assert.ok(wcagContrastRatio('#ffffff', '#059669') < 4.5, '#fff on #059669 must fail 4.5:1');
    assert.equal(wcagContrastRatio('#ffffff', 'rgba(0, 0, 0, 0)'), 0, 'Transparent rgba(...,0) background must yield 0 contrast');
    assert.equal(wcagContrastRatio('#ffffff', 'transparent'), 0, 'Transparent keyword background must yield 0 contrast');

    const goodHeadings = analyzeHeadings('<main><h1>Title</h1><h2>Part 1</h2><h3>Sub</h3><h2>Part 2</h2></main>');
    assert.equal(goodHeadings.h1Count, 1);
    assert.equal(goodHeadings.maxLevel, 3);
    assert.equal(goodHeadings.skips.length, 0);

    const badHeadings = analyzeHeadings('<main><h1>Title</h1><h3>Skipped H2</h3><h4>Too Deep</h4></main>');
    assert.ok(badHeadings.skips.length >= 1, 'Must catch H1->H3 skip');
    assert.equal(badHeadings.maxLevel, 4);

    const goodFooterLinks = Array.from({ length: 14 }, (_, i) => `<a href="/vs/total-adblock?i=${i}">Link ${i}</a>`).join('');
    const goodFooter = auditFooterHub(`<footer>${goodFooterLinks}</footer>`);
    assert.equal(goodFooter.ok, true);
    assert.equal(goodFooter.linkCount, 14);

    // Blockquote footer inside <main> must not shadow real site <footer>
    const shadowedFooter = auditFooterHub(
      `<main><blockquote><footer><a href="/pricing">Quote</a></footer></blockquote></main><footer>${goodFooterLinks}</footer>`
    );
    assert.equal(shadowedFooter.ok, true, 'blockquote > footer inside <main> must not shadow site <footer>');
    assert.equal(shadowedFooter.linkCount, 14);

    const onlyBlockquoteFooter = auditFooterHub(
      '<main><blockquote><footer><a href="/pricing">Quote</a></footer></blockquote></main>'
    );
    assert.equal(onlyBlockquoteFooter.ok, false, 'blockquote > footer without site <footer> must fail');

    // 301 consolidation link in <footer> must fail auditFooterHub
    const linksWith301 = `${Array.from({ length: 13 }, (_, i) => `<a href="/vs/total-adblock?i=${i}">L${i}</a>`).join('')}<a href="/test-lab">Legacy 301</a>`;
    const footer301 = auditFooterHub(`<footer>${linksWith301}</footer>`);
    assert.equal(footer301.ok, false, 'Footer containing 301 consolidation link /test-lab must fail');
    assert.ok(footer301.badLinks.includes('/test-lab'));

    const badFooterDump = auditFooterHub(
      '<footer><details><summary>All 95</summary><a href="/site/forbes-com">Forbes</a><a href="https://postyourstartup.com">Badge</a></details></footer>'
    );
    assert.equal(badFooterDump.ok, false);
    assert.equal(badFooterDump.hasDetails, true);
    assert.ok(badFooterDump.badLinks.length >= 2);
  });

  test('M-S8: Speculation Rules (multi-script & array), RFC 9309 robots.txt, comments, em-dash, daily-50 freeze & Prune Gate', () => {
    const validSpecHtml = `<head><script type="speculationrules">${JSON.stringify({
      prerender_until_script: [
        {
          where: {
            and: [
              { href_matches: '/*' },
              { not: { href_matches: '/order*' } },
              { not: { href_matches: '/checkout*' } },
              { not: { href_matches: '/login*' } },
              { not: { href_matches: '/api/*' } },
              { not: { href_matches: '*\\?install=1*' } },
              { not: { selector_matches: '[rel~=nofollow], [download]' } }
            ]
          },
          eagerness: 'moderate',
          expects_no_vary_search: 'params=("utm_source" "utm_medium" "utm_campaign" "ref")'
        }
      ]
    })}</script></head>`;
    assert.equal(validateSpeculationRules(validSpecHtml).ok, true);

    const arrayNotSpecHtml = `<head><script type="speculationrules">${JSON.stringify({
      prerender_until_script: [
        {
          where: {
            and: [
              { href_matches: '/*' },
              { not: { href_matches: ['/order*', '/checkout*', '/login*', '/api/*', '*\\?install=1*'] } },
              { not: { selector_matches: ['[rel~=nofollow], [download]'] } }
            ]
          },
          eagerness: 'moderate',
          expects_no_vary_search: 'params=("utm_source" "utm_medium" "utm_campaign" "ref")'
        }
      ]
    })}</script></head>`;
    assert.equal(validateSpeculationRules(arrayNotSpecHtml).ok, true, 'Array-form not.href_matches must be accepted');

    const arraySplitSelectorSpecHtml = `<head><script type="speculationrules">${JSON.stringify({
      prerender_until_script: [
        {
          where: {
            and: [
              { href_matches: '/*' },
              { not: { href_matches: ['/order*', '/checkout*', '/login*', '/api/*', '*\\?install=1*'] } },
              { not: { selector_matches: ['[rel~=nofollow]', '[download]'] } }
            ]
          },
          eagerness: 'moderate',
          expects_no_vary_search: 'params=("utm_source" "utm_medium" "utm_campaign" "ref")'
        }
      ]
    })}</script></head>`;
    assert.equal(
      validateSpeculationRules(arraySplitSelectorSpecHtml).ok,
      true,
      'Array-form not.selector_matches with separate [rel~=nofollow] and [download] entries must be accepted'
    );

    const twoScriptAttackHtml = `${validSpecHtml}<script type="speculationrules">${JSON.stringify({
      prerender: [{ where: { href_matches: '/*' }, eagerness: 'eager' }]
    })}</script>`;
    assert.equal(validateSpeculationRules(twoScriptAttackHtml).ok, false, 'Unrestricted second speculationrules block must be rejected');

    const unsafeSpecHtml = `<head><script type="speculationrules">${JSON.stringify({
      prerender_until_script: [{ where: { and: [{ href_matches: '/*' }] }, eagerness: 'moderate', expects_no_vary_search: 'utm_source' }]
    })}</script></head>`;
    assert.equal(validateSpeculationRules(unsafeSpecHtml).ok, false);

    // Negative & positive daily-50 freeze checks
    const unfrozenDaily50 = `/**\n * Daily 50 Keyword-Researched Programmatic SEO Page Generator\n */\nconst PLATFORMS = [{ issue: 'frozen scrollbars' }];\nconst countArg = process.argv[2] ? Number(process.argv[2]) : 0;\nrunDaily50(countArg);`;
    assert.equal(isDaily50ScriptFrozen(unfrozenDaily50), false, 'Un-frozen script with "Daily 50" & "frozen scrollbars" & ": 0" must NOT pass');
    assert.equal(
      isDaily50ScriptFrozen('console.log("To stop, call process.exit(0)");\nconst msg = `const DAILY_50_FROZEN = true;`;'),
      false,
      'String/template literals containing process.exit(0) or DAILY_50_FROZEN = true must NOT pass'
    );
    assert.equal(
      isDaily50ScriptFrozen('async function main() {\n  fs.writeFileSync("out.html", "hi");\n  await fetch("https://api.indexnow.org/indexnow");\n  process.exit(0);\n}\nmain();'),
      false,
      'Trailing process.exit(0) after writeFileSync/fetch at end of main() must NOT pass'
    );
    assert.equal(
      isDaily50ScriptFrozen('async function main() {\n  generatePages(50);\n  process.exit(0);\n}\nmain();'),
      false,
      'Trailing process.exit(0) after generate*() call must NOT pass'
    );
    assert.equal(isDaily50ScriptFrozen('process.exit(0);\nasync function main() {\n  fs.writeFileSync("out.html", "hi");\n}'), true);
    assert.equal(isDaily50ScriptFrozen('const DAILY_50_FROZEN = true;\nif (DAILY_50_FROZEN) process.exit(0);'), true);
    assert.equal(isDaily50PackageSafe(JSON.stringify({ scripts: { 'seo:daily-50': 'node scripts/daily-50-seo-pages.mjs 50' } })), false);
    assert.equal(isDaily50PackageSafe(JSON.stringify({ scripts: { 'seo:daily-50': 'echo Disabled && exit 0' } })), true);
    assert.equal(isDaily50PackageSafe(JSON.stringify({ scripts: { start: 'node server.js' } })), true);

    const parsedRobots = parseRobotsTxt(`
User-agent: OAI-SearchBot
Allow: /
Disallow: /order
Disallow: /api/

User-agent: CCBot
Disallow: /
`);
    assert.equal(isRobotsAllowed(parsedRobots, 'CCBot/2.0', '/'), false);
    assert.equal(isRobotsAllowed(parsedRobots, 'OAI-SearchBot/1.0', '/ai-info'), true);
    assert.equal(isRobotsAllowed(parsedRobots, 'OAI-SearchBot/1.0', '/welcome'), true);
    assert.equal(isRobotsAllowed(parsedRobots, 'OAI-SearchBot/1.0', '/order'), false);

    assert.equal(countHtmlComments('<!-- hello --><p>world</p><!-- two -->'), 2);
    assert.equal(countEmDashes('<main><p>Zero dashes here.</p></main>'), 0);
    assert.equal(countEmDashes('<main><p>Bad &mdash; dash — two.</p></main>'), 2);

    assert.equal(validatePruneGateSitemap(['/', '/pricing'], false).ok, true);
    assert.equal(validatePruneGateSitemap(['/', '/ai-info'], false).ok, false);
    assert.equal(validatePruneGateSitemap(['/', '/faq/how-to-block'], false).ok, false);
    assert.equal(validatePruneGateSitemap(['/', '/ai-info', '/deals', '/reddit', '/releases'], true).ok, true);
    assert.equal(validatePruneGateSitemap(['/', '/ai-info', '/deals', '/reddit', '/releases', '/welcome'], true).ok, false);
  });

  test('M-S9: CDP Tracing + LongTask PerformanceObserver deterministically catches inline <head>/<body> 550ms & async 350ms tasks without double-counting', async () => {
    // Unit check: nested EvaluateScript inside RunTask or ParseHTML must NOT be double-counted
    const syntheticRunTask = extractLongTasksFromTraceEvents([
      { ph: 'M', name: 'thread_name', pid: 1, tid: 10, args: { name: 'CrRendererMain' } },
      { ph: 'M', name: 'thread_name', pid: 1, tid: 20, args: { name: 'Chrome_ChildIOThread' } },
      { ph: 'X', name: 'ThreadControllerImpl::RunTask', pid: 1, tid: 10, ts: 1000000, dur: 552000 },
      { ph: 'X', name: 'EvaluateScript', pid: 1, tid: 10, ts: 1001000, dur: 550000 },
      { ph: 'X', name: 'RunTask', pid: 1, tid: 20, ts: 1000000, dur: 700000 }
    ]);
    assert.equal(syntheticRunTask.count, 1, 'Must ignore non-CrRendererMain threads and nested EvaluateScript');
    assert.equal(syntheticRunTask.maxLongTaskMs, 552);
    assert.equal(syntheticRunTask.totalLongTaskMs, 552);

    const syntheticDevToolsOnly = extractLongTasksFromTraceEvents([
      { ph: 'M', name: 'thread_name', pid: 2, tid: 30, args: { name: 'CrRendererMain' } },
      { ph: 'X', name: 'ParseHTML', pid: 2, tid: 30, ts: 2000000, dur: 557000 },
      { ph: 'X', name: 'EvaluateScript', pid: 2, tid: 30, ts: 2002000, dur: 553000 }
    ]);
    assert.equal(syntheticDevToolsOnly.count, 1, 'Nested EvaluateScript inside ParseHTML must not double-count');
    assert.equal(syntheticDevToolsOnly.maxLongTaskMs, 557);

    const port = await getFreePort();
    const srv = http.createServer((req, res) => {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      if ((req.url || '/').startsWith('/head550')) {
        res.end(`<!doctype html><html><head><script>
          (function () {
            const t0 = performance.now();
            while (performance.now() - t0 < 550) {}
          })();
        </script></head><body><h1>Head 550ms</h1></body></html>`);
        return;
      }
      if ((req.url || '/').startsWith('/body550')) {
        res.end(`<!doctype html><html><body><h1>Body 550ms</h1><script>
          (function () {
            const t0 = performance.now();
            while (performance.now() - t0 < 550) {}
          })();
        </script></body></html>`);
        return;
      }
      if ((req.url || '/').startsWith('/slow')) {
        res.end(`<!doctype html><html><body><h1>Slow</h1><script>
          window.__slowSpinDone = false;
          setTimeout(function () {
            const t0 = performance.now();
            while (performance.now() - t0 < 350) {}
            window.__slowSpinDone = true;
          }, 20);
        </script></body></html>`);
        return;
      }
      res.end('<!doctype html><html><body><h1>Fast</h1></body></html>');
    });
    await new Promise((resolve, reject) => {
      srv.once('error', reject);
      srv.listen(port, '127.0.0.1', () => resolve());
    });

    const baseUrl = `http://127.0.0.1:${port}`;
    const mgr = createMasterBrowserManager({ timeoutMs: 60000, retries: 1, targetBaseUrl: baseUrl });
    try {
      const head550 = await mgr.navigateAndAuditSafe(`${baseUrl}/head550`, baseUrl, { traceLongTasks: true });
      assertCleanCdpAudit(head550.audit, 'M-S9 /head550');
      assert.equal(head550.audit.tracingCaptured, true, 'CDP Tracing must capture /head550');
      assert.ok(head550.audit.maxLongTaskMs >= 200, `Expected /head550 maxLongTaskMs >= 200ms, got ${head550.audit.maxLongTaskMs}ms`);
      assert.ok(head550.audit.totalLongTaskMs >= 200, `Expected /head550 totalLongTaskMs >= 200ms, got ${head550.audit.totalLongTaskMs}ms`);
      assert.ok(head550.audit.totalLongTaskMs < 950, `Expected /head550 not double-counted (<950ms), got ${head550.audit.totalLongTaskMs}ms`);

      const body550 = await mgr.navigateAndAuditSafe(`${baseUrl}/body550`, baseUrl, { traceLongTasks: true });
      assertCleanCdpAudit(body550.audit, 'M-S9 /body550');
      assert.equal(body550.audit.tracingCaptured, true, 'CDP Tracing must capture /body550');
      assert.ok(body550.audit.maxLongTaskMs >= 200, `Expected /body550 maxLongTaskMs >= 200ms, got ${body550.audit.maxLongTaskMs}ms`);
      assert.ok(body550.audit.totalLongTaskMs >= 200, `Expected /body550 totalLongTaskMs >= 200ms, got ${body550.audit.totalLongTaskMs}ms`);
      assert.ok(body550.audit.totalLongTaskMs < 950, `Expected /body550 not double-counted (<950ms), got ${body550.audit.totalLongTaskMs}ms`);

      const slow = await mgr.navigateAndAuditSafe(`${baseUrl}/slow`, baseUrl, { traceLongTasks: true });
      assertCleanCdpAudit(slow.audit, 'M-S9 /slow');
      assert.equal(slow.audit.longTaskObserverInstalled, true, 'PerformanceObserver must be installed before page script');
      assert.equal(slow.audit.tracingCaptured, true, 'CDP Tracing must capture /slow');
      const spinDone = await slow.page.evaluate('Boolean(window.__slowSpinDone)');
      assert.equal(spinDone, true, '350ms spin loop must have completed before collectLongTasks');
      assert.ok(slow.audit.maxLongTaskMs >= 200, `Expected maxLongTaskMs >= 200ms on 350ms spin loop, got ${slow.audit.maxLongTaskMs}ms`);
      assert.ok(slow.audit.totalLongTaskMs >= 200, `Expected totalLongTaskMs >= 200ms, got ${slow.audit.totalLongTaskMs}ms`);
      assert.ok(slow.audit.networkRequests.some((u) => u.includes('/slow')), 'networkRequests must capture /slow URL');

      const fast = await mgr.navigateAndAuditSafe(`${baseUrl}/fast`, baseUrl, { traceLongTasks: true });
      assertCleanCdpAudit(fast.audit, 'M-S9 /fast');
      assert.equal(fast.audit.longTaskObserverInstalled, true);
      assert.equal(fast.audit.tracingCaptured, true);
      assert.ok(fast.audit.maxLongTaskMs < 200, `Expected fast page maxLongTaskMs < 200ms, got ${fast.audit.maxLongTaskMs}ms`);
      assert.ok(fast.audit.totalLongTaskMs < 200, `Expected fast page totalLongTaskMs < 200ms, got ${fast.audit.totalLongTaskMs}ms`);
    } finally {
      await mgr.close().catch(() => {});
      await new Promise((resolve) => {
        srv.closeAllConnections?.();
        srv.close(() => resolve());
      });
    }
  });
});
