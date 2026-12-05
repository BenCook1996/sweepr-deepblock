# P2-10 exec notes

Lane: /home/claude/wt/L6 (lane/L6, HEAD 384b0e2). Not committed. No git stash used (baseline ran in a throwaway worktree /tmp/base-P2-10, since removed). Glossary generator NOT run.

## Files changed (5)

| File | Diff | What |
|---|---|---|
| website/glossary/index.html | +44 / -47 | Hero badge removed; intro (AT1); 16 definitions + 16 "What Sweepr DeepBlock does (and doesn't):" lines exactly as plan table; footer link labels (3x "Run the Adblock Test", 1x "Sweepr DeepBlock vs AdBlock Plus"); CTA badge/h2/p/button; Next Steps pricing + "Adblock Test" labels; JSON-LD: 16 DefinedTerm `description` values replaced (name/url/DefinedTermSet untouched) |
| website/faq/index.html | +75 / -54 | Title/og/twitter retitle (3); date pill "3 Dec 2026"; intro (faq-AT1); 12 cards regrouped into 4 sections (Price and billing 4, Privacy 3, Browsers 2, Features 3) with h2 ids; card h2 -> h3 + aria-hidden arrow (12); devices + Tamer answers rewritten (visible only) |
| website/tools/index.html | +29 / -40 | Eyebrow removed; "Tools" section with 2 cards (RAM: highlight removed, pill, h3, AT3 body; Test Lab: pill, h3 "Adblock Test", "Run the Adblock Test"); /benchmarks + strip-utm cards and glossary paragraph moved to "Articles"; CTA badge/h2/p; related section renamed "Articles" with 4 described cards |
| website/guides/index.html | +36 / -43 | Hero badge removed; h1 per TR-37; intro (hub-AT1); 4 technology sections replaced by Ads (6) / Pop-ups (4) / Tracking (3) / Speed (4) symptom sections with aria-labelledby, count pills removed; Meta blurb em-dash removed (hub-AT9) |
| scripts/build-glossary-hub.mjs | +45 / -46 | Mirror only: 16 hub terms' definition/mechanism, hub badge removed, intro, label, CTA banner, hub Next Steps label, ctaLabels |

## Deviations from plan

1. Generator: `ctaLabel: 'Run Browser Test Lab'` occurs 3x in the generator (CNAME, Canvas and the non-hub WebRTC term). All 3 were changed to "Run the Adblock Test" for naming consistency; it has no effect until the generator is run.
2. Generator: "Browser Anti-Detection Test Lab" also appears in the term-page related grid (line ~342). Only the hub Next Steps instance (as the plan scoped it, "in the hub template") was changed; the term-page one is left.
3. Generator: CTA badge written as a literal `Sweepr DeepBlock v${VERSION} · ${STATIC_RULES} rules` instead of `${PRODUCT_FACTS.name}`, because PRODUCT_FACTS.name renders the old "SWEEPR Deepblock" brand.
4. Tools CTA paragraph uses a literal "£" (UTF-8) as in the plan text; the page is UTF-8.
5. FAQ: the devices answer text also appears in the FAQPage JSON-LD; only the visible `<p>` was changed (plan 3.2f). The FAQPage node keeps the old devices/Tamer wording (accepted: page is noindex/held and P2-4 removes that node).

## Known leftovers (expected, per plan)

- tools: "36019" remains once, in the tools FAQ answer "How can I fix failed checks..." (owned by P0-5/P0-8, plan 3.3g says leave the FAQ untouched).
- guides: "Technical Ad-Block ... (17 Verified Guides)" remains only in the CollectionPage JSON-LD name (plan 3.4g keeps it).
- guides: "scam" only in the existing temu-shein slug href (no new claim).

## Link check (no link loss)

Unique internal hrefs per page, HEAD vs after: glossary lost 0 (gained the Twitch guide link); faq lost 0; tools lost 0 (/benchmarks, strip-utm and /glossary moved to Articles; /tools/test-lab stays as tool card); guides lost 0 (all 17 guide cards present once).

## Test results

1. JSON-LD parses on all 4 pages: PASS (4/4). DefinedTerm parity: 16 terms, names+urls unchanged, DefinedTermSet unchanged, 16/16 descriptions equal visible definitions: PASS.
2. Card integrity: glossary 16 article ids unchanged; faq 12 unique cards + 4 group h2s; guides same 17 hrefs each once; tools grid 2 cards, Articles 4 links: all PASS.
3. FKGL (computeFkglFromHtml) HEAD -> after: glossary 16.96 -> 6.53; faq 5.81 -> 5.29; tools 12.98 -> 9.30; guides 12.06 -> 10.34. countEmDashes in <main> = 0 on all 4. analyzeHeadings: 1 h1, no skips on all 4.
4. Leftover greps: 0 for all patterns except the expected leftovers above.
5. `node --check scripts/build-glossary-hub.mjs`: PASS.
6. `node scripts/technical-seo-audit.mjs`: [PASS] 100% compliance; output identical to baseline.
7. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy: true, 0 broken/conflicts.
8. `node scripts/schema-pricing-parity-audit.mjs`: 0 errors, 13 warnings (none on the 4 pages; pre-existing /pricing and /vs warnings).
9. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 pass; the 1 fail is E20 (spawnSync powershell ENOENT, Windows-only, ignored per ROLES).
10. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (+1 skip). Baseline (throwaway worktree at HEAD) has the identical 4 failures (T1-28, T2-32, T3-18, T4-09, all :4173 audit dashboard). New failures: 0.

No data/ or extension/_metadata side effects left in the lane.
