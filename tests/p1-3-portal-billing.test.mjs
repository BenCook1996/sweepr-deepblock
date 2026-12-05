// Audit P1-3: the portal shows the plan, next charge date and amount from Stripe, and adds
// Request refund, Resume auto-renew and Switch plan. Every one of those needs a session proven by
// the emailed 6-digit code (amr: 'otp', audit P0-23). A licence key alone, or key/lookup fields in
// the request body, must never be enough. The Stripe subscription is found from the account's own
// anchors (stored ids or the licence key), never by a bare email search. TR-83: the send-code
// route gives the same reply for known and unknown emails.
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

const SESSION_SECRET = 'p13_session_' + crypto.randomBytes(16).toString('hex');
const PAID_EMAIL = 'paid-user@example.com';
const PAID_KEY = 'SWEEPR-DB-PAID-2026-CCCC';
const PAID_OTP = '615204';
const OLD_EMAIL = 'old-order@example.com';
const OLD_KEY = 'SWEEPR-DB-OLDO-2026-DDDD';
const OLD_OTP = '730118';

const NOW = Math.floor(Date.now() / 1000);
const DAY = 24 * 60 * 60;
const PAID_PERIOD_END = NOW + 30 * DAY;
const OLD_PERIOD_END = NOW + 10 * DAY;

let appProc = null;
let crmServer = null;
let stripeServer = null;
let tempDataDir = '';
let baseUrl = '';
const stripeCalls = [];
const supportTickets = [];
let paidCancelAtPeriodEnd = false;

// Cookies minted during the run and reused by later tests (keeps us under the verify-otp rate limits).
let paidOtpCookie = '';
let paidKeyCookie = '';
let oldOtpCookie = '';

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

function sessionCookieFrom(res) {
  const raw = res.headers.get('set-cookie') || '';
  const m = raw.match(/sweepr_session=([^;]+)/);
  return m ? `sweepr_session=${m[1]}` : '';
}

function decodeSessionPayload(cookie) {
  const token = cookie.replace(/^sweepr_session=/, '');
  return JSON.parse(Buffer.from(token.split('.')[0], 'base64url').toString('utf8'));
}

function paidSub() {
  return {
    id: 'sub_paid',
    object: 'subscription',
    status: 'active',
    customer: 'cus_PAID',
    currency: 'gbp',
    cancel_at_period_end: paidCancelAtPeriodEnd,
    current_period_end: PAID_PERIOD_END,
    metadata: { plan: 'annual', license_key: PAID_KEY, email: PAID_EMAIL },
    items: { data: [{ price: { unit_amount: 2999, recurring: { interval: 'year', interval_count: 1 } }, quantity: 1 }] },
    latest_invoice: {
      id: 'in_paid',
      number: 'ABCD-0001',
      status: 'paid',
      amount_paid: 2999,
      currency: 'gbp',
      status_transitions: { paid_at: NOW - 3 * DAY }
    }
  };
}

function oldSub() {
  return {
    id: 'sub_old',
    object: 'subscription',
    status: 'active',
    customer: 'cus_OLD',
    currency: 'gbp',
    cancel_at_period_end: false,
    current_period_end: OLD_PERIOD_END,
    metadata: { plan: 'monthly', license_key: OLD_KEY, email: OLD_EMAIL },
    items: { data: [{ price: { unit_amount: 499, recurring: { interval: 'month', interval_count: 1 } }, quantity: 1 }] },
    latest_invoice: {
      id: 'in_old',
      number: 'OLDO-0001',
      status: 'paid',
      amount_paid: 499,
      currency: 'gbp',
      status_transitions: { paid_at: NOW - 20 * DAY }
    }
  };
}

function callsSince(n) {
  return stripeCalls.slice(n);
}

function assertNoEmailSearch(calls) {
  assert.ok(!calls.some((c) => c.path === '/v1/customers'), 'no bare email customer search');
  assert.ok(
    !calls.some((c) => c.path === '/v1/subscriptions/search' && /email/i.test(new URLSearchParams(c.query).get('query') || '')),
    'no subscription search by email'
  );
}

before(async () => {
  tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-p13-'));
  const [appPort, crmPort, stripePort] = await Promise.all([getFreePort(), getFreePort(), getFreePort()]);
  baseUrl = `http://127.0.0.1:${appPort}`;

  crmServer = http.createServer(async (req, res) => {
    const raw = await readReqBody(req);
    let body = {};
    try {
      body = JSON.parse(raw || '{}');
    } catch {}
    const url = new URL(req.url, 'http://x');
    if (url.pathname === '/v1/account/send-otp') {
      const email = String(body.email || '').toLowerCase();
      if (email === PAID_EMAIL || email === OLD_EMAIL) return sendJson(res, 200, { ok: true, otpSent: true });
      return sendJson(res, 404, { ok: false, error: 'not_found' });
    }
    if (url.pathname === '/v1/account/verify-otp') {
      const email = String(body.email || '').toLowerCase();
      const code = String(body.code || '');
      if (email === PAID_EMAIL && (code === PAID_OTP || code === PAID_KEY)) {
        return sendJson(res, 200, { ok: true, status: 'active', active: true, plan: 'annual', licenseKey: PAID_KEY });
      }
      if (email === OLD_EMAIL && (code === OLD_OTP || code === OLD_KEY)) {
        return sendJson(res, 200, { ok: true, status: 'active', active: true, plan: 'annual', licenseKey: OLD_KEY });
      }
      return sendJson(res, 401, { ok: false, error: 'invalid_code' });
    }
    if (url.pathname === '/v1/license/portal-lookup' || url.pathname.includes('verify')) {
      return sendJson(res, 404, { ok: false, error: 'not_found' });
    }
    if (url.pathname === '/api/support/contact') {
      supportTickets.push(body);
      return sendJson(res, 200, { ok: true, ticket_number: 'T-100' });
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
      if (q === `metadata['license_key']:'${PAID_KEY}'`) {
        return sendJson(res, 200, {
          object: 'search_result',
          data: [{ id: 'sub_paid', status: 'active', customer: 'cus_PAID', metadata: { license_key: PAID_KEY, email: PAID_EMAIL } }]
        });
      }
      if (q === `metadata['license_key']:'${OLD_KEY}'`) {
        return sendJson(res, 200, {
          object: 'search_result',
          data: [{ id: 'sub_old', status: 'active', customer: 'cus_OLD', metadata: { license_key: OLD_KEY, email: OLD_EMAIL } }]
        });
      }
      return sendJson(res, 200, { object: 'search_result', data: [] });
    }
    if (req.method === 'GET' && url.pathname === '/v1/subscriptions/sub_paid') return sendJson(res, 200, paidSub());
    if (req.method === 'GET' && url.pathname === '/v1/subscriptions/sub_old') return sendJson(res, 200, oldSub());
    if (req.method === 'POST' && url.pathname === '/v1/subscriptions/sub_paid') {
      const params = new URLSearchParams(raw);
      if (params.get('cancel_at_period_end') === 'false') paidCancelAtPeriodEnd = false;
      return sendJson(res, 200, paidSub());
    }
    if (req.method === 'GET' && url.pathname === '/v1/invoices/upcoming') {
      if (url.searchParams.get('subscription') === 'sub_paid') return sendJson(res, 200, { amount_due: 2999, currency: 'gbp' });
      return sendJson(res, 404, { error: { message: 'no upcoming invoice', code: 'invoice_upcoming_none' } });
    }
    if (req.method === 'POST' && url.pathname === '/v1/billing_portal/sessions') {
      return sendJson(res, 200, { id: 'bps_p13', url: 'https://billing.stripe.com/p/session/test_p13' });
    }
    if (req.method === 'GET' && (url.pathname === '/v1/customers' || url.pathname === '/v1/subscriptions')) {
      return sendJson(res, 200, { object: 'list', data: [] });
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
      SWEEPR_CRM_API_KEY: 'p13_crm_key',
      STRIPE_SECRET_KEY: 'sk_test_p13_mock',
      STRIPE_API_BASE: `http://127.0.0.1:${stripePort}`,
      STRIPE_WEBHOOK_SECRET: 'whsec_p13',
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

test('P1-3 / TR-83: send-code gives the same reply for a customer and a stranger', async () => {
  const known = await postJson('/api/portal-login', { email: PAID_EMAIL });
  const unknown = await postJson('/api/portal-login', { email: 'nobody@example.com' });
  assert.equal(known.status, 200);
  assert.equal(unknown.status, 200);
  const knownBody = await known.json();
  const unknownBody = await unknown.json();
  assert.deepEqual(knownBody, unknownBody);
  assert.match(knownBody.message, /If this email has a paid plan/);
});

test('P1-3: OTP sign-in returns the plan, next charge and refund facts from Stripe', async () => {
  const before = stripeCalls.length;
  const res = await postJson('/api/verify-otp', { email: PAID_EMAIL, code: PAID_OTP });
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  paidOtpCookie = sessionCookieFrom(res);
  assert.equal(decodeSessionPayload(paidOtpCookie).amr, 'otp');
  const b = data.billing;
  assert.ok(b, 'billing summary present');
  assert.equal(b.planLabel, 'Annual plan');
  assert.equal(b.nextAmountFormatted, '£29.99');
  assert.equal(b.currentPeriodEnd, PAID_PERIOD_END);
  assert.equal(b.cancelAtPeriodEnd, false);
  assert.equal(b.refundEligible, true);
  assert.equal(b.latestOrder.id, 'ABCD-0001');
  assert.equal(b.canSwitchPlan, true);
  const calls = callsSince(before);
  assertNoEmailSearch(calls);
  assert.ok(calls.some((c) => c.path === '/v1/subscriptions/search'), 'subscription found by licence key');
});

test('P1-3: licence-key sign-in gets no billing facts and makes no Stripe call', async () => {
  const before = stripeCalls.length;
  const res = await postJson('/api/verify-otp', { email: PAID_EMAIL, code: PAID_KEY });
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  assert.equal(data.billing, null);
  paidKeyCookie = sessionCookieFrom(res);
  assert.ok(paidKeyCookie);
  assert.equal(decodeSessionPayload(paidKeyCookie).amr, undefined, 'key sign-in must not carry amr=otp');
  assert.equal(stripeCalls.length, before, 'no Stripe call for a key sign-in');
});

test('P1-3: with no upcoming invoice and no discount, the amount falls back to the price', async () => {
  const res = await postJson('/api/verify-otp', { email: OLD_EMAIL, code: OLD_OTP });
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  oldOtpCookie = sessionCookieFrom(res);
  assert.equal(data.billing.planLabel, 'Monthly plan');
  assert.equal(data.billing.nextAmountFormatted, '£4.99');
  assert.equal(data.billing.refundEligible, false);
});

test('P1-3: refund request refuses key-only requests with 401', async () => {
  const before = stripeCalls.length;
  const ticketsBefore = supportTickets.length;
  const noCookie = await postJson('/api/portal/refund-request', { lookup: PAID_EMAIL, key: PAID_KEY, email: PAID_EMAIL });
  assert.equal(noCookie.status, 401);
  assert.equal((await noCookie.json()).error, 'email_code_required');
  const keyCookie = await postJson('/api/portal/refund-request', { lookup: PAID_EMAIL, key: PAID_KEY }, paidKeyCookie);
  assert.equal(keyCookie.status, 401);
  assert.equal((await keyCookie.json()).error, 'email_code_required');
  assert.equal(stripeCalls.length, before, 'no Stripe call without an OTP session');
  assert.equal(supportTickets.length, ticketsBefore, 'no ticket without an OTP session');
});

test('P1-3: refund request opens one billing ticket for the session account, ignoring body fields', async () => {
  const before = stripeCalls.length;
  // Body names another customer: it must be ignored, the ticket is for the session's own order.
  const res = await postJson('/api/portal/refund-request', { lookup: OLD_EMAIL, key: OLD_KEY, email: OLD_EMAIL }, paidOtpCookie);
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  assert.equal(data.ok, true);
  assert.equal(data.orderId, 'ABCD-0001');
  assert.equal(supportTickets.length, 1);
  const t = supportTickets[0];
  assert.equal(t.category, 'billing');
  assert.equal(t.email, PAID_EMAIL);
  assert.match(t.subject, /ABCD-0001/);
  assert.match(t.message, /in_paid/);
  assertNoEmailSearch(callsSince(before));

  const again = await postJson('/api/portal/refund-request', {}, paidOtpCookie);
  const againData = await again.json();
  assert.equal(again.status, 200);
  assert.equal(againData.alreadyRequested, true);
  assert.equal(supportTickets.length, 1, 'no second ticket for the same invoice');

  const old = await postJson('/api/portal/refund-request', {}, oldOtpCookie);
  assert.equal(old.status, 403);
  assert.equal((await old.json()).error, 'refund_window_closed');
  assert.equal(supportTickets.length, 1);
});

test('P1-3: resume refuses key-only requests with 401', async () => {
  const before = stripeCalls.length;
  const noCookie = await postJson('/api/portal/resume', { lookup: PAID_EMAIL, key: PAID_KEY });
  assert.equal(noCookie.status, 401);
  assert.equal((await noCookie.json()).error, 'email_code_required');
  const keyCookie = await postJson('/api/portal/resume', { lookup: PAID_EMAIL, key: PAID_KEY }, paidKeyCookie);
  assert.equal(keyCookie.status, 401);
  assert.equal((await keyCookie.json()).error, 'email_code_required');
  assert.equal(stripeCalls.length, before, 'no Stripe call without an OTP session');
});

test('P1-3: resume turns renewal back on in Stripe for the OTP session account', async () => {
  paidCancelAtPeriodEnd = true;
  const before = stripeCalls.length;
  const res = await postJson('/api/portal/resume', { lookup: OLD_EMAIL, key: OLD_KEY }, paidOtpCookie);
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  assert.equal(data.ok, true);
  assert.equal(data.cancelAtPeriodEnd, false);
  assert.equal(data.billing.cancelAtPeriodEnd, false);
  const calls = callsSince(before);
  const post = calls.find((c) => c.method === 'POST' && c.path === '/v1/subscriptions/sub_paid');
  assert.ok(post, 'Stripe subscription updated');
  assert.equal(new URLSearchParams(post.body).get('cancel_at_period_end'), 'false');
  assert.ok(!calls.some((c) => c.path === '/v1/subscriptions/sub_old'), 'body key/lookup ignored');
  assertNoEmailSearch(calls);
});

test('P1-3: switch plan refuses key-only requests with 401', async () => {
  const before = stripeCalls.length;
  const noCookie = await postJson('/api/portal/billing-session', { flow: 'switch_plan', lookup: PAID_EMAIL, key: PAID_KEY });
  assert.equal(noCookie.status, 401);
  const noCookieData = await noCookie.json();
  assert.equal(noCookieData.error, 'email_code_required');
  assert.match(noCookieData.message, /switch plan/);
  const keyCookie = await postJson('/api/portal/billing-session', { flow: 'switch_plan', key: PAID_KEY }, paidKeyCookie);
  assert.equal(keyCookie.status, 401);
  assert.equal((await keyCookie.json()).error, 'email_code_required');
  assert.equal(stripeCalls.length, before, 'no Stripe call without an OTP session');
});

test('P1-3: switch plan opens Stripe subscription_update for the session account; card flow unchanged', async () => {
  let before = stripeCalls.length;
  const res = await postJson('/api/portal/billing-session', { flow: 'switch_plan', lookup: OLD_EMAIL, key: OLD_KEY }, paidOtpCookie);
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  assert.equal(data.url, 'https://billing.stripe.com/p/session/test_p13');
  let calls = callsSince(before);
  assertNoEmailSearch(calls);
  const portal = calls.find((c) => c.method === 'POST' && c.path === '/v1/billing_portal/sessions');
  assert.ok(portal);
  const params = new URLSearchParams(portal.body);
  assert.equal(params.get('customer'), 'cus_PAID');
  assert.equal(params.get('flow_data[type]'), 'subscription_update');
  assert.equal(params.get('flow_data[subscription_update][subscription]'), 'sub_paid');
  assert.equal(params.get('flow_data[after_completion][redirect][return_url]'), `${baseUrl}/login?switched=1`);

  before = stripeCalls.length;
  const card = await postJson('/api/portal/billing-session', {}, paidOtpCookie);
  assert.equal(card.status, 200);
  calls = callsSince(before);
  assertNoEmailSearch(calls);
  const cardPortal = calls.find((c) => c.method === 'POST' && c.path === '/v1/billing_portal/sessions');
  assert.equal(new URLSearchParams(cardPortal.body).get('flow_data[type]'), 'payment_method_update');
});

test('P1-3: /api/support still answers as before', async () => {
  const res = await postJson('/api/support', { email: 'a@example.com', subject: 'x', message: 'y' });
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.ok, true);
  assert.equal(data.ticket_number, 'T-100');
});

test('P1-3: login.html has autocomplete, no-network "I already have a code", and the new controls', () => {
  const html = fs.readFileSync(path.join(ROOT, 'website', 'login.html'), 'utf8');
  assert.match(html, /<input type="email" id="email" autocomplete="email"/);
  assert.match(html, /<input type="text" id="otp" autocomplete="one-time-code"/);
  const start = html.indexOf("haveCodeBtn.addEventListener('click'");
  assert.ok(start > 0);
  const handler = html.slice(start, html.indexOf('});', start));
  assert.ok(!handler.includes('requestOtpForSignedUpEmail'), 'no code request from "I already have a code"');
  assert.ok(!handler.includes('fetch('), 'no network call from "I already have a code"');
  for (const s of [
    'Send me a new code',
    'No account?',
    'href="/download?install=1"',
    'Remove this device? It will stop blocking.',
    'Refund requested. I will reply within 1 working day.',
    'Resume auto-renew',
    'Switch plan',
    'devices_max || 5'
  ]) {
    assert.ok(html.includes(s), `login.html contains ${s}`);
  }
  assert.ok(!html.includes('1-Click Cancel Auto-Renewal'));
  assert.ok(!html.includes('No account found for this email'));
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  assert.ok(!main.includes('—'), 'no em-dash in <main>');
});
