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
- [x] `P0-6` (Local Code): Curated BOFU footer hub, `<h1>`..`<h3>` hierarchy, and mobile tap/contrast/overflow fixes started (`56b0b38e`) and extended in M2 (`P1-1..P1-6`).
- [ ] **GATE CLEARED? (HELD):** Only after live deploy, GSC legacy sitemap deletion, IndexNow `410` pings, and verified Googlebot `410` recrawl clears in production: submit `/ai-info`, `/deals`, `/reddit`, `/releases` to `website/sitemap.xml` / IndexNow and launch Wave 1 `/faq/*` (10-20 pages max).

## 3. Protected Winners (Do Not Break)
- `/solutions/1337x-torrent-indexer-block-video-ads` (Pos `2.00` `1337x ads` — restored `index, follow` + `sitemap.xml` ONLY; keep slug/target/`<title>`/`<h1>`/body copy intact)
- `/setup/thorium-chromium-browser` (`4` clicks — `<title>` CTR test ONLY after CNI -> `Indexed`; keep slug/`<h1>`/body copy intact)
- `/setup/brave-macos-apple-silicon` (`1` click, `Indexed` — do not alter)
- `/solutions/fandom-game-wikis-reduce-browser-ram-usage` (`1` click — keep; `301` cannibal siblings here)
- `/solutions/geeksforgeeks-dev-portals-block-video-ads` (`1` click — keep)
- `/solutions/investing-tradingview-charts-filter-ai-slop-and-scams` (Sole GenAI imp — do not `410`)

## 4. Dead-Ends & Retired Tactics
- `deepblock-seo-drip.mjs` (`8,237` historical paste rows) — permanently retired (`P0-5`).
- `2026-11-20` GSC Disavow (3 domains with 0 Manual Actions) — **Operator Checklist:** verify/clear `disavow` file in Google Search Console Disavow Links UI (`0` manual actions).
- `/llms.txt` & `/llms-full.txt` — permanently retired (`HTTP 410 Gone`) in favor of `/ai-info` (`<dl>/<dt>/<dd>` Brand Fact Sheet, held out of `sitemap.xml` until `P0-3` gate clears).
- `/test-lab` — consolidated via `301` to `/tools/test-lab` (`P1-6`).

## 5. Active Experiments & Gary Illyes Checkpoints
| Deploy Date | Change ID | Summary | Expected Window (Gary Illyes) | Checkpoint Date | Outcome |
|---|---|---|---|---|---|
| Pending deploy | `P0-3` | `410` purge + `1337x` restore | Discovery `20h`, Deindex `1-3w` | `2026-12-22` | Local code committed (`56b0b38e`); pending live deploy & recrawl |
| Pending deploy | `P1-5 / P1-6` | `/welcome`, `/uninstall`, staged `/ai-info` `/deals` `/reddit` `/releases`, `/tools/test-lab` isolation, `robots.txt` AI search vs training split | Discovery `20h`, Canonical `1-3w` | `2026-12-24` | Local M2 implementation in progress; `/ai-info`, `/deals`, `/reddit`, `/releases` held from `sitemap.xml` until `P0-3` gate clears |
