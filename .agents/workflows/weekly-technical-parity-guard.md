---
description: Read-only weekly technical SEO, TTFB, Cloudflare cache, privacy pixel, and mobile ergonomics parity guard
---

# Weekly Technical Parity, TTFB, Pixels & Speculation Rules Guard (Read-Only)

Run a **READ-ONLY** weekly technical SEO, privacy & mobile ergonomics regression check on `https://sweeprdeepblock.com` and `c:\Users\Benjamin\Downloads\adblocker`.

1. Run `curl -sL -o NUL -w "HTTP:%{http_code} TTFB:%{time_starttransfer} SIZE:%{size_download}\n"` across `/`, `/pricing`, `/download`, `/vs/total-adblock`, `/tools/test-lab`, `/tools/browser-ram-calculator`, `/benchmarks`, `/ai-info`, `/deals`, `/reddit`, and 3 purged `410` probes (`/site/forbes-com`, `/sweepr-vpn-concepts`, `/llms.txt`). Flag any live HTML TTFB > 600ms, `cf-cache-status != HIT` on public HTML, uncompressed HTML > 2 MB, or non-410 response on purged URLs.
2. Verify "Practice What You Preach" privacy compliance: grep HTML, JS, and `server.js` CSP for `fbq`, `connect.facebook.net`, `rdt`, `uetq`, `oaiq`, `ads.openai.com`, and `utm_source=deepblock`. Zero hits allowed.
3. Verify `robots.txt` blocks `CCBot` and training crawlers while allowing AI search bots (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`), and verify `<script type="speculationrules">` excludes `/order*`, `/checkout*`, `/login*`, `/api/*`, and `*?install=1*`.
4. Run `node scripts/daily-seo-pagespeed-audit.mjs --read-only 0` and headless `1440x900` + `360x800` DOM parity checks across core routes: confirm `0` horizontal overflow, `rawMobileLinks >= 6`, `0` `H1->H3` skips, `0` HTML comments, min tap target >= 48x48px, `main p >= 16px`, `.btn-go` contrast >= 4.5:1, and `0` GA4 bot leaks before `BOT_UA_RE`.
5. Log pass/fail diffs and regressions into `notes.md` and alert if any regression is found.
