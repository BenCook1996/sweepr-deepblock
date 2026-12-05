# P0-27 plan: Correct page-level factual errors (version, counts, legal references)

LANE worktree: `/home/claude/wt/L5` (all paths below are relative to it). Edit HTML by exact string replacement. Line numbers are as of HEAD `2b05393`; locate by the quoted text.

## 1. Goal and audit findings closed

Fix wrong facts that the audit flagged page by page. All are small, local edits.

| Page slug | Issue label(s) closed |
|---|---|
| solutions__fandom-game-wikis-reduce-browser-ram-usage | "Version parity v1.4.0 -> v1.4.1" (CX9, TR-125/TR-127) |
| solutions__geeksforgeeks-dev-portals-block-video-ads | "Version parity ..." (v1.4.1 part only; FAQ rewrite deferred by TR-128/TR-131) (CX9, TR-129) |
| solutions__1337x-torrent-indexer-block-video-ads | v1.4.0 tokens from the TR-120/TR-123 closed list (CX9) |
| setup__brave-macos-apple-silicon, setup__thorium-chromium-browser, solutions__investing-tradingview-charts-filter-ai-slop-and-scams | CX9 v1.4.0: **already v1.4.1 at HEAD** (0 `1.4.0` tokens, meta + body). No edit. Record as resolved. |
| pricing | AT8 / privacyPricing "'100 live daily updates' contradicts the fact '100 OTA dynamic rules'" / action "Fix '100 live daily updates'" |
| terms | privacyPricing "'391 ABP cosmetic/video filters' is not in the canonical facts" (TR-145). Safari part already done in another lane by P0-12 (dbcd1c4); re-apply the identical text here so the merge is clean. |
| fr | privacyPricing "Legal claim is mis-cited: Article 82 belongs to the loi Informatique et Libertés, not 'la CNIL'" / action "Correct the Article 82 legal reference" (fr-AT5, fr-AT6) |
| glossary | actions "Fix the SSAI contradiction" (gloss-AT5), "Stop implying fingerprint protection" (gloss-AT4, gloss-AT7, WebGL :309), "Fix 'Plans From £29.99/yr'" (gloss-AT11) |
| guides__how-to-stop-facebook-meta-pixel-tracking | "Fix 18 vs 229 parameter count" (meta-AT3) |
| guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter | "Fix 14 vs 229 parameter count" (x-AT3) |
| solutions | technicalSeo "Count in h1/meta is wrong (38 vs 40)"; uxLaw "'8 Solutions' pill at :334 over 10 cards" (TR-57) |
| faq__sweepr-deepblock-vs-ublock-origin-lite | action "Correct competitor and cadence facts" (AT1-AT4); privacyPricing "'100 live daily rule fixes' overstates update cadence" |
| setup__floorp-browser-firefox-fork | action "Fix the contradictory Floorp version rule" (floorp-AT1, AT2; contentIssue "Floorp 12+ / ESR 128+ mixes Floorp release numbers with Firefox ESR numbers") |

Facts checked in code for this plan:
- `extension/rules/tracker_params.json` rule id 6: `removeParams` length **229**, includes fbclid, igshid, twclid, utm_source, utm_medium, utm_campaign.
- `extension/background.js:2225` `filterDeltaSync` alarm `periodInMinutes: 720` (12 h); dynamic rules 80000-80999, capped at 500 accepted, canonical "100 OTA dynamic rules".
- `extension/manifest.json:79` `strict_min_version: "128.0"` (Firefox/Gecko).
- Solutions hub card counts per section (hrefs to /solutions/*): 7, 10, 13, **10** (pill says 8); total 40.
- Screenshots `screenshots/chrome-task-manager-ram-real.png`, `screenshots/deepblock-popup-real.png` show no version number and have no capture record, so we cannot say they show v1.4.1 (see 2.1 note).

## 2. Exact changes

### 2.1 Version tokens (template-wide search pattern `1\.4\.0` within 3 files)

Search pattern: the literal `v1.4.0` in these 3 files only. Do NOT touch `website/releases.html` (version history, held route) or any script/test file.

Rule for this action (guardrail-compatible, hard rule 1): where the token describes the product, replace `v1.4.0` -> `v1.4.1`. Where the token labels an **undated image capture** (img alt, figcaption, captures h2), delete the token and its trailing space instead (`v1.4.0 ` -> ``), because we cannot claim the capture shows v1.4.1. Both are token-only edits; no other words change. After the edit, `grep -c "1\.4\.0"` must be 0 on all three files.

**A. `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html` (18 tokens)**
Swap `v1.4.0` -> `v1.4.1` (13 tokens):
- :15 meta description, :25 og:description, :30 twitter:description, :36 JSON-LD description: `...and fix it with v1.4.0 DNR blocking, Alt+Shift+Z, and Indie Wiki Buddy.` -> `...and fix it with v1.4.1 DNR blocking, ...` (4)
- :167 `>v1.4.0 • Fandom Bloat` -> `>v1.4.1 • Fandom Bloat`
- :175 `SWEEPR Deepblock v1.4.0 blocks those third-party` -> `SWEEPR Deepblock v1.4.1 blocks ...`
- :180 `Fandom Memory Bloat &amp; v1.4.0 Fixes</h2>` -> `... v1.4.1 Fixes</h2>`
- :181 `>v1.4.0 Architecture</span>` -> `>v1.4.1 Architecture</span>`
- :184 `and what v1.4.0 stops:</p>` -> `and what v1.4.1 stops:</p>`
- :197 `How v1.4.0 Handles It</th>` -> `How v1.4.1 Handles It</th>`
- :221 `Install SWEEPR Deepblock v1.4.0:</strong> Add v1.4.0 from` -> `Install SWEEPR Deepblock v1.4.1:</strong> Add v1.4.1 from` (2)
- :290 `>SWEEPR Deepblock v1.4.0</span>` -> `>SWEEPR Deepblock v1.4.1</span>`
Delete token (5 tokens, undated captures):
- :246 `Verified v1.4.0 Product &amp; Network Captures` -> `Verified Product &amp; Network Captures`
- :253 alt `showing Sweepr DeepBlock v1.4.0 running at 41,924K memory` -> `showing Sweepr DeepBlock running at 41,924K memory`
- :274 alt `alt="Sweepr DeepBlock v1.4.0 extension popup showing live` -> `alt="Sweepr DeepBlock extension popup showing live`
- :276 figcaption `Sweepr DeepBlock v1.4.0 extension popup displaying` -> `Sweepr DeepBlock extension popup displaying`
- :281 alt `alt="Sweepr DeepBlock v1.4.0 before and after overview` -> `alt="Sweepr DeepBlock before and after overview`

**B. `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html` (11 tokens remain; audit counted 12)**
Swap (7): :167 `>v1.4.0 • GeeksforGeeks` ; :175 `SWEEPR Deepblock v1.4.0 blocks GeeksforGeeks'` ; :181 `>v1.4.0 Architecture</span>` ; :197 `>v1.4.0 Solution</th>` ; :221 `Install SWEEPR Deepblock v1.4.0:</strong> Add v1.4.0 from` (2) ; :283 `>SWEEPR Deepblock v1.4.0</span>` -> all `v1.4.1`.
Delete token (4, undated captures/store art):
- :253 alt `alt="Sweepr DeepBlock v1.4.0 blocking pre-roll` -> `alt="Sweepr DeepBlock blocking pre-roll`
- :267 alt `alt="Sweepr DeepBlock v1.4.0 extension popup showing live` -> `alt="Sweepr DeepBlock extension popup showing live`
- :269 figcaption `Sweepr DeepBlock v1.4.0 extension popup displaying` -> `Sweepr DeepBlock extension popup displaying`
- :274 alt `alt="Sweepr DeepBlock v1.4.0 before and after overview` -> `alt="Sweepr DeepBlock before and after overview`

**C. `website/solutions/1337x-torrent-indexer-block-video-ads.html` (4 tokens, all swap to v1.4.1)**
- :81 `SWEEPR Deepblock v1.4.0 • 2026 Verified Guide` -> `SWEEPR Deepblock v1.4.1 • 2026 Verified Guide`
- :91 `<strong>SWEEPR Deepblock v1.4.0</strong> combines` -> `<strong>SWEEPR Deepblock v1.4.1</strong> combines`
- :96 `<li><strong>With SWEEPR Deepblock v1.4.0:</strong> 0 Video Ads` -> `...v1.4.1:</strong> 0 Video Ads` (rest of line unchanged)
- :109 `<th style="padding:12px 14px;color:#10b981;">SWEEPR Deepblock v1.4.0</th>` -> `...v1.4.1</th>`
Merge note: lane L1 commit d163eda (P0-17) deletes the :96 `<li>` entirely. If both land, keep the deletion.

### 2.2 `website/pricing.html` (1 edit, AT8, action wording)
:499 `Pro adds 100 live daily updates, cookie pop-up clicking,` -> `Pro adds 100 rules updated over the air each day, cookie pop-up clicking,`
Do NOT touch :367 (`100 live updates` + `8 out of 8`, owned by P0-8 / P0-31) or any price, plan link or event.

### 2.3 `website/terms.html` (2 edits)
- :207 delete ` + 391 ABP cosmetic/video filters` so it reads `(36,019 static MV3 rules + 100 OTA dynamic rules)`. Nothing else in that bullet (TR-145).
- :196 replace the parenthetical
  `(for Google Chrome, Microsoft Edge, Mozilla Firefox Desktop &amp; Firefox for Android, Apple Safari on macOS &amp; iOS, Brave, and Opera across Windows, macOS, Linux, iOS, and Android)`
  with exactly (byte-identical to P0-12 commit dbcd1c4, so the lane merge is clean):
  `(for Chrome, Edge, Brave and Opera on desktop, and Firefox on desktop and Android; Safari is waiting for App Store approval and will be covered when it goes live)`
- Do not change "Last Updated: November 2026" (:187), title/meta casing (TR-146 is its own action), or any other clause.

### 2.4 `website/fr/index.html` (3 edits) + generator mirror
- :157 hero lede: replace the whole sentence pair
  `Les éditeurs français s’appuient massivement sur les bandeaux Didomi et Quantcast ainsi que sur des enchères publicitaires multipartenaires. SWEEPR Deepblock v1.4.1 automatise le refus conforme à l’Article 82 de la CNIL, applique 36,019 règles statiques C++ et protège jusqu’à 5 appareils.`
  with fr-AT5 final (number with narrow no-break space):
  `Sweepr DeepBlock refuse les cookies à votre place : « Continuer sans accepter » sur Didomi, « Tout refuser » sur Quantcast, puis il débloque la page. Il bloque la pub avec 36&#8239;019 règles intégrées. Une licence couvre 5 appareils.`
- :168 h2 `Conformité CNIL Article 82 &amp; Maîtrise de l’écosystème Didomi / Quantcast` -> fr-AT6 final `Comment Sweepr DeepBlock refuse les cookies Didomi et Quantcast`
- :172 first sentence only:
  `Les recommandations de la <strong>CNIL (Article 82)</strong> exigent une option « Continuer sans accepter » équivalente à l’acceptation.`
  -> `Selon la <strong>CNIL</strong>, qui contrôle l’article 82 de la loi Informatique et Libertés, refuser les cookies doit être aussi simple que les accepter.`
  Keep the second sentence (`Sans automatisation du refus réel, ...`) unchanged.
- Generator mirror `scripts/build-localized-eu-hubs.mjs` (overwrites fr/index.html when run via `npm run seo:build-eu`), French hub object (~:494-502):
  - `lead:` -> `` `Sweepr DeepBlock refuse les cookies à votre place : « Continuer sans accepter » sur Didomi, « Tout refuser » sur Quantcast, puis il débloque la page. Il bloque la pub avec ${String(STATIC_RULES).replace(/\B(?=(\d{3})+(?!\d))/g, '&#8239;')} règles intégrées. Une licence couvre ${PRODUCT_FACTS.devicesIncluded} appareils.` ``
  - `regulatoryTitle:` -> `'Comment Sweepr DeepBlock refuse les cookies Didomi et Quantcast'`
  - `regulatoryLead:` -> `'Selon la <strong>CNIL</strong>, qui contrôle l’article 82 de la loi Informatique et Libertés, refuser les cookies doit être aussi simple que les accepter. Sans automatisation du refus réel, les scripts publicitaires continuent de charger et les fenêtres modales figent le défilement.'`
  - Do NOT run the generator (it rewrites de/es/fr wholesale). Only `node --check` it.
- Not changed: h1, title, meta, hreflang set, canonicals, the badge, CTA hrefs and prices (TR-43/44/45; P1-27 owns translation and number formatting elsewhere on the page).

### 2.5 `website/glossary/index.html` (5 edits) + generator mirror
Keep each `<strong class="text-gray-900">How SWEEPR Deepblock v1.4.1 Handles It:</strong> ` label; replace only the text after it.
- :231 canvas (gloss-AT4 final): `Your graphics card draws text a little differently from other machines, so the result can follow you, even in Incognito. Sweepr DeepBlock's 12,000 EasyPrivacy rules block known third-party tracking scripts, including some that run this check. It does not change what your canvas returns, so a site's own script can still read it.`
- :270 SSAI (gloss-AT5 final): `When YouTube sends its ads as a separate list, Sweepr DeepBlock deletes that list before the player starts. When ads are stitched into the video itself, as on Twitch, it can't. The Twitch guide lists what works there.`
  (Optional and preferred: wrap "The Twitch guide" in `<a href="/guides/how-to-block-twitch-midroll-commercials-without-black-screen" class="text-emerald-700 font-semibold underline">The Twitch guide</a>` — the file exists in website/guides/.)
- :296 AudioContext (gloss-AT7 final): `Your device does the maths a little differently from other devices, so the result can help identify you. Sweepr DeepBlock's 12,000 EasyPrivacy rules block known third-party scripts that do this. It does not disguise the result.`
- :309 WebGL (new, same pattern as AT4/AT7): `Your graphics card reports its name, and with your screen size that can help pick out your browser. Sweepr DeepBlock's 12,000 EasyPrivacy rules block known third-party scripts that collect this. It does not hide what your graphics card reports.`
- :429 pricing card label `Plans From &pound;29.99/yr, 14-Day Refund` -> gloss-AT11 final `&pound;1.99 first month, then &pound;4.99 a month or &pound;29.99 a year. 14-day refund.` (critic final preferred over the action's shorter "Plans from £1.99 for the first month", which the critic rejected as bait without the renewal price). href `/pricing` unchanged.
- Generator mirror `scripts/build-glossary-hub.mjs`: replace the `mechanism:` strings at ~:73 (canvas), ~:133 (SSAI), ~:157 (AudioContext), ~:169 (WebGL) with the same four texts (plain text, no link, use template literal or single quotes; escape the apostrophes appropriately). Do not run it.
- Not changed: definitions, DefinedTerm JSON-LD (TR-30: descriptions mirror definitions, which are unchanged), meta, h1.

### 2.6 Guides: 229 parameter count (2 files)
- `website/guides/how-to-stop-facebook-meta-pixel-tracking.html` ~:194: keep the `<strong>...</strong>` label; replace the text after `</strong> ` up to `</li>`:
  `Rule <code>#6</code> in <code>tracker_params.json</code> automatically strips <code>fbclid</code>, <code>igshid</code>, and 18 other parameters on navigation so visited sites cannot tie your session back to a Facebook or Instagram ad click.`
  -> `One rule strips 229 tracking tags from links, including <code>fbclid</code> and <code>igshid</code>. The site you land on can't match your visit to the ad you clicked.` (meta-AT3 final)
- `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html` ~:194: keep the label; replace
  `Rule <code>#6</code> in <code>tracker_params.json</code> removes <code>twclid</code>, <code>utm_source</code>, <code>utm_medium</code>, <code>utm_campaign</code>, <code>utm_term</code>, <code>utm_content</code>, and 14 other click IDs on navigation.`
  -> `One rule strips 229 tracking tags from links, including <code>twclid</code>, <code>utm_source</code> and <code>utm_campaign</code>.` (x-AT3 final)
- Not changed: h1/title/meta, :182 answer box (P0-28 owns X), status card (P1-10), the own-domain exemption disclosure (P0-29).

### 2.7 `website/solutions/index.html` (TR-57)
- :168 h1 `Platform &amp; Streaming Ad-Block Solutions (38 Verified Platform Solutions)` -> `Ad-block guides for sites and streaming platforms`
- :15, :25, :30 meta/og/twitter description and :36 JSON-LD CollectionPage `description`: delete `38 verified ` only -> `Explore SWEEPR Deepblock v1.4.1 platform solutions covering video streaming, game wikis, social feeds, crypto screeners, and UK/EU cookie banners.`
- :36 JSON-LD CollectionPage `"name":"Platform & Streaming Ad-Block Solutions (38 Verified Platform Solutions)"` -> `"name":"Ad-block guides for sites and streaming platforms"` (match the h1; keep `@type: CollectionPage`, url, everything else).
- :169 intro: `Select any of the 38 verified platforms below to inspect` -> `Select any platform below to inspect` (rest of the sentence unchanged; the intro rewrite belongs to P2-12).
- :334 pill `>8 Solutions</span>` -> `>10 Solutions</span>` (10 cards in that section, verified).
- Not changed: `<title>`, slug, canonical, og:title. `scripts/build-category-hubs.mjs` preserves existing hubs unless `--force`, so no generator edit is needed.

### 2.8 `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html` (held route; content edit only, noindex/sitemap untouched)
- :137 lede -> AT1 final: `Pick uBlock Origin Lite for a free, open-source ad and tracker blocker. Pick Sweepr DeepBlock if you also want cookie pop-ups rejected, idle tabs put to sleep and rule fixes without a store update.`
- :142 -> AT2 final: `uBlock Origin Lite, by Raymond Hill, is free and open source. Its filter lists change only when a new version ships through the store.`
- :143 -> AT3 final: `Sweepr DeepBlock costs £29.99 a year, or £1.99 for the first month then £4.99 a month, after a free 7-day trial. For that you get up to 100 extra rules, fetched every 12 hours, Reject All clicks on 160 cookie pop-up tools with the scroll lock removed, and Tab &amp; RAM Tamer.`
- :144-148 delete the `<h3 ...>Key Facts at a Glance</h3>` and its `<ul>...</ul>` (AT4 + AT6 finals: bullet 3 is false framing and bare "Sweepr"; bullet 2 says uBOL is Chrome-only).
- :52 FAQPage `acceptedAnswer.text`: set to the three new paragraphs joined by single spaces (AT1 + AT2 + AT3 finals, JSON-escaped, `&amp;` written as `&`). Keep the FAQPage node (its removal is P2-4/TR-23) and BreadcrumbList.
- `website/faq/index.html` :163 hub card text (same false sentence) -> AT1 final.
- Not changed: h1, title, meta description, h2 "Full Answer and Verified Details" (AT5 is P2 work), the gate/301 decision (TR-19).

### 2.9 `website/setup/floorp-browser-firefox-fork.html` (one rule: Firefox 128 or newer)
- :189 `<li><strong>Floorp 12+ / ESR 128+ required:</strong> Legacy Floorp 11 builds (based on Firefox ESR 128) will reject signed extensions requiring Gecko 128.0+. Check <code>about:support</code> and update Floorp before installing from AMO.</li>`
  -> `<li><strong>Firefox 128 or newer required:</strong> You need Floorp built on Firefox 128 or newer. Check <code>about:support</code>. If it shows an older Firefox version, update Floorp first.</li>` (floorp-AT1 final)
- :209 `<td ...>Floorp 11 (ESR 128)</td>` -> `<td ...>Floorp on Firefox 127 or older</td>` (floorp-AT2 final); same row third cell `Must update to Floorp 12+ / Gecko 128.0+ for v1.4.1 AMO install` -> `Update Floorp to a Firefox 128 or newer build before you install v1.4.1 from AMO`
- :210 first cell `Floorp 12+ (Gecko 128.0+) + SWEEPR v1.4.1` -> `Floorp on Firefox 128 or newer, with Sweepr DeepBlock v1.4.1`
- :222 `confirm <em>Application Basics &rarr; Version</em> is on a <strong>Gecko 128.0+</strong> release (Floorp 12+ / ESR 128+).` -> `confirm Floorp is built on <strong>Firefox 128 or newer</strong> (Gecko 128.0+).`
- :242 `Gecko 128.0 or newer (Floorp 12+ / ESR 128 builds), matching extension/manifest.json strict_min_version 128.0.` -> `Floorp built on Firefox 128 or newer (Gecko 128.0+), matching extension/manifest.json strict_min_version 128.0.`
- Check the page JSON-LD for a FAQ answer mirroring :242 (none found at HEAD; if present, mirror it).
- After edit: `grep -nE "Floorp 1[12]|ESR" website/setup/floorp-browser-firefox-fork.html` returns nothing.

## 3. Guardrails to honour (quoted) and do-not-change list

- TR-108/TR-112 (brave), TR-117 (thorium): "Token-only swap of 'v1.4.0' to 'v1.4.1' ... title, h1, slug, canonical unchanged." Already satisfied at HEAD; do not touch these pages.
- TR-125 (fandom): "Token-only swap of all 18 'v1.4.0' strings and the meta description token to 'v1.4.1'. No other edits under this ruling." TR-129 (gfg): "Token-only swap of the 12 'v1.4.0' strings; nothing else." TR-120 (1337x closed list includes v1.4.1; "Keep '1337x ads' keyword count ... slug, <title>, h1, canonical").
  Deviation, deliberate: 9 tokens that caption undated screenshots are deleted, not swapped, so no image is claimed to show v1.4.1 (hard rule 1: never fabricate proof). Still token-only; still 0 `v1.4.0`.
- TR-145 (terms): "Remove '391 ABP cosmetic/video filters' figure" (Approve).
- TR-57 (solutions hub): "Hub: remove the number from h1 and meta ('Ad-block guides for sites and streaming platforms'), keeping 'Ad-Block', the slug and CollectionPage schema."
- TR-30 (glossary): DefinedTerm descriptions unchanged because definitions are unchanged.
- Protected winners (brave-macos, thorium, fandom, geeksforgeeks, investing-tradingview, 1337x): slug, `<title>`, `<h1>`, canonical untouched.
- Held routes: the FAQ page and faq/index.html get content edits only; do not change robots/noindex, sitemap.xml or IndexNow.
- Keep every `href`, `?plan=`, `?install=`, analytics attribute and event name.
- House style for new copy: no em-dashes, UK English, "Sweepr DeepBlock" in new sentences (existing "SWEEPR Deepblock" strings outside the edited tokens are left alone: casing is other actions' scope and TR-112 forbids recasing on winners).
- Do NOT run `scripts/build-localized-eu-hubs.mjs`, `scripts/build-glossary-hub.mjs`, or `scripts/build-category-hubs.mjs --force`.
- Out of scope (other actions): pricing :367; 1337x C++/62%/8/8/JSON-LD operatingSystem; investing AI-slop copy; glossary plain-English pass (P2-10); fr translation (P1-27); terms plain English (P1-31); faq Key-facts h2 rename; `website/benchmarks.html:323` mentions of 391 (not a target; note for owner).

## 4. Tests

1. `node --check scripts/build-localized-eu-hubs.mjs && node --check scripts/build-glossary-hub.mjs`
2. Targeted greps (all must print 0 / nothing):
   - `grep -c "1\.4\.0" website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html website/solutions/geeksforgeeks-dev-portals-block-video-ads.html website/solutions/1337x-torrent-indexer-block-video-ads.html website/setup/brave-macos-apple-silicon.html website/setup/thorium-chromium-browser.html website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html`
   - `grep -n "391" website/terms.html`; `grep -n "Safari on macOS" website/terms.html`
   - `grep -n "live daily" website/pricing.html website/faq/sweepr-deepblock-vs-ublock-origin-lite.html`
   - `grep -n "Article 82 de la CNIL\|CNIL (Article 82)\|Conformité CNIL" website/fr/index.html scripts/build-localized-eu-hubs.mjs` (the fr consolidated-page lead at ~:563 of the generator mentions "Article 82" in another context; report but do not edit)
   - `grep -n "without tripping\|Plans From\|Slight differences in GPU\|Because CPU floating\|Combined with screen resolution" website/glossary/index.html scripts/build-glossary-hub.mjs`
   - `grep -n "18 other parameters\|14 other click IDs" website/guides/*.html`
   - `grep -n "38" website/solutions/index.html` (expect no "38 verified"/"(38"); confirm h1 text
   - `grep -n "Chrome ad blocking\|Key Facts at a Glance" website/faq/sweepr-deepblock-vs-ublock-origin-lite.html website/faq/index.html`
   - `grep -nE "Floorp 1[12]|ESR" website/setup/floorp-browser-firefox-fork.html`
3. JSON-LD still parses on changed pages: small node script that extracts every `<script type="application/ld+json">` from fandom, solutions/index, faq/sweepr-deepblock-vs-ublock-origin-lite and `JSON.parse`s it.
4. Protected-winner check: for the 3 edited winners, `<title>`, `<h1>`, canonical identical to `git show HEAD:<file>` (diff only on the listed lines: `git diff -U0 --stat` and eyeball).
5. `node scripts/technical-seo-audit.mjs` (expect 0 stale schema, no new failures vs HEAD).
6. `node scripts/schema-pricing-parity-audit.mjs`
7. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
8. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore Windows-only suites).
9. FKGL spot check (optional): `computeFkglFromHtml` from `tests/e2e-seo-master/lib/master-harness.mjs` on glossary and the two guides should not rise vs HEAD.
After tests: `git checkout -- data/ && rm -rf extension/_metadata` before handing over (reviewer commits).

## 5. Owner steps

- None blocking. Advisory: glance at the terms.html browser-list and licence bullet (legal doc), same as P0-12's owner note.
- Lane merge: expect overlaps with L1 d163eda (1337x :96 deleted by P0-17: keep the deletion) and P0-28 8988446 (fandom :222 adjacent to our :221 edit: keep both). terms :196 is byte-identical to dbcd1c4.
- Not in this action: `website/benchmarks.html:323` "391" figure, if the owner wants it gone too.

## 6. Likely grade changes (conservative)

None expected to change letter grade; list as resolved with `to` = current grade.
- solutions__fandom (D), solutions__geeksforgeeks (D), solutions__1337x (F): version parity resolved; many other issues remain.
- setup__brave-macos-apple-silicon (F), setup__thorium-chromium-browser (D), solutions__investing-tradingview (F): CX9 version item already resolved at HEAD; record "v1.4.0 to v1.4.1" as resolved, grade unchanged.
- pricing (D): "'100 live daily updates' contradicts the fact '100 OTA dynamic rules'"; gate/£1.99/Most Popular issues keep D.
- terms (D): 391 figure resolved; FKGL 18.7 keeps D.
- fr (D): Article 82 mis-citation resolved; untranslated chrome and CTA issues keep D.
- glossary (D): SSAI contradiction, fingerprint implication, "Plans From £29.99/yr" resolved; FKGL/plain-English pass remains. Strongest candidate for D -> C, but only if the reviewer judges the remaining issues are C-level; default keep D.
- guides meta-pixel (C), X/Twitter (C): count fixed; stay C.
- solutions hub (D): count errors fixed; hero/filter issues keep D.
- faq vs uBOL (D): competitor and cadence facts fixed; thin held page stays D.
- setup__floorp (D): version rule fixed; FKGL and template issues keep D.
