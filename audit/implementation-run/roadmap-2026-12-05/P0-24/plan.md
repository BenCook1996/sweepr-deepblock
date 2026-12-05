# P0-24 plan: Warn on /uninstall that removing the extension does not cancel billing

Lane worktree: `/home/claude/wt/L2` (branch already has P0-3 and P0-23 commits). One file changes: `website/uninstall.html`. No server, nav, template, sitemap or extension change.

## Goal and findings closed

Page `uninstall` (grade D). This action closes:
- Content: **Provide Helpful Microcopy at Friction Points** (Fail): "No statement that uninstalling leaves billing active; 'Cancel Subscription' button has no context." Fix: AT3 sentence above the buttons.
- SaaS lifecycle: **Retention/Renewal**: "Uninstall does not cancel billing and the page does not say so, which invites chargebacks."
- Privacy and pricing: **User-typed text goes to Google Analytics as event parameter 'site'**. Fix: drop 'site' from the GA4 event; send reason + domain to /api/support (category 'uninstall').
- UX law: **Error Prevention** (Fail): "Free text sent to GA4 can contain emails or full URLs." Fix: restrict to a domain (strip path/query with new URL()), reject '@', send to /api/support instead of GA4.
- SaaS lifecycle (partly): **Retention/Renewal**: "Feedback ends in analytics, not in a support queue." Closed for visitors who add an email (the /api/support endpoint requires one: server.js `email_subject_and_message_required`).
- Delete list item: "'site' free-text param in the GA4 event".
- Copy finals used: uninstall-AT3 (warning + button labels), uninstall-AT5 (ack), uninstall-AT7 (field label). These three are tied to this change (the warning, the field that changes meaning, and the message shown after send).

## Guardrails (binding)

- TR-157 (Approve with Guardrails): "Keep event extension_uninstalled_feedback and the reason param; remove the free-text site param from the GA4 payload; map new reason values to existing buckets in reports." This plan adds NO new reason values (that is P2-11), so no bucket mapping is needed here.
- TR-158 (Approve): "setUninstallURL keeps pointing at /uninstall, which stays noindex." Do not touch `extension/background.js`, the URL, canonical, or `<meta name="robots" content="noindex, nofollow" />`.
- Tests depend on (tier4 T4-06): `#uninstallForm`, radio inputs inside it, `#brokenSiteUrl`, the submit button inside the form, `#uninstallAck` becoming visible synchronously (within 60 ms) after submit, and `#uninstallForm a[href="/login"]` existing. Keep all of these. Tier1 T1-13: 0 em-dashes and FKGL <= 8.5 (baseline 5.71).
- Do NOT change in this action (left for P2-11 / later): h1 "Sorry to See You Go" (AT1), intro (AT2), the 4 reason radios and their values (AT4), quick-fix list text (AT6), Reinstall button style, header "Add to Browser" CTA, footer, `<title>`, meta description, JSON-LD. Do not add to sitemap or IndexNow.
- House style: no em-dashes, UK English, first person "I" for the maker, "you" for the reader, brand "Sweepr DeepBlock".

## Exact changes in `website/uninstall.html`

### 1. Free-text label + field (AT7) and new optional email field

Current (locate by content):
```html
      <div>
        <label for="brokenSiteUrl" class="block text-sm font-bold text-gray-800 mb-1">Optional site URL or note</label>
        <input id="brokenSiteUrl" type="text" placeholder="example.com" class="w-full p-3 rounded-xl border border-gray-300 text-base min-h-[48px]">
      </div>
```
Replace with:
```html
      <div>
        <label for="brokenSiteUrl" class="block text-sm font-bold text-gray-800 mb-1">Which site broke? (optional, site name only, for example bbc.co.uk)</label>
        <input id="brokenSiteUrl" type="text" inputmode="url" autocomplete="off" maxlength="200" placeholder="bbc.co.uk" class="w-full p-3 rounded-xl border border-gray-300 text-base min-h-[48px]">
      </div>
      <div>
        <label for="uninstallEmail" class="block text-sm font-bold text-gray-800 mb-1">Your email (optional, only if you want a reply)</label>
        <input id="uninstallEmail" type="email" autocomplete="email" maxlength="200" aria-describedby="uninstallEmailHelp" class="w-full p-3 rounded-xl border border-gray-300 text-base min-h-[48px]">
        <p id="uninstallEmailHelp" class="text-sm text-gray-600 mt-1 mb-0 max-w-prose">If you add your email, I get your reason and the site name as a support ticket and I reply to you. If you leave it blank, I only count the reason.</p>
      </div>
```

### 2. Billing warning above the buttons + button labels (AT3)

Current:
```html
      <div class="flex flex-wrap gap-3">
        <button type="submit" class="btn btn-go min-h-[48px] px-5 text-base font-bold">Send Feedback</button>
        <a rel="nofollow" href="/login" class="btn min-h-[48px] px-5 text-base font-bold bg-gray-100 text-gray-900 no-underline">Cancel Subscription</a>
      </div>
      <p id="uninstallAck" class="hidden text-base font-bold text-emerald-800 m-0 max-w-prose">Saved. For a quick 14-day refund or fix, email support@sweeprdeepblock.com.</p>
```
Replace with:
```html
      <p id="billingWarning" class="p-3 rounded-xl border border-amber-300 bg-amber-50 text-base text-gray-900 m-0 max-w-prose"><strong>Removing the extension does not cancel a paid plan.</strong> To stop renewal, cancel in the <a rel="nofollow" href="/login" class="text-emerald-800 underline font-semibold">Customer Portal</a>.</p>
      <div class="flex flex-wrap gap-3">
        <button type="submit" class="btn btn-go min-h-[48px] px-5 text-base font-bold">Send reason</button>
        <a rel="nofollow" href="/login" aria-describedby="billingWarning" class="btn min-h-[48px] px-5 text-base font-bold bg-gray-100 text-gray-900 no-underline">Cancel my renewal</a>
      </div>
      <p id="uninstallAck" role="status" class="hidden text-base font-bold text-emerald-800 m-0 max-w-prose">Thanks. If you paid in the last 14 days, email support@sweeprdeepblock.com with your checkout email for a full refund.</p>
      <p id="uninstallTicketMsg" role="status" class="hidden text-base text-gray-800 m-0 max-w-prose"></p>
```
Notes: amber-50/amber-300 classes: executor must confirm they exist in `website/sweepr-tailwind.min.css` (`grep -o "amber-50\|border-amber-300" website/sweepr-tailwind.min.css`). If missing, use classes that do exist (e.g. `bg-gray-50 border-gray-300`, or inline `style="background:#fffbeb;border-color:#fcd34d"`). Text must stay at >= 4.5:1 contrast (gray-900 on amber-50 passes). Both `a[href="/login"]` stay inside `#uninstallForm` (test needs at least one; `querySelector` returns the first, whose href is `/login`, so T4-06 still passes).

### 3. Script: drop `site` from GA4, sanitise domain, optional POST to /api/support

Current:
```js
    document.getElementById('uninstallForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var r = document.querySelector('input[name="reason"]:checked');
      var site = (document.getElementById('brokenSiteUrl').value || '').slice(0, 120);
      if (typeof window.sweeprTrackEvent === 'function') {
        window.sweeprTrackEvent('extension_uninstalled_feedback', { reason: r ? r.value : 'unspecified', site: site });
      }
      document.getElementById('uninstallAck').classList.remove('hidden');
    });
```
Replace with:
```js
    (function () {
      var form = document.getElementById('uninstallForm');
      var sent = false;
      function toDomain(value) {
        var v = String(value || '').trim().toLowerCase();
        if (!v || v.indexOf('@') !== -1) return '';
        try {
          var host = new URL(/^[a-z][a-z0-9+.-]*:\/\//.test(v) ? v : 'https://' + v).hostname;
          host = host.replace(/^www\./, '');
          return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host) ? host.slice(0, 120) : '';
        } catch (err) {
          return '';
        }
      }
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var r = document.querySelector('input[name="reason"]:checked');
        var reason = r ? r.value : 'unspecified';
        if (typeof window.sweeprTrackEvent === 'function') {
          window.sweeprTrackEvent('extension_uninstalled_feedback', { reason: reason });
        }
        document.getElementById('uninstallAck').classList.remove('hidden');
        var emailEl = document.getElementById('uninstallEmail');
        var email = (emailEl && emailEl.value || '').trim();
        if (!email || sent) return;
        if (emailEl.checkValidity && !emailEl.checkValidity()) return;
        sent = true;
        var domain = toDomain(document.getElementById('brokenSiteUrl').value);
        var msgEl = document.getElementById('uninstallTicketMsg');
        fetch('/api/support', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: email,
            category: 'uninstall',
            subject: 'Uninstall feedback: ' + reason,
            message: 'Reason: ' + reason + '\nSite: ' + (domain || 'not given')
          })
        }).then(function (res) {
          return res.json().then(function (data) { return res.ok && data && data.ok; });
        }).then(function (ok) {
          if (!ok) throw new Error('not_ok');
          msgEl.textContent = 'I have your note and will reply to ' + email + '.';
          msgEl.classList.remove('hidden');
        }).catch(function () {
          sent = false;
          msgEl.textContent = 'Your note did not send. Please email support@sweeprdeepblock.com.';
          msgEl.classList.remove('hidden');
        });
      });
    })();
```
Why each piece:
- GA4 payload is now `{ reason }` only (TR-157: event name and `reason` kept, `site` gone). Nothing the visitor types reaches `sweeprTrackEvent`.
- The site text only leaves the page as a cleaned hostname, only inside a support ticket, and only when the visitor gave an email (the endpoint rejects a ticket with no email). Anything with `@` or that does not parse to a hostname is dropped.
- Ack stays synchronous, so T4-06 still sees it (the test sets no email, so no fetch runs and no console error appears in the CDP audit).
- The form's `type="email"` field: because the submit handler calls `preventDefault` only after native validation, an invalid email makes the browser show its own message and the submit event does not fire. That is acceptable (the field is labelled optional). The `checkValidity` check is a second guard.
- `/api/support` already exists (server.js: `pathname === '/api/support' || pathname === '/api/support-ticket'`), requires same-origin (a same-origin fetch sends `Origin`), rate-limits 10/min, and copies `category` (max 64 chars). No server change. CSP `connect-src 'self'` allows it.

## Tests to run

1. Extract and syntax-check the inline script: `node -e "const h=require('fs').readFileSync('website/uninstall.html','utf8');const s=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);s.forEach(x=>new Function(x));console.log('ok',s.length)"` (run in `/home/claude/wt/L2`).
2. Targeted greps (all in `/home/claude/wt/L2`):
   - `grep -c "site: site" website/uninstall.html` -> 0
   - `grep -c "extension_uninstalled_feedback', { reason: reason }" website/uninstall.html` -> 1
   - `grep -c "Removing the extension does not cancel a paid plan" website/uninstall.html` -> 1
   - `grep -c "category: 'uninstall'" website/uninstall.html` -> 1
   - `grep -c "noindex, nofollow" website/uninstall.html` -> 1
   - `grep -c "—" website/uninstall.html` -> 0 (no em-dashes)
   - `git -C /home/claude/wt/L2 diff --stat` shows only `website/uninstall.html` (plus nothing under extension/).
3. Small node check of `toDomain` (copy the function into a scratch script outside the repo): `https://www.bbc.co.uk/news?x=1` -> `bbc.co.uk`; `me@mail.com` -> ``; `bbc.co.uk/path` -> `bbc.co.uk`; `hello there` -> ``; `` -> ``.
4. FKGL: `computeFkglFromHtml` from `tests/e2e-seo-master/lib/master-harness.mjs` on the file must be <= 8.5 (baseline 5.71).
5. `node scripts/technical-seo-audit.mjs`
6. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 / Safari packaging failures that need Windows).
7. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (covers T1-13 noindex/FKGL/em-dash and T4-06 form behaviour). Afterwards `git -C /home/claude/wt/L2 checkout -- data/ && rm -rf /home/claude/wt/L2/extension/_metadata` is the reviewer's job; executor should not commit.

## Owner steps

None required to ship. Optional follow-ups (not blocking, not part of this action):
- In GA4 reports, the `site` custom dimension (if one was registered for `extension_uninstalled_feedback`) will stop receiving data; archive it in GA4 Admin > Custom definitions.
- In the sweepr_crm support queue, add a view or filter for `category = uninstall` so these tickets are seen.

## Out of scope (other actions)

- P2-11 (same lane): new reason values (with TR-157 bucket mapping), Reinstall as outline button.
- AT1 h1, AT2 intro, AT6 quick fix copy, header CTA removal, footer Privacy link, duplicate portal link in Quick Fixes, radio size, 72ch line length: not in this action's fix.
- "If the visitor has a portal session, show the renewal date": needs server/session work, not in this action's fix.

## Grade outlook (conservative)

`uninstall` is D. After this action the page still has: stock h1 "Sorry to See You Go" (AT1), 4-option reason list with no "Something else" (Hick's Law), big green Reinstall + 18-link SEO footer (Peak-End), header CTA (Choice Overload), duplicate links (Redundancy), no Privacy link in footer, small radios and 90ch lines. Pillar E improves (privacy leak and billing trap both fixed, the two items the grade rationale leads with), so a move to **C** is arguable because the rationale's three named defects become one (the narrow reason list). Recommend the reviewer regrade to C only if the diff fully removes free text from GA4 and the warning is visible above the buttons on mobile; otherwise keep D and list resolved issues: "Provide Helpful Microcopy at Friction Points", "Error Prevention", "User-typed text goes to Google Analytics as event parameter 'site'", "Retention/Renewal: uninstall does not cancel billing".
