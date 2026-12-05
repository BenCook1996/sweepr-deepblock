# P1-14 review 1

Verdict: CHANGES REQUESTED (1 issue to fix, 2 optional notes). The core work is sound. Only issue 1 needs fixing before approval.

## What I checked and confirmed (pass)

- Scope: 12 target pages changed. kiwi, mozilla-firefox, microsoft-edge, brave-macos-apple-silicon, thorium and setup/index are unchanged. Each target keeps 2 `href="/download?install=1"` and the untouched `#mobileStickyDownloadBtn` anchor (TR-50: "Template ?install=1 hrefs stay intact"). No title/h1/meta/schema/slug edits. nav.js, style.css and server.js are untouched.
- Sublines match the critic finals in the plan table for all 12. Button label is "Copy install link".
- Inline script is byte-identical on all 12 (one md5). `node --check` passes on all 12 extracted scripts.
- Fallback chain cannot fire two actions on one tap. I wrote my own vm harness (`/tmp/rv114t/t.mjs`) and counted calls:
  - writeText resolves: write 1, execCommand 0, share 0, one `install_link_copied:clipboard`, label "Link copied".
  - writeText rejects: write 1, execCommand 0, share 0, no event, label unchanged, URL panel shown. No share sheet after a copy attempt.
  - writeText pending: label unchanged. Success is not shown early.
  - writeText throws synchronously: legacy copy only, share 0.
  - No clipboard, legacy fails, share resolves: share 1, "Link shared". Share cancelled: panel, no event.
  - Insecure context: clipboard skipped, legacy used. `execCommand` returning a truthy non-`true` value is treated as a failure (`ok === true`).
  - Every API call runs synchronously in the click, so share and copy keep the user gesture.
- Success shows only on a real success. The event fires only from `done()`, and `done()` runs only after writeText or share resolves, or after execCommand returns true.
- Analytics: the button has no href, and its id is not downloadBtn or addToBrowserBtn. So nav.js's global handler does not fire `extension_install_started` for it, or for Close (TR-50). nav.js's Firefox and mobile href rewrites target `a[...]` only and do not touch `data-install-path`.
- Desktop: rendered in headless Chrome 158 on a local server (:3917). At 768 and 1440 the whole bar is hidden (wrapper `md:hidden`), including the copy button and fallback panel. The CSS swap is also scoped to `max-width: 767.98px`. Kiwi at 390 still shows "Install Now".
- Mobile coverage: on all 12 pages at 320 and 390, the bar is 69px. The footer keeps `pb-24` (96px), so at full scroll the last footer text ends at 684 and the bar top is at 711. Nothing is covered and there is no horizontal overflow. The bar height is the same as before (one subline swapped for one). The fallback panel only opens after a failed copy, and has a 44x44 Close button. At 320 it sits inside the viewport with no overflow, and focus moves to the URL input.
- Copy button: 155x48 tap target. The status live region and aria-describedby are present, and Close returns focus to the button.
- Tests: technical-seo-audit PASS (100%). node --test of the three suites: 45/46, only E20, which is Windows-only. e2e tiers 1-4: 4 failures, all `localhost:4173 ERR_CONNECTION_REFUSED` (T1-28, T2-32, T3-18, T4-09). That dashboard is not running here, and the failures are unrelated to this change.

## Issues

1. Subline truncates at 360px, the most common Android width, which is a regression vs baseline. The copy button is 155px wide, vs 139px for "Install Now". At 360x780 the new subline is clipped with an ellipsis on 5 of 12 pages (scrollWidth vs clientWidth): brave-browser-deepstealth 163/161, google-chrome-manifest-v3 168/161, librewolf-hardened-firefox 165/161, ungoogled-chromium-mv3 163/161, waterfox-privacy-browser 163/161. "LibreWolf runs on desktop only" shows as "...desktop on…", which loses the key word. The old "14-Day Money-Back Guarantee" subline fits at 360 (kiwi baseline 166/166). The critic finals were only measured at 390. At 320 most pages truncate, but so did the baseline (166/137), so 320 is not a regression.
   Fix (any one; keep the critic-final copy and the 44px height):
   - Cut the copy button's horizontal padding by about 8px. `!px-3` is NOT in sweepr-tailwind.min.css (only `!px-2` and `!px-4` exist), so either use `!px-2` or add `#copyInstallLinkBtn{padding-left:12px!important;padding-right:12px!important}` to the inline style block.
   - Or drop `truncate` on `.sticky-sub-desktop` and let it wrap to two lines, with `leading-tight`, then check the bar height and the footer `pb-24` clearance at 360.
   Re-measure all 12 pages at 360 and 390 after the fix.

## Optional notes (not blocking)

- A. If share is cancelled (AbortError), the URL panel opens. That path is reached only when there is no clipboard API and execCommand fails, so it is rare. Treating `AbortError` as a quiet reset is slightly kinder, but not required.
- B. A quick double tap while a share sheet is open makes the second `navigator.share` reject (InvalidStateError), which opens the panel behind the sheet. This is harmless and the same rare path.

## Housekeeping

The tests rewrote `data/ab-experiments-state.json` and `data/deepblock-blocked-sites.json` in the lane. I tried `git -C /home/claude/wt/L6 checkout -- data/` and the session permission classifier denied it, so the files are still modified. The iterator (or the approving reviewer, step a) must discard them before any commit.
