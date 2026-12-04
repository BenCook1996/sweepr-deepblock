# Sweepr DeepBlock: LLM handover

Written 2026-12-04 for any LLM or engineer picking this project up cold. Read this file first, then `notes.md` and `OPERATOR_CHECKLIST.md`. Everything stated here was verified in the repo, the live site, or tool output during the work described. Items marked UNVERIFIED were not checked.

## 1. What the project is

Sweepr DeepBlock is a Manifest V3 ad blocker, cookie-banner auto-rejector, anti-adblock shield and tab RAM tamer, sold as a freemium subscription. It ships as browser extensions (Chrome, Edge, Firefox, Opera, Safari wrapper), a Windows installer, an Android companion app, and a website with a Node checkout/API server.

- Product name: always "Sweepr DeepBlock" (never the bare word "Sweepr", which collides with sweepr.com and sweeprapp.com).
- One-sentence positioning (single source of truth): "Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs."
- Site: https://sweeprdeepblock.com (Google Search Console property `sc-domain:sweeprdeepblock.com`).
- Repo: `c:\Users\Benjamin\Downloads\adblocker`, GitHub `BenCook1996/sweepr-deepblock`, branch `main`.
- Owner: Benjamin Cook, UK sole trader. Support: support@sweeprdeepblock.com. He runs 4 sites (sweeprdeepblock.com, sweeprcleaner.com, sweeprvpn.com, printswithpassion.com) that may share a GSC/GA account, so a penalty on one is a risk to all.

## 2. Hard rules (do not break these)

1. Entity: sole trader "Benjamin Cook". No "SWEEPR Global Limited" or other company wording, no fake team bios, no AI author personas, no AI headshots, no AI-generated video or voice. Human support only.
2. White-hat only. No PBNs, link blasts, cloaking, fake reviews, CTR manipulation, expired-domain redirects, cross-site Meta pixel retargeting, or unsupervised AI SEO publishing.
3. Prune-Before-Launch Gate is HELD. 1,645 thin URLs now return `410 Gone` and 66 return `301`. Do not add `/ai-info`, `/deals`, `/reddit`, `/releases`, `/videos/*`, `/faq/*` or `/en-{au,ca,ie,nz}` to `website/sitemap.xml` or IndexNow until Googlebot has recrawled the 410s and indexation is at least 85% (checkpoint 2026-12-24). The pages exist but are `noindex` or unlisted.
4. Protected ranking winners: leave slug, title, h1 and body copy alone. `/solutions/1337x-torrent-indexer-block-video-ads` (position 2.00, `index, follow`, in sitemap), `/setup/thorium-chromium-browser`, `/setup/brave-macos-apple-silicon`, `/solutions/fandom-game-wikis-reduce-browser-ram-usage`, `/solutions/geeksforgeeks-dev-portals-block-video-ads`, `/solutions/investing-tradingview-charts-filter-ai-slop-and-scams`.
5. Pricing and facts must match the source of truth in `notes.md` section 1: 7-day no-card Pro trial then gated; GBP 1.99 first month then 4.99/mo, 19.99/6mo, 29.99/yr, Complete Suite 89.99/yr; 5 devices; 14-day refund; 1-click cancel at `/login`; 36,019 static DNR rules in 5 rulesets plus 100 OTA rules; 160 named CMPs; 229 stripped query params. Safari is "in App Store review" (not live). Live on Chrome, Edge, Brave, Opera, Firefox.
6. Never write marketing copy with em-dashes, forced hyperbole, or corporate voice. Copy was rewritten to FKGL 8.5 or lower in first-person sole-trader voice.
7. Do not create a repo-only `seo-changelog.md`. SEO changes are logged in the CRM changelog.
8. No ad or tracking pixels on the site (Meta, Reddit, Bing UET, OpenAI were removed). `/llms.txt` is retired (410); the AI fact sheet is `/ai-info`.

## 3. Repository map

| Path | What it is |
| --- | --- |
| `server.js` | Node server: static serving with cache headers, 410/301 routing (`KEPT_HTML_ROUTES`, `PILLAR_CONSOLIDATION_TARGETS`), checkout/Stripe, `/api/trial/start`, benchmarks API, `Accept: text/markdown` handling |
| `website/` | About 133 static HTML pages plus assets, `sitemap.xml` (98 URLs), `robots.txt`, installer `SWEEPRDeepblockSetup.exe`, APK, XPI/ZIP packages |
| `extension/` | MV3 extension source (v1.4.1): DNR rulesets, content scripts, background worker, `_locales` |
| `safari/` | Xcode project for the Safari wrapper (needs macOS to build) |
| `mobile/android/` | Android companion app |
| `chocolatey/`, `winget-manifests/` | Package manager manifests pinned to the installer SHA-256 |
| `scripts/` | About 34 build, SEO, GSC/GA4 sync, IndexNow, audit and packaging scripts. `build-store-packages.mjs --with-installer` rebuilds all binaries |
| `tests/` | Unit and security suites plus `e2e-seo-master/` (Tiers 1 to 4, disk, http and CDP modes) |
| `data/` | CRM SQLite `sweepr-crm.db` (gitignored), JSON reports, filter sources |
| `dist/` | Store packages and assets |
| `audit/` | Archive of every audit (see `audit/README.md`) |
| `.agents/` | Workflow specs, directory submission kit, SEO-for-good draft, Wave 2 specs |
| `OPERATOR_CHECKLIST.md` | Everything still needing a human or a wait (source for the CRM to-do list) |
| `notes.md` | Living ledger: source of truth, gate status, winners, dead ends, experiments |

## 4. Infrastructure

- Hosting: Railway service running `node server.js`. Latest verified deploy `2d4de393` (SUCCESS) at commit `a1813ed0`.
- CDN: Cloudflare Free plan. Cache ruleset `ed12275c3c81408fb1ec77c6cc23f84a` (v4, entrypoint `http_request_cache_settings`). Caches HTML (warm TTFB about 0.03s, `cf-cache-status: HIT`) and bypasses `/download` with `install`, `direct` or `store` params (also with trailing slash) and any request whose `Accept` contains `text/markdown` (case-insensitive). Purge the zone after any deploy that changes HTML.
- CRM: separate Railway service `https://sweepr-crm-production.up.railway.app`, HTTP Basic auth. Credentials are in the local `.env` as `CRM_ADMIN_USER` and `CRM_ADMIN_PASSWORD` (never commit `.env`). Connections to it time out intermittently; retry.
  - To-do list: `GET/POST /api/crm/actions?project=deepblock` (POST needs `title`; `PATCH /api/crm/actions/:id` updates). Keys used: `action_key`, `title`, `description`, `category`, `priority`, `status` (pending, blocked, in_progress, completed), `owner`, `steps[]`, `due_label`, `todo_date`, `blocker_reason`.
  - SEO changelog: `GET/POST /api/crm/seo/changelog?project=deepblock`. Allowed categories: `technical_seo`, `routing`, `content_information_gain`, `distribution_backlinks`, `sitemap_pruning`, `gsc_indexing`.
  - Also `/api/crm/outreach` and `/api/crm/seo/overview`. Local helper: `scripts/log-seo-changes-to-crm.mjs`.
- Local SQLite `data/sweepr-crm.db` is a local mirror used by scripts (opened with `node:sqlite`).
- Google: service account `sweepr-seo-bot@sweepr-514223.iam.gserviceaccount.com` for Search Console and GA4 (key file is gitignored). `scripts/gsc-ga4-cloud-sync.mjs` syncs to the CRM.
- IndexNow: `scripts/indexnow-410-ping.mjs`.
- Localhost audit dashboard: Windows scheduled task `SWEEPR_Audit_4173` runs `C:\Users\Benjamin\AppData\Local\sweepr-audit-4173.cjs` and serves `http://localhost:4173/sweeprdeepblock-master-seo-audit.html` and `/content-effort-audit.html` from the repo root. Port 4173 was once taken by another project's process after a restart; check it first if the page 404s.
- CI: `.github/workflows` has daily ad-filter pipeline, daily SEO pages (now frozen), Safari build, weekly security audit.

## 5. History: what was done and in what order

1. **Content effort audit** (Nov 2026). Scored 62/100 (C+), 7 P0 fixes implemented (refund/pricing/CMP copy parity, real screenshots, sole-trader entity cleanup, next-search links, installer and APK rebuilds). Re-scored 78/100 (B). Dashboard: `audit/dashboards/content-effort-audit.html`.
2. **14-pillar master SEO audit** (1 to 2 Dec 2026). Baseline 593/1,400 (42.36/100, grade D); projected 1,365/1,400 (A+) if the roadmap is done. Milestone reports in `audit/master-seo-audit/`. Milestone 2 (SSR/SSG) was skipped: the site is already 1,813 pre-built static files plus Node endpoints with real 404s. Dashboard: `audit/dashboards/sweeprdeepblock-master-seo-audit.html`.
3. **Roadmap execution** (2 to 4 Dec 2026), verified by independent reviewers and a final victory audit:
   - P0: removed ad pixels and cross-site UTMs, deleted the 8,237-row backlink paste automation, fixed a 12x to 32x GSC impression inflation bug in `gsc-ga4-cloud-sync.mjs`, 410/301 purge with link scrub, restored the `1337x` winner to `index, follow`, Cloudflare caching (TTFB from 0.88 to 4.2s down to about 0.03s), extension manifest and locale parity.
   - P1: speculation rules, static mobile nav drawer, 48px tap targets, glue status card and interactive demo, copy rewrites, `/welcome` and `/uninstall` (noindex), staged strategic routes, `robots.txt` split between AI search bots and training bots.
   - P2 to P4 deliverables built and held behind the gate: WebP images, staged videos, FAQ and geo pages, benchmark CSV/JSON endpoints, markdown negotiation, frozen daily-50 generator, outreach kits.
   - v1.4.1 release (external commit `b19fe79a`) reconciled across extension, Safari, Android (versionCode 27), Chocolatey, Winget, installer (656,896 B, SHA-256 starts `9AD9CB17`), APK (29,217 B), website JSON-LD and tests.
4. **Live sync**: GSC now lists only `sitemap.xml` (98 URLs); 1,645 IndexNow 410 pings sent (all HTTP 200); CRM changelog entries 257 to 261, 265, and 270 (the 2026-12-04 audit archive and handover entry).

## 6. Current state (2026-12-04)

- `main` equals `origin/main` at `a1813ed0` before this handover commit. Railway deploy `2d4de393`.
- Tests at last full run: 57/57 unit and pentest, 92/92 active e2e-seo-master (T4-15 skipped without `LIVE_PROD_CHECK`), 7/7 live production tier 4, self-tests 8/8 and 9/9, `technical-seo-audit.mjs` 0 errors across 133 HTML files, `gsc-consolidation-redirect-guard.mjs --check --strict` healthy.
- GSC (earlier measurement): about 34% overall indexation, 7 clicks and 521 impressions in the window, 0 manual actions, no fake-click spikes. Money pages (`/pricing`, `/download`, `/test-lab`, `/benchmarks`) were not indexed at audit time. Expect this to move only after Googlebot recrawls.

How to re-verify:

```
node --check server.js
node scripts/technical-seo-audit.mjs
node scripts/gsc-consolidation-redirect-guard.mjs --check --strict
node --test tests/extension-fixes.test.mjs tests/safari-and-packaging.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs
node tests/e2e-seo-master/run-all.mjs --self-test
node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4
E2E_BASE_URL=https://sweeprdeepblock.com LIVE_PROD_CHECK=1 node tests/e2e-seo-master/run-all.mjs --tier=4 --mode=http
```

Run the headless-Chrome suites one at a time; the `M-S9` timing check fails if two run concurrently.

## 7. Outstanding actions

Authoritative list: `OPERATOR_CHECKLIST.md`, mirrored in the CRM actions list (16 items, ids 319 to 334, plus 2 older items: Loganix guest-post checkout code BF2026 valid to 2026-12-07, and Microsoft Advertising identity verification, overdue).

- **Gate 0 (blocking, due 2026-12-24):** verify Googlebot 410 recrawl and 85% indexation in GSC; upload v1.4.1 packages to Chrome Web Store, Edge, AMO and Opera by hand and watch Safari App Store review; clear the 2026-11-20 GSC disavow (there are no manual actions) and set `CLARITY_PROJECT_ID` in Railway.
- **Gate 1 (blocked until Gate 0 clears):** add the held routes to the sitemap and IndexNow; record 5 human screen-capture videos (no AI voice or avatar) and build the YouTube reviews playlist; thorium title CTR test only after it re-indexes; resolve the 9-URL "automatically reject cookies" cannibalisation with 301s.
- **Gate 2 (Feb 2027):** DataForSEO enrichment of CRM keywords, white-hat link-gap outreach and GitHub awesome-list PRs, entity claims (ChatGPT Business Hub, G2, Capterra, AlternativeTo, SaaSHub, Product Hunt, SourceForge, Trustpilot rename to Benjamin Cook), `/releases` PR, field and AI citation checks.
- **Gate 3 (Mar 2027):** geo pages and Wave 2 pages at 90% indexation, small paid and YouTube signal tests, public Google Doc benchmark tables, quarterly Screaming Frog crawl.

Not verified in this work: live CrUX field data (PageSpeed API returned 429), Bing Webmaster Tools AI Performance, paid DataForSEO SERP features, live store review metrics. These need a manual check.

## 8. Gotchas

- `.gitignore` excludes `.env`, `*.db`, `*.sqlite*`, `sweepr-*.json` (service account keys), `.worktrees/`, `.agents/teamwork/`, `node_modules/`. If a file seems missing from GitHub, check this first.
- The CRM drops connections now and then. Use `node --dns-result-order=ipv4first` and retry.
- The root-level audit HTML files, `TECHNICAL_SEO_AUDIT_LOG.md` and `SECURITY_AUDIT_LOG.md` are read by scripts and tests; `audit/` holds copies. Update the originals, then re-copy.
- Test suites pin the version and installer SHA-256. Any release bump needs `build-store-packages.mjs --with-installer`, then updating Chocolatey, Winget and test pins together.
- A concurrent external commit changed the version mid-project once. Run `git fetch` and `git status` before starting.
- Do not rely on `dist/` old zips; only the files listed in `STORE_SUBMISSION_GUIDE.md` are current.
- On 2026-12-04 the CRM changelog post for this handover timed out twice, then succeeded (entry id 270).

## 9. Where to look next

1. `notes.md` for rules, winners, experiments and checkpoints.
2. `OPERATOR_CHECKLIST.md` for the live task list.
3. `audit/dashboards/sweeprdeepblock-master-seo-audit.html` for the graded view of the whole site.
4. `audit/master-seo-audit/m4_roadmap_patches_copy.md` for the exact patches and copy.
5. `audit/implementation-run/` for how the roadmap run was verified.
