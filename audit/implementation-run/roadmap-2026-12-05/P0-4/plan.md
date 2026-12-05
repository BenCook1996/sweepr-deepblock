# P0-4 plan: Stop forwarding full visitor IPs and full URLs to Google; disclose extension telemetry

Lane worktree: `/home/claude/wt/L3`. Files: `server.js`, `website/privacy.html` (2 files).

## Goal and findings closed

- `privacy` / privacyPricing: "Visitor IP is forwarded to Google Analytics as _uip and X-Forwarded-For, undisclosed" (server.js /metrics/g/collect and /api/analytics/event).
- `privacy` / privacyPricing: "Extension telemetry claims 'no IPs or personal IDs' but sends a persistent device_id, locale and country_hint, and the server forwards the IP to the CRM" (disclosure half; payload change is next release per TR-99).
- `privacy` / registryConflicts CRM-analytics-endpoint (TR-97) and CRM-ext-telemetry (TR-99, "disclose now" step).
- `privacy` / uxLawIssues "Cognitive Bias" is only partly touched (the false "Cookieless" / "None contain ... IPs, or personal IDs" lines); the badge and guarantee stay for P0-5.
- aiTells applied (critic-approved finals, AT4 and AT10 adapted only to say the IP is now shortened): privacy-AT4, AT5, AT6, AT7, AT10.

Lane note: P0-5 (full privacy rewrite) and P0-6 (GA4 consent) follow in this same lane. Keep this action narrow so they apply cleanly on top.

## Exact changes

### 1. server.js: add two helpers (after `getClientIp`, before `const rateLimitBuckets = new Map();`, about line 166)

Locate: the line `const rateLimitBuckets = new Map();`. Insert immediately before it:

```js
// Analytics privacy (TR-97): Google only ever gets a /24 (IPv4) or /48 (IPv6) prefix,
// and page URLs keep only the funnel params plan, ref, src, install and utm_*.
function truncateIpForAnalytics(ip) {
  const raw = String(ip || '').trim().replace(/^::ffff:(?=\d+\.\d+\.\d+\.\d+$)/i, '');
  const kind = net.isIP(raw);
  if (kind === 4) {
    const p = raw.split('.');
    return `${p[0]}.${p[1]}.${p[2]}.0`;
  }
  if (kind === 6) {
    const addr = raw.split('%')[0].toLowerCase();
    const halves = addr.split('::');
    const head = halves[0] ? halves[0].split(':') : [];
    const tail = halves.length > 1 && halves[1] ? halves[1].split(':') : [];
    const tailCount = tail.reduce((n, g) => n + (g.includes('.') ? 2 : 1), 0);
    const groups = halves.length > 1
      ? [...head, ...Array(Math.max(0, 8 - head.length - tailCount)).fill('0'), ...tail]
      : head;
    const first3 = groups.slice(0, 3).map((g) => (parseInt(g, 16) || 0).toString(16));
    while (first3.length < 3) first3.push('0');
    return `${first3.join(':')}::`;
  }
  return '';
}

const ANALYTICS_URL_PARAM_ALLOW = new Set(['plan', 'ref', 'src', 'install']);
function sanitizeAnalyticsUrl(rawUrl, maxLen = 300) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  let u;
  try {
    u = new URL(s, PUBLIC_URL);
  } catch {
    return '';
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
  const kept = new URLSearchParams();
  for (const [k, v] of u.searchParams) {
    const lk = k.toLowerCase();
    if (ANALYTICS_URL_PARAM_ALLOW.has(lk) || /^utm_[a-z0-9_]+$/.test(lk)) kept.append(k, v);
  }
  u.search = kept.toString();
  u.hash = '';
  u.username = '';
  u.password = '';
  return u.toString().slice(0, maxLen);
}

// Cleans dl/dr and removes any client-sent _uip in a GA4 param set. Returns true if changed.
function scrubAnalyticsParams(params, maxLen) {
  let changed = false;
  for (const key of ['dl', 'dr']) {
    if (!params.has(key)) continue;
    const before = params.get(key);
    const clean = sanitizeAnalyticsUrl(before, maxLen);
    if (clean) params.set(key, clean);
    else params.delete(key);
    if (clean !== before) changed = true;
  }
  if (params.has('_uip')) {
    params.delete('_uip');
    changed = true;
  }
  return changed;
}
```

(`net` is required at server.js:6; `PUBLIC_URL` is a module const at :16, only read at call time.)

### 2. server.js: /metrics/g/collect proxy (locate `(pathname === '/metrics/g/collect' || pathname === '/metrics/collect')`)

Current:
```js
        const rawPost = req.method === 'POST' ? await readRawBody(req, 64 * 1024).catch(() => '') : '';
        const clientIp = getClientIp(req);
        const qs = new URLSearchParams(parsedUrl.search || '');
        if (clientIp && !qs.has('_uip')) qs.set('_uip', clientIp);
        const targetUrl = `https://region1.google-analytics.com/g/collect?${qs.toString()}`;
        fetch(targetUrl, {
          method: req.method,
          headers: {
            'User-Agent': ua || 'Mozilla/5.0',
            'Content-Type': req.headers['content-type'] || 'text/plain;charset=UTF-8',
            'X-Forwarded-For': clientIp
          },
          body: req.method === 'POST' && rawPost ? rawPost : undefined,
```
New:
```js
        const rawPost = req.method === 'POST' ? await readRawBody(req, 64 * 1024).catch(() => '') : '';
        const anonIp = truncateIpForAnalytics(getClientIp(req));
        const qs = new URLSearchParams(parsedUrl.search || '');
        scrubAnalyticsParams(qs, 1000);
        if (anonIp) qs.set('_uip', anonIp);
        const cleanPost = rawPost
          ? String(rawPost)
              .split('\n')
              .map((line) => {
                if (!line) return line;
                const lp = new URLSearchParams(line);
                return scrubAnalyticsParams(lp, 1000) ? lp.toString() : line;
              })
              .join('\n')
          : '';
        const targetUrl = `https://region1.google-analytics.com/g/collect?${qs.toString()}`;
        fetch(targetUrl, {
          method: req.method,
          headers: {
            'User-Agent': ua || 'Mozilla/5.0',
            'Content-Type': req.headers['content-type'] || 'text/plain;charset=UTF-8',
            ...(anonIp ? { 'X-Forwarded-For': anonIp } : {})
          },
          body: req.method === 'POST' && cleanPost ? cleanPost : undefined,
```
Rest of the block (signal, catch, 204 response) unchanged.

### 3. server.js: /api/analytics/event (locate `if (req.method === 'POST' && pathname === '/api/analytics/event') {`)

Keep `const clientIp = getClientIp(req);` (still used for the local cid fallback hash, which never leaves as an IP). After it add:
```js
    const anonIp = truncateIpForAnalytics(clientIp);
```
Replace the `gaQs` construction and referrer line:
```js
    const gaQs = new URLSearchParams({
      v: '2',
      tid: 'G-01MNBQSL9K',
      cid,
      en: eventName,
      dl: String(body.url || `${PUBLIC_URL}${body.path || '/'}`).slice(0, 300),
      dt: String(body.title || 'SWEEPR Deepblock').slice(0, 120),
      _uip: clientIp
    });
    if (body.referrer) gaQs.set('dr', String(body.referrer).slice(0, 300));
```
with:
```js
    const gaQs = new URLSearchParams({
      v: '2',
      tid: 'G-01MNBQSL9K',
      cid,
      en: eventName,
      dl: sanitizeAnalyticsUrl(body.url || `${PUBLIC_URL}${body.path || '/'}`, 300) || `${PUBLIC_URL}/`,
      dt: String(body.title || 'SWEEPR Deepblock').slice(0, 120)
    });
    if (anonIp) gaQs.set('_uip', anonIp);
    if (body.referrer) {
      const cleanRef = sanitizeAnalyticsUrl(body.referrer, 300);
      if (cleanRef) gaQs.set('dr', cleanRef);
    }
```
Note: `sanitizeAnalyticsUrl` already slices to 300 (do not slice the raw URL first, or a long query could be cut mid-param before filtering).

And in the same block replace
```js
        headers: { 'User-Agent': ua, 'X-Forwarded-For': clientIp },
```
with
```js
        headers: { 'User-Agent': ua, ...(anonIp ? { 'X-Forwarded-For': anonIp } : {}) },
```
Do not change the event name handling, the `ep.`/`epn.` param loop, the `tid`, the endpoint, or the `reportToSweeprCrm` call.

Optional (allowed, small): update the section comment `// First-Party GA4 Script & Measurement Proxy (...)` by appending ` . Google gets a /24 or /48 IP prefix and allowlisted URL params only (TR-97).` Use a comma or full stop, not an em-dash.

### 4. website/privacy.html (5 copy edits + date). Locate by quoted text.

a. Line ~176: `Last updated: 3 December 2026.` -> `Last updated: 5 December 2026.`

b. Line ~196, replace the whole `<li>` that starts `<li><strong>Cookieless Site Analytics:</strong>` with (privacy-AT4, adapted to the shortened IP and URL allowlist):
```html
          <li><strong>Site analytics (Google Analytics 4):</strong> I count page visits and button clicks. Google Analytics sets first-party <code class="font-mono text-xs">_ga</code> cookies. My server sends Google a shortened form of your IP address with each hit, so it can guess your country. The last part of the address is cut off first. Page addresses keep only the plan, ref, src, install and utm_ tags. Google does not get your name or email.</li>
```

c. Line ~202, `<div class="font-extrabold text-gray-900">1A. Anonymous Extension Health Events (6 Events Only)</div>` -> `<div class="font-extrabold text-gray-900">1A. Extension status pings (6 kinds)</div>`

d. Line ~203, replace the `<p>` that starts `The extension sends 6 anonymous lifecycle pings` with (privacy-AT5 final):
```html
          <p>The extension sends 6 kinds of status ping to <code class="text-emerald-700 font-semibold">/api/telemetry</code>. Each carries a random install ID that stays the same until you uninstall, plus your browser, OS, language and a country guess from your time zone. My server passes your IP address to my customer records system with each ping. No ping includes a page address or anything you typed.</p>
```
(Verified against extension/background.js: getOrCreateDeviceId `ext_db_` id persisted in storage.local; detectExtensionEnvironment browser/os_platform/locale/country_hint from time zone; server.js /api/telemetry forwards `x-sweepr-forwarded-ip`; extension strips url/domain/hostname/query/path/referrer/history/title.)

e. Line ~205 extension_installed `<li>`: replace text after the `</code>` (`: sent once at install with browser family and version.`) with `: sent once, with the version, whether it was a new install or an update, and whether site access was granted.` (privacy-AT6; verified background.js ~2212-2219).

f. Line ~210 heartbeat `<li>`: replace `: weekly version check with zero user data.` with `: sent once a week, with whether you are on Free or Pro and whether site access is granted.` (privacy-AT7; verified background.js ~2645-2649).

g. Line ~238, replace the GA4 `<li>` text after `</strong>` (`First-party transport counts page visits. It sets no cross-site ad cookies.`) with (privacy-AT10, adapted):
`Requests go to my own domain first (<code class="text-xs">/metrics</code>), then on to Google with the shortened IP address. I do this so analytics still loads when a browser blocks Google domains.`
Keep the `<strong>Google Analytics 4 (Measurement ID <code class="text-xs">G-01MNBQSL9K</code>):</strong>` label as is.

Note: the action's own suggested sentence ("event name (install, trial start, key activation)") does not match the code (the 6 events are extension_installed, protection_active, first_value_seen, welcome_tab_choice, milestone_reached, heartbeat). Use the critic-approved AT5 copy above instead.

## Guardrails to honour (quoted)

- TR-97: "Keep event names and the endpoint. Before forwarding, truncate _uip to /24 (IPv4) or /48 (IPv6) at server.js:8389, and filter dl to an allowlist of query params: plan, ref, src, install and utm_*; drop all others. Disclose IP-based location and the GA4 forwarding in privacy.html in the same release. Verify with a request carrying ?email=x@y.z&plan=monthly that only plan reaches the forwarded payload."
- TR-99: "Ship the disclosure now: privacy.html must state that extension telemetry sends a persistent device_id and that the server forwards the IP to the CRM. In the next release replace x-sweepr-forwarded-ip with a server-derived country code, then drop the raw IP. Update the Chrome/Edge/Firefox store privacy fields in the same release as each change."
- TR-100 (adjacent, P0-6): "Keep G-01MNBQSL9K, /metrics transport and !BOT_UA_RE. Truncate _uip at server.js:8319 as in TR-97." This plan does the truncation at :8319 too.
- House style: no em-dashes, plain UK English, first person, short sentences.

## Do NOT change

- `/api/telemetry` and `forwardDownloadTelemetry`: keep `x-sweepr-forwarded-ip` (TR-99 sequencing: disclose now, replace next release). Do not touch the extension.
- Event names, `/api/analytics/event` and `/metrics/*` paths, `G-01MNBQSL9K`, `transport_url`, `BOT_UA_RE`, the `ep.`/`epn.` loop, `reportToSweeprCrm` payload.
- privacy.html: slug, `<title>`, `<h1>`, meta description, canonical, schema, the compliance badge, the "100% ... Guarantee" card, sections 2-7 other than the GA4 bullet, the Country.is bullet. All of these are P0-5 (TR-101 says the meta rewrite waits for TR-97/99/100) or P0-6.
- No sitemap/IndexNow changes.

## Tests

1. `node --check /home/claude/wt/L3/server.js`
2. Payload proof (TR-97 verify step), no network: `cd /tmp && node /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P0-4/verify-p0-4.cjs /home/claude/wt/L3` . Expect `17/17 passed`. (Pre-change baseline run by the planner: 7/17, failing exactly on email/key/hash in dl, dr, full _uip and full X-Forwarded-For, client-supplied `_uip=9.9.9.9` passed through, and the POST body dl.) It covers `?email=x@y.z&plan=monthly` -> only plan (+utm) kept, IPv4 /24, IPv6 /48 (`2001:db8:abcd:12:3456::1` -> `2001:db8:abcd::`), body lines.
3. Extra helper spot checks (node one-liner extracting nothing; just require is enough via the harness). Optionally check `truncateIpForAnalytics('::ffff:1.2.3.4') === '1.2.3.0'`, `('::1') === '0:0:0::'`, `('garbage') === ''` by adding them temporarily in a scratch script, not in the repo.
4. Leftover grep (expect 0 lines): `grep -n "_uip: clientIp\|'X-Forwarded-For': clientIp\|qs.set('_uip', clientIp)" /home/claude/wt/L3/server.js`
5. Copy grep in privacy.html (expect 0): `grep -n "Cookieless\|None contain URLs\|zero user data\|Anonymous Extension Health\|First-party transport counts" /home/claude/wt/L3/website/privacy.html`; and expect 1 each: `shortened`, `install ID`, `customer records system`.
6. Em-dash check on changed copy: `grep -n "—" /home/claude/wt/L3/website/privacy.html` should show no new lines.
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 / Safari packaging Windows-only failures; compare against a pre-change run if anything else fails).
8. `node scripts/technical-seo-audit.mjs` (privacy page still valid; no new errors).

## Owner steps (cannot be done here)

- TR-99: update the Chrome Web Store, Edge Add-ons and Firefox AMO privacy-practices fields to declare the persistent install ID and that the server passes the IP to the CRM, in the same release as this policy change.
- TR-99 next release: replace `x-sweepr-forwarded-ip` on `/api/telemetry` (and `forwardDownloadTelemetry`) with a server-derived country code, drop the raw IP, then update the policy and store fields again.
- After deploy, check GA4 realtime still shows country and `?plan=` / `?ref=` / `&src=` attribution (geo now comes from the /24 or /48 prefix).
- Suggested result status: "partial" (code and disclosure done; store fields are an owner step).

## Out of scope, flagged for P0-5

- `forwardDownloadTelemetry` sends the installer download path with its query, the referrer and the IP to the CRM; `reportToSweeprCrm` from `/api/analytics/event` sends `body.path`. Neither goes to Google, but P0-5's rewrite should disclose website download pings to the CRM.
- The `cid` fallback is a local hash of full IP + UA; it is not an IP, left as is.

## Grade expectations (conservative)

- `privacy` stays F: the compliance badge, "100% Guarantee", meta description, missing lawful basis/ICO/transfers/retention, GA4 before consent and the identity-token issue all remain. Resolved labels to record (grade unchanged): privacyPricing "Visitor IP is forwarded to Google Analytics as _uip and X-Forwarded-For, undisclosed" and "Extension telemetry claims 'no IPs or personal IDs' but sends a persistent device_id, locale and country_hint, and the server forwards the IP to the CRM". aiTells AT4, AT5, AT6, AT7, AT10 applied.
- No other page changes grade (server.js change is invisible in page markup).
