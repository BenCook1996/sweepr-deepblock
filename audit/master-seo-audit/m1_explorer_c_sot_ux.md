# Sweepr DeepBlock — Milestone 1 Discovery Report (Explorer C)
**Scope:** Canonical Source of Truth, Site Quality Variance, Engagement UX & 7-Point CRO, Media/Assets/AI Slop & Sole-Trader E-E-A-T, and Automations/Workflows/`notes.md`  
**Repository Audited (Read-Only):** `c:\Users\Benjamin\Downloads\adblocker`  
**Audit Date (UTC):** 2026-12-01

> **Executive Summary:** Sweepr DeepBlock has strong underlying MV3 product engineering—every headline engine metric (`36,019` static DNR rules across `5` rulesets, `100` OTA rules, `160` CMPs, `229` query parameters stripped, real product screenshots) checks out directly in extension artifacts—but suffers severe Source-of-Truth drift across manifests, server endpoints, and 1,813 HTML pages, including an omitted `identity` manifest permission that breaks Chrome Google login in the extension, unconditional Safari/Free claims contradicted by App Store review & 7-day paywall gating, HTTP `200 OK + noindex` crawl waste (zero `410 Gone` responses), retained Meta/UET/Reddit ad pixels (`server.js` + `order.html`), UTM cross-site leakage, missing strategic routes (`/ai-info`, `/deals`, `/reddit`, `/faq`, `/uninstall`), and zero real-time Glue status cards or 5–6 step clickable product demos.

---

## 1. Canonical Source of Truth & Contradictions Table

### 1.1 Canonical Product Facts (Grounded in Runtime Code & Artifacts)

| Attribute | Canonical Ground Truth | Authoritative Evidence (`file_path:line`) |
|---|---|---|
| **Legal Entity / Publisher** | Benjamin Cook (UK sole trader, trading as SWEEPR Deepblock), England & Wales law | `README.md:47`, `website/terms.html`, `website/de/index.html:38` |
| **Extension Version (Web & MV3)** | `v1.4.0` | `extension/manifest.json:5`, `README.md:1`, `chocolatey/sweepr-deepblock.nuspec`, `winget-manifests/s/SWEEPR/Deepblock/1.4.0/SWEEPR.Deepblock.locale.en-US.yaml` |
| **Android Manifest Version** | `v2.5.1` (`com.sweepr.deepblock`, label `"SWEEPR Deepblock"`) | `mobile/android/AndroidManifest.xml:3-8` |
| **Static DNR Rules (5 Rulesets)** | **36,019** total rules: `static_ads_and_trackers.json` (`20,000`), `easyprivacy_trackers.json` (`12,000`), `regional_eu_filters.json` (`4,000`), `cryptominers.json` (`18`), `tracker_params.json` (`1` rule stripping **229** query params) | `extension/manifest.json:80-106`, `extension/rules/*.json` |
| **Dynamic / OTA Rules** | **100** `dynamicDnrRules` + **100** `extraCosmeticSelectors` (`dynamic_delta.json` version `1.1.91111`), plus `392` non-comment lines in `abp_filter_list.txt` | `extension/rules/dynamic_delta.json`, `extension/rules/abp_filter_list.txt`, `README.md:28` |
| **Cookie CMP Auto-Reject** | **160** CMP framework definitions in `CMP_FRAMEWORKS` | `extension/content/deepblock-content.js:9-171` |
| **Pricing (Canonical GBP Matrix)** | **Monthly:** £1.99 1st mo intro → **£4.99/mo** (`199` / `499`); **6-Month:** **£19.99/6mo** (`1999`); **Annual Pro:** **£29.99/yr** (£2.50/mo eq., `2999`); **Complete Security Suite Annual:** **£89.99/yr** vs £164.97 anchor (`8999` / `16497`). Also priced across `usd`, `eur`, `cad`, `aud`, `nzd`, `chf`, `jpy` (8 currencies total). **No Lifetime tier.** | `server.js:217-226, 274-290`, `website/pricing.html:332-490` |
| **Free / Trial Model** | **7-day full Pro trial (no card required)** → reverts to **Free Preview / Trial Expired** mode (blocking/Pro modules gated after Day 7 until license key `SWEEPR-DB-XXXX-XXXX-XXXX`). Zero-email referral grants `+14d` referee / `+30d` referrer (up to 180d cap). | `README.md:38-39`, `extension/popup.js:98-117, 315-316`, `extension/welcome.js:327-426`, `website/pricing.html:332,382`, `website/test-lab.html` |
| **Device Limit** | **5 devices** per license key (`MAX_DEVICES_PER_LICENSE = 5`) | `server.js` (`MAX_DEVICES_PER_LICENSE`), `README.md`, `website/terms.html` |
| **Payment Methods** | Stripe (`card`, `link`, `apple_pay`, `google_pay`, `revolut_pay`, `amazon_pay`) + PayPal | `server.js` (`/api/checkout-config`, `/api/create-subscription`), `website/pricing.html` |
| **Refund & Cancellation** | **14-day money-back guarantee**, 1-business-day processing, 1-click self-serve cancel in `/login` | `website/refund.html`, `website/llms.txt:25` |
| **Supported Platforms (Shipped vs Pending)** | **Live:** Chrome, Edge, Brave, Opera, Vivaldi, Chromium forks, Firefox Desktop, Firefox for Android. **Pending / Planned:** Safari macOS & iOS (`App Store submission in progress`), Android VpnService / DoH (`Planned`). | `website/download.html:241, 431`, `website/ios-app.html:407-408` |
| **Locales** | **9** extension UI locales (`de`, `en`, `es`, `fr`, `it`, `ja`, `nl`, `pl`, `pt_BR`); **4** web hub languages (`en`, `de`, `fr`, `es`); **8** in `pad.xml` (`ja` missing) | `extension/_locales/*/messages.json`, `website/pad.xml:41`, `website/i18n.js:2-11` |

### 1.2 Contradictions Matrix (12 Verified Conflicts)

| # | Conflict Area | Source A (Claim / Implementation) | Source B (Contradicting Claim / Implementation) | Impact / Risk |
|---|---|---|---|---|
| **1** | **Extension Name vs CWS 45-Char Limit** | `extension/manifest.json:3` hardcodes `"name": "SWEEPR DeepBlock: Ad Blocker & Cookie Auto-Reject"` (**49 chars**) | `extension/_locales/en/messages.json:3` has `"SWEEPR DeepBlock: Ad Blocker & Cookie Blocker"` (**45 chars**); `safari/SWEEPR DeepBlock/Shared (Extension)/Resources/manifest.json:3` uses `"__MSG_extName__"`; `adblocker-seo-aso/SKILL.md` mandates <=45 chars | Chrome Web Store truncation/ASO compliance mismatch; Chromium ignores `_locales` `extName`. |
| **2** | **Broken `identity` / `identity.email` Permission** | `website/privacy.html:264` lists `identity` & `identity.email` in `manifest.json v1.4.0`; `extension/background.js:1353-1504` calls `chrome.identity.getProfileUserInfo`/`getAuthToken`; `extension/popup.html:965` & `welcome.html:848` show Google sign-in | `extension/manifest.json:15-26` omits `identity` and `identity.email` from `permissions` | Privacy Policy inaccurately documents manifest permissions; Chrome Google account verification fails (`reason: 'identity_unavailable'`). |
| **3** | **Brand Casing & Bare `"SWEEPR"` Entity Confusion** | `ORIGINAL_REQUEST.md` requires **"Sweepr DeepBlock"**; `extension/manifest.json:3` & `README.md:16-19` use **"SWEEPR DeepBlock"**; `website/index.html:7,25` uses **"SWEEPR Deepblock"**; `package.json:2` is `"total-deepblock-platform"` | `website/test-lab.html:7`, `tools/index.html:7`, `vs/index.html`, `guides/index.html`, `setup/index.html`, `glossary/index.html`, `site/index.html` use `<title>... \| SWEEPR</title>` (dropping `"DeepBlock"`), plus `website/sweepr-vpn-*.html` live in repo (`server.js:2102-2103`) | Entity dilution and direct brand collision risk with external `sweepr.com` / `sweeprapp.com`. |
| **4** | **DNR Ruleset Count (`5` vs `3`)** | `extension/manifest.json:80-106`, `README.md:28`, `website/benchmarks.html:189` specify **5 enabled rulesets** | `server.js:4251` in `/api/test-lab/share-card.svg` hardcodes `'3 ACTIVE'` under `DNR RULESETS` when `ram` query param is omitted | Public shareable SVG card contradicts core product architecture (`3` vs `5`). |
| **5** | **Safari Availability (Live vs Submission Pending)** | `website/index.html:214` & `website/pricing.html:176` state `"✓ Works on Chrome, Edge, Firefox, Safari, Brave & Opera"`; `pricing.html:497` lists `"Apple Safari (macOS & iOS)"`; `website/de/index.html:38` schema lists `Safari (macOS & iOS), iOS` | `website/download.html:431` & `website/ios-app.html:408` state `"App Store submission in progress"`; `extension/welcome.html:758` omits Safari; `website/glossary/acceptable-ads-program.html:33` omits Safari/iOS from `operatingSystem` schema | Users clicking install on Safari hit "submission in progress" after hero promised Safari works now; schema inconsistency. |
| **6** | **Android / iOS DNS Companion Status** | `extension/welcome.html:758` promotes `"+ iOS/Android DNS Companion"`; `mobile/android/AndroidManifest.xml:5` declares `versionName="2.5.1"` | `website/ios-app.html:407` labels `"SWEEPR DoH / Android VpnService -> Planned"`; web/extension are `v1.4.0` | Version drift (`2.5.1` vs `1.4.0`) and marketing a planned feature as shipped. |
| **7** | **"Free" vs "7-Day Trial Paywall" Framing** | `website/index.html:239` CTA reads `"Install Free Extension"`; `website/nav.js:436,456` rewrites CTAs to `"Add to Chrome — Free"` / `"Add to Firefox — Free"`; `website/ios-app.html:663` sets badge `"FREE MODE"`; `.agents/directory-submission-kit.md:18` says `"Freemium"`; `chocolatey/sweepr-deepblock.nuspec` mentions `"Free desktop utilities"` | `README.md:38-39`, `extension/popup.js:315-316, 413-416`, `website/pricing.html:332, 382`, `website/download.html:415`, `website/terms.html` confirm **no permanent free adblocking tier**: Day 7 locks blocking & Pro modules | High trust & refund/review backlash risk. |
| **8** | **Locale Counts (`9` vs `8` vs `4`)** | `README.md:31` & `extension/_locales/` ship **9 locales** (`de, en, es, fr, it, ja, nl, pl, pt_BR`) | `website/pad.xml:41` lists **8** languages (omits `ja`); `website/i18n.js:2-11` lists 8 (`it, pt, nl, ja` lack `.path` so clicking does nothing); web hubs only exist for **4** (`en, de, fr, es`) | Broken language selector UX for IT/PT/NL/JA in `i18n.js`, incomplete `pad.xml`. |
| **9** | **Sole-Trader Identity vs Corporate "Team / Engineers" Copy** | `ORIGINAL_REQUEST.md`, `README.md:47`, JSON-LD `"@type":"Person"` (`Benjamin Cook`) define a solo UK sole trader | `website/support.html:220,350` says `"our engineering & billing desk"` / `"our engineers"`; `website/refund.html:204` says `"our engineering team"`; `extension/welcome.html:916` says `"our UK engineering support team"` | Contradicts sole-trader E-E-A-T and Schema `Person` modeling. |
| **10** | **PAD XML Pricing Discrepancy** | `website/pad.xml` lists `Program_Cost_Dollars: 1.99` and `Program_Cost_Other: 29.99 GBP` | `server.js` USD matrix prices Monthly at **$5.99/mo** (`$1.99` intro only) and Annual at **$35.99/yr** | Software directories ingesting `pad.xml` display $1.99 instead of $5.99/$35.99 USD. |
| **11** | **Footer Link Drawer Count (`"All 95..."` vs Actual Links)** | `website/index.html:546`, `pricing.html:585`, `refund.html:296`, `terms.html:258`, `support.html:476`, `benchmarks.html:400`, `test-lab.html:378` state `"All 95 Setup Guides, Comparisons & Tools"` | Actual `<a>` links inside `<details>`: `index.html` = **97**, `pricing.html` = **95**, `download.html` = **151**, `vs/total-adblock.html` / `guides/*` / `tools/*` / `de/index.html` = **93**, `solutions/1337x...html` = **missing drawer** | Stale template synchronization across sections. |
| **12** | **CMP Count (`160` vs `150+`)** | `extension/content/deepblock-content.js:9-171` implements **160** CMP entries (`benchmarks.html:209`) | `.agents/directory-submission-kit.md:28` states `150+ frameworks` | Minor collateral drift. |

---

## 2. Site Quality Variance (`siteQualityStdDev` & `secondarySiteChunk`) & Route Inventory

### 2.1 Complete Repository Route & HTML File Inventory (`1,813` HTML Files)

| Section / Directory | Total HTML Files | `index` | `noindex` | Avg Size / Notes | Quality / `secondarySiteChunk` Assessment |
|---|---:|---:|---:|---|---|
| `website/solutions/` | 1,262 | 39 | 1,223 | ~19.9 KB | **Massive Scaled Cartesian Tail** (`{site}-{problem}`). 1,223 pruned via `noindex, follow`, 39 indexed (`30.8%` boilerplate noted in `TECHNICAL_SEO_AUDIT_LOG.md`). High overlap risk without `410` removal. |
| `website/site/` | 151 | 0 | 151 | ~50.0 KB | **`/site/{domain}` Heuristic Ad-Tech Reports.** All `noindex, nofollow`, excluded from `sitemap.xml`. Explicitly disclose `"Heuristic Ad-Tech Profile Estimate (Not Live Browser Telemetry)"` (`website/site/forbes-com.html:169-170`). |
| `website/vs/` | 126 | 9 | 117 | ~32.6 KB | Competitor comparisons (`/vs/total-adblock` = 1,231 words, strong pricing/cancel table). 117 pruned `noindex`. |
| `website/guides/` | 113 | 18 | 95 | ~22.3 KB | How-to guides (`how-to-block-youtube-ads-chrome-manifest-v3-2026.html` = 735 words). 95 pruned `noindex`. |
| `website/setup/` | 92 | 18 | 74 | 65 files `< 5 KB` (`2,218–2,318 B`) | **65 ultra-thin stub redirects** (`website/setup/arc-browser-mac-sequoia.html:1-31` — bare `noindex, follow` + canonical to `/setup/google-chrome-manifest-v3`). |
| `website/` (root) | 28 | 9 | 19 | Core + mockups | 9 indexable core pages (`/`, `/pricing`, `/download`, `/benchmarks`, `/test-lab`, `/support`, `/refund`, `/terms`, `/privacy`) + `/login` + `/ios-app` + **15+ unpruned design mockups/audits & Sweepr VPN concepts** (`sweepr-vpn-concepts.html`, `sweepr-vpn-mobile-redesign.html`, `welcome-concepts.html`, `store-creatives.html`, served via `server.js:2102-2103`). |
| `website/glossary/` | 21 | 1 | 20 | ~143 words/term | **Thin Glossary Cluster:** `acceptable-ads-program.html` = 143 words (`noindex, nofollow`, self-canonical). Only `/glossary` hub indexed. |
| `website/stories/` | 7 | 0 | 7 | ~244 words each | Archived use-case scenarios, all `noindex`. |
| `website/tools/` | 6 | 2 | 4 | 380–423 words | Indexable: `/tools` & `/tools/browser-ram-calculator`. `noindex`: `dns-leak-test`, `browser-fingerprint-test`, `is-this-shop-a-scam`, etc. |
| `website/campaigns/` | 2 | 0 | 2 | — | `uk-ad-load-index.html`, `renewal-shock-switcher.html` (`noindex`). |
| `website/de/`, `fr/`, `es/` | 5 | 3 | 2 | 732–856 words | `/de`, `/fr`, `/es` hubs are `index, follow` (1 subpage each in `de`/`fr` is `noindex`). |
| **TOTAL** | **1,813** | **99** | **1,714** | `sitemap.xml` = 99 | **1,714 `noindex` files still served `HTTP 200 OK`** (`server.js:2220-2347` returns `200 OK + X-Robots-Tag: noindex, nofollow`, **ZERO `HTTP 410 Gone` responses in `server.js`**). |

### 2.2 Strategic Route Coverage & Separation Audit
- **Missing Strategic Routes (Confirmed 404 / Unimplemented):** `/ai-info` (still using `/llms.txt` & `/llms-full.txt`), `/deals`, `/reddit`, `/faq`, `/welcome` (web), `/uninstall` (`extension/background.js:2200` uses `/support?feedback=uninstall`).
- **Content Effort & Separation:** Homepage (`website/index.html`, 458 words) uses compact consumer SVO (`"Watch YouTube & Browse Without Ads or Cookie Pop-Ups."`). However, keeping 1,714 thin/stub/Cartesian/mockup URLs live at `HTTP 200 OK` widens `siteQualityStdDev` and wastes crawl budget vs true `410 Gone`. Additionally, `website/de/index.html:80-135` leaves English nav/dropdown labels untranslated.

---

## 3. Engagement UX & 7-Point CRO Inspection

| UX / CRO Criterion | Observed State in Codebase | Exact Citations (`file_path:line`) | Verdict |
|---|---|---|---|
| **1. 3-Second SERP-to-Hero Message Match** | Strong H1 alignment on core pages (`index.html`, `vs/total-adblock.html`, `test-lab.html`), but `nav.js:436,456` mutates SSR `"Install Free Extension"` to `"Add to Chrome — Free"`. | `website/index.html:216-240`, `website/nav.js:436,456` | **PARTIAL PASS** |
| **2. Embedded 5–6 Step Clickable Product Demos** | **MISSING.** `index.html:321-351` only has a **single 2-state drag slider** (`deepblock-popup-real.png` vs `devtools-network-blocked-real.png`). No 5–6 step clickable walkthrough exists anywhere. | `website/index.html:321-351` | **FAIL** |
| **3. Real-Time Glue Status Cards (`"Verified Working as of [Date] / Chrome v[X]"`)** | **0 occurrences** across all 1,813 HTML files (`glueCount = 0`). | Sitewide HTML scan (`glueMatch = false`) | **FAIL** |
| **4. Next-Step Journey Cards (`onsiteProminence`)** | `renderRelatedGrid` + banners to `/test-lab` & `/tools/browser-ram-calculator` (`site/forbes-com.html:162-163`), plus `/benchmarks` & `/vs/ublock-origin-lite` (`index.html:263-266`). Diluted by 93–151-link footer `<details>` drawer. | `website/index.html:263-266, 546`, `website/site/forbes-com.html:162-163` | **PARTIAL PASS** |
| **5. Return-Visit Habit Loops** | Only `/test-lab` (live 8-vector score + zero-email referral `+14d`/`+30d` up to 180d + SVG scorecard) and `/tools/browser-ram-calculator`; no recurring checkup/changelog loop. | `website/test-lab.html`, `server.js:4251` | **PARTIAL PASS** |
| **6. Visible Non-Accordion FAQs** | Visible non-accordion FAQs on `/pricing`, `/download`, `/support`; `FAQPage` schema removed (`0` remaining). | `website/pricing.html`, `website/download.html`, `website/support.html` | **PASS** |
| **7. 7-Point Landing Page / Checkout CRO** | Multi-currency (8 currencies), Apple/Google/PayPal/Revolut/Amazon Pay, 14-day guarantee, exit/inactivity `discountModal`. **Gaps:** `order.html` shows hardcoded mini-popup telemetry (`1,482 Ads / 319 Cookies / 1.8 GB Saved`), zero checkout customer reviews, zero demo videos sitewide, `"Free"` CTA vs Day-7 paywall trap. | `website/order.html`, `website/test-lab.html:212`, `server.js:217-290` | **PARTIAL PASS** |

---

## 4. Media, Assets, AI Slop & Sole-Trader E-E-A-T Audit

- **Real First-Party Assets:** `website/screenshots/{deepblock-popup-real,devtools-network-blocked-real,chrome-task-manager-ram-real}.png`, `website/store-assets/*.png` (7 PNGs; `slide-4-scam-shop-search.png` keeps legacy filename), custom SVG emblem `website/logo.svg` / `favicon.svg` (`1,684 B`) + `favicon.ico` (`578 B`).
- **Missing / Shared / Mock Media:**
  - **0 real demo videos / screencasts** across all 1,813 HTML files (only empty `<video class="html5-main-video"></video>` bait in `test-lab.html:212`).
  - **1 shared `og-image.png`** across all 1,813 HTML files — **0 unique per-page `og:image` coverage**; `og-image.jpg` and `pre-vs-post-{1,2,3}.jpg` are missing (`pre-vs-post-inpage.jpg` & `pre-vs-post-popup.jpg` exist).
  - Hardcoded `1,482 Ads / 319 Cookies / 1.8 GB Saved` in `order.html`; static heuristic estimates in `website/site/*.html` (`forbes-com.html:169-170`); `/api/test-lab/share-card.svg` hardcodes `'3 ACTIVE'` (`server.js:4251`).
  - Clean on SynthID stock photos (5 Unsplash placeholders removed) and purple gradients (`0` hits) and `"Battery Care"` (`0` hits).
- **AI Slop Copy & Pixel Signals:**
  - Heavy em-dash usage (`download.html`: **28**, `privacy.html`: **13**, `site/forbes-com.html`: **12**, `index.html`: **11**, `pricing.html`: **11**).
  - Retained ad pixels: Meta Pixel (`910118314453383` / `fbq`), Microsoft UET (`343283087`), Reddit (`a2_jy81fs9ouy2u`), OpenAI CAPI (`DRfCjPsivgeyx2fLbkPzFy`) in `server.js:2717,4429-4432`, `order.html`, `nav.js`, `privacy.html`.
- **Sole-Trader E-E-A-T, Entity Disambiguation & Multi-Site Contamination:**
  - `"our engineers"` / `"our engineering team"` in `support.html:220,350`, `refund.html:204`, `welcome.html:916` conflicts with sole-trader `Benjamin Cook` (`@type: Person`) and `.agents/directory-submission-kit.md:73` (`"SWEEPR Technologies"`).
  - Bare `| SWEEPR` hub titles (7+ hubs) + `website/sweepr-vpn-*.html` (`server.js:2102-2103`) create entity confusion (note `sweepr.com`/`sweeprapp.com` = `0` hits; `printswithpassion.com` = `0` hits).
  - `sweeprcleaner.com` appears in **1,320** HTML pages (`1,318` in footer); `sweeprvpn.com` in **1,319**; `server.js:3025-3026` emits UTM-tagged checkout links (`utm_source=deepblock_a5&utm_medium=checkout_success`) to both domains; `server.js:1784-1885` seeds 8 adult sites.

---

## 5. Automations, Workflows, Schedulers & `notes.md` Inventory

- **`notes.md`:** **0** files named `notes.md` across repo, `C:\Users\Benjamin\teamwork_projects\`, or `C:\Users\Benjamin\.gemini\antigravity\brain\428f66e7-223a-4876-899d-1d902e9f5830`. Coordination files found: `.agents/directory-submission-kit.md`, `.agents/teamwork/sentinel/BRIEFING.md`, `.agents/teamwork/interviewer/prompt_draft.md`, `TECHNICAL_SEO_AUDIT_LOG.md`, `AD_FILTER_PIPELINE_LOG.md`, `SECURITY_AUDIT_LOG.md`.
- **GitHub Actions (`.github/workflows/`):**
  1. `daily-seo-pages-pipeline.yml` (06:30 UTC daily): Runs 13 SEO/GSC/CRO/ASO scripts + **`scripts/deepblock-seo-drip.mjs` (publishes 300 backlink articles/run to `telegra.ph` & `dpaste.org`, syncs CRM, pings IndexNow)** + unattended **`git push origin main`** (`-X ours`). **HIGH link-spam & auto-deploy risk.**
  2. `daily-ad-filter-pipeline.yml` (00:00 UTC daily): Scans 1,000 Tranco sites via `daily-ad-filter-pipeline.mjs`, auto-pushes rules to `main`.
  3. `weekly-security-audit.yml` (Sat 09:00 UTC): Runs `node --check`, `cloud-security-audit.mjs`, `technical-seo-audit.mjs`, pushes logs.
  4. `safari-build.yml`: Builds macOS/iOS Safari MV3 targets & artifacts.
- **In-Process Scheduler (`server.js:8408-8645`):** `global.__cmoAutomationJobs` schedules 15 jobs (11 telemetry/CRM/IndexNow active in production; 4 HTML-mutating gated by `ENABLE_IN_PROCESS_SEO_BUILDERS=true`).
- **`scripts/` (`35` root `.mjs` + `ad-filter-pipeline/` + `lib/`) & `package.json` (`24` scripts):** Note `daily-50-seo-pages.mjs` is deterministic templated HTML (does not call LLM APIs despite `"chatgpt-web-interface"` platform at line `193`).
- **User `.gemini` (`C:\Users\Benjamin\.gemini\antigravity\`):** No `global_workflows` folder; `daemon/` has 19 `hub_*.json` runtime files; repo `.agents/skills/` contains 9 domain skills.

---

## 6. Prioritized Remediation Roadmap (For Milestone 2 Synthesis)

1. **P0:** Resolve `identity` permission mismatch (`extension/manifest.json:15-26` vs `privacy.html:264` & `background.js:1353-1504`), set `extension/manifest.json:3` to `"__MSG_extName__"`, fix `server.js:4251` `'3 ACTIVE'` → `'5 ACTIVE'`, align Safari pending status across `index.html`/`pricing.html`/`de/index.html`.
2. **P0:** Enforce true `HTTP 410 Gone` purge for the 1,714 pruned/stub/mockup pages (`server.js:2220-2347`), delete `sweepr-vpn-*` concepts & 65 setup stubs, strip Meta/UET/Reddit/OpenAI pixels (`server.js:2717,4429-4432`, `order.html`, `nav.js`) and checkout UTMs (`server.js:3025-3026`), and disable `deepblock-seo-drip.mjs` Telegraph/dpaste link blasts.
3. **P1:** Replace `"Free"` CTA bait with honest 7-day no-card Pro trial copy; build `/ai-info`, `/deals`, `/reddit`, `/faq`, `/uninstall`; add Glue status cards, 5–6 step clickable demos + demo videos, per-page `og:image`, sole-trader `"I"` voice, `<title>... | SWEEPR DeepBlock</title>`, and `i18n.js` / `de/index.html` nav fixes.
