# P1-15 exec notes

Lane: /home/claude/wt/L6 (on top of 2564c35). Not committed.

## Files changed (16)
- 15 browser guides in website/setup/ (arc, brave-browser-deepstealth, chromium-linux-ubuntu, floorp, google-chrome-manifest-v3, kiwi, librewolf, microsoft-edge-windows-11, mozilla-firefox-desktop-android, opera-gx, orion, ungoogled-chromium-mv3, vivaldi, waterfox, zen): old CTA card section deleted (1 per file); Next Steps 3-card grid replaced by one closing section (aria-labelledby="nextStepHeading" kept) with the aiTells final h2, the aiTells final paragraph + "Cancel in 1 click from your account.", one install button (copied from the step-1 install anchor: same href/target/rel/text) and one text link "See all plans and prices" to /pricing. 2 hunks per file, nothing else touched (P1-12/13/14 install steps, permission notes and mobile copy-link bar intact).
- website/setup/index.html (hub): old CTA card deleted; Next Steps replaced with setup-AT7 h2 and setup-AT9 + setup-AT10 paragraph, /download "Download Extension" button + /pricing text link; TR-48: hero Suite button moved (byte-identical anchor) below the "Android Mobile & Migration Advisories" section with lead-in "Want Sweepr VPN and Sweepr Cleaner as well?", before FAQs.
- Diff stat: 16 files, 133 insertions, 481 deletions. thorium-chromium-browser.html and brave-macos-apple-silicon.html: no diff.

Strings were read from the `final` fields in CACHE/pages/*.json by script (/tmp/p115/apply.py) and then checked against the plan table.

## Deviations
None. Notes:
- "Next Steps card 2 body" finals are superseded: their content (store name + no card) is in the closing paragraph finals.
- The "SWEEPR Deepblock v1.4.1" pill was dropped as planned; the test lab card was dropped (every page still links /tools/test-lab inside <main>).
- TR-51 (JSON-LD Offer/dateModified) deferred to P2-4; no JSON-LD touched.
- Owner step (TR-48): compare GA4 select_item with source_page=/setup and destination=/order?plan=suite_annual for 14 days before/after shipping.

## Tests
- Targeted check (/tmp/p115/check.py) on 16 files: 16/16 OK (1 nextStepHeading section, exactly 2 links: 1 btn-go + 1 /pricing; old strings 0; h2/p equal finals; install href equals step-1 href; /tools/test-lab still in <main>; hub suite_annual once, after kiwi link, before FAQ, outside <header>; no em-dash).
- Protected winners diff: empty.
- analyzeHeadings: 0 skips on all 16 files.
- technical-seo-audit: PASS.
- schema-pricing-parity-audit: 0 errors, 13 warnings (none on /setup; same as baseline).
- e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skipped). The 4 failures (T1-28, T2-32, T3-18, T4-09) are all :4173 dashboard tests and fail identically on the baseline worktree (HEAD), so none are caused by this change. T1-11, T3-14, T4-10 (nextStepHeading hook) pass.
- Side effects cleaned: data/ checked out, extension/_metadata removed.
