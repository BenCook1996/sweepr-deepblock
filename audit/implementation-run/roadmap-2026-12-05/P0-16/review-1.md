# P0-16 review 1

Verdict: APPROVED

## What I checked
- Diff of 3 files (website/download.html, website/nav.js, tests/extension-fixes.test.mjs) against plan.md: every planned edit is present, no extra changes.
- Finding closed: both `downloadHref: '/pricing'` occurrences (detectCurrentBrowser iOS branch and the ?platform=ios override) now use DESKTOP_INSTALL_URL. iOS label is now the action "Copy desktop install link". The status line text matches the action fix word for word. The /download iPhone sticky goes to `#install` (the section exists, line 178).
- Guardrails: TR-80 holds (home and other pages keep `/download?platform=ios`; test asserts it). TR-25 holds (no email field, no mailto, no new endpoint). `?install=1` param kept. No new event name: copy tap logs `cta_click` and returns before `extension_install_started`; `handleAutoBrowserInstall` returns early on iOS so the inline onclick and the ?install=1 load path no longer fire install events or the "Opening store" banner on iPhone. F2.3 "Safari Web Extension" text kept via extUrl strings.
- Copy: plain UK English, no em-dashes added (0), no hype, status uses textContent only.

## Safari user-gesture check (iPhone copy-link flow)
- `navigator.share` and `navigator.clipboard.writeText` are both called synchronously inside the click listener, with no await, timer or promise hop before them, so Safari's transient user activation is still valid. `preventDefault()` runs first, so the `<a>` does not navigate away while the share sheet is open.
- Listener order: inline `onclick="handleAutoBrowserInstall()"` runs first and returns immediately on iOS; then the added listener calls `copyDesktopInstallLink`; nav.js's document-level tracker sees `data-action` and logs `cta_click` only.
- Simulated with a stub that models Safari activation (one activation, consumed by share; clipboard needs it synchronously):
  - share available and succeeds: "Link shared. Open it on your computer."
  - share cancelled (AbortError): nothing shown, by design.
  - share fails (NotAllowedError): clipboard is tried from the promise callback, activation is gone so it rejects, and the visitor sees the full URL as text. The flow still ends usefully.
  - no share (some in-app WebViews): clipboard runs synchronously in the gesture: "Link copied. Open it on your computer."
  - neither API: full URL shown.
- The iOS share sheet includes a "Copy" action, so real iPhone Safari users get the link either way.

## Tests (run by me)
- `node --check website/nav.js`: pass. download.html inline scripts: 2/2 parse.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45 pass / 1 fail (E20, Windows-only, expected). E18 with new iOS assertions passes.
- `node scripts/technical-seo-audit.mjs`: PASS.
- Greps: `downloadHref: '/pricing'` 0; `Safari (iOS Status)` 0 in website/; `platform=ios` still set in nav.js for non-/download pages.

## Non-blocking notes (no change required)
1. `role="button"` on the `<a>` means keyboard users would expect Space to activate it; Enter still works. Touch-only on iPhone, so low impact.
2. Share-then-clipboard fallback cannot copy after a share failure (activation consumed); it falls back to showing the URL, which is acceptable.
3. Real-device check still advised (owner): on an iPhone, open /download?platform=ios, tap the button, confirm the share sheet, then open the link in desktop Chrome.
