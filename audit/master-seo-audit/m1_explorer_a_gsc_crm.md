# Milestone 1 — Explorer A Report: GSC & CRM Intelligence (`sweeprdeepblock.com`)

**Audit Date:** 2026-12-01 (UTC)  
**Target Property:** `sc-domain:sweeprdeepblock.com` (`https://sweeprdeepblock.com`, added to GSC `2026-10-20`)  
**Repository (Read-Only):** `c:\Users\Benjamin\Downloads\adblocker`  
**Core Verdict:** **Site-Wide Indexation ALARM (`34.18%` GSC overall; `55.56%` on the pruned `99`-URL sitemap)** — `sweeprdeepblock.com` has **0 Manual Actions** and **0 Security Issues**, **0 `google.com/goto` fake-click spikes**, and **0 branded search impressions**, while **35 of 99** canonical sitemap URLs (including `/pricing`, `/download`, `/test-lab`, `/vs/total-adblock`, `/vs/ublock-origin-lite`, `/vs/adblock-plus`, `/de`, `/fr`) sit in **`Crawled - currently not indexed`** alongside **575 total CNI** and **240 Discovered - currently not indexed** URLs. Critically, **3 critical data-integrity/process defects** were uncovered: (1) Railway CRM `/gsc/insights` inflates GSC impressions by **12x–32x** via duplicate daily stamping of 28-day rollups, (2) a GSC Disavow file (`3` domains) was uploaded on `2026-11-20` with **no Manual Action**, and (3) `106` of `170` impression-earning GSC pages (including #2-ranking `/solutions/1337x-torrent-indexer-block-video-ads`) were `noindex`/301-pruned while `/site` still receives `35` GSC internal links (`353` HTML files).

---

## Discovery Inventory (Reachable vs. Unreachable Data Sources)

| Data Source | Location / Endpoint | Status | Notes |
|---|---|---|---|
| **Live GSC Search Analytics API** | `https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Asweeprdeepblock.com/searchAnalytics/query` via `.gcp-service-account.json` (`sweepr-seo-bot@sweepr-514223.iam.gserviceaccount.com`) | **REACHABLE (LIVE)** | Pulled full history (`2026-10-19` to `2026-11-29`, 42 days): `date`, `date+device`, `query`, `page`, `query+page`, `date+query+page`, `searchAppearance`, `country`, `image`, `video`, `sitemaps`. |
| **Live GSC URL Inspection API** | `https://searchconsole.googleapis.com/v1/urlInspection/index:inspect` | **REACHABLE (LIVE)** | Inspected **100% (`99/99`)** of canonical `website/sitemap.xml` URLs + `12` sample `/site/*`, `/glossary/*`, `/stories/*`, and 301-consolidated URLs (`111` total). |
| **Live GSC Web UI** | `https://search.google.com/search-console/*?resource_id=sc-domain%3Asweeprdeepblock.com` (Chrome Tab 68) | **REACHABLE (LIVE)** | Verified **Manual Actions**, **Security Issues**, **Search -> Generative AI**, **Page Indexing**, **Video Indexing**, **Links (External & Internal)**, and **Settings / Associations**. |
| **Live GA4 Data API** | `https://analyticsdata.googleapis.com/v1beta/properties/559863555:runReport` | **REACHABLE (LIVE)** | Pulled 90-day `sessionSource` / `sessionMedium` acquisition & engagement metrics. |
| **Live Railway Production CRM** | `https://sweepr-crm-production.up.railway.app/api/crm/seo/*?project=deepblock` | **REACHABLE (LIVE)** | Pulled `/overview`, `/providers`, `/keywords`, `/gsc/insights`, `/audit`, `/backlinks`, `/competitors`, `/dfs/status`, `/cwv`, `/bots`, `/changelog` (`96` entries), `/changelog/summary`. |
| **Local CRM SQLite DBs** | `c:\Users\Benjamin\Downloads\sweepr_crm\data\sweepr-crm.db` (46 MB) & `c:\Users\Benjamin\Downloads\adblocker\data\sweepr-crm.db` (17.6 MB) | **REACHABLE (READ-ONLY)** | Note: local `sweepr_crm` DB has `0` `seo_gsc_rows`, `0` `seo_dfs_*` rows, `11` `deepblock` changelog rows (Railway CRM holds the live synced data). |
| **Repo Telemetry, Logs & Git** | `data/gsc-ga4-cloud-sync-report.json`, `data/gsc-consolidation-health.json`, `data/keyword-opportunity-matrix.json`, `data/serp-weakspot-cache.json`, `TECHNICAL_SEO_AUDIT_LOG.md`, `git log` | **REACHABLE (READ-ONLY)** | Full commit history, build configs (`scripts/lib/m1-decisions.mjs`, `server.js`), and 1,813 HTML files inspected. |
| **Live Paid DataForSEO / YouTube SERP Pulls** | `DATAFORSEO_LOGIN` (`$49.09` balance in CRM) | **NOT EXECUTED (Read-Only / Zero-Spend)** | Inspected all cached CRM DataForSEO tables (`7` SERP snapshots, `294` keyword gaps, `150` suggestions, `100` link-gap domains, `10` AI mentions). Unrun live SERP features, Google Images Filter Chips, BM25 word counts, and YouTube organic rank batch logged `UNVERIFIED — MANUAL CHECK REQUIRED`. |

---

## 1. GSC Manual Actions, Security Issues & Branded Search Ranking

1. **Manual Actions (Live GSC Web UI — `sc-domain:sweeprdeepblock.com`):** **`No issues detected`**.
2. **Security Issues (Live GSC Web UI — `sc-domain:sweeprdeepblock.com`):** **`No issues detected`**.
3. **Branded Ranking (`"Sweepr DeepBlock"` vs. `sweepr.com` / `sweeprapp.com`):**
   - **GSC Branded Search Demand:** **0 clicks, 0 impressions** for `"sweepr"`, `"deepblock"`, or `"sweepr deepblock"` across the entire 42-day GSC history (`2026-10-19` to `2026-11-29`). The only near-brand query recorded is `"snoopblocker"` (`1` imp on `/`, pos `58.0`, `2026-11-16`).
   - **Entity Collision (`search_web` verification):** Searching `"Sweepr" software OR "sweeprapp" OR "sweepr.com"` resolves to **3 distinct entities**: (a) `sweepr.com` (Plume-acquired enterprise telco AI customer care platform), (b) `sweeprapp.com` (iOS storage/photo compressor app), and (c) `SWEEPR Cleaner` (Microsoft Store). Searching `"Sweepr DeepBlock"` surfaces `trustpilot.com/review/sweeprdeepblock.com` (which still states *"built by SWEEPR Global Limited"*) and `sweeprdeepblock.com`.
   - **Live Top-20 Unpersonalized Organic Position for exact `"Sweepr DeepBlock"`:** **`UNVERIFIED — MANUAL CHECK REQUIRED`** (not included in CRM's 4 DataForSEO `serp_snapshots` keywords, and `search_web` grounding summaries do not expose deterministic #1 vs. #2 organic SERP rank).

---

## 2. Daily GSC Performance (90d), Fake-Click Filter, Mobile, Branded Split, CRM Archiving & 7-Day Wait Rule

### 2A. 90-Day Window & `google.com/goto` Fake-Click Spike Audit
- **Actual Available GSC Range:** `2026-10-19` to `2026-11-29` (**42 days**; GSC property added `2026-10-20`).
- **Totals (Search Type: Web):** **7 clicks**, **521 impressions**, **1.34% CTR**, **Avg Position 14.4**.
- **All Click-Bearing Days (Live GSC API `dimensions: ['date']`):**
  - `2026-10-24`: `1` click | `32` imp | `3.13%` CTR | pos `14.97`
  - `2026-10-26`: `1` click | `68` imp | `1.47%` CTR | pos `16.78`
  - `2026-10-27`: `1` click | `66` imp | `1.52%` CTR | pos `13.15`
  - `2026-10-28`: `1` click | `119` imp | `0.84%` CTR | pos `16.14`
  - `2026-10-29`: `1` click | `81` imp | `1.23%` CTR | pos `10.49`
  - `2026-10-30`: `1` click | `59` imp | `1.69%` CTR | pos `12.44`
  - `2026-11-07`: `1` click | `9` imp | `11.11%` CTR | pos `16.78`
- **Fake-Click Verdict:** **0 `google.com/goto` fake-click spikes detected.** Maximum daily clicks = `1`, and `6` of `7` clicks occurred during the Oct 24–30 impression ramp (`32–119` daily impressions). No 2x+ click spike on flat impressions exists.

### 2B. Mobile Trendlines & Post-Oct-30 Collapse
- **Device Breakdown (Live GSC API `dimensions: ['date', 'device']`):**
  - **DESKTOP:** `4` clicks (`57.1%`), `373` imp (`71.6%`), `1.07%` CTR, impression-weighted avg pos `15.78`
  - **MOBILE:** `3` clicks (`42.9%`), `141` imp (`27.1%`), `2.13%` CTR, impression-weighted avg pos `11.02`
  - **TABLET:** `0` clicks (`0%`), `7` imp (`1.3%`), `0%` CTR, impression-weighted avg pos `9.71`
- **Trendline Anomaly:** `92.5%` of all impressions (`482 / 521`) and `85.7%` of clicks (`6 / 7`) occurred in the initial Oct 19–30 launch window. Across **Nov 1–29 (29 days)**, impressions collapsed to **`39` total (`0–9/day`, `1` click)** as Google shifted 575 pages into `Crawled - currently not indexed`. Mobile holds stronger average ranking (`11.02` vs. `15.78`) and double Desktop CTR (`2.13%` vs. `1.07%`).

### 2C. Non-Branded vs. Branded Split
- **Branded (`sweepr` / `deepblock`):** `0` clicks, `0` impressions (`0.0%`).
- **Non-Branded:** `7` clicks, `521` impressions (`100.0%`). Note: GSC privacy-anonymization hides the exact query strings for the `7` clicks (`45` unmasked query rows sum to `0` clicks, `90` imp), while page-level attribution confirms clicks landed on `/setup/thorium-chromium-browser` (`4`), `/setup/brave-macos-apple-silicon` (`1`), `/solutions/fandom-game-wikis-reduce-browser-ram-usage` (`1`), and `/solutions/geeksforgeeks-dev-portals-block-video-ads` (`1`).

### 2D. CRM 16m+ GSC Archiving Audit (CRITICAL DEFECTS FOUND)
1. **12x–32x Impression Inflation Bug in Railway CRM (`/gsc/insights`):** `scripts/gsc-ga4-cloud-sync.mjs` pushes 28-day aggregated `(query, page)` rows tagged with `today`'s date (`2026-11-18` through `2026-11-29`) to `/api/crm/seo/gsc/cloud-sync`, and `store.upsertGscRows` keys on `(project_id, date, query, page)`. Consequently, Railway CRM `/gsc/insights` sums the same 28-day rollup 12–32 times:
   - `automatically reject cookies`: CRM reports **`160` impressions** vs. Live GSC **`5` impressions** (32x inflated).
   - `1337x ads`: CRM reports **`39` impressions** vs. Live GSC **`3` impressions** (13x inflated).
   - `how to block ads on funimation`: CRM reports **`42` impressions** vs. Live GSC **`5` impressions** (8.4x inflated).
2. **Broken Local Cloud-Sync Fallback (`scripts/gsc-ga4-cloud-sync.mjs:98-133`):** Unlike `scripts/lib/google-cloud-api.mjs:30` (which defaults to `.gcp-service-account.json`), `gsc-ga4-cloud-sync.mjs` ignores `.gcp-service-account.json`, causing `data/gsc-ga4-cloud-sync-report.json:4` (`2026-11-27`) to fall back to `"mode": "cached_telemetry_awaiting_service_account_secret"` and fail `http://localhost:8788` sync (`fetch failed`).
3. **Local CRM DB Empty:** `sweepr_crm/data/sweepr-crm.db` has **`0` rows** in `seo_gsc_rows`.
4. **16m+ Retention Window:** Property is only 42 days old (`2026-10-20`), so 16m+ archiving is not yet stressed, **but must be fixed** to ingest `dimensions: ['date', 'query', 'page']` before archiving.

### 2E. 7-Day Post-Core-Update Wait Rule & Keyword-Level Position
- **Post-Core Wait Window (`Nov 25–Dec 1`, data available `Nov 25–29`):** **`0` clicks, `4` impressions** (`0.8` imp/day: Nov 25 `1` imp @ pos `9.0`, Nov 27 `1` imp @ pos `1.0`, Nov 29 `2` imp @ pos `38.0`).
- **Pre-Core Baseline (`Nov 3–9`):** **`1` click, `25` impressions** (`3.6` imp/day).
- **YoY Baseline:** **Unavailable** (property launched `2026-10-20`).
- **Keyword-Level Avg Position:** Site-wide `14.4` is skewed by sparse impressions; keyword-level positions range from **`2.00`** (`1337x ads`), **`3.33`** (`adblock thorium`), and **`3.67`** (`thorium adblock`) down to **`73.20`** (`dexscreener ad`).

---

## 3. GSC Search -> Generative AI Impressions & Fan-Out Queries

- **GSC Search -> Generative AI (Live GSC Web UI, `2026-10-19`–`2026-11-29`):**
  - **Total Clicks:** `0` | **Total Impressions:** **`1`** | **Average CTR:** `0%`
  - **Only Page with AI Impression:** `/solutions/investing-tradingview-charts-filter-ai-slop-and-scams` (`0` clicks, `1` imp).
  - **Revenue Pages (`/`, `/pricing`, `/download`, `/vs/*`, `/test-lab`):** **`0` Generative AI impressions / `0` clicks**.
  - **GSC AI Controls Setting:** `Search generative AI` = `Include` (verified in GSC Settings).
- **Live GA4 90-Day AI Referrals (`properties/559863555`):**
  - `gemini.google.com / ai-assistant`: **`1` session** (`1` user, `1` engaged).
  - `chatgpt.com`: **`0` sessions** | `perplexity.ai`: **`0` sessions** | `claude.ai`: **`0` sessions**.
- **CRM DataForSEO AI Mentions (`seo_dfs_ai_mentions`):** `sweeprdeepblock.com` = **`0` mentions / `0` AI search volume** on both `google` and `chat_gpt` (vs. `adguard.com`: `3,082` Google mentions / `29` ChatGPT top_sources; `ublockorigin.com`: `188` Google mentions / `29` ChatGPT top_sources).
- **4–6+ Word Fan-Out Queries in GSC (`19 / 45` named queries = `42.2%`):**
  - 8 words: `how to get no ads on crunchyroll pc` (`6` imp, pos `27.5`)
  - 7 words: `how to block ads on manga sites` (`1` imp, pos `20.0`), `how to stop spam ads on twitter` (`4` imp, pos `27.5`), `why does fandom use so much memory` (`2` imp, pos `10.5`), `why does fandom use so much ram` (`1` imp, pos `6.0`)
  - 6 words: `chrome extension that stops linkedin ads` (`1` imp, pos `30.0`), `how to block ads on funimation` (`5` imp, pos `25.2`), `how to block ads on soundcloud` (`1` imp, pos `11.0`)
  - 5 words: `avast secure browser vs adguard` (`1` imp, pos `10.0`), `block ads on linkedin extension` (`2` imp, pos `19.5`)
  - 4 words (9 queries): `arc browser ad blocker` (`6.0`), `best adblocker for crunchyroll` (`25.2`), `blocking mid roll ads` (`17.0`), `kiwi browser ad blocker` (`9.5`), `kiwi browser adblock extension` (`8.0`), `linkedin ads blocker chrome` (`29.0`), `orion browser ad blocker` (`7.0`), `reddit promoted ad blocker` (`23.67`), `soundcloud ad blocker extension` (`45.0`).

---

## 4. CRM SEO Changelog Correlation, Unlogged Changes & Gary Illyes Timing Benchmarks

- **Changelog Volume:** Railway CRM `/changelog?project=deepblock&limit=200` holds **`96` entries** (`39` non-bot / agent entries, `57` daily bot entries); local `sweepr_crm` SQLite has `11` rows; `adblocker/data/sweepr-crm.db` has no `seo_changelog` table.
- **Correlation Against GSC Shifts & Gary Illyes Benchmarks:**

| Date | CRM Changelog / Git Event | Category / Scope | Elapsed as of 2026-12-01 | Gary Illyes Benchmark | Observed GSC Outcome & Status |
|---|---|---|---|---|---|
| `2026-11-13` | `301` consolidation of 1,291 sub-variants + `#deepblock-live-rule-proof` | `routing` / `content` | **18 days** | Canonical change **1–3w** (dup clusters up to **2w**); Known URL refresh **~1m** | **In-window / Mixed:** `575` CNI remains Failed on `11/27`; `301`s are live in `server.js` (`resolveConsolidationRedirect`), but impression velocity stayed flat (`0–2/day`). |
| `2026-11-16` | `89f92c99`: Collapsed 69 dup variants (`304` pillars), added `sitemap-consolidations.xml` (`1,335` 301 URLs) | `gsc_indexing` | **15 days** | Sitemap **~1d**; Canonical **1–3w** | **Bloat residue:** GSC Sitemaps still shows `sitemap-consolidations.xml` (`1,335` submitted, `0` indexed) & `sitemap-sites.xml` (`151` submitted, `0` indexed) alongside `240` `Discovered - currently not indexed`. |
| `2026-11-20` | `55214db6`/`c3091bde`: Static Tailwind, `/benchmarks`, 26 keywords; **GSC Disavow (`3` domains)**; Authority Builders ($439.99 / 3 links); Product Hunt | `technical_seo` / `distribution_backlinks` | **11 days** | Title/snippet **1–2d**; New URL discovery **~20h** | **Mixed + Policy Defect:** Product Hunt (`9` GA4 sessions) & Authority Builders `techbullion.com` (`15` GA4 sessions) live; `/benchmarks` still `URL is unknown to Google`; **Disavow uploaded WITHOUT Manual Action (policy violation)**. |
| `2026-11-22` | `5c86c688`: 4 category hubs (`/vs`, `/solutions`, `/setup`, `/guides`), 441-URL sitemap | `technical_seo` | **9 days** | New URL discovery **~20h** | `/vs`, `/solutions`, `/setup`, `/guides` hubs are all **`URL is unknown to Google`** in GSC Inspection as of `12/01`. |
| `2026-11-23` | `fe3e9913`: PostYourStartup + Trustpilot footer badges | `distribution_backlinks` | **8 days** | Known URL refresh **~1m** | `/` recrawled `2026-11-27` (`Submitted and indexed`). |
| `2026-11-24` | **UNLOGGED IN CRM (structural):** `e374e213` Holographic Pearl redesign + **94-URL CNI cut-list & 301s** | `routing` / `ui` | **7 days** | Canonical **1–3w**; Refresh **~1m** | Logged in `git log` only; CRM only has generic bot entries (`Cloud GSC Sync`, `Cloud CMO v1.3.2`). |
| `2026-11-26` | **UNLOGGED IN CRM (structural):** `e32bbed6` `v1.4.0` release (36k DNR, 7-day trial, Safari) | `technical_seo` | **5 days** | Refresh **~1m** | Logged in `git log` only; CRM has generic bot `v1.4.0` entries. |
| `2026-11-29` | **UNLOGGED IN CRM (structural):** `TECHNICAL_SEO_AUDIT_LOG.md` v1.4.0 audit across 1,813 HTML files — **pruned sitemap `441 -> 99` URLs**, `1,344` noindex permutations, `1,714` total noindex | `sitemap_pruning` | **2 days** | Sitemap **~1d**; Canonical/Deindex **1–3w** | `sitemap.xml` redownloaded by Google `2026-12-01T07:36:19Z` (`99` submitted); too early for `410`/CNI recovery. |

- **60–90 Day Experiment Outcomes:** **Insufficient history** — domain GSC property is only **42 days old** (`2026-10-20`), so no 60–90 day post-change cohorts exist yet.

---

## 5. CRM DataForSEO Datasets, SERP Checks, Backlink Intersections & YouTube

- **Account & Sync Status:** DataForSEO configured (`login: g7ic02ezofikvtsipw`, US `2840`), balance **`$49.094`**, last full sync `2026-11-20` (`$1.09574` spent across `cleaner`, `vpn`, `deepblock`).
- **Domain Authority & Competitive Benchmark (`seo_domain_metrics`):**
  - `sweeprdeepblock.com`: **`dfs_rank: 15`**, `backlinks: 42`, `dofollow: 39`, `referring_domains: 6` (`5` dofollow), `spam_score: 19`, `organic_keywords: 0`, `etv: 0`.
  - Rivals: `brave.com` (`DR 81`, `14,209` kw, `233,758` ETV), `ghostery.com` (`DR 72`, `7,969` kw, `136,372` ETV), `adguard.com` (`DR 69`, `7,739` kw, `36,947` ETV), `ublockorigin.com` (`DR 67`, `1,076` kw, `24,730` ETV).
- **CRM Tracked Keywords (`55` total = `26` commercial/comparison/tool + `29` `gsc-discovered`):**
  - **Defect:** `0 / 55` rows in `deepblock` `seo_keywords` have `search_volume`, `kd`, or `serp_position` populated.
- **Cached SERP Snapshots (`7` in CRM across 4 keywords):**
  - `best manifest v3 adblocker chrome` (Google): `own_pos = null`; Page-1 dominated by `dtptips.com`, `reddit.com/r/JSKAPPS`, `privacysavvy.com`, `facebook.com`, `community.brave.app` (slugs/titles explicitly lead with `"Manifest V3"` + `"Ad Blockers"` + year).
  - `ublock origin mv3 alternative` (Google & Bing): `own_pos = null`; Google shows `malwaretips.com`, `reddit.com/r/browsers`, `dataconomy.com`, `herzindagi.com`, `tecnobits.com`; Bing shows Edge Add-ons, `ublock.org`, `ublockorigin.com`, `github.com/gorhill/uBlock`, Chrome Web Store.
  - `block youtube ads chrome 2026` (Google): `own_pos = null`; `turisvpn.com`, `dailymotion.com` video, `whoerip.com`, `youtube.com` video, `geeksmint.com` (**Video Carousel / YouTube & Dailymotion presence confirmed**). Bing snapshot had an off-topic intent mismatch (`blockblast.game`).
  - `auto reject cookie banners extension` (Bing): off-topic `autotrader.ca` match; Google snapshot missing/empty.
- **Accidental-Ranking & Competitor Keyword Gaps (`294` `keyword_gap` + `150` `keyword_suggestions` in CRM):**
  - Top BOFU / high-intent gaps (never reject on KD alone): `safari browser ad blocker` (`8,100` vol, KD `15`, CPC `$2.26`), `ublock origin safari` (`5,400` vol, KD `21`, CPC `$1.70`), `ublock settings` (`4,400` vol, KD `6`), `adguard ad blocker android` (`5,400` vol, KD `74`), `chrome ad blocker` (`8,100` vol, KD `98`, CPC `$1.67`).
  - Repo `data/seo-intent-gaps.json` also flagged `manifest v3 based ublock origin lite` (KD `1`, opp score `77.1`) with Reddit/CWS on Page 1.
- **Backlink Intersections (`100` Link-Gap Domains in CRM):**
  - **`66` domains link to 3+ competitors** (`41` link to **4/4** rivals `ublockorigin.com`, `adguard.com`, `ghostery.com`, `brave.com`; `25` link to **3/4**).
  - Top clean / editorial / technical 4-intersection targets: `eff.org` (rank `47`, spam `7`, `289` rival links), `itechfaqs.com` (rank `41`, spam `0`, `2,914` links), `ycombinator.com` (rank `24`), `pcastuces.com` (rank `18`, spam `8`), `activatesecurity.com` (rank `16`, spam `10`), `tecnobits.com` (rank `30`, spam `0`), `derealestreviews.com` (rank `19`, spam `0`), `github.com` (rank `14`, spam `7`), `pchelpforum.net` (rank `11`, spam `1`), `keywordseverywhere.com` (rank `8`, spam `5`), `worldmetrics.org`, `wifitalents.com`, `hide.me`.
- **Items Requiring `UNVERIFIED — MANUAL CHECK REQUIRED`:**
  1. **Google Images Filter Chips & full SERP features (AI Overviews, PAA, App packs)** across all BOFU keywords (`UNVERIFIED — MANUAL CHECK REQUIRED`).
  2. **Competitor BM25 word counts & contextual terms** (`UNVERIFIED — MANUAL CHECK REQUIRED`).
  3. **Referring-page-traffic filtering** on Link-Gap targets (`UNVERIFIED — MANUAL CHECK REQUIRED`).
  4. **Branded SERP Top-20 Snapshot** (`"Sweepr DeepBlock"`) (`UNVERIFIED — MANUAL CHECK REQUIRED`).
  5. **YouTube channel organic ranking batch check** (`UNVERIFIED — MANUAL CHECK REQUIRED` — repo grep confirmed **no YouTube channel URL exists** in `website/*.html` or `Organization.sameAs`, and `search_web` `site:youtube.com "Sweepr DeepBlock"` returned no indexed video tutorials/reviews).

---

## 6. Site-Wide Indexation Ratio, `secondarySiteChunk` Breakdown & Coverage Reasons

### 6A. Site-Wide Indexation Ratio (ALARM)
- **Live GSC Page Indexing (`11/27/26`):** `604` Indexed / `1,767` total known (`604` + `1,163` Not Indexed) = **`34.18%` (`<= 60% ALARM`)**.
- **Live URL Inspection of All `99` Canonical Sitemap URLs (`12/01/26`):**
  - `Submitted and indexed`: **`55 / 99` (`55.56%` — `<= 60% ALARM`)**
  - `Crawled - currently not indexed`: **`35 / 99` (`35.35%`)**
  - `URL is unknown to Google`: **`9 / 99` (`9.09%`)**

### 6B. `secondarySiteChunk` Breakdown (Disk Files vs. Live 99-URL Indexation)

| `secondarySiteChunk` | Total HTML on Disk | Indexable (`99` Sitemap) | `noindex` on Disk | Live GSC Indexed (of Sitemap) | Live CNI (of Sitemap) | Live Unknown (of Sitemap) |
|---|---|---|---|---|---|---|
| `/` (Homepage) | 1 | 1 | 0 | **1 / 1 (100%)** | 0 | 0 |
| `/solutions` | 1,262 | 39 | 1,223 | **26 / 39 (66.7%)** | 12 | 1 (`/solutions`) |
| `/setup` | 92 | 18 | 74 | **14 / 18 (77.8%)** | 3 | 1 (`/setup`) |
| `/guides` | 113 | 18 | 95 | **13 / 18 (72.2%)** | 4 | 1 (`/guides`) |
| `/vs` | 126 | 9 | 117 | **1 / 9 (11.1%)** | 7 | 1 (`/vs`) |
| `/pricing` | 1 | 1 | 0 | **0 / 1 (0%)** | 1 | 0 |
| `/download` | 1 | 1 | 0 | **0 / 1 (0%)** | 1 | 0 |
| `/test-lab` | 1 | 1 | 0 | **0 / 1 (0%)** | 1 | 0 |
| `/benchmarks` | 1 | 1 | 0 | **0 / 1 (0%)** | 0 | 1 |
| `/tools` | 6 | 2 | 4 | **0 / 2 (0%)** | 0 | 2 |
| `/de`, `/fr`, `/es` | 5 | 3 | 2 | **0 / 3 (0%)** | 2 (`/de`, `/fr`) | 1 (`/es`) |
| `/glossary` | 21 | 1 | 20 | **0 / 1 (0%)** | 0 | 1 |
| `/privacy`, `/refund`, `/support`, `/terms` | 4 | 4 | 0 | **0 / 4 (0%)** | 4 | 0 |
| `/site`, `/stories`, `/campaigns`, mockups | 179 | 0 | 179 | — | — | — |
| **TOTAL** | **1,813** | **99** | **1,714** | **55 / 99 (55.56%)** | **35 / 99** | **9 / 99** |

- **`siteQualityStdDev` Risk:** Niche `/setup/*` (`77.8%`) and `/guides/*` (`72.2%`) are indexed, while **100% of core commercial/trust pages (`/pricing`, `/download`, `/test-lab`, `/benchmarks`, `/vs/total-adblock`, `/vs/ublock-origin-lite`, `/vs/adblock-plus`, `/de`, `/fr`, `/es`) are NOT indexed**. The `1,714` thin/redundant HTML files (including `151` `/site/*` + `1,223` `/solutions/*` + `17` dev mockup HTML files) depress domain-wide quality.

### 6C. Nuanced Coverage Reasons (Live GSC UI `11/27/26`)
- **`Crawled - currently not indexed`: `575`** (Validation: Failed):
  - *Authority / SERP Competition:* `/pricing`, `/download`, `/vs/total-adblock`, `/vs/ublock-origin-lite`, `/vs/adblock-plus` (DR `15` competing against DR `67–81` incumbents without external links to money pages).
  - *Quality / Duration:* `1,223+` template-similar `/solutions/*` & `/glossary/*` pages + low site-wide GA4 engagement (`40.7%` engagement rate, `31.5s` avg session duration).
- **`Discovered - currently not indexed`: `240`** (Validation: Started):
  - *Tech / Crawl-Budget Queue Backlog* from `sitemap-consolidations.xml` (`1,335` 301s) and `sitemap-sites.xml` (`151` noindex reports) — both still listed in GSC Sitemaps despite being emptied on disk on Nov 29. (Zero `URL Slug Swap` causes observed).
- **`Excluded by 'noindex' tag`: `327`** (Validation: Failed).
- **`Duplicate without user-selected canonical`: `0`** (`Alternate page with proper canonical tag`: `0`).
- **`Not found (404)`: `2`** (Validation: Started). Note: `/deals`, `/reddit`, `/ai-info`, `/welcome`, `/uninstall` also return live `HTTP 404` (missing from disk), and CRM Audit Run #15 flagged `/cdn-cgi/l/email-protection` `404` on 4 mailto links.
- **`Page with redirect`: `10`** | **`Blocked by robots.txt`: `9`**.
- **GSC Video Indexing:** `We did not find any data` (`Last update: 11/30/26`).
- **GSC Platform Properties / Associations:** Only **GA4 (`Sweepr Deepblock`)** associated; **0** YouTube/Social/Extension Store Platform Properties.

---

## 7. Query Clustering, Click Decay, Low-CTR, Quick-Wins & Cannibalization

- **Covered vs. Uncovered Clustering:**
  - Out of `54` `(query, page)` pairs in live GSC, **`37` (`68.5%`)** map to `ALL_INDEXABLE_SET` (`99` URLs) and **`17` (`31.5%`)** map to **pruned/`noindex`/`301` URLs** — including #2-ranking `1337x ads` (`/solutions/1337x-torrent-indexer-block-video-ads`, `noindex, nofollow`!), `fandom anti adblock` (pos `10.0`, `noindex`), `nyaa.si red highlight` (pos `10.0`, `noindex`), and `avast secure browser vs adguard` (pos `10.0`, `301`).
  - Of CRM's `26` priority commercial/comparison/tool keywords, **0** currently generate GSC clicks and only `1` (`reddit promoted ad blocker`) appears in GSC (`3` imp, pos `23.67`).
- **Click Decay Grade: `F` (100% Top-5 Concentration / Zero Tail):**
  - Top-1 page (`/setup/thorium-chromium-browser`) = `4` clicks (`57.1%`); Top-5 pages = `7` clicks (`100.0%`); 10th page = `0` clicks.
- **Top-3 Low-CTR Queries (`pos <= 3.9`, `0` clicks):**
  1. `1337x ads` — pos **`2.00`**, `3` imp, `0` clicks (**URL is `noindex, nofollow`!**)
  2. `adblock thorium` — pos **`3.33`**, `3` imp, `0` clicks
  3. `thorium adblock` — pos **`3.67`**, `3` imp, `0` clicks
  *(Plus 11 pages averaging pos `<= 3.9` with `0` clicks, including `/refund` pos `2.5` and `/vs/windscribe-robert-adblock` pos `3.0`.)*
- **Quick-Win Queries (`pos 4–15`, `0` clicks — `14` queries):**
  - `floorp adblock` (`5.5`, `2` imp), `arc browser ad blocker` (`6.0`, `1`), `why does fandom use so much ram` (`6.0`, `1`), `orion browser ad blocker` (`7.0`, `1`), `kiwi browser adblock extension` (`8.0`, `1`), `webtoon ad blocker` (`8.67`, `3`), `rumble ad blocker` (`9.0`, `1`), `kiwi browser ad blocker` (`9.5`, `2`), `arc adblocker` (`10.0`, `1`), `avast secure browser vs adguard` (`10.0`, `1`), `fandom anti adblock` (`10.0`, `1`), `nyaa.si red highlight` (`10.0`, `1`), `why does fandom use so much memory` (`10.5`, `2`), `how to block ads on soundcloud` (`11.0`, `1`).
- **Page 5–6 Queries (`pos 40–60` — `7` queries):** `automatically reject cookies` (`45.6`, `5` imp), `fandom ad block` (`41.5`, `2`), `soundcloud ad blocker` (`45.0`, `1`), `soundcloud ad blocker extension` (`45.0`, `1`), `recipesjelly.com recipesjelly.com` (`48.0`, `1`), `snoopblocker` (`58.0`, `1`), `recipesjelly .com recipesjelly.com` (`59.0`, `1`).
- **Position 50+ (`5` queries) & "Already-Associated Pages" / 1-Word URL+301 Candidates:**
  - Pos 50+: `dexscreener ad` (`73.2`, `5` imp), `unblock crunchyrolls` (`71.0`, `1`), `crunchyroll cookies` (`68.5`, `2`), `recipesjelly .com recipesjelly.com` (`59.0`, `1`), `snoopblocker` (`58.0`, `1` on `/`).
  - No legacy 1-word internal slugs require `301` consolidation (`snoopblocker` is a third-party brand query). `/download` (`pos 46.67`) and `/guides/how-to-automatically-reject-cookie-banners-uk` (`pos 45.83`) are already-associated pages stuck in Page 5 due to CNI / low authority.
- **Rank-Then-Drop Intent-Mismatch Pages:**
  - `/solutions/crunchyroll-anime-streams-block-video-ads` (`21` imp, pos `25.9`) stalled at pos `22–30` across Oct 24–28 (`best adblocker for crunchyroll`, `how to get no ads on crunchyroll pc`, `how to block ads on funimation`) and dropped to `0` impressions post-Oct 30.
  - `/solutions/recipe-food-blogs-reduce-browser-ram-usage` caught off-intent domain queries (`recipesjelly.com`) at pos `48–59` before dropping out.
- **24-Hour / Multi-URL Cannibalization Pairs:**
  1. **`automatically reject cookies` (Severe — 9 URLs on `2026-10-28`):** `/guides/how-to-automatically-reject-cookie-banners-uk` (`56.5`) + **8** `/solutions/*-auto-reject-cookie-popups` pages (`pos 31.0` to `67.5`).
  2. **`fandom ad block` (2 URLs on `2026-10-26`):** `/solutions/fandom-game-wikis-block-video-ads` (`32.0`) vs. `/solutions/fandom-game-wikis-stop-malvertising-popunders` (`51.0`).
  3. **`soundcloud ad blocker` vs. `soundcloud ad blocker extension`:** split between `/solutions/soundcloud-audio-player-stop-malvertising-popunders` (`45.0`) and `/solutions/soundcloud-audio-player-block-video-ads` (`45.0`).

---

## 8. External Link Equity, 1-Hop Money Links & Purge-Candidate Salvage

- **GSC `Top linked pages (externally)` (Live GSC Web UI):**
  - **Total External Links:** `12` — **100% (`12/12`) point to `https://sweeprdeepblock.com/`** (`google.com` 6, `chrome-stats.com` 3, `sitewiki.org` 1, `sweeprcleaner.com` 1, `sweeprvpn.com` 1).
- **CRM DataForSEO Backlinks (`13` tracked; DFS domain total `42` links / `6` referring domains):**
  - Clean live/nofollow links target `/` (`chromewebstore.google.com`, `github.com`, `sitepatent.com` rank 55, `techbullion.com` DR 81) and `/order?plan=suite_annual` (`sweeprcleaner.com` rank 10, `sweeprvpn.com`). `hub.rankvance.com`, `otorented.com`, `sitewiki.org` were disavowed on `2026-11-20`.
- **1-Hop Links to Money Pages:**
  - `99 / 99` (`100%`) of indexable pages link in 1 hop to `/pricing` and `/download`; `91 / 99` omit direct `/order` links (routed intentionally via `/pricing` and `/download`).
- **Purge-Candidate URLs Holding Backlinks (`301` Salvage vs. `410 Gone`):**
  - **0** `/site/*`, `/glossary/*`, or pruned `/solutions/*` URLs hold external backlinks in GSC External Links or CRM Backlinks -> **all qualify for `410 Gone`** (no `301` salvage required).
  - **CRITICAL INTERNAL LINK DEFECT:** GSC Internal Links shows `https://sweeprdeepblock.com/site` (`noindex, nofollow`) receives **`35` internal links** (#2 on the entire site after `/` at `1,290`), and repo scan confirms **`353` HTML files** still link to `/site` (`152` link to `/site/*`), inside `noindex` `/guides/*`, `/solutions/*`, `/campaigns/*`, and `/site/*` files (while the `99` indexable pages have `0` links to `/site`).
- **High-DR Pages Lacking Outgoing Money Links:** None detected outside `/` (which receives 100% of GSC external links and links directly to `/pricing` and `/download`).
