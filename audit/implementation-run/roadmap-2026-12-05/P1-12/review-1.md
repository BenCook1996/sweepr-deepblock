# P1-12 review round 1

Verdict: CHANGES REQUESTED (1 issue). Everything else checks out.

## What I checked
- Diff: exactly the 15 target files in `website/setup/`. `index.html`, `thorium-chromium-browser.html` and `brave-macos-apple-silicon.html` are untouched (TR-46, TR-109, TR-114).
- New order on every page: header, install section with the store button in step 1, permission note, status card (`#glueStatusCard` and `#glueVerifiedText` kept, "Last verified 4 Dec 2026 (v1.4.1 release tests)" byte-identical), Direct Answer, caveats, FAQ, architecture, table, CTA, Related, Next Steps. The hero button row and the "Pro Plans (£1.99 Intro)" button are gone.
- `check.mjs` (ran it myself): 15/15 pass. h1 1, 0 heading skips, 0 `<details>`, title/h1 unchanged, em-dash count never rises, FKGL drops on every page.
- `measure.mjs` 390x844: 15/15 `first=HEADER`, `olInFold`, `btnFullyInFold`.
- `node --test extension-fixes / security-20-pentest / trial-and-cmp`: 45 pass, 1 fail (E20, Windows-only).
- `gsc-consolidation-redirect-guard --check --strict`: Healthy, 0 broken. `technical-seo-audit`: PASS.
- e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (+1 skip). The only failures are the known :4173 dashboard tests T1-28, T2-32, T3-18 and T4-09.
- Facts: 36,019 rules, 160 CMPs, the 7-day no-card trial, 5 devices, Firefox 128 (`strict_min_version`) and the AMO/CWS/Edge/Opera URLs all match BRIEF, the manifest or the existing page. No "tested on <browser>" claim, Safari is not listed as live, no AI-slop or scam claims. The brand is "Sweepr DeepBlock" in all the new copy. No em-dashes or hype words.
- Analytics: the store hosts are unchanged, so `extension_install_started` still fires.

## Issues
1. **Mac shortcut is missing on Arc and Zen (accuracy).** `extension/manifest.json` sets `snooze-inactive-tabs` to `Alt+Shift+Z` by default and `MacCtrl+Shift+Z` on a Mac. Floorp step 3 now says "Press `Alt+Shift+Z` (Control+Shift+Z on a Mac)". Two pages still give only `Alt+Shift+Z`, and many of their readers use a Mac:
   - `website/setup/arc-browser-windows-mac.html` step 3: "Press `<code>Alt+Shift+Z</code>` to sleep background tabs now, ...". The page targets Windows and Mac.
   - `website/setup/zen-browser-privacy-tabs.html` step 3: "... or press `<code>Alt+Shift+Z</code>` to sleep tabs yourself."
   Fix: after `<code>Alt+Shift+Z</code>`, add ` (Control+Shift+Z on a Mac)`, as on Floorp. Change the matching `steps` strings in `copy.json` too, so a re-run gives the same result. Leave the architecture and table copy alone (other actions own it).
