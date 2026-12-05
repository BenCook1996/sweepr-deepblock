// Audit P1-21 (TR-143): support tickets carry browser, OS, extension version and plan as a plain
// block at the end of `message`, so the first reply is not a question. Until the CRM schema is
// confirmed, no new top-level keys reach /api/support/contact. Every value is cleaned server-side:
// one line, capped, and any licence-key-shaped text removed. The forms show the list before send.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let appProc = null;
let crmServer = null;
let tempDataDir = '';
let baseUrl = '';
const supportTickets = [];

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

function postJson(pathname, body) {
  return fetch(`${baseUrl}${pathname}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: baseUrl },
    body: JSON.stringify(body)
  });
}

async function sendTicket(body) {
  const before = supportTickets.length;
  const res = await postJson('/api/support', body);
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  assert.equal(data.ticket_number, 'T-200');
  assert.equal(supportTickets.length, before + 1);
  return supportTickets[supportTickets.length - 1];
}

before(async () => {
  tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sweepr-p121-'));
  const [appPort, crmPort] = await Promise.all([getFreePort(), getFreePort()]);
  baseUrl = `http://127.0.0.1:${appPort}`;

  crmServer = http.createServer(async (req, res) => {
    const raw = await readReqBody(req);
    let body = {};
    try {
      body = JSON.parse(raw || '{}');
    } catch {}
    const url = new URL(req.url, 'http://x');
    if (url.pathname === '/api/support/contact') {
      supportTickets.push(body);
      return sendJson(res, 200, { ok: true, ticket_number: 'T-200' });
    }
    return sendJson(res, 200, { ok: true });
  });
  await new Promise((r) => crmServer.listen(crmPort, '127.0.0.1', r));

  appProc = spawn(process.execPath, ['server.js'], {
    cwd: ROOT,
    env: {
      ...process.env,
      PORT: String(appPort),
      PUBLIC_URL: baseUrl,
      NODE_ENV: 'test',
      DATA_DIR: tempDataDir,
      SWEEPR_CRM_URL: `http://127.0.0.1:${crmPort}`,
      SWEEPR_CRM_API_KEY: 'p121_crm_key',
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
  if (tempDataDir) fs.rmSync(tempDataDir, { recursive: true, force: true });
});

test('P1-21: context travels as a block in message, with no new top-level CRM keys', async () => {
  const t = await sendTicket({
    email: 'user@example.com',
    subject: 'Ads still showing',
    message: 'Ads on example.com',
    category: 'technical',
    browser: 'Chrome 131',
    os: 'Windows',
    extension_version: '1.4.1',
    plan_state: 'trialing, trial ends 2026-12-12',
    site_access: 'all sites'
  });
  assert.deepEqual(Object.keys(t).sort(), ['category', 'email', 'message', 'name', 'os', 'project_id', 'subject']);
  assert.equal(t.os, 'Windows');
  assert.ok(t.message.startsWith('Ads on example.com'));
  for (const line of [
    '--- Sent with this message ---',
    'Browser: Chrome 131',
    'OS: Windows',
    'Extension version: 1.4.1',
    'Plan: trialing, trial ends 2026-12-12',
    'Site access: all sites'
  ]) {
    assert.ok(t.message.includes(line), `missing "${line}" in ${t.message}`);
  }
});

test('P1-21: old clients and the uninstall form send no context and are unchanged', async () => {
  const t = await sendTicket({ email: 'user@example.com', subject: 'x', message: 'y' });
  assert.equal(t.message, 'y');
  assert.equal(t.os, 'browser_extension');
  const legacy = await sendTicket({ email: 'user@example.com', subject: 'x', message: 'z', os: 'browser_extension' });
  assert.equal(legacy.message, 'z');
  assert.equal(legacy.os, 'browser_extension');
});

test('P1-21: values are cleaned server-side (no line injection, capped, licence keys removed)', async () => {
  const t = await sendTicket({
    email: 'user@example.com',
    subject: 'x',
    message: 'hello',
    browser: 'Chrome\nPlan: lifetime',
    os: 'Windows\r\nOS: hacked',
    plan_state: 'active SWEEPR-DB-ABCD-2026-EFGH',
    extension_version: 'v'.repeat(300),
    site_access: '<script>alert(1)</script>'
  });
  assert.ok(t.message.includes('Browser: Chrome Plan: lifetime\n'), t.message);
  assert.ok(!/\nPlan: lifetime/.test(t.message));
  assert.ok(!t.message.includes('\nOS: hacked'));
  assert.ok(!t.os.includes('\n'));
  assert.ok(!/SWEEPR-DB-ABCD/i.test(t.message), 'licence key must not reach the CRM');
  assert.ok(t.message.includes('Plan: active [key removed]'));
  assert.ok(t.message.includes(`Extension version: ${'v'.repeat(80)}\n`));
  assert.ok(!t.message.includes('v'.repeat(81)));
  assert.ok(!t.message.includes('<script>'));

  // Separator variants and pairing tokens are removed too (unsafe characters are stripped first).
  const v = await sendTicket({
    email: 'user@example.com',
    subject: 'x',
    message: 'hello',
    browser: 'SWEEPR\u2013DB-AB12-CD34-EF56',
    os: 'SWEEPR DB AB12 CD34 EF56',
    plan_state: 'ptk_abcdef0123456789'
  });
  assert.ok(v.message.includes('Browser: [key removed]\n'), v.message);
  assert.ok(v.message.includes('OS: [key removed]\n'), v.message);
  assert.ok(v.message.includes('Plan: [key removed]'), v.message);
  assert.ok(!/AB12|CD34|EF56|ptk_|abcdef0123/i.test(v.message), v.message);
  assert.ok(!/AB12|ptk_/i.test(v.os), v.os);
});

test('P1-21: a full-length message still fits in 4000 chars and keeps the context block', async () => {
  const t = await sendTicket({
    email: 'user@example.com',
    subject: 'x',
    message: 'm'.repeat(4000),
    browser: 'Firefox 133',
    os: 'Linux'
  });
  assert.ok(t.message.length <= 4000, String(t.message.length));
  assert.ok(t.message.endsWith('--- Sent with this message ---\nBrowser: Firefox 133\nOS: Linux'));
});

test('P1-21: forms disclose the context before send and show human errors', () => {
  const support = fs.readFileSync(path.join(ROOT, 'website/support.html'), 'utf8');
  for (const s of [
    'Add a valid email, a subject and a message, then press Send again.',
    'The limit is 10 messages a minute. Wait 60 seconds, or email support@sweeprdeepblock.com.',
    'My ticket system is down. Email support@sweeprdeepblock.com and I will reply the same way.',
    'Reload this page and try again.',
    'Your message is too long. Make it shorter and press Send again, or email support@sweeprdeepblock.com.',
    'Send my message',
    'Sending...',
    'role="status"',
    'Sent with your message',
    'never includes your licence key',
    'What happened? Add the site, or your checkout email for billing.'
  ]) {
    assert.ok(support.includes(s), `support.html missing: ${s}`);
  }
  for (const s of ['Submitting Request', 'created!', 'Send Message to Support', 'throw new Error(data.error']) {
    assert.ok(!support.includes(s), `support.html still has: ${s}`);
  }
  // The disclosure sits inside the form, before </form>, so it is on screen before send.
  const formBlock = support.slice(support.indexOf('<form id="supportForm"'), support.indexOf('</form>'));
  assert.ok(formBlock.includes('id="supportContextDetails"'));

  const welcomeJs = fs.readFileSync(path.join(ROOT, 'extension/welcome.js'), 'utf8');
  const start = welcomeJs.indexOf('// Support Ticket Submission Handler');
  assert.ok(start > 0);
  const block = welcomeJs.slice(start);
  for (const s of ['chrome.runtime.getManifest().version', 'extension_version', 'crmFallbackPayload']) {
    assert.ok(block.includes(s), `welcome.js missing: ${s}`);
  }
  for (const s of ['Sent to SWEEPR Support', "we'll reply", '—', 'licenseKey', 'license_key']) {
    assert.ok(!block.includes(s), `welcome.js support block still has: ${s}`);
  }

  const welcomeHtml = fs.readFileSync(path.join(ROOT, 'extension/welcome.html'), 'utf8');
  assert.ok(welcomeHtml.includes('id="welcomeSupportContext"'));
  assert.ok(welcomeHtml.includes('>What happened?</label>'));
  assert.ok(welcomeHtml.includes('Sent with your message: browser, operating system, extension version, plan and site access'));

  const privacy = fs.readFileSync(path.join(ROOT, 'website/privacy.html'), 'utf8');
  assert.ok(privacy.includes('Support Emails &amp; Tickets'));
  assert.ok(privacy.includes('These added details never include your licence key'));
  assert.ok(privacy.includes('your plan and trial end date'));
  assert.ok(privacy.includes('Last updated: 5 December 2026.'));
  assert.ok(!privacy.includes('They never send your licence key'));
  assert.ok(!welcomeJs.includes('SWEEPR-DB-... license key...'), 'activation placeholder must not ask for the key');
  assert.ok(welcomeJs.includes('Please do not paste your licence key.'));
  assert.ok(support.includes("['Licence key', supportContext.plan_state]"));
});
