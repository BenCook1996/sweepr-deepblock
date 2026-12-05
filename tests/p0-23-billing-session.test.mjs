// Audit P0-23: /api/portal/billing-session must only open the Stripe card page for a session
// proven by the emailed 6-digit code, must serve customers whose renewal failed (past_due),
// and must pick the Stripe customer from the subscription that carries this account's licence key.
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

const SESSION_SECRET = 'p023_session_' + crypto.randomBytes(16).toString('hex');
const ACTIVE_EMAIL = 'active-key-user@example.com';
const ACTIVE_KEY = 'SWEEPR-DB-ACTV-2026-AAAA';
const PASTDUE_EMAIL = 'past-due-user@example.com';
const PASTDUE_KEY = 'SWEEPR-DB-PDUE-2026-BBBB';
const PASTDUE_OTP = '482913';

let appProc = null;
let crmServer = null;
let stripeServer = null;
let tempDataDir = '';
let baseUrl = '';
const stripeCalls = [];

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

before(async () => {
  tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-p023-'));
  const [appPort, crmPort, stripePort] = await Promise.all([getFreePort(), getFreePort(), getFreePort()]);
  baseUrl = `http://127.0.0.1:${appPort}`;

  crmServer = http.createServer(async (req, res) => {
    const raw = await readReqBody(req);
    let body = {};
    try {
      body = JSON.parse(raw || '{}');
    } catch {}
    const url = new URL(req.url, 'http://x');
    if (url.pathname === '/v1/account/verify-otp') {
      const email = String(body.email || '').toLowerCase();
      const code = String(body.code || '');
      // The CRM accepts either the emailed 6-digit code or the full licence key.
      if (email === ACTIVE_EMAIL && code === ACTIVE_KEY) {
        return sendJson(res, 200, { ok: true, status: 'active', active: true, plan: 'annual', licenseKey: ACTIVE_KEY });
      }
      if (email === PASTDUE_EMAIL && code === PASTDUE_OTP) {
        return sendJson(res, 200, { ok: true, status: 'past_due', active: false, plan: 'annual', licenseKey: PASTDUE_KEY });
      }
      return sendJson(res, 401, { ok: false, error: 'invalid_code' });
    }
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
      if (q === `metadata['license_key']:'${PASTDUE_KEY}'`) {
        return sendJson(res, 200, {
          object: 'search_result',
          data: [
            // Old lapsed subscription on the same key: must be skipped.
            { id: 'sub_old', status: 'canceled', customer: 'cus_OLDLAPSED', metadata: { license_key: PASTDUE_KEY, email: PASTDUE_EMAIL } },
            // Same key but a different buyer's email: must be skipped.
            { id: 'sub_other', status: 'active', customer: 'cus_OTHERBUYER', metadata: { license_key: PASTDUE_KEY, email: 'someone-else@example.com' } },
            // The live subscription whose renewal failed: this is the one.
            { id: 'sub_live', status: 'past_due', customer: 'cus_LIVEPASTDUE', metadata: { license_key: PASTDUE_KEY, email: PASTDUE_EMAIL } }
          ]
        });
      }
      return sendJson(res, 200, { object: 'search_result', data: [] });
    }
    if (req.method === 'POST' && url.pathname === '/v1/billing_portal/sessions') {
      return sendJson(res, 200, { id: 'bps_test', url: 'https://billing.stripe.com/p/session/test_p023' });
    }
    if (req.method === 'GET' && url.pathname === '/v1/customers') {
      return sendJson(res, 200, { data: [{ id: 'cus_WRONGBYEMAIL' }] });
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
      SWEEPR_CRM_API_KEY: 'p023_crm_key',
      STRIPE_SECRET_KEY: 'sk_test_p023_mock',
      STRIPE_API_BASE: `http://127.0.0.1:${stripePort}`,
      STRIPE_WEBHOOK_SECRET: 'whsec_p023',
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

test('P0-23: a licence key alone cannot open the billing portal (no session)', async () => {
  // Make the key known to the server as an active account first (key used as the login code).
  const login = await postJson('/api/verify-otp', { email: ACTIVE_EMAIL, code: ACTIVE_KEY });
  assert.equal(login.status, 200);

  const before = stripeCalls.length;
  const res = await postJson('/api/portal/billing-session', { key: ACTIVE_KEY });
  assert.equal(res.status, 401);
  const data = await res.json();
  assert.equal(data.error, 'email_code_required');
  assert.match(data.message, /code I email you/);

  const withEmail = await postJson('/api/portal/billing-session', { lookup: ACTIVE_EMAIL, key: ACTIVE_KEY });
  assert.equal(withEmail.status, 401);
  assert.equal(stripeCalls.length, before, 'no Stripe call may happen without an OTP session');
});

test('P0-23: a session minted from a licence key (no amr) is refused', async () => {
  const login = await postJson('/api/verify-otp', { email: ACTIVE_EMAIL, code: ACTIVE_KEY });
  assert.equal(login.status, 200);
  const cookie = sessionCookieFrom(login);
  assert.ok(cookie, 'verify-otp sets a session cookie');
  assert.equal(decodeSessionPayload(cookie).amr, undefined, 'key-based sign-in must not carry amr=otp');

  const before = stripeCalls.length;
  const res = await postJson('/api/portal/billing-session', { key: ACTIVE_KEY }, cookie);
  assert.equal(res.status, 401);
  assert.equal((await res.json()).error, 'email_code_required');
  assert.equal(stripeCalls.length, before);
});

test('P0-23: past_due account with an OTP session opens the card page for the licence-matched customer', async () => {
  const login = await postJson('/api/verify-otp', { email: PASTDUE_EMAIL, code: PASTDUE_OTP });
  assert.equal(login.status, 200);
  const cookie = sessionCookieFrom(login);
  assert.equal(decodeSessionPayload(cookie).amr, 'otp', '6-digit code sign-in carries amr=otp');

  const before = stripeCalls.length;
  const res = await postJson('/api/portal/billing-session', {}, cookie);
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  assert.equal(data.ok, true);
  assert.equal(data.url, 'https://billing.stripe.com/p/session/test_p023');

  const calls = stripeCalls.slice(before);
  assert.ok(!calls.some((c) => c.path === '/v1/customers'), 'no bare email customer search');
  const search = calls.find((c) => c.path === '/v1/subscriptions/search');
  assert.ok(search, 'customer resolved via subscriptions/search on metadata.license_key');
  const portal = calls.find((c) => c.method === 'POST' && c.path === '/v1/billing_portal/sessions');
  assert.ok(portal, 'billing portal session created');
  const params = new URLSearchParams(portal.body);
  assert.equal(params.get('customer'), 'cus_LIVEPASTDUE');
  assert.equal(params.get('flow_data[type]'), 'payment_method_update');
  assert.equal(params.get('flow_data[after_completion][type]'), 'redirect');
  assert.equal(params.get('flow_data[after_completion][redirect][return_url]'), `${baseUrl}/login`);
  assert.equal(params.get('return_url'), `${baseUrl}/login`);
});

test('D1: billing_home opens the portal home page without a flow', async () => {
  const login = await postJson('/api/verify-otp', { email: PASTDUE_EMAIL, code: PASTDUE_OTP });
  assert.equal(login.status, 200);
  const cookie = sessionCookieFrom(login);
  assert.equal(decodeSessionPayload(cookie).amr, 'otp');

  const before = stripeCalls.length;
  const res = await postJson('/api/portal/billing-session', { flow: 'billing_home' }, cookie);
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  assert.equal(data.ok, true);
  assert.match(data.url, /^https:\/\//);

  const calls = stripeCalls.slice(before);
  assert.ok(!calls.some((c) => c.path === '/v1/customers'), 'no bare email customer search');
  const portal = calls.find((c) => c.method === 'POST' && c.path === '/v1/billing_portal/sessions');
  assert.ok(portal, 'billing portal session created');
  const params = new URLSearchParams(portal.body);
  assert.equal(params.get('customer'), 'cus_LIVEPASTDUE');
  assert.equal(params.get('return_url'), `${baseUrl}/login`);
  assert.equal(params.get('flow_data[type]'), null, 'portal home: no flow_data, so invoices and details show');
  assert.ok(![...params.keys()].some((k) => k.startsWith('flow_data')), 'no flow_data params at all');
});

test('D1: billing_home with a licence key only is refused', async () => {
  const before = stripeCalls.length;
  const res = await postJson('/api/portal/billing-session', { flow: 'billing_home', key: ACTIVE_KEY });
  assert.equal(res.status, 401);
  const data = await res.json();
  assert.equal(data.error, 'email_code_required');
  assert.match(data.message, /invoices/);
  assert.equal(stripeCalls.length, before, 'no Stripe call without an OTP session');

  // Body fields are ignored: lookup, email and key in the body never open the portal.
  const withBody = await postJson('/api/portal/billing-session', {
    flow: 'billing_home', lookup: ACTIVE_EMAIL, email: ACTIVE_EMAIL, key: ACTIVE_KEY,
  });
  assert.equal(withBody.status, 401);
  assert.equal((await withBody.json()).error, 'email_code_required');
  assert.equal(stripeCalls.length, before, 'body lookup/email/key must not reach Stripe');

  // A session minted from a licence key (no amr) is refused for billing_home too.
  const login = await postJson('/api/verify-otp', { email: ACTIVE_EMAIL, code: ACTIVE_KEY });
  assert.equal(login.status, 200);
  const cookie = sessionCookieFrom(login);
  assert.ok(cookie, 'verify-otp sets a session cookie');
  assert.equal(decodeSessionPayload(cookie).amr, undefined, 'key-based sign-in must not carry amr=otp');
  const keySession = await postJson('/api/portal/billing-session', { flow: 'billing_home' }, cookie);
  assert.equal(keySession.status, 401);
  assert.equal((await keySession.json()).error, 'email_code_required');
  assert.equal(stripeCalls.length, before, 'only an amr=otp session may open billing_home');
});
