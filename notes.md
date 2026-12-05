# Sweepr DeepBlock SEO & Growth Ledger (`notes.md`)

**Owner:** Benjamin Cook (UK Sole Trader)  
**Property:** `https://sweeprdeepblock.com` (`sc-domain:sweeprdeepblock.com`)  
**Last Updated:** 2026-12-04T00:40Z UTC (M5 Iter 2 `v1.4.1` Parity Sync; M4 Iter 4 Live `6bf5064f` / `18999fe5`)

## 1. Canonical Source of Truth (Never Drift)
- **Unified SVO Sentence:** "Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs."
- **Engine:** `v1.4.1` | `36,019` static DNR rules (`5` rulesets) | `100` OTA rules | `160` CMPs | `229` stripped query params
- **Pricing (GBP):** 7-day no-card Pro trial -> Day 8 gates; £1.99 1st mo -> £4.99/mo | £19.99/6mo | £29.99/yr flat | £89.99/yr Complete Suite | 5 devices | 14-day refund | 1-click `/login` cancel
- **Platforms:** Live on Chrome, Edge, Brave, Opera, Firefox (Desktop & Android). Safari (macOS & iOS) = App Store review.
- **Not in `v1.4.1`:** AI-slop/scam search-result filtering and fake-shop warnings. `extension/background.js:290-300` only stores a remote `extraSlopDomains` list; no content script uses it. Never claim these features (correction 4 Dec 2026; site claims removed in `P0-7`).

## 2. Prune-Before-Launch Gate Status
- [x] `P0-1` (Live Verified `6bf5064f` / `18999fe5`): Ad pixels (`fbq`, `rdt`, `uetq`, `oaiq`), cross-site UTMs & `sweepr-vpn-*` removed (`56b0b38e`) and verified `0` hits on live `/pricing` & `/`.
- [x] `P0-2` (Live Verified `6bf5064f` / `ed12275c` v4): Cloudflare `Vary: Accept-Encoding`, `CDN-Cache-Control` / `Cache-Control: private, no-store` anti-poisoning on sensitive/install/markdown routes, Free-plan Cache Ruleset `ed12275c3c81408fb1ec77c6cc23f84a` `version: "4"` + zone purge live (`cf-cache-status: HIT`, verified warm TTFB `0.025s–0.056s` `< 0.15s`, `120/120` `/download?*` & `Accept: text/markdown` `DYNAMIC` anti-poisoning verified).
- [x] `P0-3` (Live Deployed `6bf5064f` — Awaiting `1–3w` Googlebot Recrawl): Allowlist `HTTP 410 Gone` (`KEPT_HTML_ROUTES`), `/site` scrub, `1337x` `index, follow`, GSC legacy sitemaps deleted (`sitemap-sites.xml` & `sitemap-consolidations.xml` -> `204`, only `sitemap.xml` `98` URLs active), and `1,645` `410`-only IndexNow pings fired (`4` batches, all `HTTP 200` at `2026-12-03T13:39Z`). **GATE HELD** pending Googlebot `410` recrawl & `>= 85%` indexation recovery.
- [x] `P0-4` (Live Deployed `6bf5064f`): Sole-trader entity & SOT sync (`Benjamin Cook`, `36,019` static DNR rules, `160` CMPs, `229` stripped params, Chrome/Edge/Firefox/Opera live vs Safari App Store review) live on production (`56b0b38e`); store artifact uploads remain in `OPERATOR_CHECKLIST.md`.
- [x] `P0-5` (Live Verified `2026-12-03T13:43Z`): `scripts/deepblock-seo-drip.mjs` deleted; `scripts/gsc-ga4-cloud-sync.mjs` ran cleanly against Railway CRM (`['date','query','page']`, `4` rows, `HTTP 200`, `0` inflation).
- [x] `P0-6` (Live Deployed `6bf5064f`): Curated BOFU footer hub, `<h1>`..`<h3>` hierarchy, and mobile tap/contrast/overflow fixes live (`56b0b38e`, `b9698ad5`, `6bf5064f`).
- [x] `P1-1..P1-6` (Live Deployed `6bf5064f`): Speculation rules, mobile nav drawer & ergonomics, Glue Status Card + 6-step interactive demo, rewritten `FKGL <= 8.5` copy, `/welcome` & `/uninstall`, staged `/ai-info` `/deals` `/reddit` `/releases` (held out of `sitemap.xml`), `/tools/test-lab` isolation, `robots.txt` AI search vs training split live (`b9698ad5`, `6bf5064f`).
- [x] `P2..P4` (Live Deployed `6bf5064f`, Staged Routes Held Pre-Gate):
  - `P2-1`: WebP assets & `<picture>`/`srcset`, `Cache-Control: public, max-age=31536000, immutable` on static assets in `server.js`.
  - `P2-2`: Staged `/videos` hub + 5 Watch Pages (`VideoObject` JSON-LD + transcripts + embed hooks; held out of `sitemap.xml`).
  - `P2-3`: 8 adult-site seeds removed from `server.js`; `scripts/daily-50-seo-pages.mjs` frozen (`DAILY_50_FROZEN = true`); `scripts/daily-seo-pagespeed-audit.mjs` split into `--read-only` (default) vs `--draft-pr`; `scripts/sync-geo-and-llms.mjs` pivoted off `llms.txt`; `scripts/gsc-consolidation-redirect-guard.mjs` extended with `410` purge-route verification; 3 `.agents/workflows/*.md` specs added.
  - `P2-4`: `/api/benchmarks.csv`, `/benchmarks.csv`, `/api/benchmarks.json`, `/benchmarks.json` live in `server.js`; staged `/faq` hub + Wave 1 PAA pages (`3:1` BOFU ratio, held out of `sitemap.xml`); `thorium` `<title>` and 9-URL cookie cluster preserved behind gate.
  - `P2-5`: Unfolded `<details>` across all 18 `/setup/*` pages; `/solutions/*` de-templated with `<main>` WebP screenshots & `crunchyroll` browser-only scope (`1337x` & ranking winners protected).
  - `P3-1..P3-5` & `P4-1..P4-4`: `Accept: text/markdown` on `/ai-info` & `/benchmarks`; `mobile/android/AndroidManifest.xml` `1.4.0` (synced to `1.4.1` / `versionCode=27` in M5 Iter 2); `.agents/directory-submission-kit.md`, `.agents/seo-for-good-community-guide-draft.md`, `.agents/wave2-bofu-and-geo-specs.md`; staged `en-AU`/`en-CA`/`en-IE`/`en-NZ` drafts (held out of `sitemap.xml`); `OPERATOR_CHECKLIST.md` updated for M4 live execution (CRM Changelog IDs `258–261`) and M5 Iter 2 `v1.4.1` cross-platform parity sync.
- [ ] **GATE CLEARED? (HELD):** Live deploy, GSC legacy sitemap deletion, and IndexNow `410` pings are complete (`2026-12-03`); Gate 1 stays **HELD** until Googlebot `410` recrawl (`1–3w`) and `>= 85%` indexation recovery clear in production before submitting `/ai-info`, `/deals`, `/reddit`, `/releases`, `/videos/*`, and Wave 1 `/faq/*` to `website/sitemap.xml` / IndexNow.

## 3. Protected Winners (Do Not Break)
- `/solutions/1337x-torrent-indexer-block-video-ads` (Pos `2.00` `1337x ads` — restored `index, follow` + `sitemap.xml` ONLY; keep slug/target/`<title>`/`<h1>`/body copy intact)
- `/setup/thorium-chromium-browser` (`4` clicks — `<title>` CTR test ONLY after CNI -> `Indexed`; keep slug/`<h1>`/body copy intact)
- `/setup/brave-macos-apple-silicon` (`1` click, `Indexed` — keep slug/`<title>`/`<h1>`/core copy intact)
- `/solutions/fandom-game-wikis-reduce-browser-ram-usage` (`1` click — keep; `301` cannibal siblings here)
- `/solutions/geeksforgeeks-dev-portals-block-video-ads` (`1` click — keep)
- `/solutions/investing-tradingview-charts-filter-ai-slop-and-scams` (Sole GenAI imp — do not `410`, keep `index, follow`)

## 4. Dead-Ends & Retired Tactics
- `deepblock-seo-drip.mjs` (`8,237` historical paste rows) — permanently retired (`P0-5`).
- `2026-11-20` GSC Disavow (3 domains with 0 Manual Actions) — **Operator Checklist:** verify/clear `disavow` file in Google Search Console Disavow Links UI (`0` manual actions).
- `/llms.txt` & `/llms-full.txt` — permanently retired (`HTTP 410 Gone`) in favor of `/ai-info` (`<dl>/<dt>/<dd>` Brand Fact Sheet, held out of `sitemap.xml` until `P0-3` gate clears).
- `/test-lab` — consolidated via `301` to `/tools/test-lab` (`P1-6`).
- `scripts/daily-50-seo-pages.mjs` — permanently frozen (`DAILY_50_FROZEN = true`, `P2-3`).

## 5. Active Experiments & Gary Illyes Checkpoints
| Deploy Date | Change ID | Summary | Expected Window (Gary Illyes) | Checkpoint Date | Outcome |
|---|---|---|---|---|---|
| `2026-12-03` (`6bf5064f2c29b55d687df56fd47d0e009764e174`) | `P0-3` | `410` purge + `1337x` restore + GSC/IndexNow sync | Discovery `20h` (`2026-12-04`), Deindex `1-3w` (`2026-12-24`) | `2026-12-24` | Deployed `18999fe5-7f31-4f45-aae3-76ec62aea346` (`SUCCESS`); CF Ruleset `ed12275c` `version: "4"` (`0.025s–0.056s` warm TTFB, `120/120` `/download?*` & `Accept: text/markdown` `DYNAMIC`); GSC legacy sitemaps deleted; `1,645` IndexNow `410` pings `200 OK`; CRM IDs `258`, `261` — awaiting Googlebot recrawl |
| `2026-12-03` (`6bf5064f2c29b55d687df56fd47d0e009764e174`) | `P1-5 / P1-6` | `/welcome`, `/uninstall`, staged `/ai-info` `/deals` `/reddit` `/releases`, `/tools/test-lab` isolation, `robots.txt` AI search vs training split | Discovery `20h`, Canonical `1-3w` | `2026-12-24` | Live on `18999fe5-7f31-4f45-aae3-76ec62aea346` (CRM ID `259`); staged URLs held from `sitemap.xml` until `P0-3` gate clears |
| `2026-12-03` (`6bf5064f2c29b55d687df56fd47d0e009764e174`) | `P2-P4 (M3)` | WebP + `31536000` TTL, staged `/videos/*` & `/faq/*` & `en-AU/CA/IE/NZ`, `/benchmarks.{csv,json}`, `Accept: text/markdown`, automation split & freeze | Discovery `20h`, Refresh `~1m`, Outcome `60d` (`2027-02-01`) | `2027-02-01` | Live on `18999fe5-7f31-4f45-aae3-76ec62aea346` (CRM ID `260`); staged routes held from `sitemap.xml` behind Prune-Before-Launch Gate |
| `2026-12-04` (M5 Iter 2/3) | `P0-4 / P3-3 (v1.4.1)` | Full `v1.4.1` cross-platform parity (`.exe` SHA-256 `9AD9CB17...`, `.apk` `v1.4.1`/`27`, Safari `141`, Winget/Choco, feeds, `127` HTML files, tests) + `releases.html:172` Safari App Store review SOT fix | Immediate deploy + CF purge | `2026-12-04` | Deployed `7ec2cfee` / Railway `4f27015c` / CRM `ID 265` + final `releases.html` fix (`0` SEO errors, `0` stale schema, `57/57` unit, `T1-06`/`T1-13`/`T4-08` & `4/4` `e2e-seo-master` PASS); Prune-Before-Launch Gate remains HELD on `1–3w` recrawl |
| `PENDING` (owner: set to the deploy date) | `P1-27 / CRM-install-param` | /de, /fr, /es chrome translated; hrefs unchanged. `cta_text` changes: sticky bar "Install Now" to "7 Tage gratis testen" / "Essayer 7 jours gratuits" / "Probar gratis 7 días" and nav "Add to Browser" to "Zum Browser hinzufügen" / "Ajouter au navigateur" / "Añadir al navegador" (`extension_install_started`); drawer and footer labels (`cta_click` for /tools/test-lab, /pricing). Hero `/order?plan=annual`, `/order?plan=suite_annual` and Test Lab buttons removed (2-CTA hero; `select_item` from these hubs now only comes from the price grid). | GA4 annotation on deploy day (TR-45) | Deploy + 14 days | Pending deploy |
| `PENDING` (owner: set to the deploy date) | `P0-13 / CRM-install-param` | Install CTA labels changed, hrefs unchanged (`/download?install=1`). `extension_install_started.cta_text` changes: `/de` "Kostenlos installieren →" to "7 Tage kostenlos testen →", `/fr` "Installer gratuitement →" to "Essai gratuit de 7 jours →", `/es` "Instalar gratis →" to "Prueba gratis 7 días →", `/solutions/geeksforgeeks-dev-portals-block-video-ads` "Install Free Extension" to "Start 7-Day Free Trial" (TR-45, TR-131). Split reports grouped by cta_text at this date. | Clicks `14d` | Ship date + `14d` | Prepared `2026-12-05`, not yet shipped |
| `PENDING` (owner: set to the date the next extension build is live in the stores) | `P0-20 / CRM-welcome` | Extension welcome opens in front on install and defaults to a 3-step setup checklist; Buy is default only from trial day 5; links to `/welcome`. `welcome_tab_choice` now fires on tab clicks with `welcome_flow: setup_first_v1`. Split `welcome_tab_choice` and `welcome_friction_survey` baselines at this date (TR-17, TR-161). | Onboarding `7d` | Ship date + `14d` | Prepared `2026-12-05`, not yet shipped |
