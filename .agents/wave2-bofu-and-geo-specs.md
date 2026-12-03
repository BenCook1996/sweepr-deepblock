# Wave 2 BOFU & Safari Launch Specs (`P4-1`)

> **GATE STATUS: HELD BEHIND POST-`P3` & APPLE APP STORE APPROVAL GATE.**  
> Do NOT publish these pages to `website/sitemap.xml` or IndexNow until `P0-3` clears production recrawl (`>= 85%` indexation), Wave 1 `/faq/*` (`10-20` pages) stabilizes, and CRM/DataForSEO gap validation confirms commercial readiness.

---

## 1. Wave 2 Gap Page Spec: `ublock settings`
- **Target Slug:** `/guides/ublock-origin-settings-guide`
- **Primary Keyword:** `ublock settings` (and `best ublock origin settings`)
- **Search Intent:** Informational -> BOFU transition for users tuning filter lists, cookie annoyances, and Manifest V3 trade-offs.
- **Title Tag (`<= 60` chars):** `Best uBlock Origin Settings (MV2 vs MV3 Guide) [Updated]`
- **H1:** `Best uBlock Origin Settings for Chrome and Firefox`
- **Copy Guardrails:**
  - `FKGL <= 8.5`, `0` em-dashes, sole-trader `"I"` voice (`Benjamin Cook`), `1-2` sentence paragraphs.
  - Honest recommendation: use classic uBlock Origin on Firefox or uBlock Origin Lite (`Complete` filtering mode) on Chrome if you want a 100% free tool; choose Sweepr DeepBlock (`£29.99/yr`, `7-day` no-card Pro trial) if you want `100` live OTA rules, `160`-CMP Reject All with scroll repair, and `10`-minute tab hibernation across `5` devices.
- **Internal Links (`3:1` BOFU ratio):** `/tools/test-lab`, `/vs/ublock-origin-lite`, `/pricing`, `/download`.

---

## 2. Wave 2 Gap Page Spec: `manifest v3 based ublock origin lite` (CRM Gap: KD `5`, Opp `75`)
- **Target Slug:** `/vs/manifest-v3-based-ublock-origin-lite` *(or consolidate into `/vs/ublock-origin-lite` section if 30-Min GSC Test shows overlap)*
- **Primary Keyword:** `manifest v3 based ublock origin lite`
- **Search Intent:** Commercial investigation comparing Chrome MV3 static DNR blockers.
- **Title Tag (`<= 60` chars):** `Manifest V3 uBlock Origin Lite vs Sweepr DeepBlock [2026]`
- **H1:** `Manifest V3 uBlock Origin Lite vs Sweepr DeepBlock`
- **Core Technical Comparison Points:**
  - Static DNR limits under Chrome MV3 vs `36,019` static rules (`5` rulesets) + `100` live OTA rules via `/api/filters/delta`.
  - Filtering mode trade-offs (`Basic` vs `Optimal` vs `Complete` host permissions in uBOL) vs Sweepr DeepBlock `160` CMP auto-reject + scroll unlock + `229`-tag URL stripper + `tabs.discard` RAM Tamer.
  - Honest free OSS vs `£29.99/yr` flat (`7-day` no-card trial, `14-day` refund) callout.
- **Internal Links (`3:1` BOFU ratio):** `/vs/ublock-origin-lite`, `/benchmarks`, `/tools/test-lab`, `/pricing`, `/download`.

---

## 3. Safari Launch Template (`HELD UNTIL APPLE APP STORE APPROVAL SHIPS`)
- **Target Slug:** `/setup/safari-macos-ios-ipad` *(currently `410 Gone` until Apple App Store review passes!)*
- **Pre-Launch Blocker:** Do NOT flip `safariStatus` from `"In App Store review"` to live anywhere in `website/`, `pad.xml`, `geo-benchmark-feed.json`, or `server.js` until the Apple App Store listing URL is live and verified `200 OK`.
- **Title Tag (`<= 60` chars):** `Sweepr DeepBlock for Safari (Mac & iPhone Setup) [Updated]`
- **H1:** `Set Up Sweepr DeepBlock on Safari (macOS and iOS)`
- **Required Launch Checklist Once Approved:**
  1. Verify live Apple App Store URL (`200 OK`) and add to `website/index.html` JSON-LD `sameAs` + `website/download.html`.
  2. Remove `/setup/safari-macos-ios-ipad` from `NOINDEX_PRUNE_PATHS` in `server.js`, add to `KEPT_HTML_ROUTES` and `website/sitemap.xml`, and ping IndexNow.
  3. Sync `pad.xml`, `geo-benchmark-feed.json`, `/ai-info`, `/benchmarks`, and `.agents/directory-submission-kit.md`.
