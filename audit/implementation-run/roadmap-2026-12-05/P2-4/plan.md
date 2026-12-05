# P2-4 plan (refreshed for FINAL): Clean up structured data (FAQPage, SoftwareApplication, TechArticle dates)

Lane: `/home/claude/wt/FINAL` (branch `lane/FINAL`, HEAD `19698a6`, all lanes L1-L7 merged plus P1-4 ... P2-3). Worktree clean at planning time. Planner made no code edits (one accidental run of `scripts/build-glossary-hub.mjs --help` rewrote glossary files; reverted at once with `git checkout` + removal of the 20 untracked files; `git status` is empty again. See section 3: do NOT run that script).

This replaces the L5 plan. Changes vs the L5 version: the dates are recomputed on the merged history (28 of 32 pages now 2026-12-05, 4 stay 2026-11-26), the date assert accepts the strip-utm page that P0-29 already moved to 2026-12-05, and a site-wide checker (`check.mjs`) is added, including "every JSON-LD block parses".

## 1. Goal and the findings it closes

Make the JSON-LD on the target pages true and consistent with the visible page and with logged decisions.

| Group | Pages | Audit issue (technicalSeo) | Ruling |
|---|---|---|---|
| FAQ (held) | `faq` + 12 answer pages (`faq__14-day-refund-policy`, `faq__does-sweepr-deepblock-track-browsing-history`, `faq__does-sweepr-deepblock-work-on-firefox`, `faq__does-sweepr-deepblock-work-on-youtube`, `faq__how-229-url-tracker-stripping-works`, `faq__how-auto-reject-cookie-popups-works`, `faq__how-many-devices-one-license`, `faq__how-to-cancel-sweepr-deepblock`, `faq__is-safari-supported-yet`, `faq__is-sweepr-deepblock-free`, `faq__sweepr-deepblock-vs-ublock-origin-lite`, `faq__what-is-total-tab-and-ram-tamer`) | "FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide" (hub: "FAQPage JSON-LD with 12 questions contradicts the changelog removal...") | TR-23 |
| Solutions | the 20 TR-59 pages (2B) | "SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page..." and "AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows." | TR-59 |
| Guides | the 17 TR-36 guides (2C) | "TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates." | TR-36 |
| Setup | the 15 TR-51 setup pages (2C) | "TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026." and "Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing" | TR-51 |
| Pricing | `pricing` | "JSON-LD lists 4 offers but the monthly Offer has no ListPrice £4.99, unlike index.html" | TR-96 (schema part; the title part was done in P2-5) |
| Glossary | `glossary` | "DefinedTerm descriptions in JSON-LD should match the rewritten visible definitions after the plain-English pass." | TR-30: already satisfied, no edit (section 3) |

State on FINAL (checked): all 13 faq pages still carry `BreadcrumbList,FAQPage` (hub 6 questions, others 1); no FAQPage anywhere else on the site (1337x winner has none); all 20 TR-59 pages still have `url` = own page and no monthly description; 31 of 32 guide/setup pages have `dateModified` 2026-11-23 (strip-utm has 2026-12-05 from P0-29) and all 32 show `Last verified 4 Dec 2026 (v1.4.1 release tests)`; all 15 setup pages have the 4-offer AggregateOffer; /pricing monthly Offer has no priceSpecification. 133 JSON-LD blocks site-wide, all parse and are compact (`JSON.stringify(JSON.parse(x)) === x`), so parse-and-reserialise only touches intended keys.

## 2. Exact changes (66 files)

All edits are in the single compact `<script type="application/ld+json">` line of each file, plus the visible `#glueVerifiedText` span on the 32 guide/setup pages. Nothing else.

**Implementation: run the prepared script, then the checker** (the script asserts every precondition and throws on any surprise):
```
cp /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P2-4/apply.mjs /tmp/p24-apply.mjs
cp /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P2-4/check.mjs /tmp/p24-check.mjs
node /tmp/p24-apply.mjs /home/claude/wt/FINAL     # expect: P2-4: 66 files written
node /tmp/p24-check.mjs /home/claude/wt/FINAL     # expect: P2-4 check: PASS (...)
```
Do not copy either script into the repo. Planner dry run on a throwaway worktree of 19698a6: `66 files written`, check PASS, `66 files changed, 97 insertions(+), 97 deletions(-)` (66 JSON-LD lines + 31 card lines; strip-utm's JSON-LD is rewritten byte-identical because its date is already right, so only its card line shows in the diff).

### 2A. TR-23: remove FAQPage (13 files)
`website/faq/index.html` and the 12 `website/faq/<slug>.html` above. Current: `{"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList",...},{"@type":"FAQPage","mainEntity":[...]}]}`. New: the FAQPage node removed from `@graph`, BreadcrumbList unchanged. Visible Q&A HTML untouched (checker compares visible text to HEAD).
"Keep FAQ JSON-LD equal to visible text": after this, no FAQPage or Question node remains anywhere on the site, so there is nothing that can drift. The checker still enforces it generically: any `Question` node on any page must have its name and answer in that page's visible text, and no Question/FAQPage may exist under `faq/`. (The merge review ac8d251 had made all 13 LD answers equal to visible text; removing them per TR-23 does not change any visible answer.)

### 2B. TR-59: 20 /solutions pages
`website/solutions/{lyrics-and-chords-tabs-block-video-ads, manga-comic-readers-block-video-ads, mangadex-web-reader-block-video-ads, nexus-mods-community-stop-malvertising-popunders, online-chess-gaming-block-video-ads, quora-digest-answers-stop-malvertising-popunders, roblox-web-community-filter-ai-slop-and-scams, rumble-video-streams-block-video-ads, smart-tv-web-browsers-block-video-ads, soundcloud-audio-player-block-video-ads, student-study-hubs-block-video-ads, substack-newsletter-blogs-auto-reject-cookie-popups, tech-gadget-review-blogs-auto-reject-cookie-popups, threads-web-feed-stop-malvertising-popunders, tiktok-web-reels-reduce-browser-ram-usage, tradingview-charts-web-reduce-browser-ram-usage, tumblr-blog-feeds-block-video-ads, uk-news-websites-auto-reject-cookie-popups, webtoon-manhwa-readers-block-video-ads, x-twitter-feed-ads-block-video-ads}.html`
- `SoftwareApplication.url`: `"https://sweeprdeepblock.com/solutions/<slug>"` -> `"https://sweeprdeepblock.com/"`.
- Offer `{"@type":"Offer","name":"Monthly Plan (1st Month Intro)","price":"1.99",...}`: insert `"description":"First month £1.99, then £4.99/month"` right after `name`. AggregateOffer and the other 3 offers unchanged; `?plan=monthly` URL unchanged.

### 2C. TR-36 / TR-51: real dateModified + matching visible card (17 guides + 15 setup)
- `TechArticle.dateModified` `"2026-11-23"` -> date from the table below.
- Card, current: `<span id="glueVerifiedText" class="font-bold text-emerald-900">Last verified 4 Dec 2026 (v1.4.1 release tests)</span>` -> `<span id="glueVerifiedText" class="font-bold text-emerald-900">Last updated 5 Dec 2026</span>` (or `Last updated 26 Nov 2026`). Keep id and classes (T1-11 needs the id; its "Last verified" regex runs only on `/`, untouched). The `v1.4.1 Live` pill and the sentence under the card stay.
- Setup pages only (TR-51): the whole 4-offer AggregateOffer becomes one Offer, TR-51 wording verbatim:
  `{"@type":"Offer","name":"Monthly Plan (1st Month Intro)","price":"1.99","priceCurrency":"GBP","description":"First month, then £4.99/month","availability":"https://schema.org/InStock","priceValidUntil":"2027-12-31","validFrom":"2026-01-01","url":"https://sweeprdeepblock.com/order?plan=monthly"}`

#### Date rule (stated)
dateModified = the author date of the **last commit that changed what the article tells the reader**, measured on the merged branch (`git log --no-merges 471d209..HEAD -- <file>`, then origin history from the blobless clone `/tmp/sdb-hist` before 471d209). Measured region: from `<h1` to the closing CTA (`nextStepHeading` section) / related block / `</main>`, scripts and the card removed, version strings normalised. Evidence: `date-evidence-final.json` (script `date-evidence-final.py`); pre-run history: `date-evidence.json`.
- **Counts as content:** a changed fact, claim, scope statement, warning, instruction or step in the body (hero lead, answer box, steps, tables, FAQ answers).
- **Mechanical, excluded:** `?v=` cache-buster bumps; srcset/picture/WebP/AVIF (P2-3); class/layout only (P2-1 68ch, P2-2 pills, P1-22 a11y, P1-14 mobile CSS); brand-casing and feature-rename sweeps (P1-18: "SWEEPR Deepblock" -> "Sweepr DeepBlock", "Auto-Hibernate Idle Tabs" -> "Tab & RAM Tamer"); version-string sweeps (4 Dec `7ec2cfe` v1.4.0 -> v1.4.1); CTA labels (P1-9, 4 Dec `e6ad94e`); moving the status card (P1-10); closing CTA / Next Steps / related blocks (P1-11, P1-15, P0-8 relabels); the card text itself; removing a link to an unrecorded video (P0-11); GA4/consent script edits (P0-6); punctuation-only em-dash fixes (3 Dec `bcb8f4e`).
- Merge commits: checked that HEAD's body text on the 4 unchanged guides equals 471d209 apart from P1-18 renames, the moved card pill and the replaced closing CTA, so no merge resolution introduced content.

| Page | Last content commit (why) | dateModified / card |
|---|---|---|
| guides/how-to-automatically-reject-cookie-banners-uk | P0-12 `dbcd1c4` (Safari no longer claimed live) | 2026-12-05 / 5 Dec 2026 |
| guides/how-to-block-reddit-sponsored-promoted-posts-in-feed | P0-28 `8988446` (mechanism claims replaced with Element Zapper steps); P1-34 Mac shortcut | 2026-12-05 |
| guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter | P0-27 `909d4a7`, P0-28 `8988446` (scope rewritten) | 2026-12-05 |
| guides/how-to-block-tab-freeze-crypto-miner-scripts | P1-34 `384b0e2` (Mac shortcut added to 5 instructions) | 2026-12-05 |
| guides/how-to-block-twitch-midroll-commercials-without-black-screen | P1-34 `384b0e2` (Mac shortcuts) | 2026-12-05 |
| guides/how-to-block-youtube-ads-chrome-manifest-v3-2026 | P1-34 `384b0e2` (install-first step added) | 2026-12-05 |
| guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock | P1-34 `384b0e2` (Mac shortcut added to one instruction; judgement call, alternative 2026-11-26) | 2026-12-05 |
| guides/how-to-fix-high-ram-usage-on-vivaldi-browser | P1-34 `384b0e2` (Mac shortcuts) | 2026-12-05 |
| guides/how-to-reduce-browser-ram-speed-up-slow-tabs | P0-26 `2b05393` (false form protection removed), P1-34 | 2026-12-05 |
| guides/how-to-stop-facebook-meta-pixel-tracking | P0-27 `909d4a7`, P1-34 `384b0e2` (intro rewritten) | 2026-12-05 |
| guides/how-to-stop-fake-robot-captcha-verification-popups | P1-34 `384b0e2` (ClickFix warning) | 2026-12-05 |
| guides/how-to-stop-temu-shein-scam-popups-and-tracking | P0-28 `8988446` | 2026-12-05 |
| guides/strip-utm-fbclid-gclid-tracking-links | P0-29 `4587c99` (own-domain exemption disclosed; LD already 2026-12-05) | 2026-12-05 |
| guides/how-to-block-sponsored-ads-on-google-search-2026 | 26 Nov `e32bbed` (rule counts 283 -> 36,019, Safari/iOS lines); this run only P1-18 brand casing, P1-10, P1-11 | **2026-11-26 / 26 Nov 2026** |
| guides/how-to-block-sponsored-ads-on-yahoo-finance | same (this run: brand casing + feature rename only) | **2026-11-26** |
| guides/how-to-bypass-anti-adblock-inspect-element-blockers | same | **2026-11-26** |
| guides/how-to-stop-malvertising-popunders-and-redirects | same | **2026-11-26** |
| all 15 setup pages (arc, brave-browser-deepstealth, chromium-linux-ubuntu, floorp, google-chrome-manifest-v3, kiwi, librewolf, edge, firefox, opera-gx, orion, ungoogled-chromium, vivaldi, waterfox, zen) | P1-12 `f5db1ca` (hero claims and install steps rewritten, 388-538 tokens) on every page, plus P1-13 permission note and, per page, P0-26/P0-27/P0-28/P0-12/P0-17/P1-33 fixes | 2026-12-05 / 5 Dec 2026 |

Totals: 28 pages 2026-12-05, 4 pages 2026-11-26. The commit date of every content commit in this run is 2026-12-05 (author date), so "5 Dec" is the real git date. Why "Last updated", not "Last verified": TR-36 wants the card to show the real edit date; I have no record of a test run on 26 Nov or 5 Dec, and "verified 26 Nov (v1.4.1 release tests)" would be false. Reviewer note: the 4 pages dated 26 Nov still mention v1.4.1 in the body because of the 4 Dec version sweep; that sweep is excluded on purpose (TR-36: "No bulk bump to 4 Dec 2026 on pages whose body did not change"), and the "v1.4.1 Live" pill describes the product, not the page.

### 2D. TR-96: /pricing monthly ListPrice (1 file)
`website/pricing.html`, SoftwareApplication offer `"name":"Monthly Plan (£1.99 1st Month Intro)","price":"1.99","priceCurrency":"GBP",...`: insert right after `priceCurrency` (same shape as `website/index.html`):
`"priceSpecification":[{"@type":"UnitPriceSpecification","price":"1.99","priceCurrency":"GBP","priceType":"https://schema.org/SalePrice","unitText":"first month"},{"@type":"UnitPriceSpecification","price":"4.99","priceCurrency":"GBP","priceType":"https://schema.org/ListPrice","unitText":"month"}]`
AggregateOffer type, lowPrice 1.99, highPrice 89.99, offerCount 4 and the 4 offers stay (F6.1 / F6.B1 assert them).

**Total 66 files:** 13 faq + 20 solutions + 17 guides + 15 setup + 1 pricing. Glossary 0.

## 3. Guardrails (quoted) and what NOT to change
- TR-23: "Remove the FAQPage node from all 13 held FAQ pages; keep BreadcrumbList and the visible Q&A text. Do not apply this sweep to the 1337x winner (needs its own ruling)."
- TR-59: "Apply only to these 20 pages; protected winners (1337x, fandom, geeksforgeeks, investing-tradingview) excluded and ruled on separately. SoftwareApplication.url -> https://sweeprdeepblock.com/; Offer description 'First month £1.99, then £4.99/month'." The other 16 non-winner solutions pages (anilist, anime-streaming, automotive, bilibili, bing-copilot, coinmarketcap, crunchyroll, curseforge, dailymotion, dex, espn, f1, fextralife, github-copilot, imdb, linkedin) are not in TR-59: leave them.
- TR-36: "Set each TechArticle dateModified to that page's last substantive content commit (git log), and change the visible 'Last verified' card to the same date. No bulk bump to 4 Dec 2026 on pages whose body did not change." The action's `fix` says "git log -1 for that file"; on this branch that returns 5 Dec for every page (the P2-1/P2-3 sweeps touched all of them), which is the bulk bump TR-36 forbids. TR-36 wins.
- TR-51: "Set each page's TechArticle dateModified to the real last-edit date (git). Replace the AggregateOffer with one Offer: price 1.99 GBP, description 'First month, then £4.99/month' ... Never add ratings or reviews ... Exclude thorium and brave-macos-apple-silicon."
- TR-30: "Ship only together with an approved visible-copy change. Keep DefinedTerm names and @ids unchanged; each description must match the visible definition text exactly." P2-10 (L6) was that copy change and already synced the schema: all 16 DefinedTerm descriptions equal their visible "Definition:" text exactly (checked). No edit. Do NOT run `scripts/build-glossary-hub.mjs`: it is stale and regenerates the hub with an old title ("... | SWEEPR"), old og:image and different markup, plus 20 entry pages.
- TR-96: schema only here; title already handled by P2-5. Do not touch the /pricing `<title>`, h1, slug, canonical.
- Protected winners untouched: 1337x, fandom, geeksforgeeks, investing-tradingview (its own dateModified 2026-12-03 and card stay), thorium, brave-macos-apple-silicon.
- Not changed (not ruled): datePublished 2026-11-22; guides' SoftwareApplication url/AggregateOffer; setup `SoftwareApplication.url`; solutions TechArticle dates; the cards on `guides/index.html`, `setup/index.html`, `/`, `/download`, `/pricing`, `/vs/total-adblock`, crunchyroll (no TechArticle mismatch ruled there); `sitemap.xml` lastmod (rule 3); noindex on /faq/*.
- Copy: only the card text "Last updated 5 Dec 2026" / "Last updated 26 Nov 2026" (plain, no em-dash).
- No `git stash` (ROLES hard rule). If a baseline is needed, use `git -C /home/claude/wt/FINAL worktree add --detach /tmp/base-P2-4 HEAD` and remove it after.

## 4. Tests
1. `node /tmp/p24-apply.mjs /home/claude/wt/FINAL` -> `P2-4: 66 files written`; `git -C /home/claude/wt/FINAL diff --shortstat` -> `66 files changed, 97 insertions(+), 97 deletions(-)`.
2. `node /tmp/p24-check.mjs /home/claude/wt/FINAL` -> PASS. It checks: **every JSON-LD block on every website/**/*.html page parses** (133 blocks); no FAQPage/Question under faq/ and any Question elsewhere equals visible text; BreadcrumbList kept and visible text identical to HEAD on all 13 faq pages; 20 solutions url + description + AggregateOffer shape; 32 guide/setup pages `dateModified` == card date == table date, setup single Offer, no rating/review; pricing ListPrice 4.99 and AggregateOffer shape; glossary DefinedTerm == visible; exactly the 66 planned files changed, none of the protected winners/glossary/sitemap; every diff line is a JSON-LD line or the card line.
3. `grep -c FAQPage website/faq/*.html` -> all 0; `grep -c BreadcrumbList website/faq/*.html` -> all 1.
4. `node scripts/schema-pricing-parity-audit.mjs` -> 0 errors (baseline on FINAL: 0 errors, 1 warning "£89.97" on /pricing).
5. `node scripts/technical-seo-audit.mjs` -> PASS.
6. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict` -> Healthy: true.
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs tests/fact-sheet.test.mjs` -> 52 pass / 1 fail (E20, Windows-only).
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (66 template pages; T1-11 checks the card id on a guide and a setup page). Known environmental/pre-existing failures per MERGE-LOG: T1-28, T2-32, T3-18, T4-09 (:4173 dashboard), T2-20 (/order inline link). Anything else is new.
Planner dry run (throwaway worktree of 19698a6): 1, 2, 4, 5, 6, 7 all as expected. Afterwards discard test side effects: `git -C /home/claude/wt/FINAL checkout -- data/ && rm -rf /home/claude/wt/FINAL/extension/_metadata`.

## 5. Owner steps
- After deploy, paste into Google's Rich Results Test (no production/Google calls from here): `/faq/14-day-refund-policy` (Breadcrumb only), `/solutions/lyrics-and-chords-tabs-block-video-ads`, `/setup/google-chrome-manifest-v3`, `/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026`, `/guides/how-to-block-sponsored-ads-on-google-search-2026`, `/pricing`. Expect no errors.
- TR-96 also asks to record GSC impressions and CTR for /pricing for 14 days from deploy (shared with P2-5).
- Optional, not ruled: real first-publish datePublished (files existed in Oct, schema says 22 Nov); whether guides/setup `SoftwareApplication.url` should also point at the homepage; whether the 1337x winner and the other 16 solutions pages get the TR-59 treatment (needs its own ruling).
- Housekeeping: `scripts/build-glossary-hub.mjs` is out of step with the committed glossary hub; running it would undo P2-5/P1-18 edits there.

Expected status: **partial** (code fully done; Rich Results Test is an owner step), or done if the reviewer treats the RRT as post-deploy validation.

## 6. Pages likely to change grade (conservative)
None. One structured-data fix does not move a letter under the strict rubric; each page keeps its other copy/UX/proof issues. Record as `resolved` with `to` = current grade:
- 13 faq pages: the FAQPage-on-held-page issue (hub: the 12-question FAQPage issue).
- 20 TR-59 solutions pages: the `#software` url issue and the AggregateOffer £4.99 issue.
- 17 guides: the dateModified vs "Last verified" mismatch.
- 15 setup pages: the dateModified mismatch and the 4-offer AggregateOffer issue.
- pricing: the missing monthly ListPrice.
- glossary: the DefinedTerm sync issue is already resolved by P2-10 (record as resolved, grade unchanged) if the report still lists it open.
