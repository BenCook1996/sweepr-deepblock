import http from 'node:http';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test, { describe } from 'node:test';
import zlib from 'node:zlib';

import {
  BANNED_LATENCY_RE,
  CANONICAL_ORIGIN,
  ROOT,
  WEBSITE_DIR,
  assertCleanCdpAudit,
  auditContentEffortDashboard,
  auditImagesInPage,
  computeMonthlyEqMinor,
  createSharedBrowserManager,
  decodeHtmlEntities,
  extractAboveTheFoldSnippet,
  extractAnchors,
  extractHeaderFooterHtml,
  extractImgSources,
  extractMainHtml,
  fetchJson,
  findBrowserBinary,
  formatCurrencyMinor,
  getFreePort,
  inspectBinaryMagic,
  launchHeadlessBrowserWithRetry,
  readZipEntries,
  removeDirSafe,
  startEphemeralServerWithRetry,
  startStaticAuditServer
} from './p0-helpers.mjs';

function buildSyntheticZipBuffer(entries) {
  const localParts = [];
  const cdParts = [];
  let offset = 0;

  for (const item of entries) {
    const nameBuf = Buffer.from(item.name, 'utf8');
    const rawBuf = Buffer.isBuffer(item.content) ? item.content : Buffer.from(item.content, 'utf8');
    const compressedBuf = item.deflate ? zlib.deflateRawSync(rawBuf) : rawBuf;
    const method = item.deflate ? 8 : 0;

    const lfh = Buffer.alloc(30);
    lfh.writeUInt32LE(0x04034b50, 0);
    lfh.writeUInt16LE(20, 4);
    lfh.writeUInt16LE(0, 6);
    lfh.writeUInt16LE(method, 8);
    lfh.writeUInt16LE(0, 10);
    lfh.writeUInt16LE(0, 12);
    lfh.writeUInt32LE(0, 14);
    lfh.writeUInt32LE(compressedBuf.length, 18);
    lfh.writeUInt32LE(rawBuf.length, 22);
    lfh.writeUInt16LE(nameBuf.length, 26);
    lfh.writeUInt16LE(0, 28);

    localParts.push(lfh, nameBuf, compressedBuf);

    const cd = Buffer.alloc(46);
    cd.writeUInt32LE(0x02014b50, 0);
    cd.writeUInt16LE(20, 4);
    cd.writeUInt16LE(20, 6);
    cd.writeUInt16LE(0, 8);
    cd.writeUInt16LE(method, 10);
    cd.writeUInt16LE(0, 12);
    cd.writeUInt16LE(0, 14);
    cd.writeUInt32LE(0, 16);
    cd.writeUInt32LE(compressedBuf.length, 20);
    cd.writeUInt32LE(rawBuf.length, 24);
    cd.writeUInt16LE(nameBuf.length, 28);
    cd.writeUInt16LE(0, 30);
    cd.writeUInt16LE(0, 32);
    cd.writeUInt16LE(0, 34);
    cd.writeUInt16LE(0, 36);
    cd.writeUInt32LE(0, 38);
    cd.writeUInt32LE(offset, 42);

    cdParts.push(cd, nameBuf);
    offset += lfh.length + nameBuf.length + compressedBuf.length;
  }

  const cdBuf = Buffer.concat(cdParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(cdBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, cdBuf, eocd]);
}

describe('E2E-P0 Harness Self-Test (independent of M1-M4 state)', () => {
  test('S1: zero conflict with tests/e2e-seo/run-all.mjs & tests/e2e-helpers.mjs exports', async () => {
    const seoRunner = fs.readFileSync(path.join(ROOT, 'tests', 'e2e-seo', 'run-all.mjs'), 'utf8');
    assert.match(seoRunner, /fs\s*\.\s*readdirSync\(__dirname\)/, 'e2e-seo runner must scan only its own __dirname');
    assert.doesNotMatch(seoRunner, /e2e-p0/, 'e2e-seo runner must not reference e2e-p0');

    const helpersMod = await import('../e2e-helpers.mjs');
    for (const sym of [
      'ROOT',
      'WEBSITE_DIR',
      'CANONICAL_ORIGIN',
      'getFreePort',
      'startEphemeralServer',
      'launchHeadlessBrowser',
      'removeDirSafe',
      'readExtensionManifest',
      'readDynamicDeltaVersion',
      'extractAllMetaTags',
      'extractJsonLdBlocks',
      'collectJsonLdTypes',
      'collectJsonLdFields',
      'extractVisibleText',
      'runConcurrent',
      'findBrowserBinary'
    ]) {
      assert.ok(sym in helpersMod, `tests/e2e-helpers.mjs missing export "${sym}"`);
    }
    assert.equal(CANONICAL_ORIGIN, 'https://sweeprdeepblock.com');
    assert.ok(fs.existsSync(WEBSITE_DIR), 'WEBSITE_DIR must exist');
  });

  test('S2: run-all.mjs --list exits 0 and empty --tier= exits 2', () => {
    const res = spawnSync(process.execPath, [path.join(ROOT, 'tests', 'e2e-p0', 'run-all.mjs'), '--list'], {
      cwd: ROOT,
      encoding: 'utf8',
      windowsHide: true
    });
    assert.equal(res.status, 0, `run-all --list exited ${res.status}: ${res.stderr}`);
    assert.match(res.stdout, /self-test\.test\.mjs/);
    assert.match(res.stdout, /tier1-p0-features\.test\.mjs/);
    assert.match(res.stdout, /--self-test/);

    for (const badArg of ['--tier=', '--tier=,', '--tier=99']) {
      const badRes = spawnSync(process.execPath, [path.join(ROOT, 'tests', 'e2e-p0', 'run-all.mjs'), badArg], {
        cwd: ROOT,
        encoding: 'utf8',
        windowsHide: true
      });
      assert.equal(badRes.status, 2, `Expected exit 2 for "${badArg}", got ${badRes.status}`);
    }
  });

  test('S3: extractMainHtml / extractHeaderFooterHtml / extractAnchors isolate <main>, strip <script>/<style>, reject off-origin & handle quoted >', () => {
    const syntheticHtml = `
      <!doctype html>
      <html>
        <body>
          <script>const decoy = "<main><a href='/pricing'>Fake Script Main</a></main>";</script>
          <style>/* <a href="/refund">Fake Style Link</a> */</style>
          <nav><a href="/pricing">Nav Pricing</a></nav>
          <main data-note="a > b">
            <script>const innerDecoy = '<a href="/secret">Fake</a><img src="/fake.png">';</script>
            <header><h1>Hero Title</h1><a href="/benchmarks/">Main Header Link</a></header>
            <p>Core body <a title="1 > 0" href="/vs/ublock-origin-lite?src=hero#top">Compare uBOL</a></p>
            <p><a href="https://evil.example/refund">Evil Off-Origin</a> <a href="https://sweeprdeepblock.com/privacy/">Canonical Privacy</a></p>
            <img src="/screenshots/deepblock-popup-real.png" alt="In-page screenshot" width="800" height="450" />
          </main>
          <section id="features"><a href="/outside-main">Outside Main</a></section>
          <footer>
            <a href="/privacy">Privacy Policy</a>
            <a href="/refund">Refund Policy</a>
          </footer>
        </body>
      </html>
    `;

    const mainHtml = extractMainHtml(syntheticHtml);
    assert.ok(mainHtml, 'extractMainHtml should return inner <main> HTML');
    const mainAnchors = extractAnchors(mainHtml);
    const mainLinks = mainAnchors.map((a) => a.path).filter(Boolean);
    assert.deepEqual(mainLinks, ['/benchmarks', '/vs/ublock-origin-lite', '/privacy']);
    assert.ok(!mainLinks.includes('/pricing'), 'nav /pricing link must NOT leak into extractMainHtml');
    assert.ok(!mainLinks.includes('/refund'), 'off-origin evil.example/refund & footer /refund must NOT appear');
    assert.ok(!mainLinks.includes('/secret'), 'inner <script> anchor must NOT be extracted');
    assert.ok(!mainLinks.includes('/outside-main'), 'post-</main> section link must NOT leak into extractMainHtml');

    const evilAnchor = mainAnchors.find((a) => a.href.includes('evil.example'));
    assert.ok(evilAnchor && evilAnchor.isSameOrigin === false && evilAnchor.path === '', 'Off-origin URL must have empty path');

    const hfHtml = extractHeaderFooterHtml(syntheticHtml);
    const hfLinks = extractAnchors(hfHtml).map((a) => a.path);
    assert.ok(hfLinks.includes('/pricing'), 'nav link must appear in extractHeaderFooterHtml');
    assert.ok(hfLinks.includes('/privacy'), 'footer link must appear in extractHeaderFooterHtml');
    assert.ok(!hfLinks.includes('/benchmarks'), 'inner <header> inside <main> must NOT leak into extractHeaderFooterHtml');

    const imgs = extractImgSources(mainHtml);
    assert.equal(imgs.length, 1);
    assert.equal(imgs[0].src, '/screenshots/deepblock-popup-real.png');
    assert.equal(imgs[0].alt, 'In-page screenshot');

    const foldText = extractAboveTheFoldSnippet(syntheticHtml, 40);
    assert.match(foldText, /^Hero Title/);

    // Verify unclosed <!-- inside <script> does not swallow subsequent <main> HTML
    const scriptCommentHtml = `<script>const c = '<!--';</script><main><a href="/pricing">Real Link</a></main>`;
    const parsedScriptCommentMain = extractMainHtml(scriptCommentHtml);
    assert.ok(parsedScriptCommentMain, 'Unclosed <!-- in <script> must not swallow <main>');
    assert.deepEqual(extractAnchors(parsedScriptCommentMain).map((a) => a.path), ['/pricing']);

    // Verify spaced latency variants (e.g. &lt; 50 milliseconds) are caught
    assert.match(decodeHtmlEntities('<p>Rejects in &lt; 50 milliseconds</p>'), BANNED_LATENCY_RE);

    // Regression guards for out-of-range numeric entities and single-pass &amp; decoding
    assert.equal(decodeHtmlEntities('&#99999999;'), '&#99999999;');
    assert.equal(decodeHtmlEntities('&#x110000;'), '&#x110000;');
    assert.equal(decodeHtmlEntities('&amp;pound;29.99'), '&pound;29.99');
    assert.equal(decodeHtmlEntities('&amp;lt;50ms'), '&lt;50ms');
  });

  test('S4: inspectBinaryMagic & readZipEntries validate PE\\0\\0 signature, OOB ZIP bounds, synthetic archives and clean up', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-p0-selftest-'));
    try {
      const fakeMzPath = path.join(tmpDir, 'fake-mz.exe');
      const fakeMzBuf = Buffer.alloc(128, 0);
      fakeMzBuf[0] = 0x4d;
      fakeMzBuf[1] = 0x5a;
      fs.writeFileSync(fakeMzPath, fakeMzBuf);
      const fakeMzInfo = inspectBinaryMagic(fakeMzPath);
      assert.equal(fakeMzInfo.isPeExe, false, 'MZ-only buffer without PE\\0\\0 signature must return isPeExe: false');

      const exePath = path.join(tmpDir, 'synthetic.exe');
      const exeBuf = Buffer.alloc(128, 0);
      exeBuf[0] = 0x4d; // M
      exeBuf[1] = 0x5a; // Z
      exeBuf.writeUInt32LE(64, 60); // e_lfanew -> offset 64
      exeBuf.write('PE\0\0', 64, 'ascii');
      fs.writeFileSync(exePath, exeBuf);

      const exeInfo = inspectBinaryMagic(exePath);
      assert.equal(exeInfo.isPeExe, true);
      assert.equal(exeInfo.eLfanew, 64);
      assert.equal(exeInfo.isZip, false);
      assert.equal(exeInfo.magicAscii, 'MZ');

      const zipPath = path.join(tmpDir, 'synthetic.zip');
      const zipBuf = buildSyntheticZipBuffer([
        { name: 'manifest.json', content: '{"version":"1.4.0"}', deflate: true },
        { name: 'assets/index.html', content: '<h1>Companion</h1>', deflate: false }
      ]);
      fs.writeFileSync(zipPath, zipBuf);

      const zipInfo = inspectBinaryMagic(zipPath);
      assert.equal(zipInfo.isZip, true);
      assert.equal(zipInfo.isPeExe, false);
      assert.equal(zipInfo.zipError, null);
      assert.deepEqual(
        zipInfo.entries.map((e) => e.name),
        ['manifest.json', 'assets/index.html']
      );

      const entriesWithData = readZipEntries(zipPath, { includeData: true });
      assert.equal(entriesWithData[0].data.toString('utf8'), '{"version":"1.4.0"}');
      assert.equal(entriesWithData[1].data.toString('utf8'), '<h1>Companion</h1>');

      // Crafted Central Directory entry with out-of-bounds nameLen=50000
      const oobCd = Buffer.alloc(46);
      oobCd.writeUInt32LE(0x02014b50, 0);
      oobCd.writeUInt16LE(50000, 28);
      const oobEocd = Buffer.alloc(22);
      oobEocd.writeUInt32LE(0x06054b50, 0);
      oobEocd.writeUInt16LE(1, 8);
      oobEocd.writeUInt16LE(1, 10);
      oobEocd.writeUInt32LE(46, 12);
      oobEocd.writeUInt32LE(0, 16);
      const oobZip = Buffer.concat([oobCd, oobEocd]);
      assert.throws(() => readZipEntries(oobZip), /out of bounds/i);

      const corruptPath = path.join(tmpDir, 'corrupt.bin');
      fs.writeFileSync(corruptPath, Buffer.from('not-a-binary'));
      const corruptInfo = inspectBinaryMagic(corruptPath);
      assert.equal(corruptInfo.isPeExe, false);
      assert.equal(corruptInfo.isZip, false);
      assert.throws(() => readZipEntries(corruptPath), /too small|EOCD/i);
    } finally {
      await removeDirSafe(tmpDir, 10, 100);
      assert.equal(fs.existsSync(tmpDir), false, 'synthetic temp dir must be cleaned up');
    }
  });

  test('S5: Math.round currency monthly-eq helper computes £7.50 & £2.50 accurately', () => {
    const suiteMo = computeMonthlyEqMinor(8999, 12);
    assert.equal(suiteMo, 750);
    assert.equal(formatCurrencyMinor(suiteMo, { symbol: '£' }), '£7.50');

    const annualMo = computeMonthlyEqMinor(2999, 12);
    assert.equal(annualMo, 250);
    assert.equal(formatCurrencyMinor(annualMo, { symbol: '£' }), '£2.50');

    const usdMo = computeMonthlyEqMinor(10999, 12);
    assert.equal(usdMo, 917);
    assert.equal(formatCurrencyMinor(usdMo, { symbol: '$' }), '$9.17');

    const jpyMo = computeMonthlyEqMinor(8220, 12);
    assert.equal(jpyMo, 685);
    assert.equal(formatCurrencyMinor(jpyMo, { symbol: '¥', zeroDecimal: true }), '¥685');
  });

  test('S6: startEphemeralServer boots, disables CMO scheduler, serves /api/healthz 200 { ok: true }, and cleans tempDataDir on stop()', async () => {
    const portProbe = await getFreePort();
    assert.ok(portProbe > 0);

    let srv;
    let dataDir;
    try {
      srv = await startEphemeralServerWithRetry();
      dataDir = srv.tempDataDir;
      assert.ok(fs.existsSync(dataDir), 'tempDataDir must exist while server runs');
      const { status, json } = await fetchJson(`${srv.baseUrl}/api/healthz`);
      assert.equal(status, 200);
      assert.equal(json.ok, true);
      const autoStatus = await fetchJson(`${srv.baseUrl}/api/automations/status`);
      assert.equal(autoStatus.status, 200);
      assert.equal(autoStatus.json.ok, true);
      assert.equal(autoStatus.json.schedulerActive, false, 'Ephemeral server must keep CMO scheduler disabled');
    } finally {
      await srv?.stop().catch(() => {});
    }
    assert.ok(dataDir, 'tempDataDir must have been created');
    assert.equal(fs.existsSync(dataDir), false, 'stop() must remove tempDataDir');
  });

  test('S7: launchHeadlessBrowser navigates to ephemeral /api/healthz & audit dashboard and cleans userDataDir', async () => {
    const bin = findBrowserBinary();
    assert.ok(fs.existsSync(bin), `Browser binary must exist at ${bin}`);

    let srv;
    let staticAudit;
    let browser;
    let page;
    let userDataDir;

    try {
      srv = await startEphemeralServerWithRetry();
      staticAudit = await startStaticAuditServer();
      browser = await launchHeadlessBrowserWithRetry();
      userDataDir = browser.userDataDir;

      page = await browser.newPage();
      const healthAudit = await page.navigateAndAudit(`${srv.baseUrl}/api/healthz`, srv.baseUrl);
      assertCleanCdpAudit(healthAudit, 'self-test /api/healthz');
      const evalSum = await page.evaluate('1 + 1');
      assert.equal(evalSum, 2);

      const { cdpAudit, dom } = await auditContentEffortDashboard(page, staticAudit.url);
      assertCleanCdpAudit(cdpAudit, 'self-test static content-effort-audit.html');
      assert.ok(dom.heroCurrentGrade, 'content-effort-audit.html must render #heroCurrentGrade');
      assert.ok(dom.pillarCount === 7, `expected 7 pillars, got ${dom.pillarCount}`);
      assert.ok(dom.roadmapCount >= 7, `expected >=7 roadmap tasks, got ${dom.roadmapCount}`);
    } finally {
      await page?.close().catch(() => {});
      await browser?.close().catch(() => {});
      await staticAudit?.stop().catch(() => {});
      await srv?.stop().catch(() => {});
    }

    if (userDataDir && fs.existsSync(userDataDir)) {
      await removeDirSafe(userDataDir, 30, 200);
    }
    assert.ok(userDataDir, 'browser.userDataDir must be set');
    assert.equal(fs.existsSync(userDataDir), false, 'browser.close() must remove userDataDir');
  });

  test('S8: createSharedBrowserManager stubs external third-party https:// requests without 45s timeout while catching banned/external <main> images', async () => {
    const png1x1 = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
      'base64'
    );
    const mockSrv = http.createServer((req, res) => {
      if (req.url === '/favicon.ico') {
        res.writeHead(204, { 'Content-Length': 0 });
        res.end();
        return;
      }
      if (req.url === '/local.png') {
        res.writeHead(200, { 'Content-Type': 'image/png', 'Content-Length': png1x1.length });
        res.end(png1x1);
        return;
      }
      if (req.url === '/clean') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(
          '<!doctype html><html><body>' +
            '<main><img src="/local.png" alt="Local"></main>' +
            '<footer><img src="https://postyourstartup.com/api/badge/sweepr-deepblock?theme=light" alt="Badge"><img src="https://192.0.2.1/hang.png" alt="Slow"></footer>' +
            '</body></html>'
        );
        return;
      }
      if (req.url === '/unsplash-decoy') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(
          '<!doctype html><html><body>' +
            '<main><img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb" alt="Stock"></main>' +
            '</body></html>'
        );
        return;
      }
      res.writeHead(404);
      res.end('Not found');
    });

    await new Promise((resolve, reject) => {
      mockSrv.once('error', reject);
      mockSrv.listen(0, '127.0.0.1', () => resolve());
    });

    const mgr = createSharedBrowserManager({ timeoutMs: 60000, retries: 1 });
    try {
      const port = mockSrv.address().port;
      const origin = `http://127.0.0.1:${port}`;

      await mgr.ensurePage();
      const t0 = Date.now();
      const { page: p1, audit: audit1 } = await mgr.navigateAndAuditSafe(`${origin}/clean`, origin, 10000);
      const elapsedMs = Date.now() - t0;
      assert.ok(elapsedMs < 10000, `External third-party images must not stall Page.loadEventFired (${elapsedMs}ms)`);
      assertCleanCdpAudit(audit1, 'S8 /clean');
      const rep1 = await auditImagesInPage(p1);
      assert.equal(rep1.total, 3);
      assert.deepEqual(rep1.broken, []);
      assert.deepEqual(rep1.externalInMain, []);
      assert.deepEqual(rep1.bannedStock, []);

      const { page: p2, audit: audit2 } = await mgr.navigateAndAuditSafe(`${origin}/unsplash-decoy`, origin, 10000);
      assertCleanCdpAudit(audit2, 'S8 /unsplash-decoy');
      const rep2 = await auditImagesInPage(p2);
      assert.equal(rep2.bannedStock.length, 1, 'images.unsplash.com must still be flagged in bannedStock');
      assert.equal(rep2.externalInMain.length, 1, 'external image in <main> must still be flagged in externalInMain');
    } finally {
      await mgr.close().catch(() => {});
      await new Promise((resolve) => {
        mockSrv.closeAllConnections?.();
        mockSrv.close(() => resolve());
      }).catch(() => {});
    }
  });
});
