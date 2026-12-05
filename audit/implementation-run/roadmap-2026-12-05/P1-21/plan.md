# P1-21 plan: Attach browser, OS, version and plan to support tickets; show human errors

LANE: /home/claude/wt/L2 (clean at af43a3a, P1-20). Targets: `website/support.html`, `server.js`, `extension/welcome.js` (+ `extension/welcome.html` for the disclosure markup and label copy, and one new test file).

## 1. Goal and audit findings closed

Every ticket today arrives without browser, OS, extension version or plan, so the first reply is a question; and the website form prints raw server codes (`rate_limit_exceeded`) to people.

Findings closed:
- `support` uxLawIssues **Tesler's Law (Fail)**: "Form fields ... send only name, email, category, subject, message (:399); server.js:7735 already accepts 'os' but the page never sends it".
- `support` contentIssues **Provide Helpful Microcopy at Friction Points (Fail)**: "support.html:403 and :418 print data.error, which is a machine code".
- `support` uxLawIssues **Visibility of System Status (Needs Work)**: "returns 202 queued:true when the CRM is down, but support.html:405 shows the same 'created!' message".
- `support` lifecycle **Retention/Renewal**: "plan, browser, OS and extension version are not captured".
- `support` aiTells **support-AT5, support-AT6, support-AT7, support-AT10** (critic finals, see section 2).
- `ext__welcome` uxLawIssues **Tesler's Law (Needs Work)**: "Support payload hardcodes os:'browser_extension' and sends no version or plan (welcome.js:847-854)".
- `ext__welcome` lifecycle **Retention/Renewal**: "Support tickets from the extension arrive without context".
- `ext__welcome` aiTells **ext__welcome-AT8, ext__welcome-AT9** (critic finals).

## 2. Exact changes

### 2a. `server.js` (2 edits)

**Edit 1: add a helper just above `async function submitSupportTicket(ticketPayload) {`** (locate by the comment `// Audit P1-3: shared by /api/support and the portal refund request.`; insert the block BEFORE that comment). Do NOT change `submitSupportTicket` itself (the P1-3 portal refund request also uses it).

```js
// Audit P1-21 (TR-143): the support forms attach browser, OS, extension version and plan so the
// first reply is not a question. The CRM /api/support/contact schema is not yet confirmed to
// accept new fields, so (per TR-143) they travel as a plain block at the end of `message` and the
// ticket payload keeps its existing keys. Values are short, single-line and never contain keys.
const SUPPORT_CONTEXT_FIELDS = [
  ['browser', 'Browser'],
  ['os', 'OS'],
  ['extension_version', 'Extension version'],
  ['plan_state', 'Plan'],
  ['site_access', 'Site access']
];

function cleanSupportContextValue(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
}

function buildSupportContextBlock(data) {
  const lines = [];
  for (const [key, label] of SUPPORT_CONTEXT_FIELDS) {
    const value = cleanSupportContextValue(data && data[key]);
    if (!value) continue;
    if (key === 'os' && value === 'browser_extension') continue; // old extension builds send this placeholder
    lines.push(`${label}: ${value}`);
  }
  return lines.length ? `\n\n--- Sent with this message ---\n${lines.join('\n')}` : '';
}
```

**Edit 2: in the `/api/support` handler** (locate `const ticketPayload = {` right after `error: 'email_subject_and_message_required'`). Current:

```js
    const ticketPayload = {
      project_id: 'deepblock',
      email: String(data.email).trim().toLowerCase(),
      name: typeof data.name === 'string' ? data.name.trim().slice(0, 120) : '',
      subject: String(data.subject).slice(0, 200),
      message: String(data.message).slice(0, 4000),
```

New (only the `message` line changes, plus one line before the object):

```js
    const supportContextBlock = buildSupportContextBlock(data);
    const ticketPayload = {
      project_id: 'deepblock',
      email: String(data.email).trim().toLowerCase(),
      name: typeof data.name === 'string' ? data.name.trim().slice(0, 120) : '',
      subject: String(data.subject).slice(0, 200),
      message: String(data.message).slice(0, 4000 - supportContextBlock.length) + supportContextBlock,
```

Keep `category` and `os` lines exactly as they are (`os` stays a top-level key with the `'browser_extension'` default; the CRM already accepts it). Do not add `browser`, `extension_version`, `plan_state` or `site_access` as top-level keys (TR-143: not until the CRM schema is confirmed). `website/uninstall.html` sends none of these fields, so its tickets are unchanged (no block).

### 2b. `website/support.html` (form markup + inline script)

**Markup edits** (inside `<form id="supportForm" ...>`):

1. Message placeholder (support-AT7 final). Replace
   `placeholder="Share your browser, device, or checkout email..."`
   with
   `placeholder="What happened? Add the site, or your checkout email for billing."`
2. Status box: replace
   `<div id="supportStatusMsg" class="hidden p-4 rounded-xl text-xs font-semibold"></div>`
   with
   `<div id="supportStatusMsg" role="status" aria-live="polite" class="hidden p-4 rounded-xl text-xs font-semibold"></div>`
3. Submit button text (support-AT10 final). Replace the inner text `Send Message to Support &rarr;` with `Send my message`.
4. Directly AFTER the submit `</button>` and before `</form>`, add the disclosure line (TR-143 "Add a line beside the button listing what is sent"):

```html
          <details id="supportContextDetails" class="text-xs text-gray-600">
            <summary class="cursor-pointer min-h-[44px] flex items-center font-semibold text-gray-700">Sent with your message: your browser, its version and your operating system</summary>
            <p class="mt-1 mb-2 leading-relaxed">This saves me asking. I never get your licence key or the pages you visit.</p>
            <dl id="supportContextList" class="grid grid-cols-[auto,1fr] gap-x-3 gap-y-1"></dl>
          </details>
```

**Script edits** (the IIFE that starts `const form = document.getElementById('supportForm');`):

a. After `if (!form) return;` insert:

```js
      // Audit P1-21 (TR-143): context sent with each ticket so the first reply is not a question.
      function detectSupportContext() {
        const ctx = { browser: '', os: '', plan_state: '' };
        try {
          const ua = navigator.userAgent || '';
          const uad = navigator.userAgentData;
          let m;
          if ((m = ua.match(/Edg(?:A|iOS)?\/(\d+)/))) ctx.browser = 'Edge ' + m[1];
          else if ((m = ua.match(/OPR\/(\d+)/))) ctx.browser = 'Opera ' + m[1];
          else if ((m = ua.match(/(?:Firefox|FxiOS)\/(\d+)/))) ctx.browser = 'Firefox ' + m[1];
          else if ((m = ua.match(/(?:Chrome|CriOS)\/(\d+)/))) ctx.browser = (navigator.brave ? 'Brave ' : 'Chrome ') + m[1];
          else if ((m = ua.match(/Version\/(\d+)[\d.]* .*Safari\//))) ctx.browser = 'Safari ' + m[1];
          const plat = String((uad && uad.platform) || '').toLowerCase();
          const isIpadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
          if (/android/i.test(ua) || plat === 'android') ctx.os = 'Android';
          else if (/iphone|ipad|ipod/i.test(ua) || isIpadOs) ctx.os = 'iOS / iPadOS';
          else if (/cros/i.test(ua) || plat === 'chrome os' || plat === 'chromeos') ctx.os = 'ChromeOS';
          else if (/windows/i.test(ua) || plat === 'windows') ctx.os = 'Windows';
          else if (/mac os x|macintosh/i.test(ua) || plat === 'macos') ctx.os = 'macOS';
          else if (/linux/i.test(ua) || plat === 'linux') ctx.os = 'Linux';
        } catch (e) {}
        try {
          if (localStorage.getItem('sweepr_license_key') || localStorage.getItem('deepblock_license_key')) {
            ctx.plan_state = 'Licence key saved in this browser (key not sent)';
          }
        } catch (e) {}
        return ctx;
      }
      const supportContext = detectSupportContext();
      const contextList = document.getElementById('supportContextList');
      if (contextList) {
        [['Browser', supportContext.browser], ['Operating system', supportContext.os], ['Plan', supportContext.plan_state]].forEach(function(row) {
          if (!row[1]) return;
          const dt = document.createElement('dt');
          dt.className = 'font-semibold text-gray-700';
          dt.textContent = row[0];
          const dd = document.createElement('dd');
          dd.textContent = row[1];
          contextList.appendChild(dt);
          contextList.appendChild(dd);
        });
      }

      const SUPPORT_ERROR_TEXT = {
        email_subject_and_message_required: 'Add a valid email, a subject and a message, then press Send again.',
        rate_limit_exceeded: 'The limit is 10 messages a minute. Wait 60 seconds, or email support@sweeprdeepblock.com.',
        support_unavailable: 'My ticket system is down. Email support@sweeprdeepblock.com and I will reply the same way.',
        cross_origin_forbidden: 'Reload this page and try again.',
        payload_too_large: 'Your message is too long. Make it shorter and press Send again, or email support@sweeprdeepblock.com.'
      };
      const SUPPORT_ERROR_DEFAULT = 'Your message did not send. Check your connection and press Send again, or email support@sweeprdeepblock.com.';
```

b. Loading label (support-AT10): `btn.textContent = 'Submitting Request...';` -> `btn.textContent = 'Sending...';`

c. Request body: replace
   `body: JSON.stringify({ name, email, category, subject, message })`
   with
   `body: JSON.stringify({ name, email, category, subject, message, browser: supportContext.browser, os: supportContext.os, plan_state: supportContext.plan_state })`
   (`email`, `subject`, `message`, `name`, `category` keep their names. The website cannot read the extension version, so `extension_version` is only sent by the extension form; say so in exec.md.)

d. Response parse and error mapping: replace
```js
          const data = await res.json();
          if (!res.ok || !data.ok) {
            throw new Error(data.error || 'Could not submit ticket. Please email support@sweeprdeepblock.com.');
          }
          msg.textContent = '✓ Ticket #' + (data.ticket_number || 'RECEIVED') + ' created! I will reply to ' + email + ' within 24 hours.';
```
with
```js
          const data = await res.json().catch(function() { return {}; });
          if (!res.ok || !data.ok) {
            throw new Error(SUPPORT_ERROR_TEXT[data.error] || SUPPORT_ERROR_DEFAULT);
          }
          const ticketText = data.ticket_number ? ' Your ticket is ' + data.ticket_number + '.' : '';
          msg.textContent = data.queued
            ? 'Message saved.' + ticketText + ' I will reply to ' + email + ' within 24 hours.'
            : 'Got it.' + ticketText + ' I will reply to ' + email + ' within 24 hours.';
```
   (support-AT6 final "Got it. Your ticket is DB-123456. I will reply to you@example.com within 24 hours."; the critic's dev note: drop the ticket sentence when no number comes back; action fix: queued shows "Message saved. ... I will reply within 24 hours.")

e. Catch block: replace
   `msg.textContent = err.message || 'Unable to submit form right now. Please email support@sweeprdeepblock.com directly.';`
   with
   `msg.textContent = (err && err.message && Object.values(SUPPORT_ERROR_TEXT).concat(SUPPORT_ERROR_DEFAULT).indexOf(err.message) !== -1) ? err.message : SUPPORT_ERROR_DEFAULT;`
   (a network TypeError like "Failed to fetch" must never be shown raw.)

f. Finally block: `btn.textContent = 'Send Message to Support →';` -> `btn.textContent = 'Send my message';`

### 2c. `extension/welcome.html` (support drawer only)

1. Label + placeholder (ext__welcome-AT8 final): replace `<label for="welcomeSupportMessage" class="support-label">Diagnostic details</label>` with `<label for="welcomeSupportMessage" class="support-label">What happened?</label>`, and `placeholder="Include website URL or steps to reproduce..."` with `placeholder="Which site, and what did you see?"`.
2. Button: `>Send Message to Support</button>` -> `>Send my message</button>`.
3. Feedback span: `<span id="welcomeSupportFeedback" style="font-size: 12.5px; font-weight: 600; display: none;"></span>` -> add `role="status" aria-live="polite"`.
4. After the `<div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;"> ... </div>` that holds the button and feedback (still inside `.support-body`), add:

```html
        <details class="support-context">
          <summary class="support-context-summary">Sent with your message: browser, operating system, extension version, plan and site access</summary>
          <p class="support-context-note">This saves me asking. I never get your licence key or the pages you visit.</p>
          <dl id="welcomeSupportContext" class="support-context-list"></dl>
        </details>
```

5. CSS: add after the `.support-btn:focus-visible { ... }` rule:

```css
    .support-context {
      margin-top: 12px;
      font-size: 12px;
      color: var(--text-secondary);
    }

    .support-context-summary {
      cursor: pointer;
      min-height: 44px;
      display: flex;
      align-items: center;
      font-weight: 600;
    }

    .support-context-note {
      margin: 4px 0 8px;
    }

    .support-context-list {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 4px 12px;
      margin: 0;
    }

    .support-context-list dt {
      font-weight: 600;
    }

    .support-context-list dd {
      margin: 0;
      overflow-wrap: anywhere;
    }
```

Do NOT touch the welcome h1, tiles, trial copy or survey (P1-37 / P0-20 / P2-11 own those).

### 2d. `extension/welcome.js` (support handler block only, starting `// Support Ticket Submission Handler -> Central CRM + Owner Email`)

1. Right after the `const supportFeedback = document.getElementById('welcomeSupportFeedback');` line, add:

```js
  // Audit P1-21 (TR-143): browser, OS, extension version, plan and site access go with each ticket
  // so the first reply is not a question. Shown read-only in "Sent with your message".
  function detectSupportBrowserOs() {
    let browser = '';
    let os = '';
    try {
      const ua = String(navigator.userAgent || '');
      const brands = Array.isArray(navigator.userAgentData && navigator.userAgentData.brands)
        ? navigator.userAgentData.brands.map((b) => String(b.brand || '').toLowerCase()).join(' ')
        : '';
      let m;
      if ((m = ua.match(/Edg\/(\d+)/))) browser = `Edge ${m[1]}`;
      else if ((m = ua.match(/OPR\/(\d+)/))) browser = `Opera ${m[1]}`;
      else if ((m = ua.match(/Vivaldi\/(\d+)/))) browser = `Vivaldi ${m[1]}`;
      else if ((m = ua.match(/Firefox\/(\d+)/))) browser = `Firefox ${m[1]}`;
      else if ((m = ua.match(/Chrome\/(\d+)/))) browser = `${navigator.brave || brands.includes('brave') ? 'Brave' : 'Chrome'} ${m[1]}`;
      const plat = String((navigator.userAgentData && navigator.userAgentData.platform) || ua).toLowerCase();
      if (plat.includes('android')) os = 'Android';
      else if (plat.includes('cros') || plat.includes('chrome os')) os = 'ChromeOS';
      else if (plat.includes('win')) os = 'Windows';
      else if (plat.includes('mac')) os = 'macOS';
      else if (plat.includes('linux') || plat.includes('x11')) os = 'Linux';
    } catch (e) {}
    return { browser, os };
  }

  function formatSupportDate(ms) {
    const n = Number(ms || 0);
    if (!n) return '';
    try {
      return new Date(n < 1e12 ? n * 1000 : n).toISOString().slice(0, 10);
    } catch (e) {
      return '';
    }
  }

  async function collectSupportContext() {
    const { browser, os } = detectSupportBrowserOs();
    const ctx = { browser, os, extension_version: '', plan_state: '', site_access: '' };
    try {
      ctx.extension_version = String(chrome.runtime.getManifest().version || '');
    } catch (e) {}
    try {
      if (hasChromeStorage) {
        const st = await new Promise((resolve) => {
          chrome.storage.local.get(['plan', 'subscriptionStatus', 'trialExpiresAt', 'proActive'], (s) => resolve(s || {}));
        });
        const status = String(st.subscriptionStatus || (st.proActive ? 'active' : 'free')).slice(0, 24);
        const plan = st.plan ? String(st.plan).slice(0, 24) : '';
        const trialEnd = formatSupportDate(st.trialExpiresAt);
        ctx.plan_state = [status, plan && plan !== status ? plan : '', trialEnd ? `trial ends ${trialEnd}` : '']
          .filter(Boolean)
          .join(', ');
      }
    } catch (e) {}
    try {
      if (typeof chrome !== 'undefined' && chrome.permissions && typeof chrome.permissions.contains === 'function') {
        const granted = await new Promise((resolve) => {
          chrome.permissions.contains({ origins: ['<all_urls>'] }, (g) => resolve(Boolean(g)));
        });
        ctx.site_access = granted ? 'all sites' : 'not granted';
      }
    } catch (e) {}
    return ctx;
  }

  // Same format as server.js buildSupportContextBlock, used only for the direct CRM fallback.
  function buildSupportContextBlock(ctx) {
    const rows = [
      ['Browser', ctx.browser],
      ['OS', ctx.os],
      ['Extension version', ctx.extension_version],
      ['Plan', ctx.plan_state],
      ['Site access', ctx.site_access]
    ].filter((r) => r[1]);
    return rows.length ? `\n\n--- Sent with this message ---\n${rows.map((r) => `${r[0]}: ${r[1]}`).join('\n')}` : '';
  }

  const supportContextListEl = document.getElementById('welcomeSupportContext');
  async function renderSupportContext() {
    const ctx = await collectSupportContext();
    if (supportContextListEl) {
      supportContextListEl.textContent = '';
      [
        ['Browser', ctx.browser],
        ['Operating system', ctx.os],
        ['Extension version', ctx.extension_version],
        ['Plan', ctx.plan_state],
        ['Site access', ctx.site_access]
      ].forEach(([label, value]) => {
        if (!value) return;
        const dt = document.createElement('dt');
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.textContent = value;
        supportContextListEl.appendChild(dt);
        supportContextListEl.appendChild(dd);
      });
    }
    return ctx;
  }
  renderSupportContext();
```

   Executor: confirm `hasChromeStorage` is in scope at this point (it is used at `if (hasChromeStorage) { chrome.storage.local.get(WELCOME_STATE_KEYS ...` in the same DOMContentLoaded callback). If it is not, use `typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local`. Check the real stored shape of `trialExpiresAt` (welcome.js `parseEpochMs`) and reuse `parseEpochMs` if it is in scope instead of `formatSupportDate`'s seconds/ms guess.

2. `'General Question'` placeholder in `SUPPORT_TOPIC_CONFIG`: `'Include website URL or details so our team can help...'` -> `'Which site, and what did you see?'` (sole-trader voice; matches AT8 final).

3. Inside the click handler:
   - Default subject: `'SWEEPR Deepblock Extension Support'` -> `'Sweepr DeepBlock extension support'`.
   - `'Please enter a valid email address so we can reply.'` -> `'Add your email so I can reply.'`
   - `'Please enter a message before sending.'` -> `'Write what happened, then press Send again.'`
   - `supportFeedback.textContent = 'Sending to SWEEPR Support...';` -> `supportFeedback.textContent = 'Sending...';`
   - Replace the `const payload = { ... os: 'browser_extension' };` object with:

```js
      const ctx = await renderSupportContext();
      const payload = {
        project_id: 'deepblock',
        email,
        subject,
        message,
        category: selectedSupportCategory,
        os: ctx.os || 'browser_extension',
        browser: ctx.browser,
        extension_version: ctx.extension_version,
        plan_state: ctx.plan_state,
        site_access: ctx.site_access
      };
      // The direct CRM fallback skips server.js, so it gets the same block in `message` and only
      // the keys the CRM already accepts (TR-143).
      const crmFallbackPayload = {
        project_id: 'deepblock',
        email,
        subject,
        message: message.slice(0, 4000) + buildSupportContextBlock(ctx),
        category: selectedSupportCategory,
        os: ctx.os || 'browser_extension'
      };
```
   - In the loop, change `body: JSON.stringify(payload)` to `body: JSON.stringify(url.includes('/api/support/contact') ? crmFallbackPayload : payload)`.
   - Reset label after send: `supportSendBtn.textContent = 'Send Message to Support';` -> `'Send my message'`.
   - Success (ext__welcome-AT9 final): replace the template `` `✓ Sent to SWEEPR Support${ticketId ? ` (Ticket #${ticketId})` : ''} — we'll reply by email.` `` with `` `Sent.${ticketId ? ` Ticket ${ticketId}.` : ''} I will reply by email within 24 hours.` ``
   - Error (AT9 final): `'Could not reach support server — please check your internet connection.'` -> `'Your message did not send. Check your connection and press Send again, or email support@sweeprdeepblock.com.'`

   Leave the server URL list, headers and `x-sweepr-project` unchanged (P2/privacy work on the Railway fallback is a separate item).

### 2e. New test `tests/p1-21-support-context.test.mjs`

Model the harness on `tests/p1-3-portal-billing.test.mjs` (getFreePort, mock CRM http server that records `/api/support/contact` bodies and answers `{ok:true,ticket_number:'T-200'}`, spawn `server.js` with `PORT`, `DATA_DIR` temp dir, `SWEEPR_CRM_URL`, `SWEEPR_CRM_API_KEY`, `NODE_ENV:'test'`, `DISABLE_CMO_AUTOPILOT:'1'`, `DISABLE_CMO_SCHEDULER:'true'`, same `after` cleanup; POST with `origin: baseUrl`). No Stripe mock needed. Tests:
1. POST `/api/support` with `{email,subject,message:'Ads on example.com',category:'technical',browser:'Chrome 131',os:'Windows',extension_version:'1.4.1',plan_state:'trialing, trial ends 2026-12-12',site_access:'all sites'}` -> 200, ticket `T-200`; the CRM body has keys exactly `project_id,email,name,subject,message,category,os` (no new top-level keys), `os === 'Windows'`, and `message` starts with `Ads on example.com` and contains `--- Sent with this message ---`, `Browser: Chrome 131`, `OS: Windows`, `Extension version: 1.4.1`, `Plan: trialing, trial ends 2026-12-12`, `Site access: all sites`.
2. POST with only `{email,subject,message:'y'}` -> CRM `message === 'y'` and `os === 'browser_extension'` (uninstall/old clients unchanged).
3. Injection: `browser: 'Chrome\nPlan: lifetime'` -> CRM message contains `Browser: Chrome Plan: lifetime` on ONE line (no new line injected); a 300-char value is capped to 80.
4. Length: a 4000-char message plus context -> CRM `message.length <= 4000` and still ends with the context block.
5. Static: `website/support.html` contains each of the 5 SUPPORT_ERROR_TEXT strings, `Send my message`, `Sending...`, `role="status"`, `Sent with your message`, `What happened? Add the site, or your checkout email for billing.`; does NOT contain `Submitting Request`, `created!`, `Send Message to Support`, or `throw new Error(data.error`. `extension/welcome.js` contains `chrome.runtime.getManifest().version`, `extension_version`, `crmFallbackPayload`, and does NOT contain `Sent to SWEEPR Support`, `we'll reply` or `—` inside the support handler block. `extension/welcome.html` contains `welcomeSupportContext` and `What happened?`.

## 3. Guardrails to honour

- TR-143 (Approve with Guardrails), quoted: "Extend ticketPayload in server.js:7728-7736 to include browser, os, extension_version and plan_state; until the CRM /api/support/contact schema is confirmed to accept them, append them as a block at the end of message instead. Keep email, subject, message, name, category names. Add a line beside the button listing what is sent. Verify one test ticket shows all four values in the CRM."
  - Done by: the context block in `message`; no new top-level keys; field names unchanged; `<details>` disclosure beside both buttons. The CRM verification is an owner step (section 5).
- Registry CRM-forms: form field names `email`, `subject`, `message`, `name`, `category` unchanged; endpoint paths `/api/support`, `/api/support-ticket` unchanged.
- Never send the licence key: the website only sends "Licence key saved in this browser (key not sent)"; the extension reads `plan`/`subscriptionStatus`/`trialExpiresAt`/`proActive` only, never `licenseKey`.
- House style: UK English ("licence"), first person, no em-dashes in new copy, brand "Sweepr DeepBlock" (removes "SWEEPR Support").
- Do NOT change: `submitSupportTicket` (shared with P1-3 refund requests), `website/uninstall.html`, the support page h1/title/meta (SEO-support tribunal belongs to another action), the chips, the sticky bar / footer (P1-20), welcome h1/tiles/trial copy (P1-37, P0-20), analytics events, sitemap, noindex.
- No analytics event names change; no funnel params touched.

## 4. Tests to run

1. `node --check server.js && node --check extension/welcome.js`
2. Inline script syntax of support.html: `node -e "const h=require('fs').readFileSync('website/support.html','utf8');const s=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);s.forEach(c=>new Function(c));console.log('ok',s.length)"`
3. `node --test tests/p1-21-support-context.test.mjs`
4. `node --test tests/p1-3-portal-billing.test.mjs` (support + refund ticket path unchanged)
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E13 checks `/api/support` DLQ 202; ignore E20/Safari Windows-only failures; compare against a baseline if anything else fails, using a throwaway worktree, never `git stash`)
6. `node scripts/technical-seo-audit.mjs`
7. Em-dash check on changed copy: `git -C /home/claude/wt/L2 diff -U0 | grep '^+' | grep -n '—'` should print nothing.
8. Afterwards: `git -C /home/claude/wt/L2 checkout -- data/ && rm -rf /home/claude/wt/L2/extension/_metadata` if tests rewrote them.

## 5. Owner steps

- Send one real test ticket from sweeprdeepblock.com/support and one from the extension welcome page, and confirm in the CRM that the message ends with the "Sent with this message" block showing Browser, OS, Extension version (extension only) and Plan (TR-143: "Verify one test ticket shows all four values in the CRM").
- Once the CRM `/api/support/contact` schema accepts `browser`, `extension_version`, `plan_state`, `site_access`, move them to top-level keys in `ticketPayload` (and drop the block), then re-test.
- Optional: add to the privacy page that support messages include browser, OS, extension version and plan, and are stored in the support system hosted by Railway (support privacyPricing item; not in this action's scope).
- Expect status `partial` until the CRM check is done.

## 6. Grades (conservative)

- `support` (C): fixes the Tesler's Law Fail, the microcopy Fail, Visibility of System Status, and AT5/AT6/AT7/AT10. Still open: front-load h1/hero, redundancy (/login x6), Refund Policy label, Fitts's targets, Error Prevention placeholder "Hannah Carter", GA4 consent, privacy disclosure. Stays **C**; list resolved: "Tesler's Law", "Provide Helpful Microcopy at Friction Points", "Visibility of System Status", support-AT5/6/7/10.
- `ext__welcome` (D): fixes Tesler's Law Needs Work, the support lifecycle item and AT8/AT9; the D comes from the h1, tiles, default tab and trial copy (other actions). Stays **D**; resolved: "Tesler's Law", ext__welcome-AT8/AT9.
- Merge note: P0-20 / P1-37 (other lanes) also edit `extension/welcome.js` and `welcome.html`, but in different blocks (tabs, h1, trial copy). Expect a clean merge; if not, the support block here is self-contained.
