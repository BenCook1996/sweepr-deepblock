# P2-9 plan: Restyle the checkout success page to the site theme and delete the unreached cancel route

Lane worktree: `/home/claude/wt/L1` (HEAD e0bc276). All edits there only, in ONE file: `server.js`. Do not commit.
Locate everything by quoted content. Line numbers below are hints from e0bc276 only.

## 1. Goal and audit findings closed

Action P2-9 (Pillar C, Aesthetic-Usability Effect; Jakob's Law): "Load /style.css, use the light theme and 'Sweepr DeepBlock' spelling, remove em-dashes; delete the /checkout/cancel route if nothing links to it."

| Page (slug) | Grade now | Findings this action closes |
|---|---|---|
| ssr__checkout-success | D | AT1 `<title>` "You're Activated 🎉 — SWEEPR Deepblock Pro" (emoji, em-dash, brand casing); "Keep Voice Consistent, Adapt Tone to Context: Needs Work" (emoji title, dark theme, 'SWEEPR Deepblock' brand); Technical SEO "lang='en' and no shared stylesheet/nav" (lang en-GB, /style.css, minimal header with logo); Responsive (mobile) "License key in text-xl mono may overflow 390px" (overflow-wrap on #licenseKeyText); deleteList item 1 "🎉 emoji tile and emoji in <title>"; deleteList item 3 "'Total Tab & RAM Tamer Included' highlighted line" (highlight and "Included" removed, see 3.6); aiTells AT6 "Install Browser Extension" -> final "Install the extension"; AT7 verify-card copy (final with one accuracy deviation, see 3.7) |
| ssr__checkout-cancel | C | Occam's Razor "Route is never reached" (route deleted, TR-138 preferred option); and with it, by removal: Flow (return link drops ?plan), Jakob's Law (no header/logo), "Keep Voice Consistent" ('SWEEPR Deepblock', dark theme), Technical SEO "lang='en'; no /style.css", lifecycle "Dead end with one action", Microcopy "No reason or help offered"; deleteList item 1 (whole route and isCancelled branch); registryConflict CRM-checkout-plan-param resolved by deletion (no ?plan link added or changed) |

Verified that nothing links to `/checkout/cancel`: in the worktree the only code reference is the route itself (`server.js` `pathname === '/checkout/cancel'`). Both Stripe `cancel_url` values go to `/order` and `/order?error=payment_cancelled` (server.js ~5234 and ~5282). No reference in `website/`, `extension/`, `tests/`, `scripts/`, sitemap or redirects. The other hits are prose in archived audit HTML (`sweeprdeepblock-master-seo-audit.html`, `sweepr-audit-report.html`, `SECURITY_AUDIT_LOG.md`): do not edit those.

## 2. Guardrails (binding) and what NOT to change

- TR-138 (verbatim): "Prefer deleting the unreached route (cancel_url goes to /order at server.js:5083/5131). If kept, its return link uses the existing ?plan= values unchanged." Ruling: "Zero traffic; Occam's Razor." -> Delete the route. Do NOT change either Stripe `cancel_url` value.
- TR-139 (purchase event, from P0-22): "keep event name purchase, the currency field and transaction_id." -> The whole `<script>` gtag block in the success page `<head>` is copied byte-for-byte, INCLUDING `item_name: ${JSON.stringify('SWEEPR Deepblock Pro (' + planLabel + ')')}`. That string is an analytics item name feeding revenue reports (ROLES rule 5); leave its casing alone even though it says 'SWEEPR Deepblock'. Also keep the localStorage/cookie clean-up and the `SWEEPR_AUTO_ACTIVATE` postMessage exactly as they are.
- TR-140 (Reject): do not remove GA4 from the success page.
- TR-65: the feature is still called "Total Tab & RAM Tamer" until the single site-wide rename (P1-18, FINAL lane). Keep that name.
- Funnel params: keep `href="/download?install=1"` and `href="/login"` exactly.
- Extension bridge: `extension/content/deepblock-content.js` reads `document.getElementById('licenseKeyText')` and appends `#sweeprAutoUnlockedPill` to its `parentElement`; `scripts/ad-filter-pipeline/regression-guard.mjs` protects `#licenseKeyText`. Keep `id="licenseKeyText"`, keep it inside its own wrapper `<div>` (the pill is appended there), and keep its text content = the key only.
- Keep the Copy button behaviour from P0-22 byte-for-byte (`type="button"`, `aria-live="polite"`, the async `onclick` handler, 'Copied' / 'Select and copy the key above').
- Keep all copy approved and shipped by P0-22 / P1-5: h1 (both branches), intro line, no-key fallback paragraph, "Your plan covers 5 devices and includes:", receipt lines, Suite block text. This action changes classes around them, not their words (except AT6/AT7 below).
- Keep `<meta name="robots" content="noindex, nofollow">`. Do not touch sitemap, IndexNow, `/order`, Stripe calls, `buildSuccessBillingFacts`, `upsertLocalAccount` or the CRM sync.
- Do not edit `extension/` (the pill's own copy and colours are extension code; we only override its colours from the page, see 3.3).
- Tailwind is a precompiled build (`website/sweepr-tailwind.min.css`). Every class used below was checked to exist in that build or in `website/style.css`. Do not introduce other classes. (`break-all` does NOT exist in the build; that is why 3.3 uses a `<style>` rule.)
- `.btn` in style.css sets `background`, `color`, `font` after Tailwind loads, so Tailwind colour/size classes on a `.btn` element do nothing. Buttons below use only `btn`, `btn-go`, layout classes and `no-underline`.

## 3. Exact changes (all in `server.js`)

### 3.1 Delete the cancel route

Find and delete these 4 lines (route handler, ~5900):

```js
  if (req.method === 'GET' && pathname === '/checkout/cancel') {
    return sendHtml(res, 200, renderCheckoutSuccessPage(null, true));
  }

```
(delete the 3 code lines plus the blank line after them, so exactly one blank line remains before `  // API 3a: Multi-Project Device Licensing Bridge`).

Change the comment above the success route:
- `  // Checkout Success & Cancel Pages` -> `  // Checkout Success Page`

After deletion `/checkout/cancel` falls through to the normal not-found handling. Executor must confirm it now returns 404 (see tests).

### 3.2 Drop the isCancelled parameter and branch

Change the signature:
- `function renderCheckoutSuccessPage(acc, isCancelled = false, paidInvoice = null, billing = null) {`
- -> `function renderCheckoutSuccessPage(acc, paidInvoice = null, billing = null) {`

Delete the whole `if (isCancelled) { return \`<!DOCTYPE html> ... Checkout Cancelled ... Return to Order Page ... </html>\`; }` block (from `  if (isCancelled) {` through its closing `  }` and the blank line after it, ~3146-3165).

Update the only caller (~5897):
- `return sendHtml(res, 200, renderCheckoutSuccessPage(acc, false, paidInvoice, billing));`
- -> `return sendHtml(res, 200, renderCheckoutSuccessPage(acc, paidInvoice, billing));`

After this, `grep -n "isCancelled\|checkout/cancel\|Checkout Cancelled" server.js` must return nothing.

Delete the now-pointless constant: `  const hasRamTamer = true;` (only used in the list line replaced in 3.3).

### 3.3 Light theme for the receipt and Suite blocks (inside the function, before the `return`)

a) Receipt links (2 occurrences, in the `receiptLines.push(...)` lines for "Turn off auto-renew" and "Changed your mind?"): `class="text-emerald-300 underline"` -> `class="text-emerald-700 underline"`.

b) `receiptHtml`: replace
```js
  const receiptHtml = `<div class="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-5 space-y-3 text-left">
      <h2 class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Your receipt</h2>
      ${receiptLines.map((line) => `<p class="text-sm text-slate-300">${line}</p>`).join('\n      ')}
    </div>`;
```
with
```js
  const receiptHtml = `<div class="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3 text-left">
        <h2 class="text-[11px] font-bold uppercase tracking-wider text-gray-500">Your receipt</h2>
        ${receiptLines.map((line) => `<p class="text-sm text-gray-700">${line}</p>`).join('\n        ')}
      </div>`;
```

c) `suiteLinks`: in both entries replace `class="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold no-underline"` with `class="btn no-underline"` (href, target, rel and link text unchanged).

d) `suiteHtml`: replace the template body
```js
    ? `<div class="bg-slate-900/80 border border-sky-500/30 rounded-2xl p-4 text-left space-y-2">
      <h2 class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">Your other 2 Suite apps</h2>
      <p class="text-xs text-slate-300">Your Suite includes ...
```
by changing only the classes:
- outer div: `bg-slate-900/80 border border-sky-500/30 rounded-2xl p-4 text-left space-y-2` -> `bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-left space-y-2`
- h2: `text-[11px] font-extrabold uppercase tracking-wider text-emerald-400` -> `text-[11px] font-bold uppercase tracking-wider text-emerald-800`
- p: `text-xs text-slate-300` -> `text-sm text-gray-700`
- the inner `flex flex-wrap gap-2 pt-1` div stays.
Text ("Your other 2 Suite apps", "Your Suite includes Sweepr VPN and Sweepr Cleaner. Sign in to each app with the same email${suiteEmailText}.") unchanged.

### 3.4 Replace the returned document (from `  return \`<!DOCTYPE html>` to the closing `</html>\`;`)

Replace the whole returned template with the following. `<<GA4 SCRIPT BLOCK UNCHANGED>>` means: paste the existing `  <script async src="/metrics/js?id=G-01MNBQSL9K"></script>` line and the following inline `<script> ... </script>` block exactly as they are now (do not retype; move them).

```html
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta name="color-scheme" content="light">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Payment received | Sweepr DeepBlock Pro</title>
  <link rel="icon" type="image/svg+xml" href="/logo.svg">
  <link rel="stylesheet" href="/sweepr-tailwind.min.css?v=20261122">
  <link rel="stylesheet" href="/style.css?v=20261122">
  <style>
    #licenseKeyText { overflow-wrap: anywhere; }
    #sweeprAutoUnlockedPill { color: #065f46 !important; background: #ecfdf5 !important; border-color: #a7f3d0 !important; }
  </style>
<<GA4 SCRIPT BLOCK UNCHANGED>>
</head>
<body class="text-gray-800 min-h-screen flex flex-col">
  <nav class="glass-nav px-3 sm:px-4 md:px-6 py-3 sm:py-3.5 md:py-4 flex items-center justify-between">
    <a href="/" class="flex items-center gap-2 sm:gap-3 text-inherit no-underline min-w-0">
      <div class="logo-box !w-8 !h-8 sm:!w-10 sm:!h-10" aria-hidden="true"></div>
      <span class="font-extrabold text-[13px] sm:text-xl tracking-tight text-gray-900 whitespace-nowrap">Sweepr <span class="text-emerald-700">DeepBlock</span></span>
    </a>
  </nav>
  <main class="flex-1 w-full min-w-0 pt-24 sm:pt-32 pb-16 px-4 sm:px-6 max-w-xl mx-auto">
    <div class="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-lg space-y-6 text-center">
      <div>
        <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-3">Pro License Active • ${planLabel}</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">${rawKey ? 'Payment received. Here is your key.' : 'Payment received.'}</h1>
        <p class="text-sm sm:text-base text-gray-600 mt-2 leading-relaxed">
          ${rawKey ? `Your key is below.${realEmail ? ` I have also sent it to ${realEmail}.` : ''}` : 'Thank you for your order.'}
        </p>
      </div>

      <div class="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3 text-left">
        ${rawKey ? `<div class="flex items-center justify-between gap-3 border-b border-gray-200 pb-3">
          <div class="min-w-0">
            <div class="text-[11px] font-bold uppercase tracking-wider text-gray-500">Your Extension License Key</div>
            <div id="licenseKeyText" class="font-mono text-xl sm:text-2xl font-black text-emerald-700 tracking-wider mt-0.5">${licenseKey}</div>
          </div>
          <button type="button" aria-live="polite" onclick="<<EXISTING onclick HANDLER UNCHANGED>>" class="btn shrink-0">Copy Key</button>
        </div>` : `<p class="text-sm text-gray-700 border-b border-gray-200 pb-3">Your key is on its way to your email. If it is not there in a few minutes, email <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 underline">support@sweeprdeepblock.com</a>.</p>`}
        <div class="text-sm text-gray-600 space-y-1 pt-2">
          <div class="font-bold text-gray-900 mb-1">Your plan covers 5 devices and includes:</div>
          <div>✓ YouTube &amp; Banner Ad Blocker + Element Zapper</div>
          <div>✓ Auto Cookie Pop-Up Closer &amp; URL Tracker Stripper</div>
          <div>✓ Total Tab &amp; RAM Tamer</div>
        </div>
      </div>

      ${receiptHtml}
      ${suiteHtml}

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <a href="/download?install=1" class="btn btn-go w-full no-underline">Install the extension</a>
        <a href="/login" class="btn w-full no-underline">Open Customer Portal</a>
      </div>

      <div class="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-left space-y-2">
        <h2 class="text-[11px] font-bold uppercase tracking-wider text-gray-500">Verify Your Protection</h2>
        <p class="text-sm text-gray-700">Pin the shield icon, then run my test to see it working.</p>
        <div class="flex flex-wrap gap-2 pt-1">
          <a href="/tools/test-lab" class="btn no-underline">Run the Adblock Test &rarr;</a>
        </div>
      </div>
    </div>
  </main>
</body>
</html>`;
```

`<<EXISTING onclick HANDLER UNCHANGED>>` = the current attribute value
`(async (btn) => { try { await navigator.clipboard.writeText(document.getElementById('licenseKeyText').textContent.trim()); btn.textContent = 'Copied'; } catch (e) { btn.textContent = 'Select and copy the key above'; } })(this)`.

What this removes from the old markup (all intended): `bg-[#0b1120] text-white` body, the `bg-[#131c31]` card, the 🎉 tile (deleteList 1), the emoji and em-dash in `<title>` (AT1), the gradient install button, the dark slate secondary button, the `border-t border-slate-800/80` double divider, the emerald-highlighted "Total Tab & RAM Tamer Included" line (deleteList 3), and the "Run 8/8 Test Lab" link label.

### 3.5 Copy decisions (house style)
- `<title>`: AT1 final "Payment received | Sweepr DeepBlock Pro" (critic-approved R1).
- Primary CTA: AT6 final "Install the extension" (critic-approved R2).
- Verify card: AT7 final was "Pin the shield icon, then run my 30-second test to see it working." DEVIATION: drop "30-second". The critic approved it as matching a site-wide claim, but `website/tools/test-lab.html` only says "in seconds" and the only "30 seconds" on the site is a different home-page sentence ("in under 30 seconds"). Rule 1 (never invent numbers) wins: use "Pin the shield icon, then run my test to see it working."
- Test link label: "Run 8/8 Test Lab" -> "Run the Adblock Test", matching P0-8's site-wide nav/footer label "Adblock Test" (P0-8 stops presenting 8/8 as proof; that change lives in lane L4, this keeps the success page consistent when lanes merge). href unchanged. No analytics listens to this link (nav.js is not loaded on this page).
- Unchanged on purpose: badge "Pro License Active • {plan}", "Your Extension License Key", "Copy Key", "Open Customer Portal", "Verify Your Protection". (US "License" kept to match the portal's own labels; not in this action's scope.)

### 3.6 RAM Tamer line
deleteList 3 said the highlighted "Total Tab & RAM Tamer Included" line is pointless because every plan has it. Keep the feature as a plain list item (it is a real v1.4.1 feature and the list is "what your plan includes"), drop "Included" and the emerald emphasis. Name unchanged per TR-65.

### 3.7 Em-dashes
After the edit, the success template (from `function renderCheckoutSuccessPage` to its closing `}`) must contain no `—` characters. The only em-dashes left in server.js near this code are outside this action's scope (file header comment line 1, other templates such as the 404 and QR pages).

## 4. Tests

1. `node --check server.js`
2. Greps (expect 0 hits each): `grep -n "isCancelled\|/checkout/cancel\|Checkout Cancelled\|Return to Order Page" server.js`; inside the function: `You're Activated`, `🎉`, `bg-slate-`, `text-slate-`, `bg-\[#`, `text-emerald-300`, `—`. Expect 1 hit: `renderCheckoutSuccessPage(acc, paidInvoice, billing)`. Expect `item_name: ${JSON.stringify('SWEEPR Deepblock Pro (' + planLabel + ')')}` still present (1 hit).
3. Isolated render harness (same approach as P1-5: temp copy of server.js with `module.exports = { renderCheckoutSuccessPage }` appended, required with server listen disabled or with PORT set to an unused port, then deleted). Assert for monthly with key + billing, suite with key + no billing, annual with no key:
   - contains `<html lang="en-GB">`, `/style.css?v=20261122`, `<title>Payment received | Sweepr DeepBlock Pro</title>`, `Sweepr <span class="text-emerald-700">DeepBlock</span>`, `class="logo-box`, `href="/download?install=1"`, `Install the extension`, `Run the Adblock Test`;
   - key branch: exactly one `id="licenseKeyText"`, and its parent is the `min-w-0` div; Copy button present with the unchanged onclick; no-key branch: no `licenseKeyText`, no `Copy Key`, fallback paragraph present;
   - GA4 block: `gtag('event', 'purchase'`, `transaction_id`, `currency`, `SWEEPR_AUTO_ACTIVATE` present and the script text identical to the pre-change render (compare the substring between `<script>` and `</script>` against a render from `git show HEAD:server.js` in a throwaway worktree, or a saved copy; NEVER `git stash`);
   - no `—`, no `🎉`, no `bg-slate`, no `text-white`; `<div` / `</div>`, `<p`/`</p>`, `<a `/`</a>`, `<h2`/`</h2>` counts balance;
   - every class token in the rendered HTML exists in `website/sweepr-tailwind.min.css` or `website/style.css` (escape `: [ ] . ! /` when searching).
   - Optional visual check: write the rendered monthly HTML into a temp file under `website/` (e.g. `website/__p29-preview.html`), start the local server on a spare port, screenshot at 390 and 1440 with Playwright, then DELETE the temp file. Confirm the key does not overflow at 390px and the page looks like the 404/pricing pages (white background, fixed nav with logo).
4. Route check: `PORT=4392 timeout 20 node server.js &` then `curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:4392/checkout/cancel` -> `404`; `curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:4392/checkout/success` -> `302` (redirect to /order?error=payment_incomplete, unchanged behaviour); `/order` -> 200.
5. `node scripts/technical-seo-audit.mjs`
6. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 / Safari packaging failures that need Windows; compare against baseline if anything else fails).
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server.js route change; ~5 min). Compare pass/fail counts with the baseline from a throwaway worktree (`git -C /home/claude/wt/L1 worktree add /tmp/base-P2-9 HEAD`, then `git worktree remove --force /tmp/base-P2-9`) if any failure appears.
9. Afterwards: `git -C /home/claude/wt/L1 checkout -- data/ && rm -rf /home/claude/wt/L1/extension/_metadata`.

## 5. Owner steps

None blocking. Optional, can be bundled with the P1-5 / P0-22 Stripe test-mode purchases already listed: look at the success page once after a test purchase on desktop and a phone and check that the extension's "Automatically Unlocked" pill is readable on the light card (its colours are overridden from the page CSS). Follow-up outside this action (extension code, not changed here): the pill text "✓ Browser Extension Automatically Unlocked & Active" and its dark-theme inline colours live in `extension/content/deepblock-content.js`; restyle with the next extension release.

## 6. Expected grade changes (conservative)

- ssr__checkout-success, D -> C is plausible but the reviewer should decide. After P0-22, P1-5 and this action, the D-level items in the rationale (copy bug, no receipt facts, 'Desktop or Mobile', dark off-brand theme, emoji/hype title) are all fixed. Remaining: no activation acknowledgement beyond the extension pill (Zeigarnik, Needs Work), invented fallback account email 'customer@sweeprdeepblock.com' in the route (privacyPricing), no 'On another browser? Sign in at /login' onboarding line, no fixture route for render data. Those are Needs Work items on a functional page, which fits C ("Works, but ... lacks concrete proof"), not B. If the reviewer sees the invented fallback email as trust-harming at this stage, keep D. Resolved labels: "AT1 <title> emoji/em-dash/brand", "Keep Voice Consistent, Adapt Tone to Context", "Technical SEO: lang='en' and no shared stylesheet/nav", "Responsive: license key overflow at 390px", "deleteList: emoji tile", "deleteList: 'Total Tab & RAM Tamer Included' highlight", "AT6 Install CTA", "AT7 verify card".
- ssr__checkout-cancel: the route is deleted, so the page no longer exists (404). apply.py only accepts A-F, so record `"to": "C"` (unchanged) with `why` "Route deleted per TR-138; /checkout/cancel now returns 404" and resolved: "Occam's Razor: unreached route", "Flow: return link drops ?plan", "Jakob's Law: no header or logo", "Keep Voice Consistent, Adapt Tone to Context", "Technical SEO: lang='en'; no /style.css", "Signup/Checkout dead end", "deleteList: whole /checkout/cancel route and isCancelled branch".
