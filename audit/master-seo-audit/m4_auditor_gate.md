# Milestone 4 Gate Audit Report — Conversion, Engagement, Source-of-Truth & Sequencing Compliance

**Audit Date (UTC):** 2026-12-01T21:55:00Z  
**Auditor:** `teamwork_auditor_m4` (Forensic Gate Auditor)  
**Work Product Audited:** `C:\Users\Benjamin\teamwork_projects\sweeprdeepblock_seo_audit\m4_roadmap_patches_copy.md` (`2,486` lines)  
**Target Repository (Read-Only):** `c:\Users\Benjamin\Downloads\adblocker`  
**Integrity Mode (`ORIGINAL_REQUEST.md:6`):** `development`  
**Audit Scope (`<audit_paths>`):** `C:\Users\Benjamin\teamwork_projects\sweeprdeepblock_seo_audit\m4_roadmap_patches_copy.md`, `C:\Users\Benjamin\teamwork_projects\sweeprdeepblock_seo_audit\{m1_explorer_c_sot_ux,m3_canonical_14_pillars_and_matrices}.md`, and read-only verification against `c:\Users\Benjamin\Downloads\adblocker` (`server.js`, `package.json`, `website/`, `extension/`, `scripts/`, `.github/workflows/`).

## **AUDIT VERDICT: INTEGRITY VIOLATION** (`REJECTED — 4 BLOCKING DEFECTS`)

While `m4_roadmap_patches_copy.md` accurately matches the majority of target line numbers, enforces strict Prune-Before-Launch / Gary Illyes / 7-day wait sequencing, writes clean sole-trader copy drafts (`0` Section 3 em-dash violations, `0` fabricated checkout testimonials), and leaves `main` untouched, empirical line-by-line verification against `c:\Users\Benjamin\Downloads\adblocker` uncovered **4 blocking defects** that break syntax/runtime safety, violate the `HTTP 410 Gone` purge gate on `1,401` URLs, leave Safari/entity contradictions unpatched or self-reverting, and fail mobile `16px+` / `>=48x48px` / `.btn-purchase` contrast / tooltip word-count enforcement.

---

## 1. Checklist Summary

| Checklist Area | Status | Empirical Finding |
|---|---|---|
| **1. Canonical Source-of-Truth Parity** | **FAIL** | Engine/pricing/trial/refund constants match in drafts, **but** `server.js:5034-5072` diff leaves live OpenAI CAPI (`DRfCjPsivgeyx2fLbkPzFy`) & syntax error; `pad.xml:40,42` & `index.html:45`/`download.html:36`/`de/index.html:38` JSON-LD still claim Safari/iOS live; `sync-geo-and-llms.mjs` overwrites `pad.xml` every 12h; `22` `\| SWEEPR` `<title>`s lack patches. |
| **2. 7-Point CRO, 3s Message Match & Mobile Ergonomics** | **FAIL** | `nav.js` USD overwrite fix, static HTML mobile drawer (`0 -> 6`), `360px` truncation fix, Glue Card, Next-Step Cards, and `.btn-go` `#047857` (`>=5.48:1`) PASS; **but** Tailwind `.text-xs`/`.text-sm` overrides `style.css` `main p` `16px` rule (and M4 drafts use `text-sm`/`text-xs`), `!h-9` (`36px`) overrides `height: 48px` on `#langDropdownBtn`/`/login`, `order.html` `.btn-purchase` (`2.54:1–3.77:1`) & `bg-emerald-600` (`3.77:1`) remain unpatched, and 6-step demo tooltips are `19–23w` (`< 25–30w`). |
| **3. Prune-Before-Launch Sequencing & Gary Illyes / 7-Day Wait** | **FAIL** | Sequencing rules, `/ai-info` replacing `/llms.txt`, `2026-11-20` Disavow removal, and Gary Illyes/7-day wait rules are sound, **but** `P0-3` `isGone410Route()` + `301` maps cover only `313 / 1,714` `noindex` files on disk (`1,401` deleted URLs fall through to `404` instead of `410`). |
| **4. Repo Safety** | **PASS** | `git status --short`, `git branch -a`, `git log -n 5`, and filesystem `mtime` scan (`> 2026-12-01T19:30:00Z`) confirm `main` is untouched with zero modifications by M4 worker/gates. |

---

## 2. Exact Blocking Violations & Required Fixes

### Violation 1 [CRITICAL — Code Syntax & Incomplete Ad-Pixel Removal]: `server.js:5034-5072` Diff Breaks `server.js` and Leaves OpenAI CAPI (`DRfCjPsivgeyx2fLbkPzFy`) Live
- **Location:** `m4_roadmap_patches_copy.md:315-360` (`P0-1`, Diff #3).
- **Observation:** In `c:\Users\Benjamin\Downloads\adblocker\server.js`, `if (req.method === 'POST' && pathname === '/api/conversions/openai') {` opens at line `5035` and closes at **`5148`**, not `5072`. Lines `5073-5148` contain the GA4 purchase relay (referencing local `eventId`, `currency`, `value`, `plan`, `ramTamer`) and the OpenAI Conversions API relay (`openAiCapiKey`, `openAiPixelId = 'DRfCjPsivgeyx2fLbkPzFy'`, `fetch('https://ads.openai.com/v1/conversions', ...)`).
- **Logic:** Deleting lines `5034-5071` and closing the `if` at `5072` leaves lines `5073-5148` orphaned outside any function/block branch, causing `SyntaxError: Unexpected token '}'` (`node --check server.js` fails), `ReferenceError`s on `eventId`/`value`, and retaining OpenAI CAPI (`ads.openai.com`) pixel relay code.
- **Required Fix:** Replace the full block `server.js:5034-5148` (not `5034-5072`), returning `410` on `/api/conversions/openai` with zero `OPENAI_PIXEL_ID` / `ads.openai.com` references.

### Violation 2 [CRITICAL — Prune-Before-Launch `410` Gap]: `isGone410Route()` Covers Only `313 / 1,714` `noindex` Files (`1,401` URLs Turn Into `404`s)
- **Location:** `m4_roadmap_patches_copy.md:439-476, 515` (`P0-3`, Diff #1).
- **Observation:** Scanning all `1,813` HTML files in `website/` confirms `1,714` carry `noindex`. `NOINDEX_PRUNE_PATHS` (`server.js:2220-2342`) lists only `121` routes. Combined with `/site/*`, `/stories/*`, `/glossary/*`, `/campaigns/uk-ad-load-index`, `GONE_410_PATHS`, and `EXPLICIT_CONSOLIDATION_REDIRECTS` + `PILLAR_CONSOLIDATION_TARGETS`, `m4`'s `isGone410Route()` + `301` maps cover **`313 / 1,714` (`18.3%`)** of `noindex` files, leaving **`1,401`** uncovered.
- **Logic:** Currently `server.js:2442` (`resolveConsolidationRedirect`) reads `<meta name="robots">` / `<link rel="canonical">` from HTML files on disk. Once `P0-3` deletes the `~1,600+` purged HTML files, `fs.realpathSync` (`server.js:8378`) throws `ENOENT` and `server.js:8384` returns **`HTTP 404`** instead of **`HTTP 410 Gone`** (and drops `301`s for canonical-consolidated routes outside `PILLAR_CONSOLIDATION_TARGETS`). Additionally, `m4:473-474` relies on `P1-6` (`m4:1697-1708`) for the 3 Fandom/SoundCloud `301`s.
- **Required Fix:** Move the 3 Fandom/SoundCloud `301`s (plus any canonical-consolidated `301`s) into `P0-3`, and drive `isGone410Route()` via an explicit allowlist of kept routes so all `~1,600+` deleted/pruned URLs return `HTTP 410 Gone` after disk removal.

### Violation 3 [HIGH — Source-of-Truth Parity & 12h Cron Overwrite]: Incomplete Safari/Entity Fixes & `sync-geo-and-llms.mjs` Conflict
- **Location:** `m4_roadmap_patches_copy.md:757-781` (`P0-4`), `m4:2471` (`P2-3`), and missing diffs.
- **Observation:**
  1. `m4:757-781` edits `website/pad.xml` through line `41`, leaving `pad.xml:40` (`<Program_OS_Support>...iOS...</Program_OS_Support>`) and `pad.xml:42` (`Safari (macOS &amp; iOS) ... support`) claiming Safari/iOS is live. Meanwhile, `server.js:8418-8424` runs `scripts/sync-geo-and-llms.mjs` every 12 hours, overwriting `website/pad.xml` (`:432`), `llms.txt` (`:233`), and `llms-full.txt` (`:336`) until `P2-3`.
  2. `website/index.html:45`, `website/download.html:36`, `website/de/index.html:38` JSON-LD `operatingSystem` fields still list `Safari (macOS & iOS)` and `iOS`, and `extension/welcome.html:758` advertises `+ iOS/Android DNS Companion` (vs `ios-app.html:407` `Planned`), with no diffs in `m4`.
  3. The `22` bare `| SWEEPR` `<title>` tags (`test-lab.html:7`, `tools/index.html:7`, `vs/index.html:7`, `guides/index.html:7`, `setup/index.html:7`, etc.) and `website/index.html:7,25,32,35,40,676` (`"SWEEPR Deepblock"`) lack ready-to-paste diffs.
- **Required Fix:** Fix/disable `sync-geo-and-llms.mjs` in `P0-4`/`P0-5`, patch `pad.xml:6, 29, 40, 42`, patch `index.html:45` / `download.html:36` / `de/index.html:38` JSON-LD + `extension/welcome.html:758`, and add explicit diffs for all `22` `| SWEEPR` `<title>`s.

### Violation 4 [HIGH — Mobile Ergonomics, Tap Targets, Contrast & Demo Tooltip Specs]: CSS Specificity Failures & Short Tooltips
- **Location:** `m4_roadmap_patches_copy.md:1223-1304` (`P1-2`), `m4:1367-1372` (`P1-3`), `m4:1407-1417, 1768-1781, 2239` (Section 3 drafts), `m4:1694` (`order.html`).
- **Observation:**
  1. `style.css` rule `main p, main li { font-size: 1rem; ... }` `(0,0,2)` is overridden by `sweepr-tailwind.min.css` `.text-xs` (`12px`) and `.text-sm` (`14px`) `(0,1,0)` on existing pages and in `m4`'s own Section 3 drafts (`m4:1407, 1412, 1417, 1768, 1775, 1781, 2239`).
  2. `website/index.html:170, 186` (`#langDropdownBtn`, `a[href="/login"]`) carry `!h-9` (`height: 2.25rem !important` = `36px`), overriding `style.css` `height: 48px`.
  3. `website/order.html:723` (`#submitBtn` `.btn-purchase` `#10b981 -> #059669`, `2.54:1–3.77:1`) and `:334` (`bg-emerald-600 text-white`, `3.77:1`) fall below `>= 4.5:1` and are unpatched.
  4. All 6 demo tooltips (`m4:1367-1372`) are `19–23` words (`23, 21, 19, 19, 21, 20`), below `25–30` words/tooltip.
  5. `order.html:735` checkout trust/review addition (`m4:1694`) is a prose placeholder without a concrete markup diff.
- **Required Fix:** Remove `!h-9` from `#langDropdownBtn` / `/login`, enforce `text-base` (`16px+`) and `max-w-prose` across `<main>` templates and `m4` Section 3 drafts, patch `order.html` `.btn-purchase` and `bg-emerald-600` CTAs to `>= 4.5:1` (`#047857`/`#065f46`), expand all 6 demo tooltips to `25–30` words, and provide a concrete `order.html:735` diff for verified customer quotes.

---

## 3. Verified Passing Controls & Repo Safety Evidence
- `git -C c:\Users\Benjamin\Downloads\adblocker branch -a`: `* main`, `backup/pre-m1-c9b4d3e0`, `backup/pre-reconcile-1689353d` (no `feat/ssr-ssg-seo-upgrade` branch).
- `git -C c:\Users\Benjamin\Downloads\adblocker log -n 5 --oneline`: HEAD at `065dbf1d`; newest `.html` mtimes `11/30/2026`; only `data\sweepr-crm.db-shm` touched at `2026-12-01T20:05:22Z` (M1 read). Zero M4 modifications.
- Exact line-number parity verified across `order.html`, `nav.js`, `server.js` (except `5034-5072`), `extension/manifest.json`, `extension/background.js`, `privacy.html`, `support.html`, `refund.html`, `solutions/1337x-*`, `solutions/investing-tradingview-*`, `de/index.html`, `setup/thorium-*`, `tools/browser-ram-calculator.html`, `i18n.js`, `scripts/gsc-ga4-cloud-sync.mjs`, `package.json`, and `.github/workflows/*.yml`.
- Prune-Before-Launch gate, `/ai-info` replacing `/llms.txt` (`410`), `2026-11-20` Disavow removal, 7-day wait rule, Gary Illyes benchmarks, and zero fabricated checkout testimonials / zero Section 3 em-dashes verified.
