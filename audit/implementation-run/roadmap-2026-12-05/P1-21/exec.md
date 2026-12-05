# P1-21 exec notes

LANE: /home/claude/wt/L2 (base af43a3a). Not committed.

## Files changed (6)

1. `server.js` (2 edits + 1 extra)
   - Added `SUPPORT_CONTEXT_FIELDS`, `cleanSupportContextValue`, `buildSupportContextBlock` above the P1-3 `submitSupportTicket` comment (`submitSupportTicket` untouched).
   - `/api/support` handler: `supportContextBlock` appended to `message`, sliced so the total stays at or under 4000.
   - Extra (caller requirement "sanitised server-side"): top-level `os` now goes through `cleanSupportContextValue(...).slice(0, 64) || 'browser_extension'` instead of a raw `slice(0, 64)`.
2. `website/support.html`: placeholder (AT7), `role="status" aria-live="polite"` on the status box, button text "Send my message" (AT10), `<details id="supportContextDetails">` disclosure inside the form after the button, inline script: `detectSupportContext`, context list render, `SUPPORT_ERROR_TEXT` map + default, "Sending...", request body adds `browser`, `os`, `plan_state`, new success copy with queued branch (AT6), catch never shows raw error text, reset label.
3. `extension/welcome.html`: label "What happened?", placeholder, button "Send my message", `role="status" aria-live="polite"` on feedback, `<details class="support-context">` disclosure after the button row, 6 new CSS rules.
4. `extension/welcome.js` (support block only): `detectSupportBrowserOs`, `formatSupportDate`, `collectSupportContext`, `cleanSupportContextValue` (client copy), `buildSupportContextBlock`, `renderSupportContext`; General Question placeholder; default subject; validation copy; "Sending..."; `payload` with context keys plus `crmFallbackPayload` (block in message, CRM-known keys only) for the direct Railway URL; reset label; success and error copy (AT9).
5. `website/privacy.html`: section 1 list item "Support Emails" -> "Support Emails &amp; Tickets", now listing what each form sends, that both forms show the list before send, and that no licence key or visited pages are sent (caller requirement: privacy entry must match).
6. `tests/p1-21-support-context.test.mjs` (new, 5 tests).

## Deviations from the plan and why

- Caller requirement "sanitised server-side": `cleanSupportContextValue` also removes licence-key-shaped text (`SWEEPR-...` -> `[key removed]`) and strips characters outside `[\w .,:()/+-[]]` (so no `<script>`, quotes or angle brackets reach the CRM), before the 80-char cap. Top-level `os` is cleaned the same way.
- The extension's direct CRM fallback bypasses server.js, so `buildSupportContextBlock` in welcome.js runs the same cleaning before building the block (best we can do client-side; noted for the owner).
- Disclosure copy: plan's note "I never get your licence key or the pages you visit" -> "It never includes your licence key or the pages you visit." on both forms. Reason: the Activation chip placeholder still invites users to type their key themselves, so "I never get your key" would be untrue; the new line is accurate about what the automatic context contains.
- Website disclosure summary: plan's "your browser, its version and your operating system" -> "your browser and version, your operating system, and whether a key is saved here", because the website also sends `plan_state` ("Licence key saved in this browser (key not sent)"); the caller requires everything sent to be disclosed before send.
- `formatSupportDate` reuses `parseEpochMs` (in scope in the same DOMContentLoaded callback, as the plan asked to check) instead of the seconds/ms guess. `hasChromeStorage` is module-level, so in scope.
- Test 3 extended: licence-key redaction, `\r\n` in `os`, and `<script>` stripping; test 5 also checks the disclosure sits inside `<form>` and the privacy entry.
- Not changed (out of plan scope, noted for the reviewer): the welcome drawer summary hint "Message SWEEPR Support" and the Activation chip placeholder "Include your checkout email or SWEEPR-DB-... license key..." (US spelling and asks for the key; a later copy pass could change it to checkout email only).
- The website cannot read the extension version, so `extension_version` and `site_access` are only sent by the extension form.

## Test results

- `node --check server.js` OK; `node --check extension/welcome.js` OK.
- support.html inline scripts parse: ok (2 scripts).
- `node --test tests/p1-21-support-context.test.mjs`: 5/5 pass.
- `node --test tests/p1-3-portal-billing.test.mjs`: 12/12 pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 pass; the 1 fail is E20 (Windows-only Safari/store packaging, ignored per ROLES).
- `node scripts/technical-seo-audit.mjs`: PASS (100% compliance line).
- Em-dash check on added lines: none.
- `git status`: no data/ or extension/_metadata side effects.

## Owner steps (unchanged from plan)

- Send one test ticket from /support and one from the extension welcome page; confirm in the CRM the message ends with the "Sent with this message" block (Browser, OS, Extension version for the extension, Plan).
- When the CRM `/api/support/contact` schema accepts the new fields, move them to top-level keys and drop the block.

## Iteration 1 (fixes for review-1.md, 4/4 issues)

1. Privacy promise: `extension/welcome.js` Activation placeholder is now 'Add your checkout email. Please do not paste your licence key.' (UK spelling). `website/privacy.html` sentence now reads "These added details never include your licence key or the pages you visit. Only what you type in your message is sent with them." Test 5 asserts the old `SWEEPR-DB-... license key...` placeholder is gone.
2. Sanitiser (`server.js` and the identical copy in `extension/welcome.js`): unsafe characters are now stripped BEFORE redaction; added separator-tolerant pattern `/SWEEPR[\s_-]*[A-Z0-9]{2,8}(?:[\s_-]*[A-Z0-9]{4}){3}/gi`, kept the old `SWEEPR-[A-Z0-9-]{4,}` pattern as a fallback, and added `/ptk_[A-Za-z0-9_-]{6,}/gi`, all to `[key removed]`. Test 3 now sends the 3 reviewer inputs (en-dash variant, space-separated variant, ptk_ token) and asserts each becomes `[key removed]` in the message and top-level `os`.
3. Privacy page lists each form's details plainly (site form: browser and version, OS, whether a key is saved in this browser; extension form: browser and version, OS, extension version, plan and trial end date, site access). "Last updated" bumped to 5 December 2026 (no other 3 Dec date on the page). Test 5 asserts both.
4. `website/support.html` disclosure row label "Plan" is now "Licence key" (value and `plan_state` unchanged). Test 5 asserts it.

Tests: node --check server.js, welcome.js, test file: pass. p1-21: 5/5. p1-3 + extension-fixes + security-20 + trial-and-cmp: 57/58 (only failure E20, Windows-only, ignored). Technical SEO audit: PASS. No em-dashes in added lines. No data/ side effects.
