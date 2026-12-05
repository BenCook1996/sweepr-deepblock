// Audit P1-1: a failed renewal (Stripe past_due) keeps Pro on for 7 days from the failed renewal,
// never open-ended. The anchor comes from the CRM's grace_until, the invoice.payment_failed webhook,
// or the live Stripe subscription. A paid invoice clears it. Invoice events still reach the CRM.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const SESSION_SECRET = 'p11_session_' + crypto.randomBytes(16).toString('hex');
const WEBHOOK_SECRET = 'whsec_p11';
const DAY_MS = 24 * 60 * 60 * 1000;
const GRACE_MS = 7 * DAY_MS;
const nowSec = Math.floor(Date.now() / 1000);

const GRACE = 'SWEEPR-DB-GRCE-2026-AAAA';
const LAPSED = 'SWEEPR-DB-LAPS-2026-BBBB';
const CRMGRACE = 'SWEEPR-DB-CRMG-2026-CCCC';
const ACTIVE = 'SWEEPR-DB-ACTV-2026-DDDD';
const CANCELED = 'SWEEPR-DB-CNCL-2026-EEEE';
const WEBHOOK = 'SWEEPR-DB-WHOK-2026-FFFF';
const WH_EMAIL = 'wh-user@example.com';
const WH_OTP = '551177';
// Past_due across two billing periods: the period restarted yesterday, the first failed invoice is older.
const SPAN = 'SWEEPR-DB-SPAN-2026-GGGG';
const SPANOK = 'SWEEPR-DB-SPOK-2026-HHHH';
const INVERR = 'SWEEPR-DB-IERR-2026-JJJJ';
const LOCALSPAN = 'SWEEPR-DB-LSPN-2026-KKKK';
const LOCALERR = 'SWEEPR-DB-LERR-2026-MMMM';

const GRACE_START = nowSec - 2 * 86400;
const LAPSED_START = nowSec - 9 * 86400;
const CRM_GRACE_UNTIL = nowSec + 3 * 86400;
const WH_FAILED_AT = nowSec - 86400;
const NEW_PERIOD_START = nowSec - 86400;
const FIRST_FAILED_20D = nowSec - 20 * 86400;
const FIRST_FAILED_4D = nowSec - 4 * 86400;

// Open (unpaid) invoices per subscription id. A missing entry is answered with a Stripe 500.
const OPEN_INVOICES = {
  sub_g: [],
  sub_l: [],
  sub_s: [
    { id: 'in_s2', created: NEW_PERIOD_START },
    { id: 'in_s1', created: FIRST_FAILED_20D }
  ],
  sub_so: [
    { id: 'in_so1', created: FIRST_FAILED_4D },
    { id: 'in_so2', created: NEW_PERIOD_START }
  ],
  sub_ls: [
    { id: 'in_ls2', created: NEW_PERIOD_START },
    { id: 'in_ls1', created: FIRST_FAILED_20D }
  ]
};
const SEARCH_SUBS = {
  [SPAN]: { id: 'sub_s', status: 'past_due', current_period_start: NEW_PERIOD_START, metadata: { license_key: SPAN } },
  [SPANOK]: { id: 'sub_so', status: 'past_due', current_period_start: NEW_PERIOD_START, metadata: { license_key: SPANOK } },
  [INVERR]: { id: 'sub_e', status: 'past_due', current_period_start: NEW_PERIOD_START, metadata: { license_key: INVERR } }
};
// Local-path accounts: hydrated from the active-subscriptions list, then the live subscription is past_due.
const LOCAL_SUBS = {
  sub_ls: { key: LOCALSPAN, email: 'lspan@example.com' },
  sub_le: { key: LOCALERR, email: 'lerr@example.com' }
};

let appProc = null;
let crmServer = null;
let stripeServer = null;
let tempDataDir = '';
let baseUrl = '';
const stripeCalls = [];
const crmCalls = [];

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

function postJson(pathname, body, cookie = '') {
  return fetch(`${baseUrl}${pathname}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      origin: baseUrl,
      ...(cookie ? { cookie } : {})
    },
    body: JSON.stringify(body)
  });
}

function verify(key) {
  return fetch(`${baseUrl}/api/license-verify?key=${encodeURIComponent(key)}&device_id=t1`);
}

function postSignedWebhook(event, { sign = true } = {}) {
  const raw = JSON.stringify(event);
  const ts = Math.floor(Date.now() / 1000);
  const v1 = crypto.createHmac('sha256', WEBHOOK_SECRET).update(`${ts}.${raw}`, 'utf8').digest('hex');
  return fetch(`${baseUrl}/api/webhooks/stripe`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(sign ? { 'stripe-signature': `t=${ts},v1=${v1}` } : {})
    },
    body: raw
  });
}

function searchCallsFor(key) {
  return stripeCalls.filter(
    (c) => c.path === '/v1/subscriptions/search' && new URLSearchParams(c.query).get('query') === `metadata['license_key']:'${key}'`
  );
}

before(async () => {
  tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-p11-'));
  const [appPort, crmPort, stripePort] = await Promise.all([getFreePort(), getFreePort(), getFreePort()]);
  baseUrl = `http://127.0.0.1:${appPort}`;

  crmServer = http.createServer(async (req, res) => {
    const raw = await readReqBody(req);
    let body = {};
    try {
      body = JSON.parse(raw || '{}');
    } catch {}
    const url = new URL(req.url, 'http://x');
    crmCalls.push({ method: req.method, path: url.pathname, body: raw });
    if (url.pathname === '/v1/license/verify-key') {
      const key = url.searchParams.get('key');
      if (key === GRACE) return sendJson(res, 403, { valid: false, status: 'past_due', error: 'subscription_inactive' });
      if (key === LAPSED) return sendJson(res, 200, { valid: false, status: 'past_due' });
      if (key === CRMGRACE) {
        return sendJson(res, 200, { valid: true, status: 'past_due', plan: 'annual', grace_until: CRM_GRACE_UNTIL });
      }
      if (key === ACTIVE) return sendJson(res, 200, { valid: true, status: 'active', plan: 'annual', licenseKey: ACTIVE });
      if (key === CANCELED) return sendJson(res, 200, { valid: false, status: 'canceled' });
      if (key === WEBHOOK) return sendJson(res, 200, { valid: false, status: 'past_due' });
      if (key === SPAN || key === SPANOK || key === INVERR) return sendJson(res, 200, { valid: false, status: 'past_due' });
      return sendJson(res, 404, { valid: false, error: 'key_not_found' });
    }
    if (url.pathname === '/v1/account/verify-otp') {
      if (String(body.email || '').toLowerCase() === WH_EMAIL && String(body.code || '') === WH_OTP) {
        return sendJson(res, 200, { ok: true, status: 'past_due', active: false, plan: 'annual', licenseKey: WEBHOOK });
      }
      return sendJson(res, 401, { ok: false, error: 'invalid_code' });
    }
    if (url.pathname === '/api/webhooks/stripe/deepblock') return sendJson(res, 200, { ok: true });
    if (url.pathname === '/v1/license/portal-lookup' || url.pathname.includes('verify')) {
      return sendJson(res, 404, { ok: false, error: 'not_found' });
    }
    return sendJson(res, 200, { ok: true });
  });
  await new Promise((r) => crmServer.listen(crmPort, '127.0.0.1', r));

  stripeServer = http.createServer(async (req, res) => {
    const raw = await readReqBody(req);
    const url = new URL(req.url, 'http://x');
    stripeCalls.push({ method: req.method, path: url.pathname, query: url.search, body: raw });
    if (req.method === 'GET' && url.pathname === '/v1/subscriptions/search') {
      const q = url.searchParams.get('query') || '';
      if (q === `metadata['license_key']:'${GRACE}'`) {
        return sendJson(res, 200, {
          object: 'search_result',
          data: [{ id: 'sub_g', status: 'past_due', current_period_start: GRACE_START, metadata: { license_key: GRACE } }]
        });
      }
      if (q === `metadata['license_key']:'${LAPSED}'`) {
        return sendJson(res, 200, {
          object: 'search_result',
          data: [{ id: 'sub_l', status: 'past_due', current_period_start: LAPSED_START, metadata: { license_key: LAPSED } }]
        });
      }
      for (const [k, sub] of Object.entries(SEARCH_SUBS)) {
        if (q === `metadata['license_key']:'${k}'`) return sendJson(res, 200, { object: 'search_result', data: [sub] });
      }
      return sendJson(res, 200, { object: 'search_result', data: [] });
    }
    if (req.method === 'GET' && url.pathname === '/v1/subscriptions') {
      return sendJson(res, 200, {
        object: 'list',
        data: Object.entries(LOCAL_SUBS).map(([id, v]) => ({
          id,
          status: 'active',
          customer: `cus_${id}`,
          currency: 'gbp',
          metadata: { license_key: v.key, email: v.email, plan: 'annual' }
        }))
      });
    }
    const subMatch = url.pathname.match(/^\/v1\/subscriptions\/(sub_[a-z]+)$/);
    if (req.method === 'GET' && subMatch && LOCAL_SUBS[subMatch[1]]) {
      const id = subMatch[1];
      return sendJson(res, 200, {
        id,
        status: 'past_due',
        current_period_start: NEW_PERIOD_START,
        metadata: { license_key: LOCAL_SUBS[id].key }
      });
    }
    if (req.method === 'GET' && url.pathname === '/v1/invoices') {
      const params = new URLSearchParams(url.search);
      const list = OPEN_INVOICES[params.get('subscription')];
      if (params.get('status') !== 'open' || !list) {
        return sendJson(res, 500, { error: { message: 'invoice lookup failed', type: 'api_error' } });
      }
      return sendJson(res, 200, { object: 'list', data: list.map((i) => ({ object: 'invoice', status: 'open', ...i })) });
    }
    return sendJson(res, 404, { error: { message: 'not mocked', code: 'resource_missing' } });
  });
  await new Promise((r) => stripeServer.listen(stripePort, '127.0.0.1', r));

  appProc = spawn(process.execPath, ['server.js'], {
    cwd: ROOT,
    env: {
      ...process.env,
      PORT: String(appPort),
      PUBLIC_URL: baseUrl,
      NODE_ENV: 'test',
      DATA_DIR: tempDataDir,
      SESSION_SECRET,
      SWEEPR_CRM_URL: `http://127.0.0.1:${crmPort}`,
      SWEEPR_CRM_API_KEY: 'p11_crm_key',
      STRIPE_SECRET_KEY: 'sk_test_p11_mock',
      STRIPE_API_BASE: `http://127.0.0.1:${stripePort}`,
      STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET,
      DISABLE_CMO_AUTOPILOT: '1',
      DISABLE_CMO_SCHEDULER: 'true',
      TRUST_PROXY: '',
      TRUST_CLOUDFLARE: ''
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let stderrBuf = '';
  appProc.stderr.on('data', (d) => (stderrBuf += d.toString('utf8')));
  const deadline = Date.now() + 15000;
  let ready = false;
  while (Date.now() < deadline) {
    if (appProc.exitCode !== null) throw new Error(`server.js exited early: ${stderrBuf}`);
    try {
      const probe = await fetch(`${baseUrl}/sweepr-ui.css`);
      if (probe.ok) {
        ready = true;
        break;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  assert.ok(ready, `server did not start: ${stderrBuf}`);
});

after(async () => {
  if (appProc && appProc.exitCode === null) {
    appProc.kill();
    await new Promise((r) => {
      appProc.once('exit', r);
      setTimeout(r, 2000);
    });
  }
  if (crmServer) await new Promise((r) => crmServer.close(r));
  if (stripeServer) await new Promise((r) => stripeServer.close(r));
  if (tempDataDir) fs.rmSync(tempDataDir, { recursive: true, force: true });
});

test('P1-1: past_due inside 7 days of the failed renewal keeps Pro on with graceUntil', async () => {
  const res = await verify(GRACE);
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  assert.equal(data.valid, true);
  assert.equal(data.status, 'past_due');
  assert.equal(data.paymentIssue, true);
  assert.equal(data.graceUntil, GRACE_START * 1000 + GRACE_MS);
});

test('P1-1: past_due more than 7 days after the failed renewal is paused (403) with a lapsed graceUntil', async () => {
  const res = await verify(LAPSED);
  const data = await res.json();
  assert.equal(res.status, 403, JSON.stringify(data));
  assert.equal(data.valid, false);
  assert.equal(data.error, 'subscription_inactive');
  assert.equal(data.status, 'past_due');
  assert.equal(data.paymentIssue, true);
  assert.ok(data.graceUntil < Date.now());
  assert.equal(data.graceUntil, LAPSED_START * 1000 + GRACE_MS);
});

test('P1-1: the CRM grace_until wins and no Stripe search is made', async () => {
  const res = await verify(CRMGRACE);
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  assert.equal(data.valid, true);
  assert.equal(data.status, 'past_due');
  assert.equal(data.graceUntil, CRM_GRACE_UNTIL * 1000);
  assert.equal(searchCallsFor(CRMGRACE).length, 0);
});

test('P1-1: active and canceled keys are unchanged (no graceUntil)', async () => {
  const active = await verify(ACTIVE);
  const activeData = await active.json();
  assert.equal(active.status, 200, JSON.stringify(activeData));
  assert.equal(activeData.status, 'active');
  assert.ok(!('graceUntil' in activeData));
  assert.ok(!('paymentIssue' in activeData));

  const canceled = await verify(CANCELED);
  const canceledData = await canceled.json();
  assert.equal(canceled.status, 403, JSON.stringify(canceledData));
  assert.equal(canceledData.error, 'subscription_inactive');
  assert.ok(!('graceUntil' in canceledData));
});

test('P1-1: invoice.payment_failed starts the grace, invoice.paid clears it, both still reach the CRM', async () => {
  const login = await postJson('/api/verify-otp', { email: WH_EMAIL, code: WH_OTP });
  assert.equal(login.status, 200);

  const failed = await postSignedWebhook({
    id: 'evt_p11_failed',
    type: 'invoice.payment_failed',
    data: {
      object: {
        id: 'in_wh1',
        object: 'invoice',
        customer_email: WH_EMAIL,
        billing_reason: 'subscription_cycle',
        created: WH_FAILED_AT
      }
    }
  });
  assert.equal(failed.status, 200);
  assert.equal((await failed.json()).received, true);

  const inGrace = await verify(WEBHOOK);
  const inGraceData = await inGrace.json();
  assert.equal(inGrace.status, 200, JSON.stringify(inGraceData));
  assert.equal(inGraceData.status, 'past_due');
  assert.equal(inGraceData.graceUntil, WH_FAILED_AT * 1000 + GRACE_MS);

  const paid = await postSignedWebhook({
    id: 'evt_p11_paid',
    type: 'invoice.paid',
    data: { object: { id: 'in_wh1', object: 'invoice', customer_email: WH_EMAIL, billing_reason: 'subscription_cycle' } }
  });
  assert.equal(paid.status, 200);

  const cleared = await verify(WEBHOOK);
  const clearedData = await cleared.json();
  assert.equal(cleared.status, 403, JSON.stringify(clearedData));
  assert.equal(clearedData.status, 'past_due');
  assert.ok(!('graceUntil' in clearedData), 'no anchor left, so no open-ended grace');

  await new Promise((r) => setTimeout(r, 300));
  const forwards = crmCalls.filter((c) => c.path === '/api/webhooks/stripe/deepblock');
  const forwardedTypes = forwards.map((c) => {
    try {
      return JSON.parse(c.body).type;
    } catch {
      return '';
    }
  });
  assert.ok(forwardedTypes.includes('invoice.payment_failed'), 'failed invoice forwarded to the CRM');
  assert.ok(forwardedTypes.includes('invoice.paid'), 'paid invoice forwarded to the CRM');
});

test('P1-1: an unsigned invoice.payment_failed is rejected', async () => {
  const res = await postSignedWebhook(
    { id: 'evt_p11_unsigned', type: 'invoice.payment_failed', data: { object: { customer_email: WH_EMAIL } } },
    { sign: false }
  );
  assert.equal(res.status, 400);
  assert.equal((await res.json()).error, 'invalid_signature');
});

test('P1-1: past_due across two periods (CRM path) ends 7 days after the oldest unpaid invoice, not the new period', async () => {
  const expected = FIRST_FAILED_20D * 1000 + GRACE_MS;
  for (let i = 0; i < 2; i++) {
    const res = await verify(SPAN);
    const data = await res.json();
    assert.equal(res.status, 403, JSON.stringify(data));
    assert.equal(data.valid, false);
    assert.equal(data.status, 'past_due');
    assert.equal(data.paymentIssue, true);
    assert.equal(data.graceUntil, expected, 'anchored on the first failed invoice, not current_period_start');
    assert.ok(data.graceUntil < Date.now());
  }
  const invoiceCalls = stripeCalls.filter(
    (c) => c.path === '/v1/invoices' && new URLSearchParams(c.query).get('subscription') === 'sub_s'
  );
  assert.ok(invoiceCalls.length >= 1);
  assert.equal(new URLSearchParams(invoiceCalls[0].query).get('status'), 'open');
});

test('P1-1: past_due across two periods inside 7 days of the first failed invoice keeps the original end date', async () => {
  const res = await verify(SPANOK);
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  assert.equal(data.valid, true);
  assert.equal(data.graceUntil, FIRST_FAILED_4D * 1000 + GRACE_MS);
  assert.notEqual(data.graceUntil, NEW_PERIOD_START * 1000 + GRACE_MS);
});

test('P1-1: an invoice lookup error fails closed (403, no grace)', async () => {
  const res = await verify(INVERR);
  const data = await res.json();
  assert.equal(res.status, 403, JSON.stringify(data));
  assert.equal(data.valid, false);
  assert.ok(!('graceUntil' in data), 'no grace granted when the anchor cannot be read');
});

test('P1-1: past_due across two periods (local Stripe path) is paused with the first failed invoice anchor', async () => {
  const expected = FIRST_FAILED_20D * 1000 + GRACE_MS;
  for (let i = 0; i < 2; i++) {
    const res = await verify(LOCALSPAN);
    const data = await res.json();
    assert.equal(res.status, 403, JSON.stringify(data));
    assert.equal(data.valid, false);
    assert.equal(data.status, 'past_due');
    assert.equal(data.graceUntil, expected);
  }
  assert.ok(stripeCalls.some((c) => c.path === '/v1/subscriptions/sub_ls'), 'live subscription path was used');
  assert.ok(
    stripeCalls.some((c) => c.path === '/v1/invoices' && new URLSearchParams(c.query).get('subscription') === 'sub_ls'),
    'open invoices of the live subscription were read'
  );
});

test('P1-1: an invoice lookup error on the local Stripe path fails closed', async () => {
  const res = await verify(LOCALERR);
  const data = await res.json();
  assert.equal(res.status, 403, JSON.stringify(data));
  assert.equal(data.valid, false);
  assert.ok(!('graceUntil' in data));
});
