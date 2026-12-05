# Sweepr DeepBlock (`sweeprdeepblock.com`) — Operator Execution Checklist (`P0`–`P4` Gated, External & Manual Actions)

**Owner:** Benjamin Cook (UK Sole Trader, `support@sweeprdeepblock.com`)  
**Property:** `https://sweeprdeepblock.com` (`sc-domain:sweeprdeepblock.com`)  
**Repository:** `c:\Users\Benjamin\Downloads\adblocker`  

> **Purpose:** Every codebase, config, template, script, and staged-route deliverable for `P0`–`P4` is code-ready in the repo. This checklist tracks every **(c) external, manual, paid-spend, multi-week-gated, or human-recording item** that cannot be executed locally without live production deploy, third-party account logins, or Googlebot crawl wait windows.

---

## Gate 0: Deploy & Clear `P0-3` Prune-Before-Launch Gate (Hard Blocker — Weeks 1–3)

Do **NOT** submit `/ai-info`, `/deals`, `/reddit`, `/releases`, `/videos/*`, or Wave 1 `/faq/*` to `website/sitemap.xml` or IndexNow until every checkbox in Gate 0 passes in live production:

- [x] **DONE (`2026-12-03` M4 Iter 4) — Deploy `M1 + M2 + M3 + M4` to Production (`P0-1`..`P4`):**
  - Pushed `main` cleanly (`6bf5064f2c29b55d687df56fd47d0e009764e174`; prior M4 deploys `038d266a` / `96497718`) and verified Railway production deployment `18999fe5-7f31-4f45-aae3-76ec62aea346` (`SUCCESS`; prior M4 deploys `93296643`, `f79178da`).
  - Configured Cloudflare Free-plan `http_request_cache_settings` Ruleset `ed12275c3c81408fb1ec77c6cc23f84a` (`version: "4"`) + purged zone cache after Railway `SUCCESS` and confirmed live endpoints (`https://sweeprdeepblock.com/` and `/download`):
    - `cf-cache-status: HIT`, `Vary: Accept-Encoding`, and verified warm TTFB `0.025s–0.056s` (`< 0.15s`), with `120/120` `/download?*` (`install=1`, `direct=1`, `store=`, `platform=`, trailing-slash `/download/?*`) returning `cf-cache-status: DYNAMIC` (`302` or `private, no-store`) and `Accept: text/markdown` on `/ai-info` & `/benchmarks` returning `cf-cache-status: DYNAMIC` + `private, no-store` (`0` HTML cache poisoning) (`P0-2`, `P3-5`).
    - `0` Meta (`fbq`), Reddit (`rdt`), Bing UET (`uetq`), or OpenAI (`oaiq`) pixels or cross-site `utm_source=deepblock` links (`P0-1`).
    - `HTTP 410 Gone` verified live on `/site/forbes-com`, `/sweepr-vpn-concepts`, `/llms.txt`, etc. (`P0-3`).
    - `HTTP 301` on `/test-lab -> /tools/test-lab` and the 3 Fandom/SoundCloud consolidations (`P0-3`, `P1-6`).
    - `index, follow` verified live on `/solutions/1337x-torrent-indexer-block-video-ads` (`P0-3`).
- [x] **DONE (`2026-12-03T13:36Z`) — Delete Legacy Sitemaps in Google Search Console (`P0-3`):**
  - Via GSC API (`sc-domain:sweeprdeepblock.com`): `DELETE` `sitemap-sites.xml` (`204`), `DELETE` `sitemap-consolidations.xml` (`204`), and `PUT` `sitemap.xml` (`204`, `98` URLs live).
  - Verified `GET .../sitemaps` (`200 OK`) lists **ONLY** `https://sweeprdeepblock.com/sitemap.xml` (`0` legacy sitemaps).
- [x] **DONE (`2026-12-03T13:39Z`) — Fire IndexNow Deletion Pings (`P0-3`):**
  - Extracted the `1,645` `410`-only deleted routes (excluding `66` `301` consolidation routes and `0` held routes) and ran `node scripts/indexnow-410-ping.mjs`: 4 batches (`500`, `500`, `500`, `145` URLs) — all **`HTTP 200`**.
- [x] **DONE (`2026-12-04` M5 Iter 2) — Cross-Platform `v1.4.1` Parity Sync (Builds, Feeds, Web, Tests):**
  - Rebuilt `website/SWEEPRDeepblockSetup.exe` (`656896` B, `FileVersion 1.4.1.0`, SHA-256 `9AD9CB175B5C2EF7588EBAEB654A07074C9EB30CF88C7044473B489D83F4AA00`), `website/SWEEPRDeepblock.apk` (`29217` B, `versionCode=27`, `versionName=1.4.1`, SHA-256 `971E5E261DA301092A9A589DE69784B6FE8563FFA924BF95705E92CFECA48C11`), and `website/sweepr-deepblock-extension.zip` (`597905` B, SHA-256 `2C5AA7D29A8A01CA18F8D14D2A8F31FC2F1AFF2092CB7AC562A0681B88AE7AF1`), plus Safari `1.4.1` (`CURRENT_PROJECT_VERSION = 141`), Chocolatey, `winget-manifests/.../1.4.1/`, `pad.xml`, `geo-benchmark-feed.json`, `127` website HTML files (`0` `stale_schema_version` warnings; R3 winners `1337x`/`thorium` preserved), and test pins (`57/57` unit, `88/88` `e2e-seo-master`).
- [ ] **Verify Googlebot `410` Recrawl & Indexation Recovery (`P0-3` — Gary Illyes `1–3w` window):**
  - Wait for the 7-day post-Core-Update stabilization baseline (`Nov 25–Dec 1` vs `Nov 3–9`) and monitor GSC Crawl Stats + Page Indexing.
  - Confirm Googlebot has recrawled `410` responses on `/site/*` and purged stubs, and Site-Wide Indexation Ratio recovers to **`>= 85%`** (`>= 90%` target) before proceeding to Gate 1.
- [ ] **Extension Store Uploads (`P0-4`):**
  - Upload packaged `v1.4.1` artifacts (`dist/`) to **Chrome Web Store (CWS)**, **Microsoft Edge Add-ons**, **Mozilla Firefox AMO**, and **Opera Add-ons** (confirming 120-char unified SVO description and `identity` permission parity).
  - Monitor **Apple App Store** review for Safari (`macOS` & `iOS`); keep Safari marked *"in App Store review"* until live approval ships.
- [ ] **GSC Disavow Clearance & Microsoft Clarity ID (`P1-6`):**
  - Open Google Search Console **Disavow Links** tool -> verify `0` Manual Actions -> remove/clear the `2026-11-20` 3-domain disavow file.
  - Set `CLARITY_PROJECT_ID` in Railway production environment variables so `server.js` injects masked Clarity heatmaps on non-checkout routes (`order.html`, `login.html`, `ios-app.html` remain excluded).
- [x] **DONE (`2026-12-03T13:46Z`) — Log Deploy to Railway CRM SEO Changelog (`R4`):**
  - Verified clean `scripts/gsc-ga4-cloud-sync.mjs` `['date','query','page']` sync (`HTTP 200`, `4` rows, `0` inflation; auto-entry ID `257`).
  - Logged M1–M4 structured entries to `POST https://sweepr-crm-production.up.railway.app/api/crm/seo/changelog?project=deepblock` (**IDs `258`, `259`, `260`, `261`**, `200 OK`) initially with `038d266a` / `93296643`, superseded by final M4 Iter 4 commit `6bf5064f2c29b55d687df56fd47d0e009764e174`, Railway deploy `18999fe5-7f31-4f45-aae3-76ec62aea346` (`SUCCESS`), CF Ruleset `ed12275c3c81408fb1ec77c6cc23f84a` (`version: "4"`), and Gary Illyes checkpoints (`discovery_20h: 2026-12-04`, `deindex_3w: 2026-12-24`, `outcome_60d: 2027-02-01`).

---

## Gate 1: Post-Purge `P1-5b` & `P2` Growth Releases (Only After Gate 0 Clears)

- [ ] **Unlock Staged Strategic Routes & Wave 1 `/faq/*` (`P1-5b`, `P2-4`):**
  - Once Gate 0 clears (`>= 85%` indexation & verified `410` recrawl), add `/ai-info`, `/deals`, `/reddit`, `/releases`, `/videos` + 5 Watch Pages, and `/faq` + the 10 Wave 1 `/faq/*` pages left after the `P2-13` decision below to `website/sitemap.xml` and submit via IndexNow.
- [ ] **Decide the 2 duplicate FAQ pages at the gate review (`P2-13`, tribunal `TR-19`):**
  - Default: keep `/faq/14-day-refund-policy` and `/faq/sweepr-deepblock-vs-ublock-origin-lite` out of the gate sitemap and IndexNow, and 301 them to `/refund` and `/vs/ublock-origin-lite`. Never 410.
  - Keep a page only if GSC or People Also Ask data at the gate shows a real query that neither `/refund` nor `/vs/ublock-origin-lite` answers. Write the query and its numbers in `notes.md` if you keep one.
  - To apply the default: `git apply --3way audit/implementation-run/gate-P2-13-faq-duplicates.patch`, then run `node scripts/faq-next-steps.mjs --check` and `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`.
  - If the patch does not apply cleanly, make the same 5 edits by hand: (1) add `['/faq/14-day-refund-policy', '/refund']` and `['/faq/sweepr-deepblock-vs-ublock-origin-lite', '/vs/ublock-origin-lite']` to `EXPLICIT_CONSOLIDATION_REDIRECTS` in `server.js`; (2) remove both paths from `KEPT_HTML_ROUTES` in `server.js`; (3) delete both pages from `website/faq/`; (4) delete their 2 entries from `CONFIG` in `scripts/faq-next-steps.mjs`; (5) remove their 2 cards and any of their questions left in the `FAQPage` JSON-LD from `website/faq/index.html`.
  - Check after deploy: both old URLs return `301` with the right `Location`, and `/refund` and `/vs/ublock-origin-lite` return `200`.
- [ ] **Record 5+ Human Walkthrough Videos & Launch YouTube Playlist (`P2-2`):**
  - Recorded personally by **Benjamin Cook** (real Chromium/Firefox screen capture + real human voice; **zero AI avatars, zero AI voices, zero fake review ratings**):
    1. `block-youtube-ads-chrome-mv3`: 45–90s demo on Chrome MV3 YouTube pre-roll/anti-adblock (`https://sweeprdeepblock.com/videos/block-youtube-ads-chrome-mv3`).
    2. `auto-reject-cookie-banners`: 45–90s demo showing 160-CMP Reject All + scroll restoration (`https://sweeprdeepblock.com/videos/auto-reject-cookie-banners`).
    3. `total-adblock-cancel-comparison`: 45–90s comparison of flat `£29.99/yr` + 1-click `/login` cancel vs renewal shock (`https://sweeprdeepblock.com/videos/total-adblock-cancel-comparison`).
    4. `test-lab-8-of-8-walkthrough`: 45–90s live pass of all 8 checks on `/tools/test-lab` (`https://sweeprdeepblock.com/videos/test-lab-8-of-8-walkthrough`).
    5. `tab-ram-tamer-demo`: 45–90s Shift+Esc Task Manager `41,924K` footprint & 10-min `tabs.discard` demo (`https://sweeprdeepblock.com/videos/tab-ram-tamer-demo`).
  - Upload to YouTube, create the featured **`Sweepr DeepBlock Reviews`** playlist, paste each verbatim transcript into the YouTube video description, and update `embedUrl` / `contentUrl` in `website/videos/*.html` `VideoObject` JSON-LD.
- [ ] **Post-CNI `thorium` `<title>` CTR Test (`P2-4`):**
  - **Only after** `/setup/thorium-chromium-browser` moves from `Crawled - currently not indexed` (`CNI`) back to `Indexed` in GSC:
  - Test `<title>` -> `Thorium Adblock Setup: MV2 vs MV3 Guide [Just Updated]` (59 chars) and `<meta description>` from `m4_roadmap_patches_copy.md` §3.6. Keep slug, `<h1>`, and core copy intact; re-check CTR after 48h and 14–28d.
- [ ] **Resolve 9-URL `automatically reject cookies` Cannibalization Split (`P2-4`):**
  - Run the 30-Minute GSC Test on the 8 remaining `/solutions/*-auto-reject-cookie-popups` URLs splitting `automatically reject cookies` against `/guides/how-to-automatically-reject-cookie-banners-uk`.
  - Add `301` redirects in `server.js` `PILLAR_CONSOLIDATION_TARGETS` for zero-impression duplicates to `/guides/how-to-automatically-reject-cookie-banners-uk`.

---

## Gate 2: `P3` Off-Page Authority, DataForSEO, Outreach & Verification (Months 1–2)

- [ ] **`P3-1` Keyword-Gap & CRM `DataForSEO` Enrichment:**
  - Populate `55/55` Railway CRM `seo_keywords` with live `DataForSEO` search volume, keyword difficulty (KD), and SERP snapshots.
  - Audit Google Images Filter Chips and competitor BM25 contextual terms across top BOFU queries (`/pricing`, `/download`, `/vs/total-adblock`, `/vs/ublock-origin-lite`).
  - Review the `18` stop-word / `-2026` slugs: strip stale `-2026` tokens only with `301` redirects where genuine external links or ranking value exist (never touch protected winners `1337x`, `thorium`, `brave-macos-apple-silicon`, `fandom`, `geeksforgeeks`, `investing-tradingview`).
- [ ] **`P3-2` White-Hat Link-Gap Outreach, Broken-Link & GitHub Awesome-Lists:**
  - Filter the `41` 4/4 Link-Gap domains (`66` 3+ rival targets in CRM `seo_dfs_link_gap`, including `eff.org`, `itechfaqs.com`, `ycombinator.com`, `pcastuces.com`, `activatesecurity.com`, `tecnobits.com`, `derealestreviews.com`, `github.com`, `pchelpforum.net`, `keywordseverywhere.com`, `worldmetrics.org`, `wifitalents.com`, `hide.me`) by **referring-page organic traffic** (`UNVERIFIED — MANUAL CHECK REQUIRED`).
  - Send manual 60–90 word cold outreach emails (templates in `.agents/directory-submission-kit.md`) pitching `/tools/test-lab` and `/benchmarks` (`api/benchmarks.csv`, `api/benchmarks.json`).
  - Run broken-link replacement pitches on dead adblock-tester links and submit factual PRs to curated GitHub `awesome-privacy` / `awesome-adblock` repositories.
  - Pitch the `"SEO for Good"` free school/non-profit privacy browser guide (`.agents/seo-for-good-community-guide-draft.md`). **Strict white-hat editorial outreach only — zero paid placements, private link networks, or automated link exchanges.**
- [ ] **`P3-3` Entity Claims, Profiles, GSC Platform Properties & Review Audits:**
  - Claim **ChatGPT Business Hub** using the exact 120-char SVO sentence (`Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs.`).
  - Claim and complete profiles on **G2**, **Capterra**, **AlternativeTo**, **SaaSHub**, **Product Hunt**, and **SourceForge** (using `.agents/directory-submission-kit.md`).
  - Update **Trustpilot** profile from `"SWEEPR Global Limited"` to `Benjamin Cook (Sweepr DeepBlock)`.
  - Add **GSC Platform Properties** (Chrome Web Store, Edge Add-ons, Firefox AMO) and sync bidirectional `sameAs` URLs in `website/index.html` JSON-LD once each profile URL is live.
  - Schedule quarterly store review audits and post factual, keyword-relevant replies from `Benjamin Cook` (and add 1 real verified CWS/Trustpilot quote to `website/order.html`).
- [ ] **`P3-4` `/releases` 3-Tier PR & Embargoed Journalist Dataset:**
  - Publish `/releases` PR announcement post-Gate 0 and offer the embargoed `/tools/test-lab` + `/benchmarks` MV3 dataset (`.agents/seo-for-good-community-guide-draft.md`) to privacy and tech journalists.
- [ ] **`P3-5` Field & AI Citation Verification Sweep:**
  - Verify 28-day **CrUX** (Chrome User Experience Report) field metrics for core routes.
  - Verify **Bing Webmaster Tools** AI Performance & IndexNow health.
  - Test **Google Rich Results API** / Rich Results Test across `SoftwareApplication`, `Dataset`, `VideoObject`, and `BreadcrumbList` schemas.
  - Run multi-region anonymous checks on ChatGPT Search, Claude, and Perplexity confirming clean citations from `/ai-info` and `/benchmarks` (`Accept: text/markdown`).

---

## Gate 3: `P4` Geo Scale, Lean Signal Tests, Google Doc & 60–90d Pareto Audits (Months 2–3+)

- [ ] **`P4-1` Post-`P3` Geo Cornerstones (`>= 90%` Indexation) & Wave 2 BOFU / Safari Launch:**
  - Only once site-wide GSC indexation reaches `>= 90%` and Gate 0–2 settle: remove `noindex` from `website/en-au/index.html`, `website/en-ca/index.html`, `website/en-ie/index.html`, `website/en-nz/index.html`, add to `website/sitemap.xml`, and ping IndexNow.
  - Launch Wave 2 BOFU specs (`.agents/wave2-bofu-and-geo-specs.md`): `ublock settings` (`/guides/ublock-origin-settings-guide`) and `manifest v3 based ublock origin lite` (`/vs/manifest-v3-based-ublock-origin-lite`), plus `/setup/safari-macos-ios-ipad` **only after** Apple App Store approval ships.
- [ ] **`P4-2` Lean 80/20 Paid & `$1/day` YouTube Signal Tests:**
  - Run small, **strictly pixel-free** Google Ads exact-match tests (server-side / GA4 conversion verification only; zero Meta/Reddit/UET/OpenAI retargeting pixels) and **`$1/day` YouTube** view/CTR tests on top BOFU comparisons (`/vs/total-adblock`, `/vs/ublock-origin-lite`) before building full 10-page topic clusters.
- [ ] **`P4-3` Public Google Doc `/mobilebasic` Benchmark Tables & `3:1` Reverse-Silo Audits:**
  - Publish a read-only public Google Doc (sharing the `/mobilebasic` HTML view URL) containing clean MV3 adblock benchmark tables linking back to `https://sweeprdeepblock.com/benchmarks` and `/tools/test-lab`.
  - Audit `A <-> B <-> C -> Target` **`3:1` reverse-silo** internal links across every kept cluster (`/vs/*`, `/setup/*`, `/guides/*`, `/faq/*`) so informational pages funnel equity cleanly to BOFU `/pricing`, `/download`, `/vs/*`, and `/tools/*`.
- [ ] **`P4-4` Quarterly `Screaming Frog` 500-URL Pareto Crawl, HAR, 3D Link-Graph & 1-Hour GSC Refreshes:**
  - Run a 500-URL **Screaming Frog** Pareto 20% crawl to inspect orphan pages, crawl depth (`<= 3`), status codes, and canonical chains.
  - Capture **HAR waterfalls** and **3D internal link-graph** visualizations for top landing pages.
  - Monitor **1-Hour GSC Refreshes** immediately after title/copy updates on key BOFU pages.
  - Close 60–90 day experiments in Railway CRM SEO Changelog (`POST /api/crm/seo/changelog?project=deepblock`) targeting **`>= 1,365 / 1,400` (`97.5%`, `A+`)**.
