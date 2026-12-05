# P1-20 review 1

Verdict: CHANGES REQUESTED (1 issue). Everything else checks out.

## What I verified (pass)
- Diff matches plan 3.1-3.7: 18 modified files + new `scripts/faq-next-steps.mjs`. `node --check` ok; `--check` mode exit 0 (idempotent, "all 12 FAQ answers up to date").
- Earlier lane work intact: on all 13 FAQ files the `<main>` content before the next-step section is byte-identical to HEAD (so P0-30 cancel copy is untouched); refund.html "Failed Payment" bullet (P1-1, `/login?action=update_card`) still present; "Cancel renewal" wording intact on refund.html, cancel FAQ and login.html (`CANCEL_LABEL = 'Cancel renewal'`, P1-3; login.html not in diff).
- FAQ JSON-LD byte-identical to HEAD on all 13 FAQ files, and every acceptedAnswer sentence is present in visible text (only mismatch was a tag-stripping artefact around `<strong>Cancel renewal</strong>`; the sentence is there verbatim).
- No new promises: the only time/day phrases on added lines are "7 days" (trial), "14-day refund"/"within 14 days" (existing facts) and "I reply within 24 hours, 08:00 to 20:00 UK time" on support.html, which is the action's specified fix and repeats existing copy on the same page (line 213 "I reply within 24 hours", form success message). No "1 working day" added; the card "1-Day Handling" was removed, and the existing refund.html section 4 and support.html line 289 "1 working day" lines are untouched (owner step stands).
- Sticky bar: `support-intent` appears on exactly 6 pages (cancel FAQ, refund FAQ, support, refund, privacy, terms) plus style.css and the script. how-many-devices and the other 10 FAQ pages and the hub do not have it. `#mobileStickyDownloadBtn` markup still present once per page (not edited); the `:has(> #mobileStickyDownloadBtn)` rule targets the bar wrapper (the `<a>` is its direct child) and the footer is a direct body child, so the `pb-24` override applies. style.css cache-bumped only on those 6 pages.
- TR-18: cancel/refund FAQ primary = portal / Email me, no trial link in `<main>`; how-many-devices keeps trial primary; hub has Email me + Customer Portal, Test Lab and Benchmarks stay as links (nav.js `cta_click` is href-based, so it still fires). TR-20: id=nextStepHeading kept, 1 primary + 1 secondary from config, 0 internal hrefs lost on all 13 files, /pricing and /benchmarks in `<main>` on all 12 answers, no data-sweepr-related added. TR-27, TR-144 (h1/title/ContactPage/heading order intact), TR-104 ("14-day refund" and "1-click cancel" + /login word for word) honoured.
- `/setup/mozilla-firefox-desktop-android` exists and is indexable.
- 0 em-dashes on added lines. Tests: technical-seo-audit PASS; redirect guard Healthy; node --test 45/46 (E20 Windows-only); e2e tiers 1-4: only the 4 :4173 dashboard tests fail (ERR_CONNECTION_REFUSED, environment), T1-18 passes. No data/ or extension/_metadata side effects.

## Issues
1. `how-many-devices-one-license` next-step copy misstates the licence limit. Heading "Cover all 5 browsers" and intro "One Pro key works in 5 browsers at once." read as "the 5 supported browsers", but the canonical fact (BRIEF: "5 devices") and the page's own answer ("up to 5 browser or device slots") is a slot limit, not a browser list (for example 3 Chrome PCs + Firefox Android + Edge is 5 slots). Fix in `scripts/faq-next-steps.mjs` CONFIG and re-run the script:
   - heading: `Use one key on up to 5 devices`
   - intro: `One Pro key covers up to 5 browsers or devices. Start the 7-day trial, then pick the plan that suits you.`
   Then `node scripts/faq-next-steps.mjs --check` must exit 0.

## Non-blocking note (no change required)
- Hub `/faq` primary is labelled "Email me" but links to `/support` (plan 3.2, chosen to keep FKGL low and land on the form + address). Acceptable under TR-18; leave as is.
