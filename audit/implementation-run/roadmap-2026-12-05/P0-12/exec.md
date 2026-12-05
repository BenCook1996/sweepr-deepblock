# P0-12 exec: Correct every claim that Safari is live

Lane: /home/claude/wt/L4 (not committed).

## Files changed (17 files, 30 edits; 43 insertions, 28 deletions)
- website/ios-app.html (6: status rows a/b, bullet c, 3 JS strings in refreshMobileShieldStatus)
- website/vs/pie-adblock.html (1), vs/brave-shields.html (1), vs/ghostery-privacy-ad-blocker.html (1, our cell only), vs/windscribe-robert-adblock.html (1)
- website/vs/index.html (2)
- website/setup/index.html (4: hero, channels, 2 FAQ answers; no FAQPage JSON-LD present)
- website/setup/mozilla-firefox-desktop-android.html (2), setup/orion-browser-macos-ios.html (2; no FAQPage JSON-LD), setup/zen-browser-privacy-tabs.html (1)
- website/benchmarks.html (2; title/meta untouched per TR-6)
- website/terms.html (1)
- website/guides/how-to-automatically-reject-cookie-banners-uk.html (1, Safari line only per TR-33)
- website/faq/is-safari-supported-yet.html (1 inserted "get notified" paragraph linking /support?subject=Safari%20notify; noindex kept)
- website/support.html (1: ?subject= prefill block, .value only; Safari notify also prefills message and selects General chip)
- README.md (1)
- website/solutions/1337x-torrent-indexer-block-video-ads.html (2 token edits per TR-119; title/h1/JSON-LD unchanged)

All edits applied by exact-match replacement, each old string verified to occur exactly once.

## Deviations
None. Note on test 1: the plan's inline-script regex also catches `<script type="speculationrules">` (JSON) in support.html and reports "Unexpected token ':'"; this is pre-existing and not JS. With speculationrules/importmap/json excluded, support.html 2/2 and ios-app.html 2/2 inline scripts parse.
Note on test 2: the only grep hit is README.md:19 "Apple Safari (macOS 13+ & iOS 16+): In App Store review, not live yet." which is the corrected line (pattern false positive). The 1337x JSON-LD operatingSystem did not match the pattern; it is left for the owner step.

## Test results
1. Inline script syntax: PASS (4/4 real scripts).
2. Leftover grep: PASS (only the corrected README line, see above).
3. Em-dashes in added lines: 0. PASS.
4. 1337x diff: only the two token edits. PASS.
5. technical-seo-audit: PASS ("All Technical SEO ... checks passed").
6. gsc-consolidation-redirect-guard --check --strict: Healthy: true, 0 conflicts. PASS.
7. schema-pricing-parity-audit: 0 errors, 13 warnings (pre-existing /vs/total-adblock prices). PASS.
8. extension-fixes + security-20-pentest + trial-and-cmp: 45/46 pass; only failure is E20 (Windows-only, ignored per plan).
9. e2e-competitive-gaps tier1 + tier5: 42/70 pass, 5 top-level fail. Failure list is IDENTICAL to a baseline run on the unmodified tree (git stash), so no regressions from this action.
10. data/ restored and extension/_metadata removed after tests.

## Owner steps (unchanged from plan)
- 1337x JSON-LD operatingSystem still lists iOS/Safari (protected winner schema; needs its own ruling).
- Glance at the terms.html browser-list wording (legal text).
- When Safari goes live: reply to "Safari notify" tickets and flip "App Store review" lines site-wide.

## Iteration 1
- Issue 1 (review-1): website/download.html `applyBrowserInstructions`, `info.id === 'safari'` branch: button label changed from 'Safari Web Extension & macOS Setup (.command)' to 'Mac setup for Chrome, Brave, Edge or Firefox (.command)'. Subtitle, step1, downloadHref, downloadName and `id: 'safari'` left unchanged as the review asked.
- Leftover grep for "Safari Web Extension & macOS": 0 hits in website/ and server.js.
- Tests: inline JS in download.html parses (2/2 JS blocks ok; the ld+json and speculationrules blocks are JSON, same as HEAD). technical-seo-audit PASS. node --test: see counts below (E20 Windows-only failure expected).
- node --test result: 45 pass / 1 fail (E20, Windows-only, pre-existing). data/ and extension/_metadata side effects discarded.
