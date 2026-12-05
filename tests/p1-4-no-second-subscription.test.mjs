// Audit P1-4: an email that already has a live paid subscription must not start a second one at
// /api/create-subscription. The server answers 409 existing_plan and sends the buyer to
// /login?switch=<plan>. The guard must ONLY ever block an email whose local account is on a paid
// status (active, trialing, past_due) and whose Stripe subscription is live (or Stripe cannot be
// read for that paying account). A brand-new buyer must never be blocked: not when Stripe works,
// not when Stripe is down, not when the CRM is down, and not on a retry after a failed first try.
// Also covers /order (409 handling, T2-20 tap target), /login (?switch= hint), the switch-plan
// checkoutUrl, and the popup reroute / A3-A4-A5 gates (TR-16: order URLs stay byte-identical).
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const WEBHOOK_SECRET = 'whsec_p14';
const LIVE_EMAIL = 'live-payer@example.com';
const GONE_EMAIL = 'stale-local@example.com';
const MISSING_EMAIL = 'deleted-sub@example.com';
const ERR_EMAIL = 'stripe-error@example.com';
const LAPSED_EMAIL = 'lapsed-local@example.com';

const SUBS = {
  sub_live: { email: LIVE_EMAIL, customer: 'cus_LIVE', status: 'active' },
  sub_gone: { email: GONE_EMAIL, customer: 'cus_GONE', status: 'canceled' },
  sub_lapsed: { email: LAPSED_EMAIL, customer: 'cus_LAPSED', status: 'canceled' }
};

const servers = [];
const procs = [];
const tempDirs = [];
let baseUrl = '';
const stripeCalls = [];
const crmCalls = [];
let stripeDown = false;

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close(() => resolve(port));
    });
  });
}

function readReqBody(req) {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => resolve(raw));
  });
}

function sendJson(res, status, obj) {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(obj));
}

async function startApp({ crmUrl, stripeBase }) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-p14-'));
  tempDirs.push(dataDir);
  const appPort = await getFreePort();
  const url = `http://127.0.0.1:${appPort}`;
  const proc = spawn(process.execPath, ['server.js'], {
    cwd: ROOT,
    env: {
      ...process.env,
      PORT: String(appPort),
      PUBLIC_URL: url,
      NODE_ENV: 'test',
      DATA_DIR: dataDir,
      SESSION_SECRET: 'p14_session_' + crypto.randomBytes(16).toString('hex'),
      SWEEPR_CRM_URL: crmUrl,
      SWEEPR_CRM_API_KEY: 'p14_crm_key',
      STRIPE_SECRET_KEY: 'sk_test_p14_mock',
      STRIPE_API_BASE: stripeBase,
      STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET,
      DISABLE_CMO_AUTOPILOT: '1',
      DISABLE_CMO_SCHEDULER: 'true',
      TRUST_PROXY: '',
      TRUST_CLOUDFLARE: ''
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  procs.push(proc);
  let stderrBuf = '';
  proc.stderr.on('data', (d) => (stderrBuf += d.toString('utf8')));
  proc.stdout.on('data', () => {});
  const deadline = Date.now() + 15000;
  let ready = false;
  while (Date.now() < deadline) {
    if (proc.exitCode !== null) throw new Error(`server.js exited early: ${stderrBuf}`);
    try {
      const probe = await fetch(`${url}/sweepr-ui.css`);
      if (probe.ok) {
        ready = true;
        break;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  assert.ok(ready, `server did not start: ${stderrBuf}`);
  return url;
}

function createSub(url, body) {
  return fetch(`${url}/api/create-subscription`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: url },
    body: JSON.stringify({ paymentMethod: 'card', name: 'Test Buyer', ...body })
  });
}

async function createSubJson(url, body) {
  const res = await createSub(url, body);
  let data = {};
  try {
    data = await res.json();
  } catch {}
  return { status: res.status, data };
}

function postSignedWebhook(event) {
  const raw = JSON.stringify(event);
  const ts = Math.floor(Date.now() / 1000);
  const v1 = crypto.createHmac('sha256', WEBHOOK_SECRET).update(`${ts}.${raw}`, 'utf8').digest('hex');
  return fetch(`${baseUrl}/api/webhooks/stripe`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'stripe-signature': `t=${ts},v1=${v1}` },
    body: raw
  });
}

async function seedAccount(subId, email, customer, status) {
  const res = await postSignedWebhook({
    id: `evt_p14_${subId}`,
    type: 'customer.subscription.created',
    data: {
      object: {
        id: subId,
        object: 'subscription',
        status,
        customer,
        currency: 'gbp',
        metadata: { email, plan: 'monthly' }
      }
    }
  });
  assert.equal(res.status, 200, `seed ${subId}`);
}

const settle = () => new Promise((r) => setTimeout(r, 150));

function isExistingPlan(r) {
  return r.status === 409 && r.data && r.data.code === 'existing_plan';
}

before(async () => {
  const [crmPort, stripePort] = await Promise.all([getFreePort(), getFreePort()]);

  const crmServer = http.createServer(async (req, res) => {
    const raw = await readReqBody(req);
    const url = new URL(req.url, 'http://x');
    crmCalls.push({ method: req.method, path: url.pathname, body: raw });
    if (url.pathname.includes('verify') || url.pathname === '/v1/license/portal-lookup') {
      return sendJson(res, 404, { ok: false, error: 'not_found' });
    }
    return sendJson(res, 200, { ok: true });
  });
  await new Promise((r) => crmServer.listen(crmPort, '127.0.0.1', r));
  servers.push(crmServer);

  const stripeServer = http.createServer(async (req, res) => {
    const raw = await readReqBody(req);
    const url = new URL(req.url, 'http://x');
    stripeCalls.push({ method: req.method, path: url.pathname, query: url.search, body: raw });
    if (stripeDown) return sendJson(res, 503, { error: { message: 'stripe down', type: 'api_error' } });
    const subMatch = url.pathname.match(/^\/v1\/subscriptions\/(sub_[A-Za-z0-9]+)$/);
    if (req.method === 'GET' && subMatch) {
      const id = subMatch[1];
      if (SUBS[id]) {
        const s = SUBS[id];
        return sendJson(res, 200, {
          id,
          object: 'subscription',
          status: s.status,
          customer: s.customer,
          currency: 'gbp',
          metadata: { email: s.email, plan: 'monthly' }
        });
      }
      if (id === 'sub_404') return sendJson(res, 404, { error: { code: 'resource_missing', message: 'No such subscription' } });
      if (id === 'sub_err') return sendJson(res, 500, { error: { message: 'boom', type: 'api_error' } });
    }
    if (req.method === 'POST' && url.pathname === '/v1/customers') return sendJson(res, 200, { id: 'cus_new', object: 'customer' });
    if (req.method === 'GET' && (url.pathname === '/v1/customers' || url.pathname === '/v1/subscriptions')) {
      return sendJson(res, 200, { object: 'list', data: [] });
    }
    return sendJson(res, 404, { error: { message: 'not mocked', code: 'resource_missing' } });
  });
  await new Promise((r) => stripeServer.listen(stripePort, '127.0.0.1', r));
  servers.push(stripeServer);

  baseUrl = await startApp({ crmUrl: `http://127.0.0.1:${crmPort}`, stripeBase: `http://127.0.0.1:${stripePort}` });

  await seedAccount('sub_live', LIVE_EMAIL, 'cus_LIVE', 'active');
  await seedAccount('sub_gone', GONE_EMAIL, 'cus_GONE', 'active');
  await seedAccount('sub_404', MISSING_EMAIL, 'cus_MISSING', 'active');
  await seedAccount('sub_err', ERR_EMAIL, 'cus_ERR', 'active');
  await seedAccount('sub_lapsed', LAPSED_EMAIL, 'cus_LAPSED', 'canceled');
  await settle();
});

after(async () => {
  for (const proc of procs) {
    if (proc.exitCode === null) {
      proc.kill();
      await new Promise((r) => {
        proc.once('exit', r);
        setTimeout(r, 2000);
      });
    }
  }
  for (const srv of servers) await new Promise((r) => srv.close(r));
  for (const dir of tempDirs) fs.rmSync(dir, { recursive: true, force: true });
});

// ---------- Blocks: email with a live paid subscription ----------

test('P1-4: an email with a live paid subscription gets 409 existing_plan and writes nothing to Stripe', async () => {
  await settle();
  const before = stripeCalls.length;
  const crmBefore = crmCalls.length;
  const r = await createSubJson(baseUrl, { email: LIVE_EMAIL, plan: 'annual' });
  assert.ok(isExistingPlan(r), JSON.stringify(r));
  assert.equal(r.data.ok, false);
  assert.equal(r.data.redirect, '/login?switch=annual');
  assert.equal(typeof r.data.error, 'string');
  assert.ok(r.data.error.length > 10);
  await settle();
  const calls = stripeCalls.slice(before);
  assert.ok(!calls.some((c) => c.method === 'POST'), 'no Stripe write: ' + JSON.stringify(calls));
  assert.ok(calls.some((c) => c.method === 'GET' && c.path === '/v1/subscriptions/sub_live'), 'live check uses the stored sub id');
  assert.ok(!calls.some((c) => c.path === '/v1/customers'), 'no bare email customer search');
  assert.ok(
    !crmCalls.slice(crmBefore).some((c) => c.path === '/v1/telemetry/event'),
    'no checkout_started telemetry for a blocked request'
  );
});

test('P1-4: the same email is matched whatever its letter case', async () => {
  const r = await createSubJson(baseUrl, { email: LIVE_EMAIL.toUpperCase(), plan: 'monthly' });
  assert.ok(isExistingPlan(r), JSON.stringify(r));
  assert.equal(r.data.redirect, '/login?switch=monthly');
});

test('P1-4: a Suite order from a paying email redirects to /login?switch=suite_annual', async () => {
  const r = await createSubJson(baseUrl, { email: LIVE_EMAIL, plan: 'suite' });
  assert.ok(isExistingPlan(r), JSON.stringify(r));
  assert.equal(r.data.redirect, '/login?switch=suite_annual');
});

test('P1-4: the guard runs before the TR-95 intro check', async () => {
  const r = await createSubJson(baseUrl, { email: LIVE_EMAIL, plan: 'monthly', applyDiscount: true });
  assert.ok(isExistingPlan(r), JSON.stringify(r));
  assert.notEqual(r.data.introNotEligible, true);
});

test('P1-4: a blocked request leaves the paid account paid (a repeat is still blocked)', async () => {
  // If the first blocked request had written status 'pending', the guard would no longer fire.
  const before = stripeCalls.length;
  const r = await createSubJson(baseUrl, { email: LIVE_EMAIL, plan: 'annual' });
  assert.ok(isExistingPlan(r), JSON.stringify(r));
  assert.ok(stripeCalls.slice(before).some((c) => c.path === '/v1/subscriptions/sub_live'));
});

test('P1-4: Stripe error for a locally paying account blocks (fail safe against a double charge)', async () => {
  const r = await createSubJson(baseUrl, { email: ERR_EMAIL, plan: 'annual' });
  assert.ok(isExistingPlan(r), JSON.stringify(r));
});

// ---------- Never blocks: no live paid subscription ----------

test('P1-4: local "active" but the subscription is canceled in Stripe: not blocked', async () => {
  await settle();
  const before = stripeCalls.length;
  const r = await createSubJson(baseUrl, { email: GONE_EMAIL, plan: 'annual' });
  assert.ok(!isExistingPlan(r), JSON.stringify(r));
  const calls = stripeCalls.slice(before);
  assert.ok(calls.some((c) => c.method === 'GET' && c.path === '/v1/subscriptions/sub_gone'), 'Stripe was asked');
  assert.ok(calls.some((c) => c.method === 'POST'), 'checkout went on to Stripe: ' + JSON.stringify(calls.map((c) => c.method + ' ' + c.path)));
});

test('P1-4: local "active" but the subscription no longer exists in Stripe (404): not blocked', async () => {
  await settle();
  const before = stripeCalls.length;
  const r = await createSubJson(baseUrl, { email: MISSING_EMAIL, plan: 'annual' });
  assert.ok(!isExistingPlan(r), JSON.stringify(r));
  const calls = stripeCalls.slice(before);
  assert.ok(calls.some((c) => c.method === 'GET' && c.path === '/v1/subscriptions/sub_404'), 'Stripe was asked');
  assert.ok(calls.some((c) => c.method === 'POST'), 'checkout went on to Stripe: ' + JSON.stringify(calls.map((c) => c.method + ' ' + c.path)));
});

test('P1-4: a lapsed (canceled) local account is not blocked and gets no Stripe lookup', async () => {
  stripeDown = true;
  try {
    await settle();
    const before = stripeCalls.length;
    const r = await createSubJson(baseUrl, { email: LAPSED_EMAIL, plan: 'annual' });
    assert.ok(!isExistingPlan(r), JSON.stringify(r));
    assert.ok(!stripeCalls.slice(before).some((c) => c.method === 'GET' && c.path.startsWith('/v1/subscriptions')));
  } finally {
    stripeDown = false;
  }
});

test('P1-4: a brand-new buyer is never blocked and triggers no subscription lookup', async () => {
  await settle();
  const before = stripeCalls.length;
  const r = await createSubJson(baseUrl, { email: 'brand-new-1@example.com', plan: 'annual' });
  assert.ok(!isExistingPlan(r), JSON.stringify(r));
  assert.notEqual(r.status, 409);
  const calls = stripeCalls.slice(before);
  assert.ok(!calls.some((c) => c.method === 'GET' && c.path.startsWith('/v1/subscriptions')), JSON.stringify(calls));
  assert.ok(calls.some((c) => c.method === 'POST' && c.path === '/v1/customers'), 'checkout went on to Stripe');
});

test('P1-4: a brand-new buyer is not blocked while Stripe is down, nor on the retry', async () => {
  stripeDown = true;
  try {
    const email = 'brand-new-2@example.com';
    const first = await createSubJson(baseUrl, { email, plan: 'monthly', applyDiscount: true });
    assert.ok(!isExistingPlan(first), JSON.stringify(first));
    assert.notEqual(first.data.introNotEligible, true, 'a new buyer keeps the intro offer');
    // The failed first try leaves a local 'pending' account. The retry must not be blocked either.
    const retry = await createSubJson(baseUrl, { email, plan: 'monthly', applyDiscount: true });
    assert.ok(!isExistingPlan(retry), JSON.stringify(retry));
    assert.notEqual(retry.status, 409, JSON.stringify(retry));
  } finally {
    stripeDown = false;
  }
});

test('P1-4: a brand-new buyer is not blocked when both Stripe and the CRM are unreachable', async () => {
  // A second server whose CRM and Stripe addresses point at closed ports.
  const [deadCrm, deadStripe] = await Promise.all([getFreePort(), getFreePort()]);
  const isolatedUrl = await startApp({ crmUrl: `http://127.0.0.1:${deadCrm}`, stripeBase: `http://127.0.0.1:${deadStripe}` });
  for (const [email, plan, extra] of [
    ['brand-new-3@example.com', 'annual', {}],
    ['brand-new-3@example.com', 'annual', {}],
    ['brand-new-4@example.com', 'monthly', { applyDiscount: true }],
    ['brand-new-5@example.com', 'suite', {}]
  ]) {
    const r = await createSubJson(isolatedUrl, { email, plan, ...extra });
    assert.ok(!isExistingPlan(r), `${email} ${plan}: ${JSON.stringify(r)}`);
    assert.notEqual(r.status, 409, `${email} ${plan}: ${JSON.stringify(r)}`);
  }
});

// ---------- Static checks: server, /order, /login ----------

test('P1-4: switch-plan upgrade answer points to /login?switch=, not /order', () => {
  const src = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8');
  assert.ok(src.includes('checkoutUrl: `/login?switch=${encodeURIComponent(targetPlan)}`'));
  assert.ok(!src.includes('checkoutUrl: `/order?plan='));
  // The guard only fires for a local paid status.
  assert.ok(src.includes("existingAcc && ['active', 'trialing', 'past_due'].includes(String(existingAcc.status || ''))"));
});

test('P1-4: /order handles existing_plan before the intro fallback at all 4 call sites', () => {
  const html = fs.readFileSync(path.join(ROOT, 'website', 'order.html'), 'utf8');
  assert.ok(html.includes('function isExistingPlanReply'));
  const matches = html.match(/isExistingPlanReply\(/g) || [];
  assert.equal(matches.length, 5);
  const defIdx = html.indexOf('function isExistingPlanReply');
  const fallbackDefIdx = html.indexOf('function isIntroFallback');
  const sites = [];
  let i = -1;
  while ((i = html.indexOf('if (isExistingPlanReply(', i + 1)) !== -1) sites.push(i);
  assert.equal(sites.length, 4);
  for (const s of sites) {
    assert.notEqual(s, defIdx);
    const nextFallback = html.indexOf('isIntroFallback(', s);
    assert.ok(nextFallback > s && nextFallback !== fallbackDefIdx + 'function '.length, 'intro check follows');
    const between = html.slice(s, nextFallback);
    assert.ok(between.includes('goToPlanSwitch('), 'redirects before the intro check');
    const prevJson = html.lastIndexOf('.json();', s);
    assert.ok(s - prevJson < 120, 'check sits right after res.json()');
  }
  const walletSite = sites.find((s) => html.slice(s, s + 200).includes("ev.complete('fail')"));
  assert.ok(walletSite, 'wallet site completes the payment sheet');
  const w = html.slice(walletSite, walletSite + 200);
  assert.ok(w.indexOf("ev.complete('fail')") < w.indexOf('goToPlanSwitch('));
});

test('P1-4 / T2-20: the /login link in #orderTermsNote is a 48px tap target and the copy is unchanged', () => {
  const html = fs.readFileSync(path.join(ROOT, 'website', 'order.html'), 'utf8');
  const start = html.indexOf('id="orderTermsNote"');
  assert.ok(start > 0);
  const end = html.indexOf('</p>', start);
  const note = html.slice(start, end);
  assert.ok(note.includes('Cancel in 1 click at'));
  const links = note.match(/<a href="\/login"[^>]*>/g) || [];
  assert.ok(links.length >= 1);
  for (const a of links) {
    const cls = (a.match(/class="([^"]*)"/) || [])[1] || '';
    const list = cls.split(/\s+/);
    assert.ok(list.includes('min-h-[48px]'), a);
    assert.ok(list.includes('inline-flex'), a);
  }
});

test('P1-4: /login reads ?switch= and shows the switch hint after sign-in', () => {
  const html = fs.readFileSync(path.join(ROOT, 'website', 'login.html'), 'utf8');
  assert.ok(html.includes("get('switch')"));
  assert.ok(html.includes('function showSwitchHint'));
  assert.ok(html.includes('showSwitchHint(data.billing, cancelled, data.status);'));
});

// ---------- Popup: reroute paid users only, A3/A4/A5 gates, TR-16 ----------

const PROMO_LITERALS = [
  'https://sweeprdeepblock.com/order?plan=annual&utm_source=extension_a3_1000',
  'https://sweeprdeepblock.com/order?plan=monthly&intro=1&utm_source=extension_a3_100',
  'https://sweeprdeepblock.com/order?plan=annual&utm_source=extension_a4',
  'https://sweeprdeepblock.com/order?plan=suite_annual&winback=tier_d90&utm_source=extension_d90',
  'https://sweeprdeepblock.com/order?plan=annual&winback=tier_d60&utm_source=extension_d60',
  'https://sweeprdeepblock.com/order?plan=six_month&winback=tier_d30&utm_source=extension_d30',
  'https://sweeprdeepblock.com/order?plan=suite_annual&utm_source=extension_a5&utm_medium=ram_trigger',
  'https://sweeprdeepblock.com/order?plan=suite_annual&utm_source=extension_a5&utm_medium=dns_trigger'
];

function loadPopupHelpers() {
  const src = fs.readFileSync(path.join(ROOT, 'extension', 'popup.js'), 'utf8');
  const a = src.indexOf('/* P1-4 helpers: start */');
  const b = src.indexOf('/* P1-4 helpers: end */');
  assert.ok(a > 0 && b > a, 'helper markers present');
  const code = src.slice(a, b) + '\n;({ isPaidPlanState, upgradeUrlFor, paidTenureDays, trialDayNumber, keyTag })';
  return vm.runInContext(code, vm.createContext({ URL }));
}

test('P1-4: upgradeUrlFor sends paid users to /login?switch= and leaves everyone else on /order', () => {
  const h = loadPopupHelpers();
  const paid = { proActive: true, subscriptionStatus: 'active', plan: 'annual', licenseKey: 'SWEEPR-DB-AAAA-BBBB-CCCC' };
  const notTrial = { isActiveTrial: false, isTrialExpired: false };
  assert.equal(
    h.upgradeUrlFor(PROMO_LITERALS[6], paid, notTrial),
    'https://sweeprdeepblock.com/login?switch=suite_annual&utm_source=extension_a5&utm_medium=ram_trigger'
  );
  assert.equal(h.upgradeUrlFor(PROMO_LITERALS[2], paid, notTrial), 'https://sweeprdeepblock.com/login?switch=annual&utm_source=extension_a4');

  const others = [
    [{ proActive: true, subscriptionStatus: 'trialing', plan: 'trial_7d' }, { isActiveTrial: true, isTrialExpired: false }],
    [{ proActive: false }, notTrial],
    [{ proActive: false, subscriptionStatus: 'canceled', plan: 'annual' }, notTrial]
  ];
  for (const [state, info] of others) {
    for (const lit of PROMO_LITERALS) assert.equal(h.upgradeUrlFor(lit, state, info), lit);
  }
});

test('P1-4: paidTenureDays and trialDayNumber', () => {
  const h = loadPopupHelpers();
  const now = Date.now();
  const key = 'SWEEPR-DB-AAAA-BBBB-CCCC';
  const paid = { proActive: true, subscriptionStatus: 'active', plan: 'annual', licenseKey: key };
  const notTrial = { isActiveTrial: false, isTrialExpired: false };
  const persisted = [];
  const persist = (v) => persisted.push(v);

  assert.equal(h.paidTenureDays(paid, notTrial, {}, now, persist), 0);
  assert.equal(persisted.length, 1);
  assert.equal(persisted[0].paidSinceKey, h.keyTag(key));
  assert.equal(persisted[0].paidSinceAt, now);

  persisted.length = 0;
  const store = { paidSinceAt: now - 31 * 864e5, paidSinceKey: h.keyTag(key) };
  assert.equal(h.paidTenureDays(paid, notTrial, store, now, persist), 31);
  assert.equal(persisted.length, 0);

  assert.equal(h.paidTenureDays({ ...paid, licenseKey: 'SWEEPR-DB-ZZZZ-YYYY-XXXX' }, notTrial, store, now, persist), 0);
  assert.equal(persisted.length, 1);

  const trial = { proActive: true, subscriptionStatus: 'trialing', plan: 'trial_7d', licenseKey: key };
  assert.equal(h.paidTenureDays(trial, { isActiveTrial: true, isTrialExpired: false }, store, now, persist), -1);
  assert.equal(h.paidTenureDays({ ...paid, licenseKey: '' }, notTrial, store, now, persist), -1);

  const activeTrial = { isActiveTrial: true, isTrialExpired: false };
  assert.equal(h.trialDayNumber({ trialStartedAt: now - 4.5 * 864e5 }, activeTrial, now), 5);
  assert.equal(h.trialDayNumber({ trialStartedAt: now - 3 * 864e5 }, activeTrial, now), 4);
  assert.equal(h.trialDayNumber({ trialStartedAt: now - 3 * 864e5 }, notTrial, now), 0);
});

test('P1-4 / TR-16: every promo order URL is unchanged and the A3/A4/A5 gates are in place', () => {
  const src = fs.readFileSync(path.join(ROOT, 'extension', 'popup.js'), 'utf8');
  for (const lit of PROMO_LITERALS) assert.ok(src.includes(`'${lit}'`), lit);
  assert.ok(src.indexOf('ecosystemCrossSellCard &&\n            paidDays >= 30 &&') > 0, 'A5 gated to 30 paid days');
  const a4Start = src.indexOf('stepUpAndWinbackBanner &&\n            trialUpsellReady &&');
  assert.ok(a4Start > 0, 'A4 gated on trialUpsellReady');
  const a3Start = src.indexOf('milestoneActionCard &&\n            !hasPaymentIssue &&\n            trialUpsellReady &&');
  assert.ok(a3Start > 0, 'A3 gated on trialUpsellReady');
});
