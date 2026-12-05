# P0-17 plan: Fix the checkout rule-count ticker, 'C++ DNR' and '4-App Suite' claims

Lane: /home/claude/wt/L1 (branch lane/L1, HEAD 2a7c643). Line numbers below are as of that HEAD; locate by the quoted text.

## Goal and findings closed

Remove three false or contradicting claims:
1. The /order ticker (filled by nav.js) says "Verified Live: 38,231+ Ad & Tracker Rules • 36019 C++ DNR Rules". The canonical figure is 36,019, and DNR rules are JSON that the browser applies, not C++.
2. "C++ DNR" used as if it were a product feature (1337x winner page, Chrome MV3 setup page).
3. The Complete Suite called "4 apps" / "4-App". Canonical: Suite = DeepBlock Pro + Sweepr VPN + Sweepr Cleaner (3 apps). Also the unbreakable £164.97 "standalone" strikethrough.

Audit items closed:
- order: registryConflicts "Ticker must show 36,019 not 38,231+" (TR-84); actions "Fix the rule-count ticker"; aiTells data-live-proof-ticker; aiTells data-ab-paywall-badge ("4-App").
- home: privacyPricing "Suite card says 'All 4 apps' but the canonical suite is 3 products (Pro + VPN + Cleaner)"; privacyPricing "Strikethrough '£164.97/yr standalone' has no breakdown of VPN and Cleaner prices"; actions "Correct suite app count". (Also the home contentIssues note about the nav.js:155 ticker brand/voice.)
- pricing: uxLawIssues Cognitive Bias, part "Suite strikethrough £164.97 (296) has no breakdown"; the "all 4 apps" at :301 cited by deals.
- deals: privacyPricing "The bundle count contradicts itself across pages"; actions "Fix the '4 apps' vs 3 products contradiction" (meta part).
- setup__google-chrome-manifest-v3: actions "Replace \"36,019 static C++ DNR rules\" with an accurate plain line".
- solutions__1337x-torrent-indexer-block-video-ads: contentIssues "Use Plain, Everyday Language" (invented 'native C++ DNR' at :83, :96, :97, :121, :126, :145); technicalSeo "Meta description repeats the invented 'native C++ DNR' term ..." (C++ part only); privacyPricing "Suite and plan facts contradict the canonical offer" ('4 apps' part only).
- solutions__investing-tradingview-charts-filter-ai-slop-and-scams: privacyPricing "Suite described as 'all 4 apps' and Pro as '6 Pro protection modules'" ('4 apps' part only).

## Exact changes (9 files)

### 1. website/nav.js (1 line, ~155, inside initLiveProofTelemetry)
Current:
```js
            el.textContent = `Verified Live: ${Number(data.verifiedBlockedDomainsCount || 10218).toLocaleString()}+ Ad & Tracker Rules • ${data.activeMv3StaticRules || 36019} C++ DNR Rules • Automated Cookie Auto-Reject`;
```
New:
```js
            el.textContent = '36,019 blocking rules + 100 update rules · Cookie banners auto-rejected';
```
Notes:
- Static canonical string as TR-84 requires ("change the source string ... once, to '36,019'"). No "Verified Live", no "C++", no blocked-domains count.
- Deviation from the action's suggested "100 daily updates": the extension pulls the 100 OTA rules every 12 h (extension/background.js `filterDeltaSync` periodInMinutes 720), so "100 daily updates" would read as 100 updates a day. "100 update rules" is true. If the executor prefers, "36,019 blocking rules + 100 rules updated over the air" is also acceptable; do not use "daily".
- Change nothing else in nav.js: keep the fetch, `window.__sweeprLiveProof = data;`, the `[data-live-proof-ticker]` loop, `initPaywallAbTest` and the `paywall_ab_impression` event untouched.
- Do NOT edit the static fallback text inside the ticker div in order.html:329-331 (TR-84: "not the /order markup").

### 2. website/order.html (5 strings)
a) ~321 (static badge, keep element and `data-ab-paywall-badge` attribute):
- Current: `✓ 5-Device Pro (£29.99/yr) or 4-App Complete Security Suite (£89.99/yr)`
- New: `✓ 5-Device Pro (£29.99/yr) or Complete Suite (£89.99/yr): DeepBlock Pro, Sweepr VPN, Sweepr Cleaner`
(Kept, not deleted as the critic suggested, because tests/e2e-tier4-browser.test.mjs:259 selects `[data-ab-paywall-badge]` and the action says replace.)

b) ~1150 (non-GBP badge rewrite):
- Current: ``abBadge.textContent = `✓ 5-Device Pro (${annualFmt}/yr) or 4-App Complete Security Suite (${suiteFmt}/yr)`;``
- New: ``abBadge.textContent = `✓ 5-Device Pro (${annualFmt}/yr) or Complete Suite (${suiteFmt}/yr): DeepBlock Pro, Sweepr VPN, Sweepr Cleaner`;``

c) ~1159 (suite tag; removes the unbroken-down £164.97 anchor):
- Current: ``document.getElementById('productTagContent').innerHTML = `${tagSvg}All-in-One Suite Bundle (Save 45% vs ${suiteAnchorFmt})`;``
- New: ``document.getElementById('productTagContent').innerHTML = `${tagSvg}Complete Suite: 3 apps on 5 devices`;``

d) ~1161:
- Current: ``document.getElementById('productPriceSub').textContent = `per year (${suiteMoEq}/mo for all 4 apps)`;``
- New: ``document.getElementById('productPriceSub').textContent = `per year (${suiteMoEq}/mo for all 3 apps)`;``

e) ~1162:
- Current: `'Sweepr Complete Security Suite (Deepblock + VPN + Cleaner + RAM Tamer)'`
- New: `'Sweepr DeepBlock Complete Suite (DeepBlock Pro + Sweepr VPN + Sweepr Cleaner)'`

f) ~1164-1167, the suite savings row (it presents the £164.97 anchor and "+ RAM Tamer" as a 4th app). Replace these four lines:
```js
        document.getElementById('savingsSummaryLabel').textContent = 'Complete Suite Bundle Savings (Save 45%)';
        document.getElementById('savingsSummaryAmount').textContent = `- ${suiteSavingsFmt}`;
        if (savingsNoteEl) savingsNoteEl.textContent = `(Includes Deepblock Pro + Sweepr VPN + Sweepr Cleaner + RAM Tamer vs ${suiteAnchorFmt}/yr standalone)`;
        document.getElementById('savingsSummaryRow').classList.remove('hidden');
```
with:
```js
        document.getElementById('savingsSummaryRow').classList.add('hidden');
```
Keep the following `discountSummaryRow` hide, `ramRow` hide and `setRenewalNote(...)` lines as they are. The charged amount, Stripe calls, ?plan= handling and begin_checkout are unaffected (display only).
Then, if `suiteAnchorFmt` and `suiteSavingsFmt` (~1142-1145) have no remaining use (check with grep in order.html), delete those two const declarations; otherwise leave them. Do not touch server.js pricing fields.

### 3. website/pricing.html (3 strings, suite card ~286-301)
a) ~288: `<span>All-in-One Bundle &middot; Save 45%</span>` -> `<span>All-in-One Bundle</span>` (the 45% only existed against the £164.97 anchor).
b) ~296: delete the whole line `<div class="text-xs text-emerald-200/70 line-through font-semibold">Standalone Sum: £164.97/yr</div>`.
c) ~301: `£7.50 per month for all 4 apps` -> `£7.50 a month for all 3 apps`.
Leave the h2 "Sweepr Complete Security Suite (Annual Bundle)", the button, ids, hrefs and JSON-LD unchanged.

### 4. website/index.html (suite card ~485-491; use the home aiTells final)
a) ~485: `<span>Complete Security Suite &middot; Save 45%</span>` -> `<span>Complete Suite</span>`
b) ~487-489 h3 text: `Sweepr DeepBlock Pro (incl. Tab &amp; RAM Tamer) + VPN + Cleaner` -> `Complete Suite` (critic note: "Put 'Complete Suite' in the h3 and the rest in the p"). Keep the h3 element and classes.
c) ~491 p text: `All 4 apps across 5 devices for <strong class="font-extrabold text-white">£89.99/yr</strong> (<span class="line-through text-emerald-200/50">£164.97/yr standalone</span>, £7.50/mo eq.).` -> `Sweepr DeepBlock Pro, Sweepr VPN and Sweepr Cleaner on 5 devices for <strong class="font-extrabold text-white">£89.99 a year</strong>.`
Do NOT touch the home <title>, h1, the hero subhead (TR-81) or the JSON-LD on line 42 (see owner steps for its StrikethroughPrice 164.97).

### 5. website/deals.html (4 places, same sentence; held route, keep noindex)
Current text (in meta description :15, og:description :25, twitter:description :30, and the JSON-LD `"description"` on :32):
`Save 50% on Sweepr DeepBlock Annual Pro, try 7 days free with no card, or bundle 4 apps in the Complete Security Suite.`
New (all 4 identical):
`Sweepr DeepBlock deals: try Pro free for 7 days with no card. Then £1.99 first month, then £4.99 a month, or £29.99 a year.`
Why: TR-9 requires the deals meta to keep the 'deals' keyword and state '£1.99 first month, then £4.99' exactly; this follows the deals aiTells final in substance and drops '4 apps'. Do not change title, h1, slug, robots or sitemap. Use a sed/node replace of the exact old sentence so all 4 copies change; verify count = 0 afterwards.

### 6. website/setup/google-chrome-manifest-v3.html (not a protected winner)
a) ~174 hero subhead: `with 36,019 static C++ DNR rules, cookie banner rejection` -> `with 36,019 blocking rules that Chrome runs itself, cookie banner rejection`
b) ~184 Direct Answer: `<strong>SWEEPR Deepblock v1.4.1</strong> compiles <strong>36,019 static C++ DNR rules</strong>` -> `<strong>SWEEPR Deepblock v1.4.1</strong> ships <strong>36,019 blocking rules that Chrome runs itself</strong>` (rest of the sentence unchanged).
c) ~195 badge: `C++ Network Layer` -> `Runs inside Chrome`.
Leave ~197 "execute directly in Chromium&rsquo;s C++ network stack" as is: it describes Chrome's own engine and is true. Title, h1, meta unchanged.

### 7. website/solutions/1337x-torrent-indexer-block-video-ads.html (PROTECTED WINNER: closed-list edits only, TR-120/122/123)
a) Meta description, og:description, twitter:description (:12, :26, :34), same string 3 times:
`... fake download buttons, and VPN overlay banners in native C++ DNR.` -> `... fake download buttons, and VPN overlay banners with the browser's built-in blocking rules.`
The opening "Searching for how to block 1337x ads? SWEEPR Deepblock stops 1337x pop-under redirects, fake download buttons, and VPN overlay banners" stays byte-identical (TR-123).
b) :83 hero p: delete only ` in native C++ DNR` before the final full stop: `...and the MAIN-world JavaScript layer in native C++ DNR.</p>` -> `...and the MAIN-world JavaScript layer.</p>`
c) :96 delete the whole `<li>` line: `<li><strong>With SWEEPR Deepblock v1.4.0:</strong> 0 Video Ads (8/8 Anti-Detection) — verified at <strong>native C++ DNR Rule Match</strong>.</li>` (aiTells final "Delete"; every token on it is in the TR-120 closed list: v1.4.0, '8/8', 'native C++ DNR', unsourced number).
d) :97: `<li><strong>Automatic Cookie Pop-Up Rejector (native C++ DNR):</strong>` -> `<li><strong>Automatic Cookie Pop-Up Rejector:</strong>` (rest of line unchanged).
e) :121 table cell: `native C++ DNR Rule Match (Zero Layout Shift)` -> `Ad requests blocked before they load`
f) :126 table cell: `100% Auto-Rejected in native C++ DNR` -> `Reject All clicked on 160 named cookie banner types` (aiTells final).
g) :145 FAQ answer: `clicks "No / Reject All" on 150+ GDPR and CCPA cookie consent frameworks in under native C++ DNR while preserving smooth page scrolling.` -> `clicks "No / Reject All" on 160 GDPR and CCPA cookie consent frameworks while preserving smooth page scrolling.` (150+ -> 160 is TR-119/120; lane L4 made the same 150+ fix, so merge resolution is trivial.) Also check the page's FAQPage JSON-LD, if any, for the same answer text and mirror the change there.
h) :150 CTA: `or bundle all 4 apps in the <strong>£89.99/yr Complete Security Suite</strong>)` -> `or get the <strong>£89.99/yr Complete Suite</strong> with DeepBlock Pro, Sweepr VPN and Sweepr Cleaner)`
Keep everything else: slug, <title>, h1, canonical, robots, the comparison table structure, every '1337x' mention (currently 5 x "1337x ads"), /order?plan= links, JSON-LD (operatingSystem iOS/Safari belongs to the Safari action P0-12).

### 8. website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html (PROTECTED WINNER, TR-136)
:314 CTA: `or bundle all 4 apps in the £89.99/yr Complete Security Suite)` -> `or get the £89.99/yr Complete Suite with DeepBlock Pro, Sweepr VPN and Sweepr Cleaner)`
Nothing else on this page (h1, title, slug unchanged; "6 Pro protection modules" is outside this action).

### 9. scripts/enrich-pillars-with-live-proof.mjs (generator guard, 1 line ~219)
In the replacement string: `, or bundle all 4 apps in the <strong>£89.99/yr Complete Security Suite</strong>` -> `, or get the <strong>£89.99/yr Complete Suite</strong> with DeepBlock Pro, Sweepr VPN and Sweepr Cleaner` so a re-run cannot reintroduce '4 apps'. Do not run the script.

Total: 9 files (8 targets + 1 generator).

## Guardrails (quoted) and do-not-change list
- TR-84: "Change the source string behind data-live-proof-ticker (nav.js:155) once, to '36,019', not the /order markup. Leave paywall_ab_impression and other nav.js code untouched. Verify: grep the built site for '38,231' returns 0 hits."
- TR-123: "Meta description: keep the opening 'Searching for how to block 1337x ads?' and replace only 'in native C++ DNR' with a true phrase such as 'with Chrome's built-in blocking rules'."
- TR-120: "Closed list only: '150+' to '160', Safari, v1.4.1, '8/8', 'native C++ DNR', the unsourced benchmark table numbers and '62%' RAM claim ... Keep '1337x ads' keyword count and total word count within +/-5%, slug, <title>, h1, canonical."
- TR-122: "Remove or reword only the '8/8' phrases at :96, :116, :141; keep the surrounding sentences and the comparison table."
- TR-136: "removing '4 apps' from the CTA (Suite is Pro + VPN + Cleaner). H1 change rejected for now ... Keep h1, title, slug."
- TR-9 (deals meta): "must keep the 'deals' keyword and state '£1.99 first month, then £4.99' exactly ... Keep the slug /deals."
- TR-85: paywall A/B arms and `paywall_ab_impression` untouched (we only change static/fallback badge text, not arms).
- Do not touch: sitemap.xml, IndexNow, noindex on /deals, any ?plan=/?install=/?ref=/&src= values, analytics event names, Stripe/pricing amounts in server.js, the order.html ticker fallback text (:329-331), the home JSON-LD, titles/h1s on all 8 pages.
- House style for new copy: UK English, no em-dashes, brand "Sweepr DeepBlock" in new copy (existing "SWEEPR Deepblock" on protected pages is left as is to keep edits closed-list).

## Tests
1. `node --check website/nav.js` and `node --check scripts/enrich-pillars-with-live-proof.mjs`
2. Leftover greps (each must return 0 lines):
   - `grep -rn "38,231\|38231\|Verified Live" website`
   - `grep -rn "4-App\|4 apps\|All 4 apps\|all 4 apps" website scripts/enrich-pillars-with-live-proof.mjs`
   - `grep -rn "164\.97" website/index.html website/pricing.html website/order.html | grep -v 'application/ld+json'` (the home JSON-LD line 42 is expected to remain; order.html may keep the `?? '£164.97'` fallback only if the const is still used)
   - `grep -n "C++" website/nav.js website/solutions/1337x-torrent-indexer-block-video-ads.html website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html` -> 0; `grep -n "C++" website/setup/google-chrome-manifest-v3.html` -> only the :197 "Chromium&rsquo;s C++ network stack" line.
   - `grep -c "native C++ DNR\|Save 45% vs\|RAM Tamer)" website/order.html website/solutions/1337x-torrent-indexer-block-video-ads.html` -> 0.
3. 1337x guard (small node script): compare HEAD vs working copy: <title>, h1, canonical, and the meta opening "Searching for how to block 1337x ads? SWEEPR Deepblock stops 1337x pop-under redirects, fake download buttons, and VPN overlay banners" unchanged; count of "1337x ads" unchanged (5); visible word count change within +/-5% (baseline ~1159 words after tag strip).
4. Same h1/title check for investing page and google-chrome-manifest-v3, index, pricing, deals.
5. `node scripts/technical-seo-audit.mjs`
6. `node scripts/schema-pricing-parity-audit.mjs`
7. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
8. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`
9. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (nav.js and checkout JS changed; tier3 asserts nav.js does not touch data-ab-paywall-badge).
After tests: `git -C /home/claude/wt/L1 checkout -- data/ && rm -rf /home/claude/wt/L1/extension/_metadata` before handing off.

## Merge notes (for reviewer/owner)
- Lane L4 (P0-8/P0-12) edited the same 1337x lines :96 (removed "(8/8 Anti-Detection)") and :145 (150+ -> 160). When lanes are combined, resolve by taking this lane's version (bullet deleted; FAQ line without "native C++ DNR"). Other target files have no overlapping hunks with other lanes (L3 nav.js hunk starts at ~161, not adjacent to 155; L5's investing hunk is at :312, ours at :314).

## Owner steps (not blocking; this action can be "done")
- Home JSON-LD (website/index.html:42) still has a Suite `StrikethroughPrice` of 164.97 GBP. Once the visible strikethrough is gone, either remove that priceSpecification entry or publish standalone Sweepr VPN and Sweepr Cleaner prices so the anchor can be shown with a breakdown. Schema change needs a registry/tribunal entry (BRIEF: any schema change must be logged), so it is left to the owner.
- server.js:4810 still builds a label "Complete Security Suite (... vs £164.97 — Save 45%)" and /deals body h2 "Complete Suite Bundle (Save 45%)" remains (deals percentages belong to P2-12). Out of this action's targets.
- Other generators still emit "C++ DNR" (scripts/build-customer-stories.mjs:107, scripts/build-localized-eu-hubs.mjs:63/392/505, scripts/daily-50-seo-pages.mjs:238) and 17 website files still say "C++" (locale pages, glossary, benchmarks, guides); these belong to P0-28/P1-27 and the copy passes, not P0-17.

## Grade outlook (conservative)
No letter-grade changes expected. order stays F (other dark patterns and price issues remain), pricing D, home C, deals D, setup__google-chrome-manifest-v3 C, 1337x F, investing F. Record as "resolved" (grade unchanged): order "Ticker must show 36,019 not 38,231+" and "Fix the rule-count ticker"; home "Suite card says 'All 4 apps' ..." and "Strikethrough '£164.97/yr standalone' has no breakdown ..." and "Correct suite app count"; deals "Fix the '4 apps' vs 3 products contradiction"; setup__google-chrome-manifest-v3 "Replace \"36,019 static C++ DNR rules\" with an accurate plain line"; 1337x: 'native C++ DNR' part of "Use Plain, Everyday Language" and of the meta-description issue (partial); investing: '4 apps' part of "Suite described as 'all 4 apps' ..." (partial).
