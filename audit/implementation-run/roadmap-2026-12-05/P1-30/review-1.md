# P1-30 review 1: APPROVED

Scope: `git -C /home/claude/wt/L2 diff` = server.js only (+36/-1). data/ side effect (deepblock-blocked-sites.json) discarded before commit.

## TR-137 guardrails (all held)
- `res.writeHead(410, {...})` untouched: live check on /site/forbes-com, /glossary/acceptable-ads-program, /Sweepr-Vpn-Concepts gives `HTTP/1.1 410 Gone`, `X-Robots-Tag: noindex, nofollow`, `Cache-Control: public, max-age=86400`, same Content-Type and nosniff.
- GONE_410_PATHS, isGone410Route and all callers untouched (diff has no lines there). Guard: `--check --strict` exit 0, Healthy, 410 Allowlist 134, Conflicts 0.
- Body `<a href>` set is exactly {/, /download, /support} (/ twice: logo and Home). Other hrefs are only the icon and 2 stylesheets (all 200 locally). No canonical, no JSON-LD, no hreflang, meta robots `noindex, nofollow`, no held-route links.
- HEAD still returns no body.

## Finding fixed
Viewport meta, site stylesheets and nav (Jakob's Law, Aesthetic-Usability, mobile), plain h1 and critic-approved AT1/AT2/AT3 finals, three exits. Prefix-aware links intentionally not done (TR-137 limits links).

## Style / a11y
UK English, first person, no em/en dashes, brand "Sweepr DeepBlock". nav has aria-label, decorative logo aria-hidden, logo link has text. No inline script/style.

## Tests (run by reviewer)
- node --check server.js: pass.
- gsc-consolidation-redirect-guard --check --strict: pass.
- technical-seo-audit: pass.
- e2e tier 1,2: 27/28 and 31/32; only failures T1-28 and T2-32 (:4173 dashboard not running, unrelated). T1-03, T2-06, T2-07, T2-08 pass.

## Issues
None blocking. Note: const GONE_410_HTML is defined at module level before any request can call sendGonePage, so no TDZ risk.
