# P1-14 exec: copy-link fallback on desktop-only /setup pages

LANE /home/claude/wt/L6, base 07466ea. Not committed.

## Files changed (12)
website/setup/: arc-browser-windows-mac, brave-browser-deepstealth, chromium-linux-ubuntu, floorp-browser-firefox-fork, google-chrome-manifest-v3, librewolf-hardened-firefox, opera-gx-gaming-browser, orion-browser-macos-ios, ungoogled-chromium-mv3, vivaldi-power-user-browser, waterfox-privacy-browser, zen-browser-privacy-tabs (.html).
Each got plan edits A (inline style block), B (`desktop-only` body class), C (sticky subline split, critic-final subline per table, verified verbatim) and D (copy button + status live region + script). The inline script is byte-identical on all 12 (one md5). Untouched: nav.js, style.css, shell generator, server.js, sitemap, excluded pages (kiwi, mozilla-firefox, edge, brave-macos, thorium, index).

## Deviations from plan (and why)
Caller added a requirement: the click handler must call the clipboard/share API synchronously (no awaits before it), show success only after the API succeeds, and show a visible fallback URL otherwise. Plan's handler fell back to execCommand/navigator.share inside the writeText rejection callback (outside the user gesture, so share would often throw NotAllowedError on Safari) and ended in window.prompt.
1. Handler order, all synchronous in the tap: navigator.clipboard.writeText (secure context only) -> if no clipboard API: execCommand legacy copy -> if that fails: navigator.share -> else visible fallback. Nothing is called after an async gap.
2. "Link copied" / "Link shared" label and status text are set only in the resolve callback (or after execCommand returns true).
3. On writeText rejection, share rejection/cancel, or no API: a visible panel opens above the sticky bar with label "Copy this link and open it on your computer:" and a readonly 44px input holding the absolute URL, focused and selected; a "Close" button (44px) hides it. Status region announces "Could not copy the link. It is shown above the button. Copy it and open it on your computer." Replaces window.prompt.
4. Panel CSS added to the same inline style block (hidden unless body.desktop-only; input font-size 16px to avoid iOS zoom). Button gained aria-controls="copyInstallLinkFallback".
5. install_link_copied fires only on real success (copy_method clipboard | legacy | share). Plan fired it with copy_method 'prompt' when the prompt was shown; dropped because nothing was copied, so the event would be false.
New ids per page (each exactly once): copyInstallLinkBtn, copyInstallLinkLabel, copyInstallLinkHint, copyInstallLinkStatus, copyInstallLinkFallback, copyInstallLinkUrl, copyInstallLinkClose.

## Tests
- Structural greps: 12 pages carry the class; 0 excluded pages do; all 17 browser setup pages keep 2 `href="/download?install=1"` and 1 #mobileStickyDownloadBtn; install_link_copied 1 per target; extension_install_started 0 in new code; no duplicate ids; sublines match the table. PASS.
- node --check on the extracted script from all 12: 12/12 PASS (1 unique hash).
- vm smoke test (/tmp/p114/smoke.mjs): 9/9 cases pass (writeText called synchronously with https://<origin>/download?install=1; no success before resolve; reject -> visible panel, no event, no deferred share; share called synchronously when no clipboard and resolves -> "Link shared"; share cancel -> panel; legacy success; nothing available -> panel; insecure context skips clipboard; Close hides panel; no body class -> no listener).
- Rendered, headless Chrome 158 against local server :3916, 390x844 mobile, google-chrome-manifest-v3 and zen-browser-privacy-tabs: Install Now hidden, Copy button visible (48px), new subline visible and not truncated, default subline hidden, no horizontal overflow. Real click with clipboard denied -> label stays "Copy install link", no event, panel shown with absolute URL, input 44px, focused, no overflow. Real tap with permission granted (orion) -> "Link copied", clipboard holds /download?install=1 URL, one install_link_copied:clipboard event, panel hidden. 1440: bar hidden. mozilla-firefox-desktop-android at 390: Install Now still visible. PASS.
- node scripts/technical-seo-audit.mjs: PASS (100%).
- node --test extension-fixes / security-20-pentest / trial-and-cmp: 45/46, only E20 fails (Windows-only, ignored per ROLES).
- e2e-seo-master tiers 1-4: 88/93 run, 4 fail + 1 skip. All 4 failures (T1-28, T2-32, T3-18, T4-09) are ERR_CONNECTION_REFUSED on the separate :4173 audit dashboard, which is not running here; unrelated to this change.
- Side effects discarded: `git checkout -- data/`, `rm -rf extension/_metadata`.

## Iteration 1 (review-1 issue 1)
- Issue 1 (subline truncated at 360px on 5 pages): copy button padding `!px-4` -> `!px-2` (exists in sweepr-tailwind.min.css) on all 12 pages. Button is now 139px wide (same as baseline "Install Now"), height still 48px (>=44). Critic-final sublines unchanged. Optional notes A/B not changed (rare path, not required).
- Re-measured in headless Chrome 158, local server :3918, all 12 pages at 360x780 and 390x844: subline scrollWidth <= clientWidth on 24/24 (e.g. librewolf 165/165, google-chrome 168/168, brave 163/163, ungoogled 163/163, waterfox 163/163), no ellipsis; label on one line; bar 69px (unchanged, footer pb-24 clearance holds); no horizontal overflow; Install Now hidden. 0 fails.
- node scripts/technical-seo-audit.mjs: PASS (100%).
- Side effects discarded: `git checkout -- data/`, `rm -rf extension/_metadata`. Lane now shows only the 12 setup pages modified. Not committed.
