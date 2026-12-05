# P0-7 plan: Remove every claim that AI-slop/scam filtering or fake-shop warnings work

LANE worktree: `/home/claude/wt/L4` (branch `lane/L4`, base 471d209). All edits there only.

## 1. Goal and findings closed

BRIEF CORRECTION (4 Dec): v1.4.1 has no AI-slop/scam search filtering and no fake-shop warnings (`extension/background.js:290-300` only stores a remote `extraSlopDomains` list; no content script reads it). Every page that sells these features makes a false claim. This action removes or rewords each one, records the fact in the source of truth, and keeps analytics continuity.

Findings closed (page slug: issue label):
- `home`: privacyPricing "False feature claim on the homepage: demo step 4 'AI Search Slop Cleansed'"; aiTells `home-AT12` ([DELETE]); action "Delete the AI-slop demo step".
- `vs`, `vs__adblock-plus`, `vs__adguard-extension`, `vs__brave-shields`, `vs__ghostery-privacy-ad-blocker`, `vs__pie-adblock`, `vs__total-adblock`, `vs__ublock-origin-lite`, `vs__windscribe-robert-adblock`: "4. AI Search Slop Cleansed" demo step (e.g. `vs-AT12`, action "Remove the AI-slop demo step" part 1 only; the Test Lab card retitle in part 2 is NOT this action).
- `pricing`: privacyPricing "False feature claim on the pricing page: the feature card says Pro 'filters AI spam results', and the image alt calls it a 'search cleaner'"; action "Remove 'filters AI spam results' from the feature card".
- `solutions__anime-streaming-portals-stop-malvertising-popunders` (AT12), `solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders` (AT14), `solutions__curseforge-gaming-mods-stop-malvertising-popunders` (AT14), `solutions__dex-token-screeners-block-video-ads` (AT12), `solutions__fextralife-game-wikis-stop-malvertising-popunders` (AT14), `solutions__mangadex-web-reader-block-video-ads` (AT9), `solutions__nexus-mods-community-stop-malvertising-popunders` (AT10), `solutions__quora-digest-answers-stop-malvertising-popunders` (AT9), `solutions__threads-web-feed-stop-malvertising-popunders`, `solutions__roblox-web-community-filter-ai-slop-and-scams` (AT11): privacyPricing "False feature claim: the slide-4 figure says the product filters AI slop"; action "Delete the AI-slop figure"; plus Cognitive Bias "alt text says 'filtering AI slop'" (mangadex).
- `solutions__roblox-web-community-filter-ai-slop-and-scams`: action "Resolve the scam-filtering contradiction" (figure part) + TR-58 meta rewrite.
- `solutions__mangadex-web-reader-block-video-ads`: TR-58 meta rewrite.
- `solutions__investing-tradingview-charts-filter-ai-slop-and-scams` (protected winner): privacyPricing "AI-slop filtering claimed on market pages without shipped code"; aiTells AT4 (slop clause in :190), AT6 (:196 "promoted AI-slop widgets"), AT7 (:208 bullet), AT8 (":224 ... & AI spam"), AT18 (:256 caption); deleteList ":208 AI Slop & Scam Shield bullet"; action "Remove AI-slop claims until shipped".
- `guides__how-to-stop-temu-shein-scam-popups-and-tracking`: privacyPricing "Other pages sell the scam/AI-slop protection this guide correctly says does not exist" and lifecycle "refund risk created by the other pages" (closed by fixing the other pages; this guide itself is not edited).
- `guides__how-to-block-sponsored-ads-on-google-search-2026`: Mental Model "removed from v1.4.1 (accurate) vs index.html:403 and vs/*.html steps[3] (false)" (closed by fixing the other pages; guide not edited).
- `ai-info`: adds the "Not in v1.4.1" fact (action text).
- TR-33: record the correction in `notes.md` section 1.

Checked and NOT changed (no false claim found):
- `server.js` `/api/ab/paywall` arms (`buildLocalizedPaywallVariants`, ~:3676-3711): the 3 arms (`control_value_stack`, `renewal_transparency`, `ram_speedometer_bundle`) do not mention AI slop, scam filtering, search filtering or fake shops. `grep -niE "slop|scam|fake.?shop|spam" ` inside that function = 0. TR-85's "retire at once" clause is therefore not triggered by P0-7. (Other arm problems, e.g. "£99/yr" renewal anchor and "1-click self-serve refund", belong to other actions; do not touch here.)
- `nav.js`, `order.html`, other website JS: 0 slop/fake-shop claims.
- Honest scope statements stay as they are: `guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:217-219`, `solutions/roblox-...:211-213` and `:239-240` ("No. Version 1.4.1 ..."), `setup/brave-browser-deepstealth.html:189`, `guides/how-to-block-sponsored-ads-on-google-search-2026.html:196`.
- Links/anchors that only contain the slug `...-filter-ai-slop-and-scams` (solutions/index.html:234/:370, anilist, anime, 1337x related cards): link text makes no claim. Keep.
- `refund.html:28,33` and `faq/how-229-url-tracker-stripping-works.html:26,31` use `slide-4-scam-shop-search.png` as og:image. I viewed the image: it shows "Strip Tracking Links & Zap Clutter Locally" (link stripping, miners, zapper), all real features. The filename is misleading but no claim is shown. Not changed.
- `server.js:2120-2397` route maps/410 lists containing old slop slugs: routing only, no copy. Not changed.

## 2. Exact changes

General: locate by quoted text (line numbers are from base 471d209 and may drift). House style: plain UK English, no em-dashes, brand "Sweepr DeepBlock".

### 2a. Homepage demo: `website/index.html` (TR-77, TR-72)

1. Heading (~:333): `See Sweepr DeepBlock in 6 Steps` -> `See Sweepr DeepBlock in 5 Steps`. (This is an h2 in the demo card, not the SEO h1. Title and h1 untouched.)
2. Counter (~:334): `id="demoStepCounter">Step 1 of 6</span>` -> `id="demoStepCounter">Step 1 of 5</span>`.
3. Button grid (~:336): `<div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5 mb-3">` -> `<div class="grid grid-cols-3 sm:grid-cols-5 gap-1.5 mb-3">`.
4. Delete the whole line (~:340):
   `<button type="button" data-step="3" class="demo-step-btn ... cursor-pointer">4. AI Slop</button>`
5. Renumber the two following buttons (keep classes identical):
   - `<button type="button" data-step="4" class="...">5. RAM</button>` -> `<button type="button" data-step="3" class="...">4. RAM</button>`
   - `<button type="button" data-step="5" class="...">6. Links</button>` -> `<button type="button" data-step="4" class="...">5. Links</button>`
   (data-step is positional; tests select by it. The JS uses the button's position.)
6. Replace the `var steps = [ ... ];` array (~:399-406) with exactly:
```js
      var DEMO_VERSION = '5step-2026-12';
      var steps = [
        { stepIndex: 1, img: '/screenshots/deepblock-popup-real.png', title: '1. Pin & Start Your 7-Day Trial', desc: 'Install in Chrome or Edge. No credit card or email is required to block ads right away.' },
        { stepIndex: 2, img: '/store-assets/slide-1-hero-before-after.png', title: '2. YouTube Ads Blocked Native', desc: 'Pre-roll ads and sidebar promos are stripped before video playback begins.' },
        { stepIndex: 3, img: '/screenshots/devtools-network-blocked-real.png', title: '3. Cookie Banners Auto-Rejected', desc: 'The extension picks Reject All across 160 cookie pop-up frameworks without clicking.' },
        { stepIndex: 5, img: '/screenshots/chrome-task-manager-ram-real.png', title: '4. Tab & RAM Tamer Saves Memory', desc: 'Idle background tabs sleep cleanly so your laptop stays fast and cool.' },
        { stepIndex: 6, img: '/screenshots/devtools-network-blocked-real.png', title: '5. Trackers Stripped From Links', desc: 'Over 229 UTM and fbclid tracking parameters are removed before requests leave your device.' }
      ];
```
   (Only changes: `stepIndex` fields added, AI-slop object removed, titles "5." -> "4." and "6." -> "5.". Image paths and desc strings unchanged; do NOT fix the step-3 image here, that is P1-32.)
7. Event call (~:428): 
   `window.sweeprTrackEvent('demo_step_completed', { step_index: i + 1, step_title: s.title });`
   ->
   `window.sweeprTrackEvent('demo_step_completed', { step_index: s.stepIndex, step_title: s.title, demo_version: DEMO_VERSION });`
   Event name and existing keys (`step_index`, `step_title`) unchanged. step_index values emitted: 1,2,3,5,6 (4 is never used). The counter line already uses `steps.length`; leave it.

### 2b. /vs demo on 9 pages (TR-68, TR-72)

Files (9): `website/vs/index.html`, `website/vs/adblock-plus.html`, `website/vs/adguard-extension.html`, `website/vs/brave-shields.html`, `website/vs/ghostery-privacy-ad-blocker.html`, `website/vs/pie-adblock.html`, `website/vs/total-adblock.html`, `website/vs/ublock-origin-lite.html`, `website/vs/windscribe-robert-adblock.html`.

All 9 have the same block (verified). On each file:
1. Demo heading: `See Sweepr DeepBlock in 6 Steps` -> `See Sweepr DeepBlock in 5 Steps` (8 files); on `total-adblock.html` `Walk Through Sweepr DeepBlock in 6 Steps` -> `Walk Through Sweepr DeepBlock in 5 Steps`.
2. `id="demoStepCounter">Step 1 of 6</span>` -> `id="demoStepCounter">Step 1 of 5</span>`.
3. The demo button grid only: `<div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5 mb-3">` -> `<div class="grid grid-cols-3 sm:grid-cols-5 gap-1.5 mb-3">` (confirm it is the div directly above `data-step="0"`).
4. Delete the line `<button type="button" data-step="3" ...>4. AI Slop</button>`.
5. `data-step="4" ...>5. RAM</button>` -> `data-step="3" ...>4. RAM</button>`; `data-step="5" ...>6. Links</button>` -> `data-step="4" ...>5. Links</button>` (classes unchanged).
6. In `var steps = [`: delete the object line containing `title: '4. AI Search Slop Cleansed'`; add `stepIndex: N, ` as the first property of each remaining object (N = 1, 2, 3, 5, 6 in order); retitle `'5. Tab & RAM Tamer Saves Memory'` -> `'4. Tab & RAM Tamer Saves Memory'` and `'6. Trackers Stripped From Links'` -> `'5. Trackers Stripped From Links'`. Keep every `img` and `desc` string as it is on that page (total-adblock and ublock-origin-lite say "no card needed", the rest "no credit card needed"; do not normalise).
7. Counter: `if (counter) counter.textContent = 'Step ' + (idx + 1) + ' of 6';` -> `if (counter) counter.textContent = 'Step ' + (idx + 1) + ' of ' + steps.length;`
8. Event: `window.sweeprTrackEvent('demo_step_completed', { step_index: idx + 1, step_name: s.title });` -> `window.sweeprTrackEvent('demo_step_completed', { step_index: s.stepIndex, step_name: s.title, demo_version: '5step-2026-12' });` (keep `step_name`, which is what /vs already sends).

Do NOT on /vs: move `#interactiveDemo` (rejected by TR-68), retitle the Test Lab Next Steps card (part of TR-68 but not P0-7's scope; leave for its own action), or touch the Pie "Is Pie Adblock legit or a scam?" copy (about a competitor, accurate).

### 2c. Pricing card: `website/pricing.html` (~:401-405)

Keep the `slide-4-scam-shop-search` picture: I viewed it and it shows link stripping ("site.com/deal ?utm_source=ads&fbclid=...&gclid=..." struck through), which is what the card now describes. The audit's alternative (swap to the popup screenshot) is not used: `deepblock-popup-real.png` shows no link stripping, so an alt saying it does would be false.
1. img alt: `alt="Sweepr DeepBlock v1.4.1 MV3 search cleaner and tracker parameter stripping"` -> `alt="Sweepr DeepBlock slide showing utm_source, fbclid and gclid tags cut from a link"`.
2. `<div class="text-sm font-bold text-gray-900">Clean Search &amp; Link Protection</div>` -> `<div class="text-sm font-bold text-gray-900">Clean Links</div>`.
3. `<p class="text-gray-600 m-0 leading-relaxed">Strips 229 link trackers and filters AI spam results.</p>` -> `<p class="text-gray-600 m-0 leading-relaxed">Strips 229 tracking tags from the links you click.</p>`.

### 2d. Delete the slide-4 figure on 10 /solutions pages

Files (10): `website/solutions/` + `anime-streaming-portals-stop-malvertising-popunders.html`, `coinmarketcap-crypto-prices-stop-malvertising-popunders.html`, `curseforge-gaming-mods-stop-malvertising-popunders.html`, `dex-token-screeners-block-video-ads.html`, `fextralife-game-wikis-stop-malvertising-popunders.html`, `mangadex-web-reader-block-video-ads.html`, `nexus-mods-community-stop-malvertising-popunders.html`, `quora-digest-answers-stop-malvertising-popunders.html`, `threads-web-feed-stop-malvertising-popunders.html`, `roblox-web-community-filter-ai-slop-and-scams.html`.

On each: delete the whole `<figure class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"> ... </figure>` element (7 lines) whose `<source>` is `/store-assets/slide-4-scam-shop-search.webp` and whose figcaption is `Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows.` It is the first figure in the `#verifiedCapturesHeading` section's grid. Remove the figure and its trailing newline only; leave the surrounding `<div class="grid ...">` and other figures intact.

Grid fix (orphan card): on the 9 pages where 4 figures become 3 (all except anime, which goes 5 -> 4), change that grid's opening tag (the `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">` directly above the deleted figure) to `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">`. Anime: leave its grid as is.

Do NOT rename the "Verified v1.4.1 Product & Network Captures" h2 or other captions here (P0-10, lane L5).

### 2e. Investing protected winner: `website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html` (TR-133, TR-136)

Keep slug, `<title>`, h1 (`How to Clean Up Investing.com ... Sponsored Junk ...` stays, TR-136 rejects the h1 change), canonical, robots `index, follow`, JSON-LD. Change only these AI-slop claims (TR-133: "rewording every AI-slop/scam filtering claim (:190, :208, :256) to what v1.4.1 ships ... Do not state or imply search filtering or scam warnings work").

1. :190 hero lead. Replace the substring
   `floating video widgets, AI-generated financial slop, and high-frequency ad auction loops on Investing.com and TradingView market portals? SWEEPR Deepblock v1.4.0 neutralizes`
   with
   `floating video widgets, and high-frequency ad auction loops on Investing.com and TradingView market portals? SWEEPR Deepblock v1.4.1 neutralizes`
   (the v1.4.0 -> v1.4.1 swap on this line is approved by TR-133 and matches what P0-9 in lane L5 does to the same token, so a merge resolves to the same text.)
2. :196 answer box: `sticky video players, promoted AI-slop widgets, and continuous` -> `sticky video players, sponsored recommendation boxes, and continuous`.
3. :208 bullet. Replace the whole `<li>` 
   `<li><strong>AI Slop &amp; Scam Shield on Search &amp; Market Feeds:</strong> Strips click-tracking query tokens across <code>229</code> parameters (<code>tracker_params.json</code>) and filters low-quality synthetic spam clutter so chart research stays focused.</li>`
   with
   `<li><strong>Clean Links, No Scam Scanner:</strong> Strips <code>229</code> tracking tags (<code>tracker_params.json</code>) from the links you click. It does not hide AI-written posts or check whether a site is a scam.</li>`
   (Reword, not delete: the defender in TR-133 asked to keep the topic on the page; the bullet now states the honest scope.)
4. :224 table cell: `<td class="px-4 py-3.5 text-gray-700">Broker takeovers, sticky video &amp; AI spam</td>` -> `<td class="px-4 py-3.5 text-gray-700">Broker takeovers &amp; sticky video</td>`.
5. :254 img alt: `alt="Sweepr DeepBlock v1.4.0 filtering AI slop and sponsored scam clutter"` -> `alt="Sweepr DeepBlock slide showing tracking tags cut from a link and the element zapper"` (no version, consistent with P0-9's rule for image text).
6. :256 figcaption: `AI slop and sponsored malvertising clutter stripped cleanly so organic market data stands out.` -> `Store slide, not taken on Investing.com: tracking tags cut from a link, and page parts hidden with the zapper.`
   (TR-133 says reword :256, so the figure stays on this page, unlike 2d. The image shows exactly this.)

NOT on this page: meta description / og:description / twitter:description ("Hide sponsored clutter, AI slop, and malvertising redirects ...") stay unchanged, because TR-58 says "The protected investing-tradingview page is untouched" for meta wording. Logged as an owner/tribunal step (section 5). Also leave the date script, other v1.4.0 tokens, :247 heading, CTA "4 apps" (P0-9 / P0-10 / P0-17).

### 2f. Roblox and MangaDex metas (TR-58)

`website/solutions/roblox-web-community-filter-ai-slop-and-scams.html`: in the 3 meta tags (`name="description"` :15, `og:description` :25, `twitter:description` :30) replace the content
`Block banner ads and popunder redirects on Roblox web pages and third-party value/wiki sites using v1.4.1 DNR rules, POPUNDER_TAB_URL_REGEX, and Tab RAM Tamer.`
with
`Block banner ads and pop-unders on Roblox web pages, value sites and wikis. Sweepr DeepBlock does not scan links or shops for scams.` (132 chars)

`website/solutions/mangadex-web-reader-block-video-ads.html`: in the same 3 meta tags replace
`Official mangadex.org is ad-free, learn how SWEEPR v1.4.1 protects against unofficial MangaDex mirror popunders, strips outbound UTM links, and tames tab RAM.`
with
`Official mangadex.org has no ads. Sweepr DeepBlock blocks pop-unders on unofficial MangaDex copy sites, strips tracking tags from links and sleeps idle tabs.` (157 chars)

Do NOT change: the JSON-LD TechArticle `description` on either page (schema is a separate registry item; the old text there makes no scam/video-ad claim), the card text on `solutions/index.html:236`, slugs, titles, h1s. Slug moves wait for the gate + 28 days GSC (TR-58), 301 only.

### 2g. /ai-info fact (action text; held route, keep noindex)

`website/ai-info.html`: insert a new row directly after the `Memory Usage &amp; Tab Sleeper` row (~:175):
```html
        <div class="pt-3"><dt class="font-bold text-gray-900">Not in v1.4.1</dt><dd class="mt-1">Search-result filtering, and scam or fake-shop warnings.</dd></div>
```
Do not change the "Updated 3 Dec 2026" badge, title, h1, robots or sitemap (P1-26 in lane L3 rebuilds this page later).

`server.js` markdown route for `/ai-info` (~:8462-8478, `Accept: text/markdown`): insert after the line
`'- **Tab Memory Management:** Total Tab and RAM Tamer sleeps idle tabs after 10 minutes via tabs.discard',`
the line
`'- **Not in v1.4.1:** Search-result filtering, and scam or fake-shop warnings',`
(keeps HTML and markdown in parity). No other server.js change.

### 2h. notes.md section 1 (TR-33)

In `notes.md` under `## 1. Canonical Source of Truth (Never Drift)`, after the `- **Platforms:** ...` bullet, add:
```
- **Not in `v1.4.1`:** AI-slop/scam search-result filtering and fake-shop warnings. `extension/background.js:290-300` only stores a remote `extraSlopDomains` list; no content script uses it. Never claim these features (correction 4 Dec 2026; site claims removed in `P0-7`).
```
TR-33 also asks for the CRM changelog entry in the same commit; the CRM lives in Railway (IDs 258-265), which this run must not touch: owner step.

### 2i. Regression guard: `scripts/technical-seo-audit.mjs` (~:333-337)

In the `removed_feature_claim` regex, extend the alternation so the exact retired phrases fail the audit if they come back. Current:
`/\b(?:Fake\s+Online\s+Shop|fakeShopAlerts|AI\s+Slop\s+(?:Search\s+)?(?:Cleanser|Filter|Purifier)|hideSearchSpam|Recipe[^<]{0,40}Clutter\s+Stripper|processRecipeAndNewsClutter|DoH\s+DNS\s+proxy)\b/i`
New:
`/\b(?:Fake\s+Online\s+Shop|fakeShopAlerts|AI\s+Slop\s+(?:Search\s+)?(?:Cleanser|Filter|Purifier)|AI\s+Search\s+Slop\s+Cleansed|filters\s+AI\s+spam|filtering\s+AI\s+slop|AI\s+slop\s+and\s+sponsored\s+malvertising|AI\s+Slop\s*&(?:amp;)?\s*Scam\s+Shield|hideSearchSpam|Recipe[^<]{0,40}Clutter\s+Stripper|processRecipeAndNewsClutter|DoH\s+DNS\s+proxy)\b/i`
Update the msg string only if wanted: append ", AI Search Slop" is optional; leave msg as is. Verify the audit still PASSES after all edits (baseline on 471d209: PASS). If any currently-untouched page trips the new pattern, report it instead of widening the edit (I found none: the investing meta "AI slop, and malvertising" does not match).

### 2j. Tests that encode the 6-step demo (update expected values)

1. `tests/e2e-seo-master/tier1-seo-master.test.mjs` T1-11 (~:581-627): test title `6-step clickable demo` -> `5-step clickable demo`; `if (btns.length !== 6)` -> `if (btns.length !== 5)`; message `Expected 6 demo steps` -> `Expected 5 demo steps`; counters array -> `['Step 1 of 5', 'Step 2 of 5', 'Step 3 of 5', 'Step 4 of 5', 'Step 5 of 5']`. Leave T1-15's `slide-4-scam-shop-search.webp` requirement (asset is kept).
2. `tests/e2e-seo-master/tier2-boundaries.test.mjs` T2-21 (~:413-441): title `6-Step Demo out-of-order click boundary (5 -> 0 -> 3)` -> `5-Step Demo out-of-order click boundary (4 -> 0 -> 3)`; `const order = [5, 0, 3];` -> `const order = [4, 0, 3];`; expected counters `'Step 6 of 6'`, `'Step 1 of 6'`, `'Step 4 of 6'` -> `'Step 5 of 5'`, `'Step 1 of 5'`, `'Step 4 of 5'`.
3. `tests/e2e-seo-master/tier4-scenarios.test.mjs` T4-01 (~:58-100): title `6-step Demo` -> `5-step Demo`; loop `for (let i = 0; i < 6; i += 1)` (~:77) -> `i < 5`; expected array -> the 5-item "of 5" array.
4. `tests/e2e-tier4-browser.test.mjs` (~:393-396): `assert.equal(demoRes.count, 6, 'Expected 6 clickable demo steps on /')` -> `5` / `'Expected 5 clickable demo steps on /'`; `'Step 1 of 6'` -> `'Step 1 of 5'`; `'Step 3 of 6'` -> `'Step 3 of 5'`; `'Step 4 of 6'` -> `'Step 4 of 5'`.
5. `tests/e2e-tier5-adversarial.test.mjs` (~:711-713): `assert.equal(res.stepCount, 6)` -> `5`; `'Step 4 of 6'` -> `'Step 4 of 5'` (stepBtns[3] is now "4. RAM", src still changes from the popup image).
Before editing, `grep -rn "of 6'\|Step . of 6\|6-step\|6-Step\|length, 6\|stepCount, 6" tests` to catch any other spot; update only demo-related ones.

### File count

1 (index) + 9 (vs) + 1 (pricing) + 10 (solutions figure, incl. roblox and mangadex metas) + 1 (investing) + 1 (ai-info) + 1 (server.js) + 1 (notes.md) + 1 (technical-seo-audit.mjs) + 5 (tests) = **31 files**.

## 3. Guardrails to honour (quoted) and do-not-change list

- TR-77: "Delete step 4 (index.html:340, :403) now. Keep step indices per TR-72/TR-78. SEO-home title and h1 unchanged."
- TR-68: "Delete step 4 'AI Search Slop Cleansed' on all 9 /vs pages now, before the gate. ... Reject moving #interactiveDemo above the explainers. demo_step_completed keeps its name and payload, with indices per TR-72."
- TR-72: "Keep the original step_index values (1,2,3,5,6); never reuse 4. Add demo_version='5step-2026-12' to the payload. Annotate the dashboards on ship day."
- TR-133: "rewording every AI-slop/scam filtering claim (:190, :208, :256) to what v1.4.1 ships (ad, tracker and cookie-banner blocking on these sites). Do not state or imply search filtering or scam warnings work. Keep slug 'filter-ai-slop-and-scams', index,follow, title and h1."
- TR-136: "H1 change rejected for now ... Keep h1, title, slug."
- TR-58: "rewrite the Roblox and MangaDex metas so they do not claim scam filtering or video-ad blocking. Slug changes for MangaDex and Roblox wait until after the gate and 28 days of GSC data; 301 only, never 410. The protected investing-tradingview page is untouched."
- TR-85: "Any retired arm that makes a false claim (features not in v1.4.1, wrong price) must be retired at once" -> no arm makes the AI-slop/scam claim; no bandit change in P0-7.
- TR-33: "Record the 'no AI-slop/scam filtering or fake-shop warnings in v1.4.1' correction in notes.md section 1 and the CRM changelog in the same commit."
- ROLES rule 3: no sitemap.xml / IndexNow changes; /ai-info stays noindex and out of sitemap.
- Analytics: event `demo_step_completed` name and keys (`step_index`, `step_title` on home, `step_name` on /vs) unchanged; only `demo_version` added. Funnel params untouched.
- Do not delete or rename `website/store-assets/slide-4-scam-shop-search.{png,webp}` (still used by pricing, investing, refund/faq og:image, T1-15).
- Do not edit: any h1/title/slug/canonical/robots; JSON-LD; `server.js` paywall arms or redirect maps; honest scope copy listed in section 1; the Test Lab Next Steps card; demo images (P1-32); "Verified" captions (P0-10); date scripts and other v1.4.0 tokens (P0-9).

Merge note for the coordinator: lane L5 (P0-9) edits the investing page lines :190 (v1.4.0 token) and :254 (drops "v1.4.0" from the alt). P0-7's text for those two lines already contains v1.4.1 / no version, so on conflict take P0-7's line. Lane L3 (P1-26) will rebuild /ai-info; it must keep the "Not in v1.4.1" row.

## 4. Tests to run

1. Leftover grep (must print nothing):
   `cd /home/claude/wt/L4 && grep -rnE "AI Search Slop|>4\. AI Slop<|filters AI spam|search cleaner|filtering AI slop|AI slop and sponsored|AI Slop &amp; Scam Shield|AI-generated financial slop|promoted AI-slop|sticky video &amp; AI spam|AI slop and sponsored malvertising clutter" website`
2. Demo structure check (node script, run from the worktree):
```
node -e '
const fs=require("fs");const files=["website/index.html",...fs.readdirSync("website/vs").filter(f=>f.endsWith(".html")).map(f=>"website/vs/"+f)];
let bad=0;for(const f of files){const t=fs.readFileSync(f,"utf8");
const btn=(t.match(/class="demo-step-btn/g)||[]).length;
const idx=[...t.matchAll(/stepIndex: (\d)/g)].map(m=>m[1]).join(",");
const ok=btn===5&&idx==="1,2,3,5,6"&&t.includes("5step-2026-12")&&!/of 6/.test(t)&&!/sm:grid-cols-6/.test(t)&&t.includes("demo_step_completed");
if(!ok){bad++;console.log("FAIL",f,btn,idx);}
const s=[...t.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(x=>x.includes("demo_step_completed"));
for(const js of s){try{new Function(js)}catch(e){bad++;console.log("SYNTAX",f,e.message)}}}
console.log(files.length+" files, bad="+bad);process.exit(bad?1:0);'
```
   Expect `10 files, bad=0`.
3. Solutions check: `grep -c "slide-4-scam-shop-search" website/solutions/*.html | grep -v ":0"` must list only the investing page (2 hits: source + img).
4. `node --check server.js && node --check scripts/technical-seo-audit.mjs` and `node --check` on each edited test file.
5. `node scripts/technical-seo-audit.mjs` (expect `[PASS]`, as at baseline).
6. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`.
7. `node scripts/schema-pricing-parity-audit.mjs`.
8. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20/Safari packaging failures that need Windows).
9. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template-wide demo + test updates; ~5 min). T1-11, T2-21, T4-01 must pass with the new 5-step values.
10. If a local Chrome is available: `node --test tests/e2e-tier4-browser.test.mjs` and `node --test tests/e2e-tier5-adversarial.test.mjs` (else record "not run: needs browser").
11. Copy check: `computeFkglFromHtml` is not needed for single lines; confirm no em-dash added: `git -C /home/claude/wt/L4 diff | grep "^+" | grep -c "—"` must be 0.

## 5. Owner steps (cannot be done here)

1. On ship day, annotate GA4 / CRM dashboards: `demo_step_completed` moves to 5 steps on / and 9 /vs pages; `step_index` 4 retired; new param `demo_version='5step-2026-12'`. Register `demo_version` as an event-scoped custom dimension in GA4 if reports should split by it (TR-72).
2. Add the TR-33 CRM changelog entry in the Railway CRM (same release as this commit): "v1.4.1 has no AI-slop/scam search filtering or fake-shop warnings; site claims removed (P0-7)".
3. Investing winner meta description / og / twitter still say "Hide sponsored clutter, AI slop, and malvertising redirects". TR-58 froze this page's meta; take a meta rewrite to the tribunal after the gate (~24 Dec) with a CTR baseline (suggested: "Hide sponsored clutter and malvertising redirects on Investing.com and TradingView charts. Blocks ads, trackers and cookie banners. It does not filter AI slop.").
4. After the gate + 28 days GSC: decide 301 for the Roblox and MangaDex slugs (TR-58).
5. Optional: regenerate `store-assets/slide-4-*` (its badge says v1.4.0 and the filename says "scam-shop") via `scripts/generate-store-assets.mjs`, then rename; not needed for honesty.

Status expectation: "done" for the site copy, with owner steps 1-2 as the remaining owner step (they are records, not claims).

## 6. Pages likely to change grade (conservative)

No letter grade should move. Each page loses one false-claim issue but keeps its other Fail items:
- `home` D -> D: still has other Cognitive Bias/proof issues and the mismatched demo images (P1-32). Resolved: "False feature claim on the homepage: demo step 4", "Delete the AI-slop demo step".
- `pricing` D -> D: resolved "False feature claim on the pricing page ('filters AI spam results', 'search cleaner')".
- 9 `/vs` pages: stay at current grades; resolved "AI Search Slop Cleansed demo step".
- 10 `/solutions` pages with the figure: stay (D/F); resolved "False feature claim: the slide-4 figure"; mangadex also "Cognitive Bias: alt text says 'filtering AI slop'"; roblox and mangadex also "TR-58 meta".
- `solutions__investing-tradingview-charts-filter-ai-slop-and-scams` F -> F: resolved "AI-slop filtering claimed on market pages without shipped code" (body); the meta still carries the term and many Fail items remain.
- `ai-info` D -> D: resolved the "Not in v1.4.1" fact only.
- `guides__how-to-stop-temu-shein-scam-popups-and-tracking` C -> C and `guides__how-to-block-sponsored-ads-on-google-search-2026` C -> C: cross-page contradiction resolved (privacyPricing / Mental Model items), page itself unchanged.
