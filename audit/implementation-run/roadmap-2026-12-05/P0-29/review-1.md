# P0-29 review round 1

Verdict: APPROVED

Checked
- Facts: extension/rules/tracker_params.json rule id 6 is the only removeParams rule (229 params, main_frame + sub_frame) with excludedRequestDomains = sweeprdeepblock.com, sweeprcleaner.com, sweeprvpn.com (+www). Copy matches the code. Exemption not removed (TR-34 honoured); ?ref= and first-party UTMs untouched; no extension files changed.
- Every target fixed: UTM guide (answer box = utm-AT2 critic final verbatim, disclosure after the parameter list, setup step 2 friction microcopy), 229-tracker FAQ (visible paragraph + FAQPage acceptedAnswer parity), /privacy (new bullet in "Data I Collect").
- Guardrails: title, h1, meta, canonical, robots, schema types unchanged on all 3 pages; FAQ keeps noindex; no sitemap/IndexNow edits; speculation rules, analytics and funnel links untouched.
- House style: no em-dashes or hype words in added lines (guide em-dashes 4 -> 3, remaining are pre-existing); first-person maker voice; short sentences.
- Tests (run by reviewer): technical-seo-audit PASS; schema-pricing-parity 0 errors / 13 pre-existing warnings; node --test 45/46 (E20 Windows-only, ignored); JSON-LD parses on all 3 pages. No data/ side effects.

Non-blocking notes
1. The answer box lists the domains in a different order (deepblock, vpn, cleaner) than the other disclosures; this is the critic-approved final, left as is.
2. Out of scope, for the owner: static_ads_and_trackers.json rules 43/44 exempt the maker's own sites from GA/GTM blocking (excludedInitiatorDomains); undisclosed and not covered by any action.
