# P0-5 exec notes

Lane: /home/claude/wt/L3 (on top of 98fb157 P0-4). Not committed.

## Files changed (19)

Extension (3):
- extension/background.js: trial default `cloudTabSyncEnabled: false`; paid activation keeps prior choice (`Boolean(priorSettings.cloudTabSyncEnabled)`, trial_expired force-on removed).
- extension/popup.js: 3 activation objects now keep `currentState.settings.cloudTabSyncEnabled` (off unless the user turned it on).
- extension/welcome.js: 2 direct-verify objects set `false`; markProActivated fallback keeps `dashboardState.settings.cloudTabSyncEnabled`.

Tests (2):
- tests/trial-and-cmp.test.mjs: lines ~579 and ~793 expectations true -> false (per plan). PLUS test 2 (see deviations).
- tests/e2e-competitive-gaps/tier1-features.test.mjs: F4 trial expectation true -> false.

Generator (1):
- scripts/build-interactive-tools.mjs: /tools lead and FAQ answer replaced; "(zero browsing history logged)" removed from RAM calculator CTA.

HTML (13):
- website/privacy.html: all of plan 3.2 a-k (meta + og/twitter desc, badge removed, summary card, new #what-leaves-your-browser table with 10 rows, section 1 edits + id="site-analytics", sections 3/4/5/6 rewrites, Country.is/GeoJS line deleted, US transfer line, new section 7 lawful basis, rights renumbered 8 with controller + ICO lines). Title, h1, canonical, hreflang, JSON-LD, gtag untouched.
- website/index.html: line ~281 trust link split into two links (TR-79). Line 394 left as planned.
- website/faq/does-sweepr-deepblock-track-browsing-history.html: 3 meta descriptions, date pill, lede, h2, Pro-key p + Key Facts list replaced by 4-row table + GA4 p, FAQPage acceptedAnswer text replaced.
- website/faq/index.html, glossary/index.html, reddit.html, ai-info.html (dd + badge date), tools/index.html (lead + FAQ answer with privacy link appended in HTML only, since the script escapes `a`), tools/browser-ram-calculator.html, download.html (Opera row, permissions intro, Identity + Clipboard items, FAQ answer), benchmarks.html (privacy row), vs/pie-adblock.html (2 phrases), vs/ghostery-privacy-ad-blocker.html (1 phrase).

## Deviations from plan
1. tests/trial-and-cmp.test.mjs test 2 ("Active trial allows RAM Tamer, 5-device sync ...", ~line 662) also encoded the old default-on sync (it asserted chrome.storage.sync got cloudTabSessions after hibernation during trial). Not listed in the plan. Instead of weakening it, I added an explicit opt-in step before the hibernate call: assert the setting is false, send `TOGGLE_SETTING cloudTabSyncEnabled`, assert ok + true. The existing sync and expiry-clear assertions then run unchanged, so sync behaviour is still covered.
2. tools/index.html FAQ privacy link exists only in the HTML (script renders `f.a` through escapeHtml). A rebuild would drop the link but keep the new copy.
No other deviations.

## Test results
- node --check: background.js, popup.js, welcome.js, build-interactive-tools.mjs all OK.
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 46 tests, 45 pass, 1 fail (E20 Windows-only Safari/store packaging; fails identically on baseline).
- tier1-features.test.mjs: 47 tests, 42 pass, 5 fail (F1.2, F2.4, F3.2, F6.5, F9.3), identical to baseline. F4 sync test passes with new expectation.
- technical-seo-audit: PASS (same 7 notes as baseline). gsc-consolidation-redirect-guard --check --strict: Healthy true, 0 conflicts. schema-pricing-parity-audit: 0 errors, 13 warnings (same as baseline).
- Grep for banned phrases under website/*.html: only website/index.html:394 "sell zero browsing logs" remains, which the plan says to keep (true as written). `cloudTabSyncEnabled: true` in the 3 extension files: 0.
- JSON-LD: every ld+json block in the 13 changed HTML files parses (0 bad).
- Em-dashes added by the diff: 0. Em-dashes in <main>: 0 on all changed pages except glossary (1) and browser-ram-calculator (1), both pre-existing and outside edited text.
- FKGL (<main>): privacy 6.44, faq track-history 5.28, reddit 5.81 (TR-102 <= 8.5 met), download 5.42, ai-info 5.69, index 5.9, faq hub 5.73. tools/index 11.25, glossary 16.76, benchmarks 12.73, ram calculator 13.94 are driven by untouched copy.
- e2e-seo-master tiers 1-4: 93 tests, 88 pass, 1 skip, 4 fail. All 4 failures are the :4173 audit dashboard (ERR_CONNECTION_REFUSED, server not running here): T1-28, T2-32, T3-18, T4-09. Unrelated to this change.
- data/ side effects discarded (git checkout -- data/), extension/_metadata removed.

## Owner steps (unchanged from plan section 6)
Controller address (optional), real retention limits for CRM/GA4, confirm whether the Google account check stores free-user emails, transfer safeguards line, legal read of lawful basis, ship the sync default in the next store releases (Safari after review) and update store privacy forms.

## Iteration 1 (fixes for review-1, 8/8)

1. Microsoft Clarity (BLOCKING): privacy.html table intro now says the Clarity row only applies while the tool is switched on; new row "How you use a page (only if switched on)" (scroll/click/move, Clarity may set its own cookies; never on order, checkout or login pages; kept as long as Microsoft keeps it, no shorter limit set). Section 4 bullet added (conditional wording, no masking claims). Microsoft added to the US companies sentence. Section 7 analytics basis now names Clarity while switched on. Conditional Clarity sentence also added to faq/does-sweepr-deepblock-track-browsing-history (GA paragraph), reddit.html, ai-info.html and the /tools FAQ answer.
2. Sync copy (BLOCKING): privacy summary card now says the last 2 lists are copied to your own browser sync account if Sync Saved Tab Sessions is on. "Stays on your device only" adds "(the last 2 are also synced while sync is on, see above)". Privacy row 7 and FAQ table row 4 When cells add "Version 1.4.1 turns this on during the trial and after you buy Pro. You can turn it off in the popup." FAQ JSON-LD: "only if you turn on" -> "while Sync Saved Tab Sessions is on. Version 1.4.1 turns it on during the trial and after you buy Pro, and you can turn it off in the popup." True for both the store build and the new opt-in build.
3. Missing flows (MAJOR): Purchases row now includes name and When = "When you type your email on the order page (even if you do not finish), and when you buy". New rows: "Account sign-in" (email for login code, /login, my server then CRM) and "Referral codes" (website random ID + saved Pro key after a Test Lab run; extension install ID + code + Pro key on redeem; my server, key may be checked with CRM). /tools FAQ answer now says a Test Lab run also makes a share code tied to a random ID saved in the browser.
4. Google check and licence rows: What adds OS and extension version; Where adds "then my customer records system on Railway, with your IP address" (licence row keeps the Railway fallback note). Same applied to FAQ table rows 1-2.
5. Ping timing: privacy row 2 adds "after each update"; 1A extension_installed "sent once" -> "sent at install and after each update"; FAQ table row 3 adds updates and onboarding choices; reddit.html and ai-info.html lists now start with "such as" and include updates and onboarding choices.
6. GA retention cell: "Event-level data: the period set in my Google Analytics account (2 or 14 months). I will put the exact period here."
7. Generator drift: scripts/build-interactive-tools.mjs gains a trusted `aHtml` field for FAQ answers (`${f.aHtml || escapeHtml(f.a)}`); the /tools privacy answer uses it with the privacy link, so a rebuild keeps the link. Verified by running the generator: output kept the link. NOTE for owner: the generator has large pre-existing drift (it rewrites titles, author, site_name and creates 4 untracked tool pages, including is-this-shop-a-scam which conflicts with the BRIEF correction). I restored every generated file to its pre-run state; do not run the generator without reviewing that drift.
8. Test coverage: trial-and-cmp test 2 now passes its own tab array, asserts no `cloudTabSessions` in sync after install, hibernates once with sync off (asserts 1 discarded, 1 local session, sync still undefined), wakes the tab, then turns sync on via TOGGLE_SETTING and runs the original sync/expiry assertions unchanged.

Tests after iteration: node --check OK on background.js, popup.js, welcome.js, build-interactive-tools.mjs, trial-and-cmp.test.mjs. Unit trio 46 tests, 45 pass, 1 fail (E20 Windows-only, baseline). trial-and-cmp alone 10/10. tier1-features 42/47 (same 5 baseline failures). technical-seo-audit PASS. GSC guard Healthy, 0 conflicts. Schema parity 0 errors / 13 warnings. JSON-LD parses on all edited pages; <tr>/</tr> balanced (privacy 14/14, FAQ 5/5). Em-dashes added: 0. No data/ or _metadata side effects.

Owner steps added:
- Confirm whether CLARITY_PROJECT_ID is set in Railway production. If it is not and will not be, approve removing the Clarity injection (server.js ~2845 and ~3013, CSP entries) and the privacy row/bullet together.
- Once the opt-in sync release is live in every store (Safari included), remove the sentence "Version 1.4.1 turns this on during the trial and after you buy Pro..." from privacy row 7, the FAQ table row 4 and the FAQ JSON-LD.
- Set the GA4 data retention period and put the exact figure in the privacy table.
