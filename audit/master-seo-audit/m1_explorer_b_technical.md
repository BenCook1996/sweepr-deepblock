# Milestone 1 Discovery Report — Explorer B (Technical, Rendering, CrUX vs. Lab, Speculation Rules, Speed Isolation & Mobile Ergonomics)

**Target:** `sweeprdeepblock.com` & local repository `c:\Users\Benjamin\Downloads\adblocker`  
**Audit Date:** 2026-12-01  
**Milestone 2 Gate Verdict:** **SKIPPED — ALREADY SSG/STATIC HTML (WITH TARGETED HYBRID/CLIENT-INJECTION REMEDIATIONS NEEDED)**

---

## Executive Summary (1–2 Sentences)
`sweeprdeepblock.com` is **not** a Client-Side Rendered (CSR) SPA: it runs a zero-dependency Node.js HTTP server (`server.js`) serving **1,813 pre-built static HTML files** (`99` indexable, `1,714` `noindex`) plus SSR endpoints (`/test-lab/results/:slug`, `/checkout/success`, `/checkout/cancel`) and genuine HTTP `404` error pages. However, critical technical and UX defects undermine performance and SEO parity: **live TTFB averages 490ms–4,202ms** (`cf-cache-status: DYNAMIC` bypassing Cloudflare edge cache), **zero Speculation Rules** exist, **`nav.js` client-side injects all mobile hamburger links and overwrites `/pricing` copy with USD prices over GBP cards**, **`order.html` contains Meta/Reddit/Bing/OpenAI ad conversion pixels**, **74/99 indexable pages skip `H1 -> H3`**, and **no `410 Gone` responses** or **`CCBot`/training-vs-search `robots.txt` separation** exist.

---

## 1. Stack, Rendering Classification & Speculation Rules

### 1.1 Tech Stack & Hosting Architecture
- **Runtime / Server:** Zero-dependency Node.js v24 HTTP server (`package.json:5-35`, `Dockerfile:1-27`, `server.js:1-8648`) with native `zlib` Brotli/gzip/deflate compression (`server.js:2786-2820`).
- **Styling / Scripts:** Pre-compiled static CSS `website/sweepr-tailwind.min.css` (`44,112` bytes) + `website/style.css` (`11,763` bytes); shared client JS `website/nav.js` (`31,438` bytes) + `website/i18n.js` (`1,867` bytes). Zero runtime Tailwind CDN or React/Vue/Next/Vite CSR bundles (`emptyRootCount: 0`, `useEffectOrReactCount: 0` across all `1,813` HTML files).
- **Production Hosting:** Railway (`railway.json:1-14`, edge `x-railway-edge: jfk1`) behind Cloudflare (`Server: cloudflare`, `CF-RAY: ...-EWR`).
- **Critical Repo-vs-Live Drift (`git status`):** Local repo `c:\Users\Benjamin\Downloads\adblocker` has extensive uncommitted changes (e.g., `website/index.html` uses local `/screenshots/devtools-network-blocked-real.png` and `/screenshots/deepblock-popup-real.png`), whereas live `https://sweeprdeepblock.com/` (`70,756` bytes vs local `63,793` bytes) still serves an older commit with Unsplash thumbnails (`images.unsplash.com`, verified in live Chrome DevTools network log & screenshot).

### 1.2 Per-Route Rendering Classification
| Route / Group | Count | Classification | Evidence (`file_path:line` / Tool Output) | Notes / Defects |
|---|---:|---|---|---|
| `/` (Homepage) | 1 | **SSG / Static HTML + Client Enhancements** | `website/index.html:1-705`, `server.js:2096` | Pre-rendered static HTML; `nav.js` injects mobile drawer & OS CTA swaps |
| `/pricing` | 1 | **SSG / Static HTML + Client A/B Overwrite** | `website/pricing.html:1-762`, `nav.js:117-155` | **Defect:** `initPaywallAbTest()` overwrites `[data-ab-paywall-subheadline]` with USD `$35.99/yr` while static cards show `£29.99/yr` |
| `/download` | 1 | **SSG / Static HTML + UA/Store 302** | `website/download.html:1-987`, `server.js:8234-8294` | Bots receive `download.html`; `?install=1` on Chromium/Firefox 302s to CWS/AMO |
| `/vs/*` (`8` indexable, `117` consolidated) | 126 | **SSG / Static HTML** (`301` in `server.js`) | `website/vs/`, `server.js:2162-2218, 2404-2455` | Non-indexable consolidated pages 301-redirect in single pass |
| `/guides/*` (`17` indexable, `95` non-indexable) | 113 | **SSG / Static HTML** | `website/guides/`, `server.js:2240-2285` | `NOINDEX_PRUNE_PATHS` still return `200 OK` instead of `410 Gone` |
| `/setup/*` (`17` indexable, `74` non-indexable) | 92 | **SSG / Static HTML** | `website/setup/`, `server.js:2286-2288` | Same as above |
| `/solutions/*` (`38` indexable, `1,223` non-indexable) | 1,262 | **SSG / Static HTML** | `website/solutions/`, `server.js:2311-2325` | 1,223 consolidated/pruned files on disk |
| `/glossary` & `/glossary/*` | 21 | **SSG / Static HTML** | `website/glossary/`, `server.js:2222-2239` | `/glossary` indexable; 20 child terms `noindex` |
| `/tools` & `/tools/browser-ram-calculator` | 6 | **Hybrid (Static HTML + Client JS Widgets)** | `website/tools/`, `tools/browser-ram-calculator.html:210-223` | 1 indexable child tool; `/tools/is-my-adblocker-working` 301s to `/test-lab` (`server.js:2159`); 3 others `noindex` (`server.js:2331-2333`) |
| `/test-lab` & `/benchmarks` | 2 | **Hybrid / Static HTML** | `website/test-lab.html`, `website/benchmarks.html` | `/test-lab` interactive widget lives at root instead of `/tools/` |
| `/test-lab/results/:slug` | Dynamic | **SSR (Per-Request Node HTML)** | `server.js:3106-3172` | `noindex, nofollow`, canonical `/test-lab` |
| `/checkout/success`, `/checkout/cancel` | Dynamic | **SSR (Per-Request Node HTML)** | `server.js:2878-3032` | `noindex, nofollow`, fires GA4 `purchase` event |
| `/de`, `/fr`, `/es` (+ `/de/*`, `/fr/*`) | 5 | **SSG / Static HTML** | `website/de/index.html`, `fr/index.html`, `es/index.html` | Index hubs are `index, follow` (not `noindex`); sub-pages 301 to hub (`server.js:2153-2154`) |
| `/site`, `/site/*` | 151 | **SSG / Static HTML (`noindex, nofollow`)** | `website/site/`, `server.js:2344-2347` | Returns `200 OK` with `X-Robots-Tag: noindex, nofollow` (not `410 Gone`) |
| `/order`, `/login`, `/support`, `/privacy`, `/terms`, `/refund`, mockups | 23 | **Static HTML** (`order`/`login`/mockups `noindex`) | `server.js:2349-2369` | Mockup HTML files (`ergonomic-mockup-*.html`, `memorisely-ui-audit.html`, etc.) exposed at `200 OK` (`noindex`) |
| `/deals`, `/reddit`, `/ai-info`, `/welcome`, `/uninstall`, `/nonexistent-404-test` | N/A | **HTTP `404` HTML Error Page** | `server.js:2504-2558`, live `curl` verified | Genuine `404`; **none** of `/deals`, `/reddit`, `/ai-info`, `/welcome`, `/uninstall` exist |

### 1.3 Catch-Alls, Canonicals, `Accept: text/markdown` & Speculation Rules
- **SPA `200 OK` Catch-All:** **PASS.** Nonexistent URLs (`/nonexistent-404-test`, `/deals`, `/reddit`, `/ai-info`) return genuine `HTTP 404` (`2,539` bytes) with `X-Robots-Tag: noindex, nofollow` (`server.js:2504-2558`).
- **Raw vs. DOM Canonicals:** **PASS on all 99 indexable pages.** Self-referencing `<link rel="canonical">` in `<head>` matches both HTTP `Link: <...>; rel="canonical"` header (`server.js:2762`) and runtime DOM `canonical`. (`11` `NON_INDEXABLE_PAGES` mockups/ios-app lack canonical tags).
- **`Accept: text/markdown` Readiness:** **FAIL (Not Implemented).** Live `curl -H "Accept: text/markdown" https://sweeprdeepblock.com/` returned `Content-Type: text/html; charset=utf-8` (no Markdown negotiation in `server.js`).
- **Speculation Rules API (`<script type="speculationrules">`):** **FAIL (0 occurrences across all 1,813 HTML files).** No `prerender_until_script`, `moderate` eagerness, `expects_no_vary_search`, or `/order`/`/login`/`/checkout`/`/api/*` exclusions exist anywhere.

---

## 2. `<head>` & Brand / Language Hygiene

- **Unbroken `<head>`:** **PASS.** Across all 1,813 HTML files, `<head>` closes cleanly before `<body>`. (`glossary/index.html:33` and `glossary/anti-adblock-bait-detection.html:33` contain `<div class="adsbox">` inside a JSON-LD `<script type="application/ld+json">` string literal, which HTML5 parsers treat as script data, not an early DOM element).
- **Favicon & Brand Icon:** **PARTIAL.** All 99 indexable pages reference `<link rel="icon" type="image/svg+xml" href="/logo.svg">` (`website/logo.svg`, custom emerald shield SVG). However, `<link rel="icon" href="/favicon.ico">` (`578` bytes on disk) and `<link rel="apple-touch-icon" href="/icon-128.png">` (`3,316` bytes on disk) are **not linked** in `<head>` (Google SERP favicon guidelines prefer PNG/ICO fallback alongside SVG). Entity name `"SWEEPR Deepblock"` is consistent in `<title>`/`og:site_name`/`JSON-LD`, though `site.webmanifest:2` uses camelCase `"SWEEPR DeepBlock"` and `/tools` / `/guides` / `/glossary` truncate to `"| SWEEPR"` in `<title>`.
- **`<html lang>` / `hreflang` & Regional Vocabulary Parity:** **PARTIAL.**
  - `0` of 1,813 HTML files lack `<html lang>`.
  - Core English pages use `<html lang="en-GB">` and GBP (`£29.99/yr`), except `website/order.html:2` uses `<html lang="en">`.
  - `/`, `/de`, `/fr`, `/es` have reciprocal `hreflang` (`en`, `de`, `fr`, `es`, `x-default`).
  - **Defect:** `/de`, `/fr`, `/es` hubs are marked `index, follow` (not `noindex` pending human proofreading) AND embed untranslated English navigation (`Features`, `Pricing`, `Compare & Guides`, `Login`, `Add to Browser`, `nav.js:189-258`) and English mobile drawer links (`nav.js:299-326`) on DE/FR/ES pages. `website/privacy.html:17-18` has `hreflang="en"` + `x-default` only.
- **Leftover Raw HTML Comments:** **FAIL.** `5,983` HTML comments across `1,346` of `1,813` HTML files (e.g., `index.html:23, 37, 44, 108, 118, 127, 130, 146, 168, 194, 208, 220, 236, 251, 305, 434, 478, 500, 525, 673`; `download.html` has 12 comments; `benchmarks.html` has 4).

---

## 3. Desktop (1440×900) & 360px Mobile (360×800) Headless Audit + DOM Parity

Audited via clean-profile headless Chrome CDP across **12 local routes (`http://127.0.0.1:3456`)** and **7 live routes (`https://sweeprdeepblock.com`)** at both `1440x900` desktop and `360x800` mobile (`38` total runs), plus visual inspection of captured PNGs (`screenshots/*.png`).

### 3.1 Summary Table (Local vs. Live, Desktop & 360px Mobile)
| Route | Env / VP | Status | Overflow X | Visible Words | Raw HTML Words (parity) | 8-Word Raw Quote Parity | Console Errs | Mobile Drawer Links (Raw -> DOM) |
|---|---|---:|---:|---:|---:|---|---:|---|
| `/` | Local 1440 / 360 | 200 | `false` (`1425<=1440`, `360<=360`) | 496 / 489 | 1,061 (incl. `<details>`) | **PASS** | 0 | `0 -> 6` (JS-injected) |
| `/` | Live 1440 / 360 | 200 | `false` | 504 / 492 | — | **PASS** | 0 | `0 -> 6` (JS-injected) |
| `/pricing` | Local 1440 / 360 | 200 | `false` | 1,417 / 1,416 | 1,988 | **FAIL** on overwritten subheadline (`$35.99` live / JS vs GBP cards) | 0 | `0 -> 6` |
| `/pricing` | Live 1440 / 360 | 200 | `false` | 1,328 / 1,327 | — | **FAIL** (USD overwrite mismatch!) | 0 | `0 -> 6` |
| `/download` | Local & Live | 200 | `false` | 1,451 / 1,370 | 2,056 | **PASS** | 0 | `0 -> 6` |
| `/vs/total-adblock` | Local & Live | 200 | `false` | 1,274 / 1,271 | — | **PASS** | 0 | `0 -> 6` |
| `/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026` | Local 1440 / 360 | 200 | `false` | 764 / 763 | — | **PASS** | 0 | `0 -> 6` |
| `/tools` | Local 1440 / 360 | 200 | `false` | 436 / 435 | 970 | **PASS** | 0 | `0 -> 6` |
| `/tools/browser-ram-calculator` | Local & Live | 200 | `false` | 485 / 457 | 1,021 | **PASS** | 0 | `0 -> 6` |
| `/test-lab` | Local & Live | 200 | `false` | 566 / 620 | — | **PASS** | 0 | `0 -> 6` |
| `/benchmarks` | Local 1440 / 360 | 200 | `false` | 844 / 843 | — | **PASS** | 0 | `0 -> 6` |
| `/site/forbes-com` | Local & Live | 200 | `false` | 780 / 777 | — | **PASS** | 0 | `0 -> 6` |
| `/de` | Local 1440 / 360 | 200 | `false` | 773 / 772 | — | **PASS** | 0 | `0 -> 6` |
| `/order` | Local 1440 / 360 | 200 | `false` | 385 / 246 | — | **PASS** | 1 (HTTP Stripe warn) | N/A |

### 3.2 Visual & Parity Findings from Screenshots & DOM Checks
1. **Zero Blank Renders & Zero Horizontal Overflow:** Every audited route rendered cleanly at both `1440px` and `360px` with `scrollWidth <= innerWidth` (`overflowX: false`).
2. **360px Mobile Navbar Brand Truncation:** Visually confirmed in `local_mobile360_home.png`, `local_mobile360_pricing.png`, `local_mobile360_download.png`, `local_mobile360_vs_total-adblock.png`, `local_mobile360_test-lab.png`: the header brand text truncates to **`"SWEEPR Deep..."`** because `GB EN v`, `Login`, and the hamburger button crowd the 360px bar (`index.html:113`).
3. **Live `/pricing` Currency Contradiction (`live_desktop_pricing.png`):** `nav.js:142-144` (`initPaywallAbTest`) overwrote the subheadline to **`($35.99/yr) ... $109.99/yr`** (USD from Railway/client IP) right above **`£29.99/year`** and **`£89.99/year`** GBP pricing cards!
4. **3-Second SERP-to-Hero Message Match:** Strong H1 + value prop clarity above the fold on `/`, `/pricing`, `/download`, `/vs/total-adblock`, `/tools/browser-ram-calculator`, `/test-lab`, and `/site/forbes-com`. On desktop (`1440x900`, `steps/146/media_0.png`), homepage primary CTAs sit near the bottom edge of the first fold (`~740px` viewport height).
5. **HTML-vs-Claimed Item Counts:**
   - `website/index.html:546` claims `"All 95 Setup Guides, Comparisons & Tools"`, while the `<details>` drawer actually contains **`97` internal `<a href>` links** (plus 2 external badge links).
   - `website/site/index.html` claims `150 Sites` and contains **`150` `/site/*` links** (**PASS**).
   - `guides/` (`17`), `setup/` (`17`), `vs/` (`8`), `solutions/` (`38`) hub pages match their exact indexable child counts (**PASS**).
6. **Console / Chrome DevTools Issues:** Zero uncaught JS exceptions across all 38 clean-profile runs; Chrome DevTools native Issues flagged `Lazy-loaded images should have explicit dimensions (count: 4)` on local `/` (`postyourstartup.com` badge failed DNS/offline or had layout issue when external; in clean Chrome on live `/` `brokenImgs: []`).

---

## 4. `curl -sL` Measurements (Live `https://sweeprdeepblock.com` vs. Local `http://127.0.0.1:3456`)

All HTML documents are well under the **2 MB uncompressed HTML cutoff** (largest HTML file on disk is `website/site/index.html` at `171,712` bytes / `167.7 KB`; `order.html` is `117,974` bytes / `115.2 KB`; core indexable pages are `43–83 KB` raw). **However, live TTFB fails the `< 600ms` cutoff on 17 of 21 probed live URLs**, peaking at **4.20 seconds** on `/download`!

| Route | Live HTTP | Live TTFB (s) | Live Size (B) | Local HTTP | Local TTFB (s) | Local Size (B) | `< 600ms` Live? | `< 2MB`? |
|---|---:|---:|---:|---:|---:|---:|---|---|
| `/` | 200 | **1.502** | 70,756 | 200 | 0.418 (cold) | 63,793 | **FAIL** | PASS |
| `/pricing` | 200 | **0.880** | 67,708 | 200 | 0.028 | 70,162 | **FAIL** | PASS |
| `/download` | 200 | **4.203** | 79,774 | 200 | 0.051 | 82,764 | **FAIL** | PASS |
| `/vs/total-adblock` | 200 | **1.533** | 52,455 | 200 | 0.035 | 52,724 | **FAIL** | PASS |
| `/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026` | 200 | **2.002** | 47,683 | 200 | 0.035 | 47,952 | **FAIL** | PASS |
| `/tools` | 200 | **1.961** | 42,843 | 200 | 0.033 | 43,205 | **FAIL** | PASS |
| `/tools/browser-ram-calculator` | 200 | **0.592** | 44,926 | 200 | 0.046 | 45,758 | BORDERLINE | PASS |
| `/test-lab` | 200 | **2.124** | 70,490 | 200 | 0.025 | 71,085 | **FAIL** | PASS |
| `/benchmarks` | 200 | **1.564** | 49,257 | 200 | 0.044 | 52,136 | **FAIL** | PASS |
| `/site/forbes-com` | 200 | **0.601** | 48,896 | 200 | 0.049 | 49,133 | **FAIL** | PASS |
| `/site/allrecipes-com` | 200 | **0.664** | 49,215 | 200 | 0.092 | 49,452 | **FAIL** | PASS |
| `/de` | 200 | **1.061** | 52,448 | 200 | 0.061 | 52,503 | **FAIL** | PASS |
| `/fr` | 200 | 0.490 | 51,642 | 200 | 0.069 | 51,697 | PASS (<600ms) | PASS |
| `/es` | 200 | 0.557 | 51,770 | 200 | 0.058 | 51,825 | PASS (<600ms) | PASS |
| `/order` | 200 | **0.732** | 117,952 | 200 | 0.051 | 117,974 | **FAIL** | PASS |
| `/deals` | **404** | **1.620** | 2,539 | **404** | 0.025 | 2,539 | MISSING ROUTE | PASS |
| `/reddit` | **404** | **0.758** | 2,539 | **404** | 0.020 | 2,539 | MISSING ROUTE | PASS |
| `/ai-info` | **404** | **0.687** | 2,539 | **404** | 0.016 | 2,539 | MISSING ROUTE | PASS |
| `/nonexistent-404-test` | **404** | **1.491** | 2,539 | **404** | 0.017 | 2,539 | GENUINE 404 | PASS |
| `/robots.txt` | 200 | **0.720** | 12,137 | 200 | 0.039 | 12,137 | **FAIL** | PASS |
| `/sitemap.xml` | 200 | 0.553 | 14,989 | 200 | 0.039 | 14,989 | PASS (<600ms) | PASS |

**Root Cause of Live TTFB Failure:** Live headers show `cf-cache-status: DYNAMIC` on all HTML documents (`vary: Accept-Encoding, Sec-CH-UA-Platform`, plus `User-Agent` on `/download`, and `Cache-Control: public, max-age=300, stale-while-revalidate=86400`), forcing every HTML hit back to Railway (`x-railway-edge: jfk1`) instead of Cloudflare edge cache (`~20–90ms`).
**Initial-DOM Mobile Hamburger Links:** **FAIL.** `0` of 99 indexable pages include mobile hamburger links in raw `curl` HTML — `#mobileMenuBtn` and `#mobileNavDrawer` are injected purely by `nav.js:272-329`.

---

## 5. Deep Technical, Crawling, Privacy, Analytics, Mobile Ergonomics & CWV/CrUX Audit

### 5.1 URL Hygiene, Cannibalization, Speed Isolation & Crawl Control
- **Folder Depth:** **PASS.** `deepUrlsCount: 0` across all `1,813` HTML files (max depth = 1 folder, e.g., `/guides/<slug>`, `/vs/<slug>`).
- **Stop Words in Indexable Slugs:** **FAIL (18 slugs).** E.g. `/guides/how-to-automatically-reject-cookie-banners-uk`, `/guides/how-to-block-sponsored-ads-on-google-search-2026`, `/solutions/anilist-myanimelist-tracker-block-video-ads` (`how`, `to`, `on`, `in`, `and`, `for`).
- **Speed / Chunk Isolation (`/tools/` vs. Core):** **PARTIAL.** `/tools/browser-ram-calculator` isolates its calculator JS inline, **but** `/test-lab` (interactive 8-vector benchmark lab, `71 KB`) sits at root `/test-lab` instead of `/tools/test-lab`, and `nav.js` fires `/api/ab/paywall` + `/api/telemetry/live-proof` on every page.
- **7-Type Cannibalization & Missing `301`s:** Zero duplicate `<title>` or `<h1>` among the `99` indexable pages, and `data/gsc-consolidation-health.json` confirms `0` redirect loops/chains among `1,714` consolidated/`noindex` pages. **However**, `1,714` `noindex` files remain on disk serving `200 OK` (all `NOINDEX_PRUNE_PATHS` + 151 `/site/*` pages) rather than `410 Gone` (`serverHas410: false`), and 18 `solutions/*` / `guides/*` pages have overlapping intent clusters (e.g., `/guides/how-to-reduce-browser-ram-speed-up-slow-tabs` vs `/guides/how-to-fix-high-ram-usage-on-vivaldi-browser` vs `/tools/browser-ram-calculator`).
- **Internal Links to Purged / `410` / `404` URLs:** **PASS** on indexable pages (`internal404LinksCount: 0`, `internalNoindexLinksCount: 0` outside `/login`, `/order`).
- **Pagination:** No `?page=` or `/page/` pagination exists (`hasPagination: false` on all 5 hubs).
- **Unproofread AI Translations:** **FAIL.** `website/de/index.html`, `website/fr/index.html`, `website/es/index.html` are marked `index, follow` (not `noindex`) while shipping untranslated English navigation (`nav.js:189-258`, `de/index.html:79-118`).
- **Dynamic Route / Site-Search Hijack Defense:** **PASS.** `serverHasSiteSearchRoute: false`; no open `?q=`/`?s=` reflection routes; `server.js:8316-8387` blocks path traversal, null bytes, and sensitive extensions.
- **`robots.txt` (`website/robots.txt:1-508`):** **FAIL (AI Bot Separation).** `CCBot` is completely absent (`Allow: /` via `*`), and training scrapers (`GPTBot`, `ClaudeBot`, `Anthropic-AI`, `Google-Extended`, `Applebot-Extended`, `Cohere-AI`, `Meta-ExternalAgent`, `DeepSeek-AI`, `MistralAI`) are explicitly **ALLOWED** identically to AI search bots (`OAI-SearchBot`, `PerplexityBot`, `ChatGPT-User`). Also `/llms.txt` and `/llms-full.txt` exist (`website/llms.txt`, `llms-full.txt`), contrary to Pillar 8 guidance to skip `/llms.txt` and ship `/ai-info`.
- **XML Sitemap & IndexNow:** **PASS (Technical Integrity).** `sitemap.xml` has `99` URLs, `99` `<lastmod>` tags, `0` `noindex` or `404` URLs; `sitemap-sites.xml` and `sitemap-consolidations.xml` are empty (`0` URLs). IndexNow key `9a4e7b2c5d8f1a3e6b9c0d4f7a2e5b8c.txt` is served uncompressed (`server.js:3090-3103`) and `scripts/deepblock-seo-drip.mjs` pings IndexNow (`last_indexnow_ping: 2026-11-27T14:52:53Z`). **Gap:** Zero `410 Gone` deletion pings exist because no `410` purge handler exists.

### 5.2 JSON-LD, Privacy ("Practice What You Preach"), Security Headers & Analytics
- **JSON-LD (`AggregateRating` check):** `aggregateRatingCount: 0` across all `1,813` HTML files (**PASS** — zero fake/hardcoded `AggregateRating`).
- **Own-Site Trackers ("Zero Meta Pixels"):** **CRITICAL FAIL.**
  - `website/order.html:1377-1536` explicitly declares Meta Pixel `fbq` (Dataset ID `910118314453383`), Reddit Pixel `rdt` (`a2_jy81fs9ouy2u`), Microsoft UET `uetq` (`343283087`), and OpenAI Ads Pixel `oaiq` (`DRfCjPsivgeyx2fLbkPzFy`) + `/api/conversions/openai` server relay!
  - `website/nav.js:507-512` pushes retargeting events to `window.uetq` and `window.rdt`.
  - `website/privacy.html:247` explicitly discloses loading `connect.facebook.net`, `redditstatic.com`, `bat.bing.com`, and `ads.openai.com`!
  - `server.js:2717` CSP explicitly whitelists `https://connect.facebook.net`, `https://www.facebook.com`, `https://www.redditstatic.com`, `https://alb.reddit.com`, `https://bat.bing.com`, `https://ads.openai.com` on public HTML routes (while `server.js:2737` omits them on `order.html`).
- **HTTP Security Headers (`server.js:2705-2719` & live `curl -sI`):** **PASS.** Enforces `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN` (`DENY` on `order`/`login`), `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and `Content-Security-Policy` (note: CSP uses `'unsafe-inline'` for scripts/styles).
- **Agentic Bot Filtering & Server-Log AI Fetch Readiness:** **PARTIAL / FAIL.**
  - `server.js:3187-3188` logs `BOT_UA_RE` GET hits to CRM `/api/crm/seo/bot-hit`, **but** hardcodes `status: 200` (even on 404/301), and `BOT_UA_RE` (`server.js:212`) omits `Claude-SearchBot`, `Claude-User`, `DuckAssistBot`, `HeadlessChrome`, `Playwright`, `Puppeteer`.
  - **Analytics Bot Pollution Bug (`server.js:8150-8156`):** `/api/analytics/event` forwards `page_view_verified` directly to `region1.google-analytics.com/g/collect` **before** checking `!BOT_UA_RE.test(ua)` (only the CRM call at line 8157 checks `BOT_UA_RE`). Similarly `/metrics/g/collect` (`server.js:8061-8088`) does not filter `BOT_UA_RE`, exposing GA4 to headless/agentic bot distortion.
- **Analytics Coverage, Clarity & Bing WMT:**
  - All `99` indexable pages use the first-party `/metrics/js?id=G-01MNBQSL9K` proxy + `sendBeacon('/api/analytics/event')` (`nav.js:21-90`), firing reliably on load (`reqid=14,19,20-23` verified). Note: `73` non-indexable HTML files lack GA4.
  - **Microsoft Clarity:** **NOT INSTALLED** (`0` `clarity.ms/tag` scripts across all 1,813 HTML files).
  - **Bing WMT AI Performance:** `UNVERIFIED — MANUAL CHECK REQUIRED` (no Bing WMT credential/export in workspace; `bing_requested: []` in `website/indexing-queue.json:155`).

### 5.3 Mobile Ergonomics & Crawlable HTML Semantics
- **Intrusive Interstitials (360×800):** Fixed top nav + fixed bottom sticky bar (`#mobileStickyDownloadBtn`) cover **`15.8%`** of the `360x800` viewport (`fixedCovPct: 15.8%` across all public pages — right at the `15–20%` upper boundary; zero modal popups).
- **Tap Targets (`>= 48×48px`):** **FAIL across all pages.** At `360x800`: `#mobileMenuBtn` is **`36×36px`** (`w-9 h-9`, `nav.js:278`), `#langDropdownBtn` is **`71×36px`**, `Login` is **`63×36px`**, `#mobileStickyDownloadBtn` is **`138×44px`** (`!h-11 min-h-[44px]`, `index.html:679`), primary CTA `#downloadBtn` is **`328×44px`** (`style.css:298` `.btn-big` = `44px` on `<768px`), and footer/breadcrumb links are `16–20px` tall (`121–157` targets `< 48px` per page).
- **Thumb-Zone CTAs:** Bottom sticky bar places `"Install Now ->"` in the thumb zone, though generic (`"Install Now"`) even on `/pricing` and `/vs/total-adblock`.
- **Body Text Size & Line Height (Target: `16–18px`, `1.5–1.7`):** **FAIL on `/`, `/download`, `/vs/total-adblock`, `/order`.** `main p` computes to **`12px` / `16px` (`1.33` ratio)** on `/`, `/vs/total-adblock`, and `/order`, and **`14px` / `20px` (`1.43`)** on `/download` desktop (`12px/16px` on `/download` mobile!). Only `/pricing` (`18px/28px` desktop, `16px/24px` mobile), `/guides/*`, `/tools/*`, `/benchmarks`, `/de`, `/site/*` hit `16–18px` + `1.5–1.56` line-height.
- **Desktop Line Length (Target: `60–75` chars):** **FAIL on long-form pages.** Estimated chars/line at `1440px`: `/vs/total-adblock` = **`~169` chars**, `/site/forbes-com` = **`~121` chars**, `/tools` & `/test-lab` = **`~100` chars**, `/guides/*` & `/benchmarks` & `/de` = **`~89` chars** (only `/download` = `~66` chars).
- **WCAG AA Contrast (`>= 4.5:1`):** Body copy passes (`7.56:1` to `14.68:1` on white; `4.83:1` on `/order`). Note: `.btn-go` white `#ffffff` text on `#10b981` (`emerald-500`) gradient has a contrast ratio of **`2.54:1` (`#10b981`) to `3.77:1` (`#059669`)** — fails WCAG AA `4.5:1` for normal-weight/small `< 18pt` text!
- **Crawlable HTML Semantics:**
  - Single `<h1>` on all `99` indexable pages (`h1Missing: []`, `h1Multi: []`).
  - Heading cutoff stops at `H3` (`h4PlusCount: 0`), **but `74/99` indexable pages skip `H1 -> H3`** (callout cards use `<h3>` before any `<h2>`).
  - `<nav>`, `<main>`, `<footer>` landmarks present (`nav: true, main: true, footer: true`).
  - `nullAlt: 0` across all probed pages.
  - `onClickNonLink`: `/pricing` has `4` clickable `<div onclick="selectComparePlan(...)">` plan cards (`pricing.html:208, 236, 264, 293`), though CTAs inside use real `<a href>`.

### 5.4 CWV / CrUX Field vs. Lighthouse Lab & Network Waterfall
- **CrUX 75th-Percentile Field Data & Lighthouse API:**
  - Google PageSpeed Insights / CrUX API returned **`HTTP 429 Too Many Requests`** (unauthenticated quota exhausted, no `PAGESPEED_API_KEY` in `.env`).
  - Chrome DevTools Performance Trace (`NO_NAVIGATION`) reported: **`Metrics (field / real users): n/a – no data for this page in CrUX`** (insufficient field traffic volume for public CrUX origin/URL threshold).
  - Chrome DevTools `lighthouse_audit` timed out at 3m0s under MCP execution.
  - **Field CrUX Status:** **`UNVERIFIED — MANUAL CHECK REQUIRED`** (requires GSC Core Web Vitals UI export or authenticated PSI/CrUX key).
- **Clean-Profile Lab CWV Measurements (CDP `PerformanceObserver`, Unthrottled Desktop & 360px Mobile):**
  - **Desktop (`1440x900`) — Live vs Local:**
    - Live `/`: `TTFB 148ms` (warm), `FCP 2,416ms`, `LCP 2,416ms`, `CLS 0.0005`, `LongTasks(TBT-proxy) 0ms`, `19 reqs / 321 KB`.
    - Live `/pricing`: `TTFB 149ms`, `FCP/LCP 1,200ms`, `CLS 0.0186`, `LongTasks 65ms`.
    - Live `/vs/total-adblock`: `TTFB 196ms`, `FCP/LCP 1,720ms`, `CLS 0.0038`, **`LongTasks 846ms`** (> 200ms!).
    - Local `/`: `FCP 3,820ms`, `LCP 4,068ms` (blocked/waiting on external `postyourstartup.com` badge or `requestIdleCallback`), `CLS 0.0018`.
  - **Mobile (`360x800`) — Live (warm) vs Local:**
    - Live `/`: `LCP 892ms`, `CLS 0.00`, `LongTasks 42ms`.
    - Live `/pricing`: `LCP 388ms`, `CLS 0.00`, `LongTasks 75ms`.
    - Live `/download`: `LCP 296ms`, `CLS 0.00`, `LongTasks 60ms`.
    - Live `/test-lab`: `LCP 396ms`, `CLS 0.0102`, `LongTasks 99ms`.
  - **Cold `curl` Network Bottlenecks & Waterfall Insights (`performance_analyze_insight`):**
    1. **Cold/Dynamic HTML TTFB (`0.59s – 4.20s` live):** `cf-cache-status: DYNAMIC` disables Cloudflare CDN edge caching.
    2. **Unoptimized PNG Image Delivery (`474.3 KB` wasted on local `/`):** `store-assets/slide-1-hero-before-after.png` (`1280×800` rendered at `403×252`, `430.1 KB` potential savings) and `screenshots/chrome-task-manager-ram-real.png` (`1120×640` rendered at `403×230`, `44.2 KB` savings). Missing WebP/AVIF + `srcset`.
    3. **Third-Party Blocking Badge:** `https://postyourstartup.com/api/badge/sweepr-deepblock?theme=light` caused delayed `load` / broken image when unreachable.
    4. **Cache TTLs:** Static assets have `max-age=604800` (7d) instead of `1y immutable` for fingerprinted images (`Cache` insight flagged `49.9 KB`).

---

## 6. Milestone 2 Gating Decision
- **Is the site Client-Side Rendered (CSR)?** **NO.** All `99` indexable public SEO routes (plus `1,714` `noindex` pages) are already pre-rendered static HTML files served directly by `server.js`, with genuine `404` status handling and full raw-HTML copy parity (save for `nav.js` mobile drawer injection and `/pricing` A/B subheadline overwrite).
- **Recommended Milestone 2 Status:** **`SKIPPED — ALREADY SSR/SSG`**. Do **NOT** create `feat/ssr-ssg-seo-upgrade` for an unnecessary SSR/SSG framework migration; instead, queue the targeted fixes (Cloudflare edge-cacheable HTML headers, Speculation Rules, raw-HTML mobile drawer, removing `nav.js` `/pricing` text overwrite, stripping Meta/Reddit/Bing/OpenAI pixels from `order.html`/`nav.js`, `410 Gone` handler, `robots.txt` `CCBot`/training bot blocking, `48×48px` tap targets, `16px+` body text, `H1->H2->H3` hierarchy, and WebP image optimization) into Milestone 4's P0–P1 patches.
