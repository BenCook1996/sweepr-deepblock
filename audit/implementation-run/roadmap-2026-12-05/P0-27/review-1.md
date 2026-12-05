# P0-27 review 1

Verdict: CHANGES REQUESTED (1 issue). Everything else is approved as is.

Reviewed: `git -C /home/claude/wt/L5 diff` (15 files, +69/-75) against plan.md, exec.md, BRIEF.md facts and the tribunal guardrails cited in the plan.

## What I checked and found correct

- Protected winners (fandom, geeksforgeeks, 1337x): `<title>`, `<h1>` and canonical are byte-identical to HEAD (hash compared). The word diff shows only `v1.4.0` token changes. Slugs unchanged. Primary keywords ("Fandom ... RAM", "GeeksforGeeks ... video ads", "1337x ads") are untouched, so keyword counts are the same. Brave, Thorium and investing-tradingview are not edited and have 0 `1.4.0` tokens. TR-125/TR-129/TR-120 respected.
- Deleting (not swapping) the version token on undated screenshot alts, figcaptions and the captures h2 is a correct, conservative reading of hard rule 1. It is still token-only and leaves 0 `v1.4.0`.
- FAQ JSON-LD mirroring deviation (exec deviation 1): correct and should stay. `website/faq/index.html` FAQPage carried the same false "only want Chrome ad blocking" answer as the visible :163 card. The answer now equals the visible card text exactly (verified by parsing the JSON-LD). Leaving it would have kept the false fact in structured data and created a schema/visible-text mismatch (Google's FAQ rule). Same question name, FAQPage node kept (TR-23 / P2-4 removal untouched), held route noindex and sitemap untouched. The vs-uBOL page answer is AT1+AT2+AT3 joined and matches the visible paragraphs.
- Facts match BRIEF: 229 params, 12,000 EasyPrivacy, 160 CMP tools, 100 OTA rules (12 h delta sync), £1.99 / £4.99 / £29.99, 7-day trial, 14-day refund, Firefox strict_min_version 128.0, 36,019 static rules. 391 figure removed from terms (TR-145). Terms browser list byte-identical to dbcd1c4.
- Solutions hub: h1 and CollectionPage name follow TR-57 wording; "38" gone; pill 10 matches the 10 cards. Title, slug, canonical unchanged.
- fr: CNIL / loi Informatique et Libertés citation now correct; generator mirrored; `node --check` passes; generator not run.
- Glossary: new copy no longer implies fingerprint spoofing; SSAI contradiction fixed; Twitch link target exists; pricing card shows renewal prices.
- New copy: no new em-dashes (3 em-dashes on edited lines are pre-existing, in untouched parts), UK English, "Sweepr DeepBlock" brand in new sentences.
- Tests (run by me): `node --check` on both edited .mjs: pass. technical-seo-audit: PASS exit 0. schema-pricing-parity: 0 errors, 13 pre-existing warnings. gsc guard --strict: Healthy exit 0. node --test 3 suites: 45 pass, 1 fail (E20, Windows-only, ignored per ROLES). JSON-LD on all 13 changed HTML files: 14 blocks, 0 parse errors. No data/ or extension/_metadata side effects left.

## Issues

1. Missed leftover of the same false fact (18 vs 229 parameters). `website/solutions/threads-web-feed-stop-malvertising-popunders.html:186` still says "`tracker_params.json` (`#6`) strips `fbclid`, `igshid`, and 18 other parameters on navigation so destination websites cannot link your visit back to Meta referral IDs." This is the exact error this action fixes on the Meta and X guides, and it is the reason the page audit gives for that page's D ("Contradicts itself on a canonical fact: '18 other parameters' (bullet) vs '229 tracking parameters' (table)"). No other action targets this page, so there is no lane conflict. Fix: keep the `<strong>` label and replace the text after `</strong> ` up to `</li>` with the critic-approved final threads-AT4 (pages/solutions__threads-web-feed-stop-malvertising-popunders.json), keeping `<code>` on the param names:
   `<code>fbclid</code>, <code>igshid</code> and the other tracking tags (229 in total) are removed when you click, so the next site cannot use <code>fbclid</code> to tie your visit to your Meta account.`
   Then confirm `grep -rnE "18 other parameters|14 other click IDs" website` returns nothing. Change nothing else on that page.
