# P0-16 exec notes

Lane: /home/claude/wt/L3 (not committed).

## Files changed (3)
- `website/download.html`: 6 edits per plan (1a status `<p id="copyLinkStatus">` after #addToBrowserBtn; 1b `DESKTOP_INSTALL_URL` constant; 1c both `downloadHref: '/pricing'` -> `DESKTOP_INSTALL_URL` (2 occurrences, now 0 left); 1d `data-action="copy-desktop-link"` + `role="button"` on iOS, removed otherwise; 1e iOS label/badge/subtitle/step1 copy; 1f iOS guard in `handleAutoBrowserInstall` + `showCopyLinkStatus` / `copyDesktopInstallLink` (share sheet, then clipboard, then visible URL fallback) + click listener IIFE).
- `website/nav.js`: 2 edits (iOS sticky on /download -> `#install`, elsewhere `/download?platform=ios` kept per TR-80; label `'Safari (iOS Status) & Downloads'` -> `'iPhone: see install options'`; `cta_click` with `destination: 'copy_desktop_install_link'` for `data-action="copy-desktop-link"`, returning before `extension_install_started`).
- `tests/extension-fixes.test.mjs`: E18 assertion updated exactly as planned (no longer pins `/pricing`; adds iOS Safari UA, sticky `#install`, TR-80 home href and TR-25 no-email checks).

## Deviations
None. Step2 block and Mac Safari branch left untouched (merge buffer for P0-12). `#install` anchor exists on download.html (1 hit).

## Tests
- `node --check website/nav.js`: pass. download.html inline scripts: 2/2 parse.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45 pass / 1 fail (E20, Windows-only, expected). E18 passes with new assertions. (Baseline run before edits: 31/15, the T1-T14 security failures were transient/environmental and passed on the post-edit run.)
- `node scripts/technical-seo-audit.mjs`: PASS.
- `node --test tests/e2e-seo/tier1-download-and-core.test.mjs`: 10 pass / 5 fail, identical to baseline with edits stashed (F1.1-F1.4 Vary header, F6.2 /support). F2.3 (Safari Web Extension text) passes.
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: T1 27/28, T2 31/32, T3 17/18, T4 13/14 (+1 skip). The 4 failures are all ":4173 Dashboard" tests needing a local audit-dashboard server; unrelated to this change.
- Greps: `downloadHref: '/pricing'` 0; `Safari (iOS Status)` 0 in website/; `platform=ios` still in nav.js (2) (index.html hero href is set by nav.js, 0 literal hits, unchanged); `type="email"` 0; no em-dashes added.
- Test side effects discarded (`git checkout -- data/`, `rm -rf extension/_metadata`).
