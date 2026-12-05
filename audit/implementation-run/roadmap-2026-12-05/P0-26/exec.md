# P0-26 exec: Remove false 'form-dirty' tab protection claims

LANE: /home/claude/wt/L5. Not committed.

## Files changed (5 files, 10 replacements, 10 lines changed)
- website/setup/thorium-chromium-browser.html (protected): 1 replacement, "(exempting active, pinned and audio tabs)".
- website/setup/brave-macos-apple-silicon.html (protected): 1 replacement, "(protecting pinned, active and audio tabs)".
- website/setup/arc-browser-windows-mac.html: 1 replacement in the "Space RAM growth" `<li>` (AT6 final plus save-your-form warning). First `<li>` untouched.
- website/faq/what-is-total-tab-and-ram-tamer.html: 6 replacements (meta/og/twitter description x3; body + FAQPage JSON-LD answer x2 with AT3 final; Key Facts bullet x1).
- website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html: 1 replacement (FAQ answer now says unsaved forms are not protected; h3 unchanged).

Applied with a script that checked each old string's occurrence count matched the plan before replacing (all matched: 1,1,1,3,2,1,1).

## Deviations
None.

## Test results
1. Leftover grep (form-dirty|typed forms|without losing form text|active forms) over website/**/*.html: 0 hits. "No. <code>background.js": 0 hits. PASS
2. "Control+Shift+Z on a Mac" in FAQ page = 2; 'free browser memory."' = 3. PASS
3. Protected pages: one changed line each; no `<title>`, `<h1`, canonical or og:url lines in the diff. PASS
4. JSON-LD parse on all 5 changed files: 5 blocks, 0 bad. PASS
5. Em-dashes added: 0. PASS
6. technical-seo-audit.mjs: exit 0, "[PASS] All Technical SEO ... checks passed" (listed notes such as orphan /reddit, /releases and robots vpn-concepts are pre-existing, unrelated files). PASS
7. schema-pricing-parity-audit.mjs: 0 errors, 13 warnings (all on /pricing and /vs/total-adblock prices, untouched). PASS
8. gsc-consolidation-redirect-guard.mjs --check --strict: Healthy: true, exit 0. PASS
No data/*.json side effects in git status.

## Notes
- Merge conflict expected with lane L6 (P0-28) on arc-browser-windows-mac.html line 189; resolve as described in plan.md.
