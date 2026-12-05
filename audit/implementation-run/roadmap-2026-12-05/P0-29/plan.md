# P0-29 plan: Disclose that Sweepr's own domains are exempt from link stripping

Lane: L6, worktree `/home/claude/wt/L6`. Planner did not edit code.

## Goal and findings closed

Tell readers, on the UTM guide, the 229-tracker FAQ and /privacy, that the extension does not strip tracking tags from links to the maker's own three sites. Verified in the worktree: `extension/rules/tracker_params.json` rule `id 6` (the only `removeParams` rule, 229 params, `resourceTypes` main_frame + sub_frame) has `condition.excludedRequestDomains` = sweeprdeepblock.com, www.sweeprdeepblock.com, sweeprcleaner.com, www.sweeprcleaner.com, sweeprvpn.com, www.sweeprvpn.com. `ref` is not in the removeParams list (so `?ref=` is never stripped anyway); utm_* is.

Findings closed (slug: label):
- guides__strip-utm-fbclid-gclid-tracking-links: aiTell **utm-AT2** (answer box, critic-approved final applied verbatim); contentIssue "Provide Helpful Microcopy at Friction Points" (Fail, :182 vs excludedRequestDomains); uxLawIssue "Cognitive Bias" (Fail, undisclosed self-exemption); privacyPricing "Own-domain exemption from tracking-parameter stripping is not disclosed" (this page + /privacy); action "Disclose the own-domain exemption"; registryConflict CRM-ga4-firstparty / TR-34 (disclosure part).
- faq__how-229-url-tracker-stripping-works: privacyPricing "Undisclosed exemption: tags are not stripped on the maker's own domains"; action "Disclose or drop the own-domain exemption" (disclose branch, per TR-34).
- privacy: the /privacy half of the guide's privacyPricing fix ("Disclose on this page and in /privacy").

## Exact changes (3 files, 9 replacements)

All edits are exact substring replacements in `CACHE/impl/P0-29/edits.py`. Apply all-or-nothing with:

```
python3 -I /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P0-29/apply_edits.py /home/claude/wt/L6
```
Expected output: `OK: 9 replacements across 3 files`. Planner dry-ran this on copies of the 3 files: every `old` matched exactly once. If it aborts, re-locate by content and apply the same new text by hand.

Disclosure sentence used (action text, verbatim), called SENT below:
> One exception: links to sweeprdeepblock.com, sweeprcleaner.com and sweeprvpn.com keep their tags, so I can see which page sent you. Every other site gets the 229 tags stripped.

### 1. `website/guides/strip-utm-fbclid-gclid-tracking-links.html` (4 edits)
- E1 Answer box (`<div><p class="leading-relaxed">SWEEPR Deepblock v1.4.1 includes <strong>Tracker-Free Links</strong> ... before the URL loads.</p></div>`), replace the whole paragraph with the utm-AT2 final:
  `<div><p class="leading-relaxed">Turn on <strong>Tracker-Free Links</strong>. Your browser then removes 229 tracking tags, like <code>utm_source</code>, <code>fbclid</code> and <code>gclid</code>, from every link before it loads. One exception: links to my own sites (sweeprdeepblock.com, sweeprvpn.com, sweeprcleaner.com) keep their tags.</p></div>`
  (This also removes one em-dash pair and the jargon; the rule #6 technical detail stays in the next section.)
- E2 After the 20-example parameter list box (`gclid, gclsrc, fbclid, ... rb_clickid` then `</div>`), insert a new paragraph inside the same `space-y-4` div:
  `<p><strong>One exception:</strong> links to sweeprdeepblock.com, sweeprcleaner.com and sweeprvpn.com keep their tags, so I can see which page sent you. Every other site gets the 229 tags stripped.</p>`
- E3 Setup step 2: replace `Open any shared link containing <code>?utm_source=test&amp;fbclid=123</code> and verify the address bar strips those keys automatically on navigation.` with
  `Open a link to any other site with <code>?utm_source=test&amp;fbclid=123</code> on the end. The address bar should drop those tags as the page loads. Links to my own sites keep their tags, so do not test on those.`
  (Friction-point microcopy: a reader testing on a sweeprdeepblock.com link would otherwise think the feature is broken.)
- E4 TechArticle JSON-LD `"dateModified":"2026-11-23"` -> `"dateModified":"2026-12-05"` (no schema type change).

### 2. `website/faq/how-229-url-tracker-stripping-works.html` (3 edits)
- E5 After `<p ...>I built my 229-tag browser rule to strip these trackers right away without breaking carts or login links.</p>` add
  `<p class="text-base text-gray-700 leading-relaxed max-w-prose m-0">` + SENT + `</p>`
- E6 FAQPage JSON-LD acceptedAnswer text: `without breaking carts or login links."` -> `without breaking carts or login links. ` + SENT + `"` (keeps visible/schema parity).
- E7 `Last Updated: Dec 3, 2026` -> `Last Updated: Dec 5, 2026`.

### 3. `website/privacy.html` (2 edits)
- E8 Section 1 "Data I Collect" list: after the `<li><strong>Zero Browsing Logs:</strong> ...</li>` bullet add
  `<li><strong>Link Tags on My Own Sites:</strong> The extension strips 229 tracking tags from links. ` + SENT + `</li>`
- E9 `Last updated: 3 December 2026.` -> `Last updated: 5 December 2026.`

## Guardrails to honour
- TR-34 (Approve with Guardrails): "Add the GA4 disclosure on the Meta Pixel guide and the own-domain stripping exemption disclosure on the UTM guide. Do not drop GA4 or remove the exemption; keep ?ref= and first-party UTMs working." This action does the UTM-guide disclosure only.
- Action guardrail: "do not remove the exemption; keep ?ref= and first-party UTMs working."
- Registry SEO-guides__strip-utm-fbclid-gclid-tracking-links: keep slug, title, h1, meta description, canonical, schema types.

Do NOT change:
- `extension/rules/tracker_params.json` or any extension file (exemption stays).
- `<title>`, `<h1>`, meta/og/twitter descriptions, canonical, hreflang, robots on all 3 pages. The FAQ keeps `noindex, follow` (held /faq/*). No sitemap.xml or IndexNow edits.
- `expects_no_vary_search` speculation rules (utm/ref/gclid/fbclid), analytics events, funnel links (`/download?install=1`, `/pricing`).
- The /privacy summary card (privacy-AT2/AT3), GA4 bullet (privacy-AT10) and "Cookieless" bullet: owned by other actions.
- The Meta Pixel guide GA4 disclosure (other half of TR-34): not in this action's targets.

## Tests
1. Targeted: `grep -c 'keep their tags' website/guides/strip-utm-fbclid-gclid-tracking-links.html website/faq/how-229-url-tracker-stripping-works.html website/privacy.html` -> 2, 2 (body + JSON-LD), 1.
2. JSON-LD still parses on the guide and FAQ: small node script that extracts every `<script type="application/ld+json">` and `JSON.parse`s it.
3. Em-dash check: `grep -c '—'` on the guide goes 4 -> 3 (pre-existing three at the "rule #6", table and FAQ-answer lines are out of scope); new text adds none in any file.
4. `node scripts/technical-seo-audit.mjs`
5. `node scripts/schema-pricing-parity-audit.mjs`
6. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore Windows-only E20 / Safari suites).
Not needed: the slow e2e tier run (no nav/template/server change). Afterwards: `git -C /home/claude/wt/L6 checkout -- data/` if tests rewrote data/*.json.

## Owner steps
None for this action. Noted for the owner (out of scope, not done here):
- `extension/rules/static_ads_and_trackers.json` rules 43 and 44 block google-analytics.com / googletagmanager.com everywhere except when the page is on sweeprdeepblock.com, sweeprcleaner.com or sweeprvpn.com (`excludedInitiatorDomains`). That is a second own-site exemption, not disclosed anywhere and not covered by any roadmap action. It should get the same one-line disclosure (likely on /privacy and the Meta Pixel guide with the TR-34 GA4 line), or a tribunal ruling.
- 54 site pages mention 229-tag stripping; only these 3 are in scope.

## Grade expectations (conservative)
- guides__strip-utm-fbclid-gclid-tracking-links (D): resolves utm-AT2, the Microcopy and Cognitive Bias fails and the exemption privacy item. Other D-level issues remain (jargon-heavy body, em-dashes, other aiTells). Likely stays D; list resolved items only.
- faq__how-229-url-tracker-stripping-works (D): resolves the exemption privacy item only; Swap Test fail AT2 and others remain. Stays D.
- privacy (F): one small part of its fixes; GA4 consent, "Cookieless" and 100% guarantee issues remain. Stays F.
