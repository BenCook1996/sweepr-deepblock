# Milestone 4 Gate Audit v2 Report — CRO, Source-of-Truth, 410 Coverage & Compliance

**Audit Date (UTC):** 2026-12-01T22:29:00Z  
**Auditor:** `teamwork_auditor` (Milestone 4 Gate Auditor v2)  
**Work Product Audited:** `C:\Users\Benjamin\teamwork_projects\sweeprdeepblock_seo_audit\m4_roadmap_patches_copy.md` (`4,635` lines)  
**Prior Rejection Baseline:** `C:\Users\Benjamin\teamwork_projects\sweeprdeepblock_seo_audit\m4_auditor_gate.md` (`INTEGRITY VIOLATION — 4 BLOCKING DEFECTS`)  
**Target Repository (Read-Only):** `c:\Users\Benjamin\Downloads\adblocker`  
**Integrity Mode (`ORIGINAL_REQUEST.md:6`):** `development`  
**Audit Scope (`<audit_paths>`):** `C:\Users\Benjamin\teamwork_projects\sweeprdeepblock_seo_audit\m4_roadmap_patches_copy.md`, `C:\Users\Benjamin\teamwork_projects\sweeprdeepblock_seo_audit\m4_auditor_gate.md`, `C:\Users\Benjamin\.gemini\antigravity\brain\428f66e7-223a-4876-899d-1d902e9f5830\scratch\.agents\teamwork\ORIGINAL_REQUEST.md`, and read-only verification against `c:\Users\Benjamin\Downloads\adblocker` (`server.js`, `scripts/sync-geo-and-llms.mjs`, `website/pad.xml`, `website/index.html`, `website/download.html`, `website/de/index.html`, `website/order.html`, `website/style.css`, `website/sweepr-tailwind.min.css`, `extension/welcome.html`, `website/**/*.html`).

## **AUDIT VERDICT: CLEAN**

All **4 blocking violations** cited in `m4_auditor_gate.md` are empirically resolved in `m4_roadmap_patches_copy.md` (`4,635` lines). Every unified diff block across `server.js` (`18` diff blocks / `25` hunks) and all `71` non-`server.js` diff blocks matched verbatim against live files in `c:\Users\Benjamin\Downloads\adblocker` (`0` failures), `node --check` passed on both fully patched `server.js` and `scripts/sync-geo-and-llms.mjs`, `isGone410Route()` + `301` maps cover **`1,813 / 1,813` (`100.0%`)** of HTML files on disk with `0` accidental `404`s, all Safari/entity/cron/title parity patches are complete, all mobile ergonomics / contrast / tooltip / checkout review requirements pass, and `main` in `c:\Users\Benjamin\Downloads\adblocker` remains completely untouched.

---

## 1. Forensic Verification Checklist Summary

| Checklist Item | Prior Status (`v1`) | Verified `v2` Status | Empirical Result |
|---|---|---|---|
| **1. Violation 1: OpenAI CAPI & `server.js` Syntax** | FAIL | **PASS** | `P0-1` Diff #3 (`m4:315-488`) replaces full blocks `server.js:4960-5004` (`4962-5002`) and `5032-5150` (`5034-5148`). Applying all `18` `server.js` diff blocks passes `node --check` (`0` errors) with **`0`** remaining `OPENAI_PIXEL_ID`, `ads.openai.com`, `OPENAI_CONVERSIONS`, `adPixels`, `fbq`, `rdt`, `uetq`, or `oaiq` hits. |
| **2. Violation 2: `isGone410Route()` 100% Coverage** | FAIL | **PASS** | `KEPT_HTML_ROUTES` (`111` routes) + `GONE_410_PATHS` (`18`) + `EXPLICIT_CONSOLIDATION_REDIRECTS` (`8`) + `PILLAR_CONSOLIDATION_TARGETS` (`58` incl. 3 Fandom/SoundCloud `301`s in `P0-3`) cover **`1,813 / 1,813`** HTML files: **`kept = 104`**, **`301 = 66`**, **`410 = 1,643`**, **`uncovered (404) = 0`**, conflicts = `0`, bad targets = `0`. |
| **3. Violation 3: Safari / Entity / 12h Cron Parity** | FAIL | **PASS** | `sync_geo_and_llms` cron removed (`server.js:8418-8424`); `scripts/sync-geo-and-llms.mjs` fixed (`llms*.txt` writes disabled, `pad.xml` + `supportedBrowsers` Safari review status, `node --check` passes); `pad.xml` (`6, 29, 40, 42` + `5, 9, 34, 41, 59, 60, 61`), JSON-LD `operatingSystem` (`index.html:45`, `download.html:36`, `de/index.html:38`), `extension/welcome.html:758,916`, and **`21`** immediate `\| SWEEPR` `<title>`s (`#22` `thorium` gated post-CNI) all patched cleanly. |
| **4. Violation 4: Mobile Ergonomics, Contrast, Tooltips & Checkout Review** | FAIL | **PASS** | `!h-9` removed from `index.html:170,186` (`!h-11` -> `!h-12` on `:679`); `style.css` `(0,1,2)` rules (`main p.text-xs`, `main p.text-sm`, etc.) beat Tailwind `(0,1,0)`; Section 3 drafts use `text-base` prose; `order.html` `.btn-purchase` (`#047857 -> #065f46`, `5.48:1–7.68:1`) & `bg-emerald-700` (`#047857`, `5.48:1`) pass `>= 4.5:1`; `order.html:731-746` concrete diff has `0` fake quotes; all 6 demo tooltips are **`26–27` words** (`25–30` target). |
| **5. Repo Safety & Forensics** | PASS | **PASS** | `git branch -a` shows only `* main` + pre-existing backups (`HEAD 065dbf1d`); mtime scan `> 2026-12-01T19:30:00Z` shows only `data\sweepr-crm.db-shm` (`2026-12-01T20:05:22.323Z`); `0` edits to `c:\Users\Benjamin\Downloads\adblocker`. |

---

## 2. Detailed Forensic Verification Evidence

### Phase Results (General Project Profile — `development` Mode)

- **Hardcoded output / Facade / Fabricated verification output checks:** **PASS** — Every line number, file count, and diff in `m4_roadmap_patches_copy.md` corresponds to verified live source files; `order.html:731-746` explicitly uses `[INSERT VERIFIED CWS OR TRUSTPILOT QUOTE: DO NOT FABRICATE]` (`m4:3588`) rather than inventing testimonials.
- **Pre-populated artifact check:** **PASS** — `Get-ChildItem -Path "C:\Users\Benjamin\teamwork_projects\sweeprdeepblock_seo_audit" -File` contains only milestone/gate markdown deliverables (`m1_*`, `m3_*`, `m4_*`), zero fabricated logs or test outputs.
- **Build / Syntax verification:** **PASS** — Temporary simulation applying all `18` `server.js` diff blocks (`25` hunks) and all `71` non-`server.js` diff blocks matched verbatim (`0` failures); `node --check` exited `0` on both patched `server.js` and patched `scripts/sync-geo-and-llms.mjs`.

### Evidence Extracts

#### Check 1: OpenAI CAPI & `server.js` Syntax (`P0-1`, Diff #3, `m4:243-489`)
- Hunk `@@ -4960,45 +4960,5 @@` (`m4:315-362`) removes `server.js:4962-5002` (`openAiCapiKey`, `openAiPixelId`, `openAiEndpoint`, `fetch(openAiEndpoint, ...)`).
- Hunk `@@ -5032,119 +5032,8 @@` (`m4:364-488`) removes the entire `/api/conversions/openai` block `server.js:5034-5148` (both the CRM/GA4 relay AND the OpenAI CAPI relay closing at `5148`), replacing it with a clean `410` JSON response (`ad_pixels_retired`).
- Post-patch verification:
  - `node --check server.fullpatched.mjs` -> exit `0`
  - Remaining grep hits for `OPENAI_PIXEL_ID|ads\.openai\.com|OPENAI_CONVERSIONS|adPixels|fbq|rdt|uetq|oaiq` -> `0`

#### Check 2: `isGone410Route()` 100% Coverage (`P0-3`, Diff #1, `m4:549-831`)
- `m4:564-569` adds the 3 Fandom/SoundCloud `301` redirects into `PILLAR_CONSOLIDATION_TARGETS` (`server.js:2216-2218`, fixing the trailing comma on `:2217`).
- `m4:765-768` checks `PILLAR_CONSOLIDATION_TARGETS.get(cleanKey)` in-memory inside `resolveConsolidationRedirect()` before `fs.statSync`.
- `m4:590-746` adds `GONE_410_PATHS` (`18`), `KEPT_HTML_ROUTES` (`111`, intentionally keeping `/glossary` hub per M3), and `isGone410Route()` invoked before `fs.realpathSync` (`m4:807-809, 823-825`).
- Exhaustive simulation across all `1,813` `.html` files in `c:\Users\Benjamin\Downloads\adblocker\website`:
  - `kept (200)`: `104`
  - `301 redirects`: `66` (`8` explicit + `58` pillar consolidations)
  - `410 gone`: `1,643`
  - `Uncovered (accidental 404s)`: `0`
  - `Redirect/410/Kept conflicts`: `0`
  - `301 targets missing from KEPT_HTML_ROUTES or marked 410`: `0`

#### Check 3: Safari / Entity / 12h Cron Parity (`P0-4`, `m4:1096-1931`)
- `server.js:8418-8424`: `sync_geo_and_llms` cron entry removed (`m4:1160-1177`).
- `scripts/sync-geo-and-llms.mjs`: `llms.txt` (`:233`) & `llms-full.txt` (`:336`) writes disabled; `pad.xml` template (`:348-406`) and `supportedBrowsers` (`:476`) updated; `node --check` exited `0`.
- `website/pad.xml`: lines `5, 6, 9, 29, 34, 40, 41, 42, 59, 60, 61` updated cleanly (`Sweepr DeepBlock`, `Program_Cost_Dollars` `35.99`, `iOS` removed from `Program_OS_Support`, Safari marked `in App Store review`).
- JSON-LD `operatingSystem` & brand name fixed in `website/index.html:45` (`m4:1307-1313`), `website/download.html:36` (`m4:1344-1345`), and `website/de/index.html:38` (`m4:1356-1357`).
- `extension/welcome.html:758, 916` (`m4:1363-1379`) removes `+ iOS/Android DNS Companion` and replaces `"our UK engineering support team"` with `"me (Benjamin Cook, UK solo developer)"`.
- Bare `| SWEEPR` `<title>` scan across all `1,813` HTML files: `22` kept routes carry `| SWEEPR</title>`. All `21` immediate targets have verified diffs at `m4:1384-1931`; `#22` (`website/setup/thorium-chromium-browser.html`) is explicitly gated until post-CNI indexation recovery (`m4:1382, 4474-4478`).

#### Check 4: Mobile Ergonomics, Contrast, Tooltips & Checkout Review (`P1-2`, `P1-3`, `P1-6`, Section 3)
- `website/index.html:170, 186` (`m4:2503-2525`): `!h-9` removed from `#langDropdownBtn` and `a[href="/login"]`; `:679` (`m4:1333`) replaces `!h-11` with `!h-12 min-h-[48px]`; `style.css:109-118, 152-154, 295-311` sets `48px` height/min-width.
- `website/style.css` (`m4:2613-2622`): `main p, main li, main p.text-xs, main p.text-sm, main li.text-xs, main li.text-sm` has `(0,1,2)` specificity, beating `sweepr-tailwind.min.css` `.text-xs` (`0,1,0`), `.text-sm` (`0,1,0`), and `.sm\:text-sm` (`0,1,0`) (all verified non-`!important` in `sweepr-tailwind.min.css`).
- Section 3 prose drafts (`m4:3664-4466`): all new/rewritten `<main>` prose uses `text-base` (`16px`). (Four unchanged context lines in `support.html:4055, 4062, 4083, 4101` retain existing `text-xs`/`text-sm` classes in the diff context and are overridden to `1rem` by the new `style.css` `(0,1,2)` rule.)
- `website/order.html` contrast (`m4:2631-2674`): `.btn-purchase` (`#047857 -> #065f46` = **`5.48:1 – 7.68:1`** vs `#ffffff`; hover `#065f46 -> #064e3b` = **`7.68:1 – 9.72:1`**) and `bg-emerald-700` (`#047857` = **`5.48:1`** at `order.html:334` and `:1213`) all clear WCAG AA `>= 4.5:1`.
- `website/order.html:731-746` (`m4:3560-3600`): concrete unified diff verified verbatim with `[INSERT VERIFIED CWS OR TRUSTPILOT QUOTE: DO NOT FABRICATE]` (`0` fabricated reviews).
- 6-step demo tooltips (`m4:2740-2745`):
  - Step 1: **27 words**
  - Step 2: **26 words**
  - Step 3: **27 words**
  - Step 4: **26 words**
  - Step 5: **27 words**
  - Step 6: **26 words**

#### Check 5: Repo Safety
- `git -C c:\Users\Benjamin\Downloads\adblocker branch -a`: `* main`, `backup/pre-m1-c9b4d3e0`, `backup/pre-reconcile-1689353d` (`HEAD 065dbf1d`).
- Filesystem mtimes `> 2026-12-01T19:30:00Z`: only `data\sweepr-crm.db-shm` (`2026-12-01T20:05:22.323Z`, from M1 read). Zero edits by M4.

---

## 3. Non-Blocking Implementation Advisories (For Execution Phase)
1. **Precompiled Tailwind Utility Classes:** `website/sweepr-tailwind.min.css` is precompiled and does not currently contain `.min-h-\[48px\]`, `.min-w-\[48px\]`, `.!h-12`, or `.max-w-prose`. While `style.css` already enforces `48px` on `#langDropdownBtn`, `/login`, `.btn`, `footer a`, `nav[aria-label="Breadcrumb"] a`, and `max-width: 72ch` on `main p, main li`, also add `.mobile-nav-link, .min-h-\[48px\] { min-height: 48px; }` (and `.max-w-prose { max-width: 72ch; }`) to `website/style.css` when applying `P1-2` so non-`.btn` links/labels on `/welcome`, `/uninstall`, and Next-Step Cards inherit `48px` cleanly without needing a Tailwind rebuild.
2. **`sync-geo-and-llms.mjs:440` & `KEPT_HTML_ROUTES` `/releases`:** When `P2-3` pivots `scripts/sync-geo-and-llms.mjs` to maintain `/ai-info`, also update `geoFeed.description` at line `440` so it does not mention live `Safari (macOS & iOS)`, and optionally add `/releases` to `KEPT_HTML_ROUTES` for documentation parity (root routes already pass `isGone410Route()` as `false`).
