# Sweepr DeepBlock SEO & Growth Ledger (`notes.md`)

**Owner:** Benjamin Cook (UK Sole Trader)  
**Property:** `https://sweeprdeepblock.com` (`sc-domain:sweeprdeepblock.com`)  
**Last Updated:** 2026-12-03 UTC

## 1. Canonical Source of Truth (Never Drift)
- **Unified SVO Sentence:** "Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs."
- **Engine:** `v1.4.0` | `36,019` static DNR rules (`5` rulesets) | `100` OTA rules | `160` CMPs | `229` stripped query params
- **Pricing (GBP):** 7-day no-card Pro trial -> Day 8 gates; £1.99 1st mo -> £4.99/mo | £19.99/6mo | £29.99/yr flat | £89.99/yr Complete Suite | 5 devices | 14-day refund | 1-click `/login` cancel
- **Platforms:** Live on Chrome, Edge, Brave, Opera, Firefox (Desktop & Android). Safari (macOS & iOS) = App Store review.

## 2. Prune-Before-Launch Gate Status
- [x] `P0-1` (Local Code): Ad pixels (`fbq`, `rdt`, `uetq`, `oaiq`), cross-site UTMs & `sweepr-vpn-*` removed (`56b0b38e`) — **pending live production deploy**.
- [x] `P0-2` (Local Code): Cloudflare `Vary` fixed in `server.js` (`Vary: Accept-Encoding`, `CDN-Cache-Control` omitted on sensitive/ios-app pages) — **pending live deploy & Cloudflare `cf-cache-status: HIT` / TTFB `< 150ms` verification**.
- [x] `P0-3` (Local Code): Allowlist-driven `HTTP 410 Gone` (`KEPT_HTML_ROUTES`, keeping `/glossary` hub per M3) wired in `server.js`, `1,709` purged/stub/`/site/*`/mockup HTML files + `llms*.txt` deleted locally (`56b0b38e`), `/site` links scrubbed, `scripts/indexnow-410-ping.mjs` created, `.html` 1-hop `410` carryover fixed — **BLOCKED ON LIVE:** pending production deploy, deletion of `sitemap-consolidations.xml` & `sitemap-sites.xml` in GSC UI, firing IndexNow `410` pings, and Googlebot `410` recrawl verification.
- [x] `P0-4` (Local Code): Sole-trader entity & SOT sync (`Benjamin Cook`, `36,019` static DNR rules, `160` CMPs, `229` stripped params, Chrome/Edge/Firefox/Opera live vs Safari App Store review) applied across `extension/`, `safari/`, `website/`, `pad.xml`, `geo-benchmark-feed.json` (`56b0b38e`).
- [x] `P0-5` (Local Code): `scripts/deepblock-seo-drip.mjs` deleted; `scripts/gsc-ga4-cloud-sync.mjs` rollup & scheduled workflows hardened (`56b0b38e`).
- [x] `P0-6` (Local Code): Curated BOFU footer hub, `<h1>`..`<h3>` hierarchy, and mobile tap/contrast/overflow fixes applied across M1 (`56b0b38e`) and M2 (`b9698ad5`).
- [x] `P1-1..P1-6` (Local Code): Speculation rules, mobile nav drawer & ergonomics, Glue Status Card + 6-step interactive demo, rewritten `FKGL <= 8.5` copy, `/welcome` & `/uninstall`, staged `/ai-info` `/deals` `/reddit` `/releases`, `/tools/test-lab` isolation, `robots.txt` AI search vs training split committed (`b9698ad5`).
- [x] `P2..P4` (M3 Code-Ready Local):
  - `P2-1`: WebP assets & `<picture>`/`srcset`, `Cache-Control: public, max-age=31536000, immutable` on static assets in `server.js`.
  - `P2-2`: Staged `/videos` hub + 5 Watch Pages (`VideoObject` JSON-LD + transcripts + embed hooks; held out of `sitemap.xml`).
  - `P2-3`: 8 adult-site seeds removed from `server.js`; `scripts/daily-50-seo-pages.mjs` frozen (`DAILY_50_FROZEN = true`); `scripts/daily-seo-pagespeed-audit.mjs` split into `--read-only` (default) vs `--draft-pr`; `scripts/sync-geo-and-llms.mjs` pivoted off `llms.txt`; `scripts/gsc-consolidation-redirect-guard.mjs` extended with `410` purge-route verification; 3 `.agents/workflows/*.md` specs added.
  - `P2-4`: `/api/benchmarks.csv`, `/benchmarks.csv`, `/api/benchmarks.json`, `/benchmarks.json` live in `server.js`; staged `/faq` hub + Wave 1 PAA pages (`3:1` BOFU ratio, held out of `sitemap.xml`); `thorium` `<title>` and 9-URL cookie cluster preserved behind gate.
  - `P2-5`: Unfolded `<details>` across all 18 `/setup/*` pages; `/solutions/*` de-templated with `<main>` WebP screenshots & `crunchyroll` browser-only scope (`1337x` & ranking winners protected).
  - `P3-1..P3-5` & `P4-1..P4-4`: `Accept: text/markdown` on `/ai-info` & `/benchmarks`; `mobile/android/AndroidManifest.xml` `1.4.0`; `.agents/directory-submission-kit.md`, `.agents/seo-for-good-community-guide-draft.md`, `.agents/wave2-bofu-and-geo-specs.md`; staged `en-AU`/`en-CA`/`en-IE`/`en-NZ` drafts (held out of `sitemap.xml`); `OPERATOR_CHECKLIST.md` created for all external/manual/multi-week-gated items.
- [ ] **GATE CLEARED? (HELD):** Only after live deploy, GSC legacy sitemap deletion, IndexNow `410` pings, and verified Googlebot `410` recrawl clears in production: submit `/ai-info`, `/deals`, `/reddit`, `/releases`, `/videos/*`, and Wave 1 `/faq/*` to `website/sitemap.xml` / IndexNow.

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
| Pending deploy | `P0-3` | `410` purge + `1337x` restore | Discovery `20h`, Deindex `1-3w` | `2026-12-22` | Local code committed (`56b0b38e`); pending live deploy & recrawl |
| Pending deploy | `P1-5 / P1-6` | `/welcome`, `/uninstall`, staged `/ai-info` `/deals` `/reddit` `/releases`, `/tools/test-lab` isolation, `robots.txt` AI search vs training split | Discovery `20h`, Canonical `1-3w` | `2026-12-24` | Local code committed (`b9698ad5`); staged URLs held from `sitemap.xml` until `P0-3` gate clears |
| Pending deploy | `P2-P4 (M3)` | WebP + `31536000` TTL, staged `/videos/*` & `/faq/*` & `en-AU/CA/IE/NZ`, `/benchmarks.{csv,json}`, `Accept: text/markdown`, automation split & freeze | Discovery `20h`, Refresh `~1m` | `2027-01-05` | Code-ready locally; staged routes held from `sitemap.xml` behind Prune-Before-Launch Gate |
