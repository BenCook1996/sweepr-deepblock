# P0-9 review 1

Verdict: APPROVED (0 blocking issues).

Checked
- Diff (3 files, 39+/81-) matches plan.md 2a-2d exactly; no other files touched.
- Finding fixed on every target: the date/UA script is gone from all 3 pages; no remaining clock or UA reads except the standard `gtag('js', new Date())` line. No JS file writes #glueVerifiedText. All 42 card pages now carry the static "Last verified" text; "Verified Working as of" appears nowhere in website/.
- TR-132: card markup is byte-identical (whitespace-normalised) to the CL-2026-12-04 reference (crunchyroll) on 3/3, same position (directly before `<header>`). index,follow kept.
- TR-109 / TR-114: only the script removal, v1.4.0 -> v1.4.1 swaps and the "guaranteed long-term MV2" sentence edit (smallest change, both links intact). No aiTells, template, title, h1, canonical or robots changes (diff grep empty). form-dirty left for P0-26 as planned.
- Facts: manifest is 1.4.1; JSON-LD softwareVersion already 1.4.1; v1.4.0 count now 0 on all 3. Investing image alts/h2/figcaption drop the version instead of claiming v1.4.1 for captures of unknown build: correct, avoids a new unverified claim.
- New copy "still support it natively" is accurate for Firefox/LibreWolf MV2 webRequest, plain, no em-dash or hype.
- Tests (rerun by reviewer): JSON-LD parses 3/3; technical-seo-audit PASS 100%; schema-pricing-parity 0 errors / 13 warnings (unrelated /vs pages); gsc guard Healthy, 0 conflicts; node --test 46 tests, 45 pass, 1 fail = E20 (Windows-only packaging, ignored per ROLES). No JS files changed, so no node --check needed.

Non-blocking notes
1. Investing h2 still says "Verified Screenshots" and the slide-4 alt still claims AI-slop filtering; both are P0-7/P0-10 scope, correctly left.
2. Brave/thorium `<header>` is unindented after the card (same as the 39 reference pages); cosmetic only.
