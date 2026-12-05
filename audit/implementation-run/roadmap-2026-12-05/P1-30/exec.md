# P1-30 exec: Make the 410 page usable

Lane: /home/claude/wt/L2 (base f88e4f0). Not committed.

## Files changed (1)

- `server.js`: +36 / -1.
  - New module-level constant `GONE_410_HTML` added directly above `function sendGonePage(req, res) {`, copied exactly from the plan (viewport meta, site stylesheets, nav with "Sweepr DeepBlock", h1 "I removed this page", AT2 body copy, 3 links: Home `/`, Download `/download`, Support `/support`; `noindex, nofollow` meta kept).
  - In `sendGonePage`, only the old inline body string was replaced with `GONE_410_HTML`. The `res.writeHead(410, {...})` header object, the HEAD ternary, `GONE_410_PATHS`, `isGone410Route` and every caller are byte-identical (checked in `git diff -U0`).

## Deviations from the plan

- None in code.
- Not done (by design, TR-137): prefix-aware/topic-aware links from the audit. TR-137 limits links to `/`, `/download`, `/support`.
- Not done: cleanup of test side effects. Running the local server/tests rewrote `data/deepblock-blocked-sites.json`; my `git checkout -- data/` was refused by the permission system. The REVIEWER commit step (a) runs `git checkout -- data/ && rm -rf extension/_metadata` before `git add -A`, so it must not be skipped. `extension/_metadata` was not checked (same refused command).
- Stopped only my own server (PID on PORT=3999, cwd L2); other lanes' servers (L4 on 3917/3918) left running.

## Test results

1. `node --check server.js`: PASS.
2. `grep -c '410 Gone</h1>' server.js`: 0. PASS.
   Diff touches no `writeHead`, `X-Robots-Tag`, `GONE_410_PATHS` or `isGone410Route` lines. PASS.
   Targeted node check on `GONE_410_HTML`: 8/8 PASS (viewport; `noindex, nofollow`; no canonical; no ld+json; no `content="index`; anchor hrefs exactly {/, /download, /support} (`/` appears twice: logo + Home button); no en/em dashes; "Sweepr DeepBlock" present and no "SWEEPR").
3. Live local check (`PORT=3999 node server.js`, no production calls): `/site/forbes-com`, `/glossary/acceptable-ads-program`, `/Sweepr-Vpn-Concepts` each return `HTTP/1.1 410 Gone`, `X-Robots-Tag: noindex, nofollow`, `Cache-Control: public, max-age=86400`, and the GET body contains "I removed this page". `/style.css?v=20261122`, `/sweepr-tailwind.min.css?v=20261122` and `/logo.svg` all 200. PASS.
4. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`: exit 0, Healthy: true, 410 Allowlist 134, 410 Conflicts 0, Loops/Chains/Broken 0. PASS.
5. `node scripts/technical-seo-audit.mjs`: exit 0, "[PASS] All Technical SEO ... checks passed". The listed notes are all in files this action did not touch (solutions/*.html, deals.html, reddit.html, releases.html, robots.txt), so pre-existing.
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2`: Tier 1 27/28, Tier 2 31/32. The 2 failures are T1-28 and T2-32, both the `:4173` audit dashboard (`fetch failed` / `ERR_CONNECTION_REFUSED` on localhost:4173): that separate dashboard server was not running. Not related to server.js. All 410-route tests (T1-03, T2-06, T2-07, T2-08) passed.

## Owner steps

- After deploy: `curl -I` 3 retired paths on production to confirm 410 + `X-Robots-Tag: noindex, nofollow` (TR-137), and view one on a phone.
