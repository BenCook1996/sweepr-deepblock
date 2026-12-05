// D3 (owner decision 7, P1-5): the Suite block on /checkout/success shows "Download Sweepr VPN" and
// "Download Sweepr Cleaner" buttons. Without JS they go to the download hubs; a small inline script
// swaps in the file or store page for the visitor's OS. SUITE_VPN_DOWNLOAD_URL /
// SUITE_CLEANER_DOWNLOAD_URL only override the hub (https on sweeprvpn.com / sweeprcleaner.com only). Non-Suite plans show no Suite block.
// Rendering runs in a child process so server.js timers never touch the test process.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const tempDirs = [];

after(() => {
  for (const d of tempDirs) fs.rmSync(d, { recursive: true, force: true });
});

const VPN_HUB = 'https://sweeprvpn.com/download';
const CLEANER_HUB = 'https://sweeprcleaner.com/download';
const KEY = 'SWEEPR-DB-A1B2-C3D4-E5F6';

function render(plan, env = {}) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'd3-suite-'));
  tempDirs.push(dataDir);
  const acc = { plan, licenseKey: KEY, email: 'buyer@example.com', stripe_subscription_id: 'sub_d3_' + plan };
  const code =
    "const r = require('./server.js').renderCheckoutSuccessPage(" + JSON.stringify(acc) +
    ", { amountPaidMinor: 8999, currency: 'gbp' }, null);" +
    'process.stdout.write(r, () => process.exit(0));';
  const res = spawnSync(process.execPath, ['-e', code], {
    cwd: ROOT,
    encoding: 'utf8',
    env: {
      ...process.env,
      SUITE_VPN_DOWNLOAD_URL: '',
      SUITE_CLEANER_DOWNLOAD_URL: '',
      ...env,
      NODE_ENV: 'test',
      DISABLE_CMO_AUTOPILOT: '1',
      DISABLE_CMO_SCHEDULER: 'true',
      DATA_DIR: dataDir
    },
    timeout: 30000
  });
  assert.equal(res.status, 0, res.stderr);
  return res.stdout;
}

function pickerScript(html) {
  const m = html.match(/<script id="suiteDownloadPicker">([\s\S]*?)<\/script>/);
  assert.ok(m, 'suiteDownloadPicker script present');
  return m[1];
}

function buttonHref(html, app) {
  const m = html.match(new RegExp(`<a href="([^"]*)" data-suite-app="${app}"`));
  assert.ok(m, `${app} button present`);
  return m[1];
}

function runPicker(html, { userAgent, platform, maxTouchPoints }) {
  const anchors = ['vpn', 'cleaner'].map((app) => {
    const attrs = { 'data-suite-app': app, href: buttonHref(html, app) };
    return { getAttribute: (k) => attrs[k], setAttribute: (k, v) => { attrs[k] = v; }, attrs };
  });
  const context = {
    navigator: { userAgent, platform, maxTouchPoints },
    document: {
      querySelectorAll: (sel) => {
        assert.equal(sel, 'a[data-suite-app]');
        return anchors;
      }
    }
  };
  vm.runInNewContext(pickerScript(html), context);
  return { vpn: anchors[0].attrs.href, cleaner: anchors[1].attrs.href };
}

const suiteHtml = render('suite_annual');

const MAC_SAFARI = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15';
const CASES = [
  {
    name: 'Windows Chrome',
    nav: { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', platform: 'Win32', maxTouchPoints: 0 },
    vpn: 'https://sweeprvpn.com/download/SWEEPRVPN.exe',
    cleaner: 'https://sweeprcleaner.com/download?platform=windows'
  },
  {
    name: 'Windows Edge',
    nav: { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0', platform: 'Win32', maxTouchPoints: 0 },
    vpn: 'https://sweeprvpn.com/download/SWEEPRVPN.exe',
    cleaner: 'https://sweeprcleaner.com/download?platform=windows'
  },
  {
    name: 'macOS Safari',
    nav: { userAgent: MAC_SAFARI, platform: 'MacIntel', maxTouchPoints: 0 },
    vpn: 'https://sweeprvpn.com/download/SWEEPRVPN.dmg',
    cleaner: 'https://sweeprcleaner.com/download?platform=mac'
  },
  {
    name: 'iPhone',
    nav: { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1', platform: 'iPhone', maxTouchPoints: 5 },
    vpn: 'https://sweeprvpn.com/download/SWEEPRVPN.mobileconfig',
    cleaner: 'https://sweeprcleaner.com/download?platform=ios'
  },
  {
    name: 'iPadOS (desktop UA)',
    nav: { userAgent: MAC_SAFARI, platform: 'MacIntel', maxTouchPoints: 5 },
    vpn: 'https://sweeprvpn.com/download/SWEEPRVPN.mobileconfig',
    cleaner: 'https://sweeprcleaner.com/download?platform=ios'
  },
  {
    name: 'Android Chrome',
    nav: { userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36', platform: 'Linux armv8l', maxTouchPoints: 5 },
    vpn: 'https://play.google.com/store/apps/details?id=com.sweepr.vpn',
    cleaner: 'https://play.google.com/store/apps/details?id=com.sweepr.app'
  },
  {
    name: 'Linux desktop Firefox',
    nav: { userAgent: 'Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0', platform: 'Linux x86_64', maxTouchPoints: 0 },
    vpn: VPN_HUB,
    cleaner: 'https://sweeprcleaner.com/download?platform=linux'
  },
  {
    name: 'ChromeOS',
    nav: { userAgent: 'Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', platform: 'Linux x86_64', maxTouchPoints: 0 },
    vpn: VPN_HUB,
    cleaner: CLEANER_HUB
  },
  {
    name: 'Empty / unknown UA',
    nav: { userAgent: '', platform: '', maxTouchPoints: 0 },
    vpn: VPN_HUB,
    cleaner: CLEANER_HUB
  }
];

for (const c of CASES) {
  test(`OS picker: ${c.name}`, () => {
    const got = runPicker(suiteHtml, c.nav);
    assert.equal(got.vpn, c.vpn);
    assert.equal(got.cleaner, c.cleaner);
  });
}

test('no-JS fallback: buttons and the extra line point at the hubs', () => {
  assert.ok(suiteHtml.includes(`<a href="${VPN_HUB}" data-suite-app="vpn" target="_blank" rel="noopener" class="btn no-underline">Download Sweepr VPN</a>`));
  assert.ok(suiteHtml.includes(`<a href="${CLEANER_HUB}" data-suite-app="cleaner" target="_blank" rel="noopener" class="btn no-underline">Download Sweepr Cleaner</a>`));
  const extra = suiteHtml.match(/<p class="text-sm text-gray-600">Setting up another device\?[\s\S]*?<\/p>/);
  assert.ok(extra, 'extra hub line present');
  assert.ok(extra[0].includes(`href="${VPN_HUB}"`));
  assert.ok(extra[0].includes(`href="${CLEANER_HUB}"`));
  assert.ok(!extra[0].includes('data-suite-app'), 'hub line is never rewritten');
  assert.ok(suiteHtml.includes('Your other 2 Suite apps'));
  assert.ok(suiteHtml.includes('Your Suite includes Sweepr VPN and Sweepr Cleaner. Sign in to each app with the same email (buyer@example.com).'));
});

test('env override replaces the hub only; the OS map is unchanged', () => {
  const html = render('suite_annual', {
    SUITE_VPN_DOWNLOAD_URL: 'https://sweeprvpn.com/download/all',
    SUITE_CLEANER_DOWNLOAD_URL: 'https://sweeprcleaner.com/download/all'
  });
  assert.equal(buttonHref(html, 'vpn'), 'https://sweeprvpn.com/download/all');
  assert.equal(buttonHref(html, 'cleaner'), 'https://sweeprcleaner.com/download/all');
  assert.ok(html.includes('See every download for <a href="https://sweeprvpn.com/download/all"'));
  assert.ok(html.includes('and <a href="https://sweeprcleaner.com/download/all"'));
  assert.equal(pickerScript(html), pickerScript(suiteHtml));
  const linux = runPicker(html, { userAgent: 'Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0', platform: 'Linux x86_64', maxTouchPoints: 0 });
  assert.equal(linux.vpn, 'https://sweeprvpn.com/download/all');
  assert.equal(linux.cleaner, 'https://sweeprcleaner.com/download?platform=linux');
});

test('invalid overrides fall back to the default hubs', () => {
  for (const bad of ['javascript:alert(1)', 'http://sweeprvpn.com/x', 'https://x.com/"><script>']) {
    const html = render('suite_annual', { SUITE_VPN_DOWNLOAD_URL: bad, SUITE_CLEANER_DOWNLOAD_URL: bad });
    assert.equal(buttonHref(html, 'vpn'), VPN_HUB, bad);
    assert.equal(buttonHref(html, 'cleaner'), CLEANER_HUB, bad);
    assert.ok(!html.includes('javascript:'), bad);
    assert.ok(!html.includes('"><script>'), bad);
    assert.ok(!html.includes('http://sweeprvpn.com/x'), bad);
  }
});

test('overrides on other hosts fall back to the default hubs', () => {
  for (const bad of ['https://evil.example/download', 'https://sweeprvpn.com.evil.example/download']) {
    const html = render('suite_annual', { SUITE_VPN_DOWNLOAD_URL: bad, SUITE_CLEANER_DOWNLOAD_URL: bad });
    assert.equal(buttonHref(html, 'vpn'), VPN_HUB, bad);
    assert.equal(buttonHref(html, 'cleaner'), CLEANER_HUB, bad);
    assert.ok(!html.includes('evil.example'), bad);
  }
  // The VPN hub is not a valid Cleaner override (and vice versa).
  const swapped = render('suite_annual', {
    SUITE_VPN_DOWNLOAD_URL: 'https://sweeprcleaner.com/download',
    SUITE_CLEANER_DOWNLOAD_URL: 'https://sweeprvpn.com/download'
  });
  assert.equal(buttonHref(swapped, 'vpn'), VPN_HUB);
  assert.equal(buttonHref(swapped, 'cleaner'), CLEANER_HUB);
  assert.ok(swapped.includes('See every download for <a href="' + VPN_HUB + '"'));
  assert.ok(swapped.includes('and <a href="' + CLEANER_HUB + '"'));
});

for (const plan of ['monthly', 'annual', 'six_month']) {
  test(`non-Suite plan ${plan} has no Suite block`, () => {
    const html = render(plan);
    assert.ok(!html.includes('suiteDownloadPicker'));
    assert.ok(!html.includes('data-suite-app'));
    assert.ok(!html.includes('Download Sweepr'));
    assert.ok(!html.includes('Your other 2 Suite apps'));
  });
}

test('old labels are gone', () => {
  assert.ok(!suiteHtml.includes('Get Sweepr VPN'));
  assert.ok(!suiteHtml.includes('Get Sweepr Cleaner'));
});

test('GA4 head guard: one purchase event and the metrics loader', () => {
  assert.equal((suiteHtml.match(/gtag\('event', 'purchase'/g) || []).length, 1);
  assert.ok(suiteHtml.includes("/metrics/js?id=G-01MNBQSL9K"));
});

test('every OS target is https on an allowed host', () => {
  const m = pickerScript(suiteHtml).match(/var links = (\{.*\});/);
  assert.ok(m, 'links map present');
  const map = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(map).sort(), ['cleaner', 'vpn']);
  const allowed = new Set(['sweeprvpn.com', 'sweeprcleaner.com', 'play.google.com']);
  let count = 0;
  for (const app of Object.values(map)) {
    for (const url of Object.values(app)) {
      assert.ok(url.startsWith('https://'), url);
      assert.ok(allowed.has(new URL(url).hostname), url);
      count++;
    }
  }
  assert.equal(count, 9);
});
