# P2-10 review 1

Verdict: APPROVED (3 non-blocking nits, recorded for the merge/owner, no change required in this lane).

Scope reviewed: `git -C /home/claude/wt/L6 diff` (5 files: glossary, faq, tools, guides hub HTML + scripts/build-glossary-hub.mjs mirror), plan.md, exec.md, tribunal TR-21 / TR-30 / TR-37 / TR-65.

## Checks done (independently)

1. Glossary definitions, technical accuracy against L6 code:
   - DNR 36,019 rules in 5 rulesets (manifest: 20,000 + 12,000 + 4,000 + 1 + 18), 100 updatable rules (dynamic_delta): correct.
   - CNAME: Chrome extensions have no DNS API; Firefox has dns.resolve; product does not use it: correct.
   - Canvas / AudioContext / WebGL: 12,000 EasyPrivacy rules, no spoofing of canvas/audio/WebGL output: correct and honest.
   - CMP: 160 named CMP entries counted in content/deepblock-content.js (OneTrust, Quantcast, Didomi present); scroll unlock: correct.
   - Malvertising: checkAndClosePopunderTab closes tabs matching ad-URL regex: correct.
   - SSAI: deepstealth-main.js strips adPlacements/playerAds/adSlots from YouTube player JSON; Twitch stitched ads not handled: correct.
   - URL params: tracker_params.json removeParams has exactly 229 entries (queryTransform on main_frame/sub_frame): correct.
   - Tamer: AUTO_RAM_IDLE_MS = 10 min; skips active, pinned, audible, neverSnoozeSites; Alt+Shift+Z / MacCtrl+Shift+Z: correct.
   - First-party paths: path-only block rules exist in the static lists: correct.
   - Shadow DOM: collectShadowRoots traversal used when finding CMP containers; Usercentrics/Didomi entries present: correct (carried over from HEAD claim).
   - Bait: 4 surrogate redirects (ad_status, adsbygoogle, gpt, show_ads); Admiral and Google Funding Choices entries present: correct.
   - Cryptominers: 18 rules: correct.
   No AI-slop / scam / fake-shop claims added.
2. TR-30 DefinedTerm parity (node script): JSON-LD parses; 16 DefinedTerms; name and url byte-identical to HEAD; DefinedTermSet name/description/url unchanged; Breadcrumb and SoftwareApplication nodes byte-identical; 16/16 descriptions equal the visible Definition text exactly.
3. Internal links (unique href sets, HEAD vs now): glossary lost 0 (gained Twitch guide); faq lost 0; tools lost 0 (/tools/test-lab 4->3 and /benchmarks 4->3 occurrences, both still linked); guides lost 0, all 17 guide cards present once.
4. TR-21: /faq hub retitled, regrouped (4+3+2+3 = 12 cards), question titles verbatim, robots `noindex, follow` untouched. TR-37: h1 exactly as ruled, `<title>`/og/twitter/meta unchanged. TR-65: every new string keeps "Total Tab & RAM Tamer" (faq-AT5 deviation documented).
5. Markup: HTML tag-balance parser shows 0 errors / 0 unclosed on all 4 pages (same as HEAD). Heading order h1 > h2 > h3 with no skips; arrows `aria-hidden`; sections `aria-labelledby` resolve to real ids.
6. House style: 0 em-dashes in the 4 pages; brand "Sweepr DeepBlock" in all new copy; finals from aiTells used (gloss-AT1..AT11, faq-AT1/4/5, tools-AT1/3/4/5, hub-AT1/2/9).
7. Tests (run by reviewer): node --check generator OK; technical-seo-audit 100% PASS; gsc guard Healthy, 0 broken; schema-pricing-parity 0 errors (13 pre-existing warnings, none on these pages); node --test 45/46 (E20 Windows-only); e2e tiers 1-4: 27/28, 31/32, 17/18, 13/15 (+1 skip), the 4 failures are the :4173 dashboard (connection refused), same as exec's baseline. No data/ or extension/_metadata side effects in the lane.

## Nits (non-blocking)

1. scripts/build-glossary-hub.mjs `renderCtaBanner` badge uses `${STATIC_RULES}` (36019, no separator) while the HTML says "36,019 rules". Pre-existing drift (HEAD generator had the same), and the generator is not run; if anyone regenerates, use `STATIC_RULES.toLocaleString('en-US')`.
2. /faq FAQPage JSON-LD still has the old devices answer ("up to 5 browsers or devices ... zero extra fees") while the visible card now reads "5 browsers at once". Accepted by plan: page is noindex/held and P2-4 deletes that node.
3. Remaining old-brand / "Test Lab" strings on tools/guides (meta descriptions, tools FAQ with "36019", guides hero buttons and closing CTA, footer) are owned by other actions (P0-5/P0-8, P2-12, P1-11) and were correctly left alone.
