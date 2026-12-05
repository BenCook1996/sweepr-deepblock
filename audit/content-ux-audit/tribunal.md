# Conflict Resolution Tribunal log

161 clusters covering 439 proposed changes that touch the Protected Changes Registry. Challenger and Defender were separate agents; the Judge ruled after reading both and checking disputed facts in the code.

Verdicts: Approve with Guardrails 132, Approve 17, Reject 12

## TR-1 — CL-P1-5 (ai-info) — **Approve with Guardrails**
Pages: ai-info

**Proposed:** Change title (ai-info.html:7) and h1 (166) of the held /ai-info page, and add dateModified to its schema (32)

**Challenger:** Held page, so zero ranking at risk: /ai-info is out of the sitemap until ~24 Dec, so title/h1 edits now cost nothing and ship with the page. Adding dateModified gives AI crawlers a freshness signal that matches the fact sheet (Information Scent). Fixing copy before launch beats fixing it after indexation. Modest gain, near-zero risk; the case is good but not urgent.

**Defender** (CL-P1-5 notes.md section 2 (P1-1..P1-6) + section 4 (/llms.txt retired)): Held under CL-P1-5, so no ranking is at stake, but /ai-info is the declared replacement for the 410'd /llms.txt (notes.md section 4) and AI search bots may already fetch it (CL-P1-6 robots split). Narrow: keep 'Sweepr DeepBlock' and fact-sheet framing in title/h1; dateModified must be the real edit date, not a rolling stamp. Ship before the ~24 Dec gate, never after first crawl. Low risk otherwise.

**Judge:** Held page with nothing to lose, and fixing the copy before the first crawl is the cheapest moment to do it. A rolling date would be a false freshness signal on the page AI tools read.

**Guardrails:** Keep 'Sweepr DeepBlock' and the 'fact sheet' framing in the new title (ai-info.html:7) and h1 (166); keep slug /ai-info and its canonical. dateModified (line 32) must equal the date of the commit that changes the content, not a build-time or rolling stamp. Ship before the gate submission on ~24 Dec, never after first crawl. Verify: view-source shows one dateModified matching git log -1 for ai-info.html; Rich Results Test shows no schema errors.

## TR-2 — CL-P2 (ai-info) — **Approve with Guardrails**
Pages: ai-info

**Proposed:** Replace the hard-coded markdown body at server.js:8460-8478 with one shared FACT_SHEET object, and change the markdown Cache-Control

**Challenger:** Hard-coded markdown at server.js:8460-8478 is a second copy of the canonical facts; it will drift from notes.md the next time a price or rule count changes, and AI answer engines will quote the stale copy. One shared FACT_SHEET object removes the drift (Tesler's Law: the system absorbs the consistency work, not the owner). Pure refactor, no user-visible risk. Cache-Control change is secondary; argue it only if the current TTL serves stale facts.

**Defender** (CL-P2 notes.md section 2 (P2-4, P3 markdown) + P0-2 ruleset ed12275c v4): Approve the FACT_SHEET refactor; reject the Cache-Control change. P0-2 verified 120/120 Accept: text/markdown responses as DYNAMIC/no-store under Cloudflare ruleset ed12275c v4. Loosening markdown caching risks Cloudflare serving a cached markdown variant to HTML requests on /ai-info and /benchmarks: cache poisoning on a page the gate will submit. Any TTL change needs a fresh 120/120 re-verification.

**Judge:** One source of facts stops the markdown copy drifting from notes.md, which is a correctness gain. Nobody has shown the current TTL serves stale facts, and loosening it risks cache poisoning, so the Cache-Control part is refused.

**Guardrails:** Approve the shared FACT_SHEET object only; keep the current markdown Cache-Control (DYNAMIC/no-store) unchanged. Add a test that diffs FACT_SHEET values against notes.md section 1 (prices, 36,019 rules, 160 CMPs, Safari = App Store review). After deploy, rerun the 120/120 Accept: text/markdown check under Cloudflare ruleset ed12275c v4 and confirm HTML requests to /ai-info and /benchmarks never receive markdown.

## TR-3 — CRM-ga4-firstparty (ai-info) — **Approve with Guardrails**
Pages: ai-info

**Proposed:** Disclose the GA4 /metrics transport on /ai-info and remove the duplicate inline config (ai-info.html:53-84). The transport itself is unchanged.

**Challenger:** /ai-info is the page AI assistants read to describe the product. If it says 'filtering runs on-device' while GA4 is proxied via /metrics to work in Brave, an AI summary or reviewer can surface the contradiction. A one-line disclosure costs nothing and the transport and event stream stay identical. Removing the duplicate inline config (53-84) also cuts double-loading risk. Credibility gain is real; tracking risk is nil.

**Defender** (CRM-ga4-firstparty nav.js:50-60; rule 'Changelog P0-5: gated behind !BOT_UA_RE'): Mostly harmless. The inline gtag config at ai-info.html:53-60 sets transport_url /metrics with no visible !BOT_UA_RE check, so removing it is arguably a fix. Guardrail: confirm nav.js (included once) still configures G-01MNBQSL9K with the bot gate, or /ai-info loses page_view, or AI-crawler hits inflate GA4 again (the 12-32x inflation history in handover.md). Disclosure line: no objection.

**Judge:** Verified that ai-info.html configures the same GA4 tag that nav.js already sets up, so the duplicate config is redundant. The disclosure stops the AI fact page contradicting its own on-device claim.

**Guardrails:** Keep measurement ID G-01MNBQSL9K, the /metrics transport, first_party_collection and all event names. Remove the inline gtag block (ai-info.html:53-84) only because nav.js (loaded at ai-info.html:35) configures the same tag. Add one disclosure line linking /privacy. Verify before the gate: GA4 DebugView shows exactly one page_view per load of /ai-info, and a request with a GPTBot user agent does not load /metrics/js.

## TR-4 — CL-v141 (app__safari-container) — **Approve with Guardrails**
Pages: app__safari-container

**Proposed:** Remove 'v1.4.1' from the visible badge only; app version metadata stays at 1.4.1

**Challenger:** A visible 'v1.4.1' badge on the Safari container goes stale on every release and invites 'outdated' doubts (Aesthetic-Usability Effect, Cognitive Load). Metadata stays at 1.4.1, so parity checks are untouched. Honest weakness: the user benefit is small, and a version string can reassure technical readers. Low gain, low risk.

**Defender** (CL-v141 notes.md section 5 (CRM 265) + handover.md test pins): Low stakes. CL-v141 parity is enforced by tests that pin the version (handover.md: T1-06/T1-13/T4-08, 57/57 unit). If any test asserts the visible 'v1.4.1' string, removal breaks CI on the next release. Narrow: drop the badge only after tests assert metadata, not rendered text. No SEO risk.

**Judge:** A small gain that is safe only if CI checks the metadata version, not the visible text.

**Guardrails:** Before removing the badge, grep tests/ for any assertion on the rendered 'v1.4.1' string and move it to the metadata/manifest version; unit suite must stay 57/57. App metadata and manifest stay at 1.4.1 (CL-v141).

## TR-5 — CL-P2 (benchmarks) — **Approve with Guardrails**
Pages: benchmarks

**Proposed:** Extend benchmarks csv/json with measured RAM/request fields

**Challenger:** Benchmarks exports have no RAM or request fields, so the page asks readers to trust claims its own data cannot back. Adding measured columns turns marketing into evidence (proof of work, Cognitive Bias: authority from data, not adjectives). Additive only: existing columns and file URLs stay. Caveat: worth it only once real harness measurements exist; empty columns would be worse.

**Defender** (CL-P2 notes.md section 2 (P2-4 benchmarks csv/json)): Additive and acceptable, with conditions. /benchmarks.csv and /api/benchmarks.json shipped under P2-4 and are cited as Dataset distribution. Inserting columns mid-row breaks any consumer parsing by index. Append new columns at the end, measured values only (no blanks, per the Challenger's own caveat), and keep both URLs and headers stable.

**Judge:** Measured RAM and request data turn claims into evidence. Empty or invented columns would be worse than none.

**Guardrails:** Append new columns at the end of /benchmarks.csv and /api/benchmarks.json rows only; keep both URLs and all existing headers byte-identical. Ship only when the harness has produced measured values for every row; no blank, estimated or placeholder cells. Verify: diff of the old columns is empty and each new value traces to a harness run file.

## TR-6 — CL-notes-SOT (benchmarks) — **Approve**
Pages: benchmarks

**Proposed:** Safari = in review in lede and methodology

**Challenger:** The same page states Safari two ways. Canonical fact (CL-notes-SOT) is 'Safari = App Store review'. A reader who installs on Safari and fails loses trust in every other number on a benchmarks page, where trust is the product (Error Prevention, Mental Model). This restores the protected fact rather than changing it. Strong case, no SEO cost.

**Defender** (CL-notes-SOT notes.md section 1): No objection. This restores CL-notes-SOT ('Safari = App Store review'). Only guardrail: /benchmarks is a money page that was not indexed at audit time (handover.md GSC note), so keep title and meta untouched in this edit so any later indexation change can be attributed cleanly.

**Judge:** Restores the canonical fact (Safari = in App Store review) on a page whose whole value is accuracy. Leave the title and meta alone in this edit so the effect can be measured on its own.

## TR-7 — SEO:meta description (benchmarks) — **Approve with Guardrails**
Pages: benchmarks

**Proposed:** Meta description: drop "Verified" and "8/8 Test Lab score"; add measured figures when published. Dataset schema distribution -> harness JSON

**Challenger:** The meta says 'Verified' and '8/8 Test Lab score' for a test the site designed and only this extension can pass (checks 1 and 7). In a SERP snippet that reads as self-certification, a classic AI/marketing tell, and a reviewer can debunk it. Dropping two phrases keeps the 'benchmarks' keyword. Pointing Dataset distribution at the harness JSON makes schema match a real artifact. Credibility gain clear; ranking risk small on a low-traffic page.

**Defender** (SEO-benchmarks metaDescription; CL-P2 P2-4 endpoints): Concede the meta copy; guard the schema. /benchmarks has no CTR baseline (not indexed, ~34% site indexation), so this is not a measured loss. Keep '36,019 static DNR rules' and 'benchmarks' up front. Dataset distribution must point at a live 200 URL already logged (/api/benchmarks.json), not a new harness path, or Google flags a broken distribution once the page is indexed.

**Judge:** 'Verified' and '8/8' describe a self-designed test only this extension can pass, which is a misleading claim in the SERP. The keyword stays, and the schema only points at files that exist.

**Guardrails:** Remove 'Verified' and '8/8 Test Lab score' from the meta description now (the page is not indexed, so there is no CTR to lose). Keep 'benchmarks' and '36,019 static DNR rules' in the first 120 characters; keep the title, slug and canonical. Dataset distribution stays at the live /api/benchmarks.json and /benchmarks.csv until a harness JSON is published at a URL that returns 200. Verify: curl -I returns 200 for every distribution URL and Rich Results Test shows no Dataset errors.

## TR-8 — CL-P1-4 (deals) — **Approve with Guardrails**
Pages: deals

**Proposed:** Rewrite the deals body copy (deals.html:165-188), which was rewritten in CRM 259

**Challenger:** /deals is held and unindexed, so a rewrite has no ranking cost. The CRM 259 rewrite still needs to pass house style and canonical pricing (£1.99 then £4.99, £19.99/6mo, £29.99/yr, £89.99 Suite). If the audit found tells or fact drift in 165-188, fixing them before launch is cheaper than after. Weakness: the copy was already rewritten once to FKGL 8.5; changes should be targeted, not a third full rewrite.

**Defender** (CL-P1-4 notes.md (CRM 259); m4_roadmap_patches_copy.md section 3): The CRM 259 rewrite is an approved artefact (m4_roadmap_patches_copy.md section 3) at FKGL 8.5 and 'I' voice, with zero data yet because /deals is held. A third full rewrite churns it without evidence. Narrow: fix only facts that drift from CL-notes-SOT pricing (£1.99, £4.99, £19.99, £29.99, £89.99); keep voice and structure.

**Judge:** Wrong prices must be fixed, but a third full rewrite of an approved, unmeasured draft would be change for its own sake.

**Guardrails:** Targeted edits only: fix facts in deals.html:165-188 that differ from CL-notes-SOT (£1.99 first month then £4.99, £19.99 / 6 months, £29.99 / year, £89.99 Suite, 14-day refund, 7-day no-card trial). Keep the CRM 259 structure, 'I' voice and FKGL <= 8.5. No full rewrite. Ship before the ~24 Dec gate.

## TR-9 — CL-P1-5 (deals) — **Approve with Guardrails**
Pages: deals

**Proposed:** Change the title, h1 and meta description of held page /deals

**Challenger:** Held page under the Prune-Before-Launch Gate: no clicks, no impressions, so title/h1/meta can be set right before the first crawl. First impressions in the index set CTR baselines; launching with weak or unsupported copy wastes that. Information Scent: a deals title must state the actual offer (£1.99 first month). Low risk, timing is ideal.

**Defender** (CL-P1-5 / CL-P0-3 notes.md section 2 (gate held until ~24 Dec)): Agree timing is ideal, no clicks to lose. Guardrail: the title submitted at Gate 1 must keep the 'deals' keyword and the £1.99 first-month figure from CL-notes-SOT, and must be final before the gate submission so the first crawl sets a clean CTR baseline.

**Judge:** Held page, so the first crawl should see the true offer. Freeze the copy after launch so the baseline can be read.

**Guardrails:** Title, h1 and meta must keep the 'deals' keyword and state '£1.99 first month, then £4.99' exactly as in CL-notes-SOT. Keep the slug /deals. Copy must be final before the gate submission (~24 Dec). After indexing, collect a 14-day GSC CTR baseline before any further title change.

## TR-10 — CRM-checkout-plan-param (deals) — **Approve with Guardrails**
Pages: deals

**Proposed:** Add a new /order?plan=six_month link on /deals

**Challenger:** Deals visitors are price-motivated; offering only monthly hides the £19.99/6-month plan that suits them (Choice Overload is not a risk at 2-3 options; Hick's Law favours a short, complete set). The param value six_month already exists in checkout, so no new parsing. Adds a funnel entry rather than altering one. Measurable via existing begin_checkout. Moderate gain.

**Defender** (CRM-checkout-plan-param; CRM-event-begin_checkout order.html:1537): six_month is parsed (order.html:1525), so nothing breaks. Risk is mix, not mechanics: order.html:1519 applies the £1.99 intro (CRM-stripe-coupon sweepr_intro_gbp_300) only with no plan or monthly, so deals visitors on six_month lose the headline offer and begin_checkout plan mix shifts. Approve as a secondary link, labelled with its price, monthly stays primary.

**Judge:** The param already parses, and showing a real cheaper-per-month plan is honest. Verified that order.html applies the intro coupon only with no plan or monthly, so monthly must stay primary to keep the headline offer.

**Guardrails:** Add /order?plan=six_month (exact value, order.html:1525) as a secondary link labelled with its price ('£19.99 for 6 months'). The monthly £1.99 intro offer stays the primary CTA. Ship with the /deals launch at the gate, not before. Measure begin_checkout plan mix for source_page=/deals over 14 days.

## TR-11 — CRM-install-param (deals) — **Approve with Guardrails**
Pages: deals

**Proposed:** Change the trial CTA href at deals.html:178 from /download to /download?install=1

**Challenger:** /download?install=1 focuses the store button on arrival (download.html:786-792), shortening the path for someone who already clicked 'start trial' (Goal-Gradient Effect, Fitts's Law). The param is the registered funnel value, so attribution improves rather than breaks. Weak spot: download.html:786 also fires extension_install_started on load, which inflates counts (see TR-12); ship together.

**Defender** (CRM-install-param (rule: keep names, P0-2 bypass); CRM-event-extension_install_started download.html:684): Today ?install=1 auto-fires extension_install_started on load (download.html:786-788 calls handleAutoBrowserInstall). Adding it to /deals inflates the install funnel with zero-click events. /deals is also held. Approve only in the same release as TR-12, and keep the exact param name (Cloudflare bypass, P0-2).

**Judge:** Verified that download.html:786-788 fires extension_install_started on landing with ?install=1, so adding links before TR-12 would inflate the funnel with zero-click events.

**Guardrails:** Ship only in the same release as TR-12 or after it. Use the exact href /download?install=1 (no renamed param). /deals stays held until the gate.

## TR-12 — CRM-event-extension_install_started (download) — **Approve with Guardrails**
Pages: download

**Proposed:** Stop firing on ?install=1 page load and on the page-level onclick; keep the nav.js click event

**Challenger:** Evidence: download.html:788 calls handleAutoBrowserInstall() on ?install=1 page load, which fires extension_install_started (684) with no click; the button's onclick (184) fires it again, and nav.js:503-520 fires it a third time on the same click. One real install intent can log 2-3 events, so the install funnel is inflated and conversion rates look worse than they are. Keeping only the nav.js click event gives one honest count. Strong data-quality case.

**Defender** (CRM-event-extension_install_started download.html:684, nav.js:520): Agree with the dedupe, but it redefines the funnel's top metric: expect a 2-3x step-down that will read as an install collapse. The page-level event sends os (download.html:684); nav.js:520 does not. Guardrails: add os to the nav.js payload, keep the event name, and annotate GA4 and the CRM on ship day so week-over-week reports are not misread.

**Judge:** Verified: ?install=1 (and store=chrome) fires the event on load with no click, and the button click fires it again, so counts are inflated. Honest data is worth the visible step-down, as long as it is annotated.

**Guardrails:** Remove the load-time handleAutoBrowserInstall() event (download.html:788) and the event fired by the button onclick (184); keep the single nav.js click event (nav.js:503-520) and the event name extension_install_started. Add os to the nav.js payload so the field is not lost. Annotate GA4 and the CRM on ship day as a definition change. Ship before ~24 Dec so gate-launched pages start on the clean count. Verify in DebugView: one event per real click, zero on page load.

## TR-13 — CRM-install-param (download) — **Approve with Guardrails**
Pages: download

**Proposed:** Keep ?install=1 but stop it triggering the banner automatically

**Challenger:** Auto-triggering install behaviour on page load acts without the user asking (Visibility of System Status, user control). Keeping ?install=1 but limiting it to a focus/highlight preserves the funnel param and every inbound link while removing the surprise and the phantom event. Low risk because the param name and value stay.

**Defender** (CRM-install-param (~470 links, P0-2 Cloudflare bypass)): Rebuttal: nothing is 'auto-triggered' beyond the event. The code comment at download.html:786 already says 'Highlight ... without auto-navigation hijack'; it only focuses #addToBrowserBtn. The real fix is TR-12 (drop the load-time event). Keep the focus behaviour that ~470 inbound ?install=1 links expect. Change nothing else.

**Judge:** The Defender's point is factually wrong: handleAutoBrowserInstall (download.html:690-700) un-hides the banner on load and says 'Opening Official Chrome Web Store...' when nothing is opening, which is a false status message. Keeping the focus and removing the auto-banner fixes the claim without breaking any link.

**Guardrails:** On a ?install=1 or store=chrome load, only focus #addToBrowserBtn. Show #installStartedBanner only after a real click. Keep the param names install and store and all ~470 inbound ?install=1 links working. Ship together with TR-12. Verify: loading /download?install=1 shows no banner and fires no event.

## TR-14 — SEO:title (download) — **Approve with Guardrails**
Pages: download

**Proposed:** Remove '[Just Updated]' from title/og:title

**Challenger:** '[Just Updated]' is evergreen bracket bait: it stays forever, so it is false most days and reads as an SEO trick (Cognitive Bias: users discount manipulative cues). The title already says 'v1.4.1', which is a real freshness signal. Removing three words keeps every keyword. Honest risk: any title change can shift CTR on a core page; mitigate with a CTR baseline first.

**Defender** (SEO-download title; OPERATOR_CHECKLIST.md Gate 1 thorium CTR test): /download was not indexed at audit time (handover.md), so there is no CTR baseline and the change cannot be measured. The operator also treats '[Just Updated]' as a deliberate CTR lever: OPERATOR_CHECKLIST Gate 1 tests it on the thorium title. Hold the edit until /download is indexed and has 14 days of CTR, then test it. Keep 'Download', 'Extension' and 'v1.4.1'.

**Judge:** An evergreen '[Just Updated]' is false most days, and the real freshness signal ('v1.4.1') stays. With no proven ranking at stake, honesty wins.

**Guardrails:** Remove '[Just Updated]' from <title>, og:title and twitter:title; keep 'Download Sweepr DeepBlock Extension v1.4.1', the slug /download and the canonical. If GSC shows impressions for /download today, record a 14-day CTR baseline first (ending by ~18 Dec), then ship. If not, ship now. Either way, ship before the ~24 Dec gate. The thorium CTR test in OPERATOR_CHECKLIST Gate 1 is separate and not affected.

## TR-15 — CRM-ab-paywall (ext__popup) — **Approve with Guardrails**
Pages: ext__popup

**Proposed:** Change variant subtitle text '14-Day 100% Risk-Free Guarantee · 1-Click Portal Cancel' (popup.js:557) to 'Full refund within 14 days. Cancel in 1 click.'

**Challenger:** '14-Day 100% Risk-Free Guarantee · 1-Click Portal Cancel' stacks hype ('100% Risk-Free') and jargon ('Portal'). 'Full refund within 14 days. Cancel in 1 click.' says the same facts in plain words (Use Plain, Everyday Language; FKGL drop). Variant id variant_b_risk_free_14d and the impression event stay, so the A/B test keeps running. Caveat: changing a live variant's copy mid-test resets its result; start a new test window.

**Defender** (CRM-ab-paywall; CRM-event-paywall_ab_impression nav.js:135): Editing a live arm in place corrupts the bandit. variant_b_risk_free_14d's learned reward reflects the old copy, so /api/ab/paywall keeps allocating on stale priors, and paywall_ab_impression (nav.js:135) cannot split old from new. Accept the copy, but ship it as a new variant id and retire b. Never rewrite an arm's text under the same id.

**Judge:** The plain copy is better, and '100% Risk-Free' is hype. A new arm keeps the bandit's learned data valid.

**Guardrails:** Do not edit variant_b_risk_free_14d in place. Ship the new copy ('Full refund within 14 days. Cancel in 1 click.') as a new variant id (e.g. variant_c_refund_14d), retire b in /api/ab/paywall, and keep the paywall_ab_impression event name and payload keys.

## TR-16 — CRM-checkout-plan-param (ext__popup) — **Approve with Guardrails**
Pages: ext__popup

**Proposed:** Keep order?plan=, winback= and utm_source values in A3/A4/A5 links; change only visible text

**Challenger:** This is a guardrail, not a risk: visible text changes while plan=, winback= and utm_source values stay byte-identical. The copy gain comes from clearer CTA labels (Prioritize Action-Oriented Labels) at the paywall. Attribution is explicitly preserved. Little to argue against; approve with a check that hrefs diff to zero.

**Defender** (CRM-checkout-plan-param; CL-P0-1 notes.md section 2): No objection. It is a guardrail. These utm_source values are first-party extension attribution, not the cross-site UTMs removed in CL-P0-1, so they must stay. Require a diff showing every href in A3/A4/A5 is byte-identical.

**Judge:** This is a guardrail in itself: clearer labels, same attribution.

**Guardrails:** Change only the visible text. A diff of every href in A3/A4/A5 (plan=, winback=, utm_source values) must be byte-identical before merge.

## TR-17 — CRM-welcome (ext__welcome) — **Approve with Guardrails**
Pages: ext__welcome

**Proposed:** Change default tab and open the tab active:true; trial start POST /api/trial/start untouched

**Challenger:** Opening the welcome tab inactive means many users never see onboarding, so the trial starts but adoption steps are missed (Zeigarnik/Goal-Gradient: an unseen checklist cannot pull users forward). active:true plus a better default tab raises first-run engagement. POST /api/trial/start is untouched, so billing and trial hooks are safe. Caveat: forcing focus can feel pushy; one tab on install is the norm (Jakob's Law).

**Defender** (CRM-welcome; CRM-event-welcome_friction_survey welcome.html:193): Low SEO risk. CRM risk: background.js:2207 opens welcome with active:false. Changing focus and default tab shifts welcome_tab_choice and welcome_friction_survey (welcome.html:193) baselines, so pre/post onboarding comparisons break. Guardrails: annotate the ship date, and confirm POST /api/trial/start still fires only on the explicit action, not on the new default tab.

**Judge:** An onboarding tab users never see cannot activate them. The trial hook and the baselines are protected by these checks.

**Guardrails:** POST /api/trial/start must still fire only on the explicit user action. Verify in a fresh-profile install that the network log shows no trial POST from the new default tab. Keep the event names welcome_tab_choice and welcome_friction_survey, and annotate the ship date so pre/post comparisons are split.

## TR-18 — CL-2026-12-04 (group:faq) — **Approve with Guardrails**
Pages: faq, faq__14-day-refund-policy, faq__how-many-devices-one-license, faq__how-to-cancel-sweepr-deepblock

**Proposed:** Closing block keeps 'Start 7-Day Free Trial' but adds Email me and Customer Portal; removes Test Lab and Benchmarks buttons | Swap the 'Start 7-Day Free Trial' primary CTA at website/faq/14-day-refund-policy.html:156 for a support action on this billing/support page | Swap the 'Start 7-Day Free Trial' primary CTA at website/faq/how-many-devices-one-license.html:156 for a support action on this billing/support page | Swap the 'Start 7-Day Free Trial' primary CTA at website/faq/how-to-cancel-sweepr-deepblock.html:156 for a support action on this billing/support page

**Challenger:** On refund, cancel and device-limit answers the primary CTA is 'Start 7-Day Free Trial'. That visitor is already a customer trying to leave or fix a problem; a sales push reads as obstruction and raises chargeback/complaint risk (Mental Model, Keep Voice Consistent, Adapt Tone to Context). 'Email me' and Customer Portal match intent. Pages are held, so no ranking cost. Trial CTA can stay secondary on the hub.

**Defender** (CL-2026-12-04 (commits fe5e70d, 9cff722); CRM-event-cta_click nav.js:533): The 'Start 7-Day Free Trial' CTA shipped today (fe5e70d, 9cff722) with no data. Partly concede: cancel and refund are retention intent. But 'how many devices on one licence' is a pre-purchase question (5 devices is a selling point), so keep the trial CTA there. Removing the hub's Test Lab and Benchmarks buttons drops cta_click (nav.js:533) entries. Narrow to cancel and refund only.

**Judge:** A sales push on a cancel or refund answer reads as obstruction. The device-limit question is a buying question, so it keeps its trial CTA.

**Guardrails:** Only on /faq/how-to-cancel-sweepr-deepblock and /faq/14-day-refund-policy, make the primary CTA 'Email me' (support@sweeprdeepblock.com) or the Customer Portal (/login); the trial CTA may stay as a secondary text link. Keep the trial primary on /faq/how-many-devices-one-license (pre-purchase intent). On the /faq hub, add Email me and Customer Portal, and keep Test Lab and Benchmarks as text links so cta_click (nav.js:533) still fires. Ship before the gate.

## TR-19 — CL-P0-3 (group:faq) — **Approve with Guardrails**
Pages: faq__14-day-refund-policy, faq__sweepr-deepblock-vs-ublock-origin-lite

**Proposed:** Drop /faq/14-day-refund-policy from the held set instead of launching it | Remove this route from the held /faq/* launch set

**Challenger:** Prune-before-launch exists to stop thin duplicates entering the index. /faq/14-day-refund-policy duplicates protected /refund, and the uBO Lite FAQ duplicates protected /vs/ublock-origin-lite. Launching them creates keyword cannibalisation against stronger pages. Dropping them before they are indexed costs nothing. This applies the gate's own purpose.

**Defender** (CL-P0-3 notes.md section 2 (gate held; P2-4 Wave 1 PAA)): The gate says 'do not add before ~24 Dec and >=85%'. It does not say 'prune now'. Launch decisions belong to the gate review with GSC data. These pages are part of the P2-4 Wave 1 PAA set (3:1 BOFU ratio), and a question-shaped URL can win PAA slots /refund cannot. Keep them held and decide at the gate. If pruned, 301 to /refund or /vs/ublock-origin-lite, never 410.

**Judge:** Launching thin duplicates of stronger pages is what the gate exists to prevent. The Defender's PAA argument is speculative, so pruning is the default, with a data-based exception.

**Guardrails:** Make the decision at the gate review (~24 Dec), not before. Default: leave both URLs out of the gate sitemap submission and 301 /faq/14-day-refund-policy -> /refund and /faq/sweepr-deepblock-vs-ublock-origin-lite -> /vs/ublock-origin-lite. Never 410. Override the default only if GSC/PAA data at the gate shows a query neither target page answers.

## TR-20 — CL-P1-3 (group:faq) — **Approve with Guardrails**
Pages: faq__14-day-refund-policy, faq__does-sweepr-deepblock-track-browsing-history, faq__does-sweepr-deepblock-work-on-firefox, faq__does-sweepr-deepblock-work-on-youtube, faq__how-229-url-tracker-stripping-works, faq__how-auto-reject-cookie-popups-works, faq__how-many-devices-one-license, faq__how-to-cancel-sweepr-deepblock, faq__is-safari-supported-yet, faq__is-sweepr-deepblock-free, faq__sweepr-deepblock-vs-ublock-origin-lite, faq__what-is-total-tab-and-ram-tamer

**Proposed:** Replace the generic nextStepHeading block (website/faq/14-day-refund-policy.html:152-162) with a question-specific block of 1 primary + 1 secondary action | Replace the generic nextStepHeading block (website/faq/does-sweepr-deepblock-track-browsing-history.html:152-162) with a question-specific block of 1 primary + 1 secondary action | Replace the generic nextStepHeading block (website/faq/does-sweepr-deepblock-work-on-firefox.html:152-162) with a question-specific block of 1 primary + 1 secondary action | Replace the generic nextStepHeading block (website/faq/does-sweepr-deepblock-work-on-youtube.html:152-162) with a question-specific block of 1 primary + 1 secondary action | Replace the generic nextStepHeading block (website/faq/how-229-url-tracker-stripping-works.html:152-162) with a question-specific block of 1 primary + 1 secondary action | Replace the generic nextStepHeading block 

**Challenger:** Twelve answers share one identical 7-button block, so the next step never matches the question (Information Scent, Choice Overload, Hick's Law). A 1 primary + 1 secondary block per question focuses action. id=nextStepHeading is kept so tracking selectors still match. Pages are held, so no ranking cost. Weakness: it is 12 bespoke edits; template a per-page config rather than hand-coding.

**Defender** (CL-P1-3 notes.md (CRM 259); handover.md GSC ~34%): CL-P1-3 journey cards (data-sweepr-related, nextStepHeading) are internal-link structure. Seven links per answer feed crawl paths to BOFU pages, and /pricing and /download were not indexed at audit time. Cutting to 2 on 12 pages removes about 60 internal links just as these pages launch into a site at ~34% indexation. Narrow: one primary button first, keep the other links as plain text, and keep the attribute and id.

**Judge:** Seven identical buttons fail Information Scent. Keeping the other links as text keeps the crawl paths the Defender cares about.

**Guardrails:** Each answer shows 1 primary and 1 secondary button, set from a per-page config (not hand-coded 12 times). The other existing links stay as plain-text internal links, keeping data-sweepr-related. Keep id=nextStepHeading. Verify by crawl diff that internal links from each FAQ to /pricing, /download and /benchmarks are not lost. Ship before the gate.

## TR-21 — CL-P2 (group:faq) — **Approve with Guardrails**
Pages: faq, faq__does-sweepr-deepblock-track-browsing-history, faq__does-sweepr-deepblock-work-on-youtube, faq__how-229-url-tracker-stripping-works, faq__how-auto-reject-cookie-popups-works, faq__how-to-cancel-sweepr-deepblock, faq__what-is-total-tab-and-ram-tamer

**Proposed:** Retitle (index.html:7), regroup and rewrite card copy of the staged /faq hub | Rewrite meta description at website/faq/does-sweepr-deepblock-track-browsing-history.html:15 | Align meta description website/faq/does-sweepr-deepblock-work-on-youtube.html:15 with body | Change h1 at website/faq/how-229-url-tracker-stripping-works.html:136 and og:image at website/faq/how-229-url-tracker-stripping-works.html:26 | Change h1 at website/faq/how-auto-reject-cookie-popups-works.html:136 | Rewrite meta description at website/faq/how-to-cancel-sweepr-deepblock.html:15 | Change h1 (website/faq/what-is-total-tab-and-ram-tamer.html:136), title and meta description (website/faq/what-is-total-tab-and-ram-tamer.html:15) to the canonical feature name and drop 'without losing form text'

**Challenger:** Held hub and answers: copy changes before first crawl are free. The browsing-history meta currently repeats an absolute claim the code contradicts (local snapshots, device_id pings); the new meta is accurate. The YouTube meta contradicts its body on mid-rolls. A plain-language h1 on the 229-param page improves scent. Each fixes a real mismatch (Information Scent, Use Plain, Everyday Language). Strong because pre-launch.

**Defender** (CL-P2 P2-4 staged /faq; CL-P1-6 unique og:image): Held, so no ranking loss: largely concede. Guardrails: the /faq hub title and the h1s were chosen as PAA question targets in P2-4, so keep question phrasing and the core term ('229 URL tracker'). The new og:image must stay unique per page (CL-P1-6). The meta accuracy fixes (browsing history, YouTube mid-roll) are welcome.

**Judge:** Each edit fixes a claim the code or body contradicts, on held pages where nothing ranks yet.

**Guardrails:** Approve the meta fixes for browsing-history, YouTube (mid-roll) and cancel. h1/title edits must keep question phrasing and the core terms ('229 URL tracker', 'auto-reject cookie pop-ups'). Each new og:image must be unique per page with a versioned filename. The Tab & RAM Tamer rename follows TR-65's one-sweep rule. Drop 'without losing form text' unless a test shows discarded tabs keep form input. All before the gate.

## TR-22 — CL-notes-SOT (group:faq) — **Approve**
Pages: faq__is-safari-supported-yet

**Proposed:** Correct website/ios-app.html:411 to match 'Safari = App Store review'

**Challenger:** website/ios-app.html:411 lists Safari among live desktop extensions; canonical fact is 'Safari = App Store review'. A Safari user who believes it is live hits a dead end and doubts the rest of the site (Error Prevention). This restores the protected fact; it does not change it. No ranking risk. Strong.

**Defender** (CL-notes-SOT notes.md section 1): No objection. This restores CL-notes-SOT. Note separately that ios-app has zero h1s and is the only page loading googletagmanager.com (render-digest.md), which is a bigger SEO and privacy problem than line 411.

**Judge:** Restores the canonical Safari fact at ios-app.html:411. The googletagmanager.com load on ios-app is a separate and more serious issue that should be raised as its own action.

## TR-23 — CL-tech-seo-log (group:faq) — **Approve with Guardrails**
Pages: faq, faq__14-day-refund-policy, faq__does-sweepr-deepblock-track-browsing-history, faq__does-sweepr-deepblock-work-on-firefox, faq__does-sweepr-deepblock-work-on-youtube, faq__how-229-url-tracker-stripping-works, faq__how-auto-reject-cookie-popups-works, faq__how-many-devices-one-license, faq__how-to-cancel-sweepr-deepblock, faq__is-safari-supported-yet, faq__is-sweepr-deepblock-free, faq__sweepr-deepblock-vs-ublock-origin-lite, faq__what-is-total-tab-and-ram-tamer

**Proposed:** Remove FAQPage JSON-LD at index.html:52 | Remove the FAQPage node from JSON-LD at website/faq/14-day-refund-policy.html:52, keep BreadcrumbList | Remove the FAQPage node from JSON-LD at website/faq/does-sweepr-deepblock-track-browsing-history.html:52, keep BreadcrumbList | Remove the FAQPage node from JSON-LD at website/faq/does-sweepr-deepblock-work-on-firefox.html:52, keep BreadcrumbList | Remove the FAQPage node from JSON-LD at website/faq/does-sweepr-deepblock-work-on-youtube.html:52, keep BreadcrumbList | Remove the FAQPage node from JSON-LD at website/faq/how-229-url-tracker-stripping-works.html:52, keep BreadcrumbList | Remove the FAQPage node from JSON-LD at website/faq/how-auto-reject-cookie-popups-works.html:52, keep BreadcrumbList | Remove the FAQPage node from JSON-LD at website/faq/how-many-devices-one-license.html:52, keep BreadcrumbList | Remove the FAQPage node from JSON-

**Challenger:** The changelog records FAQPage removed site-wide; these held pages quietly re-add it. Google limits FAQ rich results to authority sites, so it earns nothing, and it contradicts a logged decision, making future audits unreliable. Keeping BreadcrumbList preserves the useful schema. Pure consistency with an existing protected decision. Strong, low risk.

**Defender** (CL-tech-seo-log TECHNICAL_SEO_AUDIT_LOG.md (Schema & Entity Consistency; line 2103)): No objection. TECHNICAL_SEO_AUDIT_LOG logs 'Eliminated all deprecated FAQPage / HowTo JSON-LD (remaining=0)', so the held pages contradict a logged decision. Guardrails: keep BreadcrumbList and the visible Q&A text. Do not extend this sweep to the 1337x winner, where the log (line 2103) shows FAQPage was injected; that needs its own ruling.

**Judge:** The held pages contradict a logged site-wide removal and earn no rich result.

**Guardrails:** Remove the FAQPage node from all 13 held FAQ pages; keep BreadcrumbList and the visible Q&A text. Do not apply this sweep to the 1337x winner (needs its own ruling). Verify: grep -c FAQPage website/faq/*.html returns 0 and Rich Results Test is clean.

## TR-24 — CRM-event-retargeting_audience_hit (group:faq) — **Reject**
Pages: faq__does-sweepr-deepblock-track-browsing-history

**Proposed:** Rename event to a neutral name (e.g. audience_segment_seen) or drop it

**Challenger:** nav.js:496 fires 'retargeting_audience_hit' with segments like 'Competitor_VS_Readers'. On a page answering 'does it track browsing history? No', a reviewer who reads nav.js finds a retargeting event: a credibility bomb for a privacy product (Cognitive Bias: one contradiction discounts every claim). Renaming changes nothing functional; dropping it is stronger if no ad audience uses it (ad pixels were removed under CL-P0-1). High trust gain.

**Defender** (CRM-event-retargeting_audience_hit nav.js:496; CRM-analytics-endpoint nav.js:39-46): Factual rebuttal: nav.js:488-493 fires retargeting_audience_hit only on /tools/*, /order and /vs/*, never on /faq, so this page item is moot. The event goes first-party to /api/analytics/event, not an ad network (pixels were removed in CL-P0-1). Dropping it loses the only Order_Page_Abandoners segment. Narrow: rename it neutrally, keep the payload, and update CRM queries the same day.

**Judge:** Verified at nav.js:488-493: the event fires only on /tools/*, /order, /checkout, /vs/* and /campaigns/*, never on /faq, so this item is moot. The rename is decided in TR-73.

## TR-25 — CRM-forms (group:faq) — **Reject**
Pages: faq__is-safari-supported-yet

**Proposed:** Optional 'notify me when Safari ships' email field

**Challenger:** Safari is the top 'not yet' question; a notify-me field captures intent that is otherwise lost (Zeigarnik Effect: an open loop users want closed). Honest weakness: it adds a new CRM form with consent wording and DLQ work, on a held page, for a launch date nobody controls (App Store review). Moderate gain, real build cost. Better as a P2.

**Defender** (CRM-forms support.html -> /api/support -> CRM with DLQ): A new CRM form needs consent copy, a DLQ path (server.js:7725) and a held-page launch, all for a release date set by Apple. Defer. Cheaper option: link to the existing support form with the subject preset to 'Safari notify', which reuses the logged CRM-forms pipeline.

**Judge:** A new consent form and DLQ path for a release date Apple controls is not worth the build. Use the existing support form with a preset 'Safari notify' subject instead, which needs no new CRM field.

## TR-26 — CRM-ga4-firstparty (group:faq) — **Approve with Guardrails**
Pages: faq__does-sweepr-deepblock-track-browsing-history

**Proposed:** Honour Global Privacy Control / opt-out before loading the first-party GA4 tag

**Challenger:** nav.js:50-60 says the proxy is built to work 'even in Brave ... strict tracker-blocking browsers'. A privacy product routing analytics around its own users' blockers is the exact behaviour it sells against. Honouring GPC (a legal opt-out signal under some US state laws) is a cheap, defensible line. Data loss is limited to opted-out users, who should not be tracked anyway. High credibility gain.

**Defender** (CRM-ga4-firstparty nav.js:50-60 (P0-5); CRM-event-begin_checkout order.html:1537; CRM-event-purchase order.html:1410): nav.js is shared, so a GPC check there cuts GA4 site-wide, including begin_checkout (order.html:1537) and purchase (order.html:1410), the only revenue attribution. With 7 Search clicks the dataset is already tiny. Narrow: honour GPC for page_view and audience events, keep checkout events (needed for transactions), disclose it on /privacy, and keep the P0-5 !BOT_UA_RE gate.

**Judge:** A privacy product routing analytics around its users' opt-out is the behaviour it sells against. Stripe still records revenue, so a partial GA4 opt-out that keeps checkout tracking is not needed.

**Guardrails:** In nav.js, when navigator.globalPrivacyControl === true, do not load /metrics/js and send no GA4 hits (page_view, audience and checkout events). Purchases are still recorded server-side through Stripe, so revenue is not lost. Before ship, log only a count of requests carrying Sec-GPC: 1 on /metrics for 14 days (no IDs) to size the loss. Keep the P0-5 !BOT_UA_RE gate and all event names. Disclose GPC handling on /privacy in the same release. Verify with GPC on in Firefox/Brave: zero /metrics requests.

## TR-27 — CRM-install-param (group:faq) — **Approve with Guardrails**
Pages: faq__14-day-refund-policy, faq__does-sweepr-deepblock-work-on-firefox, faq__how-many-devices-one-license, faq__how-to-cancel-sweepr-deepblock

**Proposed:** Hide #mobileStickyDownloadBtn (/download?install=1, website/faq/14-day-refund-policy.html:199) on this page via a body class, or swap it for a /login link | Change CTA href at website/faq/does-sweepr-deepblock-work-on-firefox.html:156 from /download to /download?install=1&store=firefox | Hide #mobileStickyDownloadBtn (/download?install=1, website/faq/how-many-devices-one-license.html:199) on this page via a body class, or swap it for a /login link | Hide #mobileStickyDownloadBtn (/download?install=1, website/faq/how-to-cancel-sweepr-deepblock.html:199) on this page via a body class, or swap it for a /login link

**Challenger:** Mobile sticky 'Install Now' shows on the cancel page fold (render: aboveFoldCtas on faq__how-to-cancel includes 'Install Now'). An install prompt to someone cancelling is tone-deaf (Mental Model). Hiding it via body class on 3 support pages leaves ?install=1 on every other page. The Firefox item adds &store=firefox to route to the right store, improving scent. Low risk.

**Defender** (CRM-install-param (~470 links; P0-2 bypass; server.js:8548)): Concede hiding the sticky on cancel and refund pages (retention intent). Keep it on 'how many devices', which is pre-purchase. The Firefox &store=firefox is safe: server.js:8548 reads store=, and Cloudflare bypasses it (P0-2). Hide with a body class, never by editing the shared sticky template, which carries ~470 ?install=1 links.

**Judge:** An install prompt to someone cancelling is the wrong tone. Every other ?install=1 path stays as it is.

**Guardrails:** Hide #mobileStickyDownloadBtn with a body class only on /faq/how-to-cancel-sweepr-deepblock and /faq/14-day-refund-policy; keep it on how-many-devices. Do not edit the shared sticky template. The Firefox CTA may become /download?install=1&store=firefox (exact names). Ship with or after TR-12.

## TR-28 — SEO:body copy (group:faq) — **Approve with Guardrails**
Pages: faq__14-day-refund-policy, faq__does-sweepr-deepblock-track-browsing-history, faq__sweepr-deepblock-vs-ublock-origin-lite

**Proposed:** Fold this FAQ into /refund with a 301 when the Prune-Before-Launch Gate is reviewed | Edit website/privacy.html:183 and :203 to disclose local tab snapshots, opt-in sync and the device_id in pings | 301 /faq/sweepr-deepblock-vs-ublock-origin-lite -> /vs/ublock-origin-lite at gate

**Challenger:** Refund and uBO-Lite FAQs answer the same queries as protected /refund and /vs/ublock-origin-lite; folding with a 301 at the gate concentrates signals on the stronger page. The privacy.html edit is the most important: body copy says no browsing data while the extension stores local tab snapshots and sends device_id in pings. Unfixed, that is a factual privacy-policy error, a legal and trust risk. Strong on all three items.

**Defender** (SEO-privacy; SEO-refund; SEO-vs__ublock-origin-lite; CL-P0-3 handover.md (1,645 410 / 66 301)): The privacy.html fix is a compliance must. Also align SEO-privacy's meta ('zero browsing logs uploaded') in the same commit. On the 301s: these held URLs never ranked, so redirecting adds hops while 1,645 410s and 66 301s are still being recrawled. Decide at the gate (TR-19). If pruned, 301 to /refund or /vs/ublock-origin-lite is correct.

**Judge:** A privacy policy the extension code contradicts is a legal and trust failure. Correcting it outranks any ranking concern.

**Guardrails:** privacy.html:183 and :203: disclose local tab snapshots, opt-in sync and device_id in pings now, as a P0 that does not wait for the gate. Align the SEO-privacy meta ('zero browsing logs uploaded') in the same commit; keep the /privacy slug, title and canonical. The two FAQ 301s follow TR-19 (decided at the gate, 301 never 410).

## TR-29 — CRM-ga4-firstparty (group:glossary) — **Approve**
Pages: glossary

**Proposed:** Disclose GA4 next to "All filtering runs on your device" (website/glossary/index.html:448).

**Challenger:** 'All filtering runs on your device' is true of the extension but sits on a page that runs GA4. A one-clause qualifier ('Site analytics: GA4, see /privacy') keeps the claim honest without weakening it. Readers who spot the contradiction discount the whole glossary (Cognitive Bias). Low effort, no tracking change.

**Defender** (CRM-ga4-firstparty; SEO-glossary): Harmless. One qualifying clause on an indexable page. Keep 'All filtering runs on your device' verbatim (it is true of the extension) and add the GA4 note after it. No tracking change.

**Judge:** Keep 'All filtering runs on your device' verbatim, since it is true of the extension, and add the GA4 clause straight after it. Honest and costs nothing.

## TR-30 — SEO:schema (group:glossary) — **Approve with Guardrails**
Pages: glossary

**Proposed:** Update DefinedTerm descriptions in JSON-LD to the plain-English rewrites.

**Challenger:** If visible definitions are rewritten to plain English, DefinedTerm JSON-LD must match or Google sees mismatched structured data. Keeping schema and visible text in sync is a basic structured-data guideline. Low risk; it only follows the copy change. Weak on its own, required if the copy change is approved.

**Defender** (SEO-glossary schemaTypes DefinedTerm): Harmless if it follows an approved copy change. Keep the DefinedTerm names and @ids unchanged; only change descriptions. /glossary is one of the 98 sitemap URLs, so renamed terms would orphan any term-level matches.

**Judge:** Schema has to follow the visible text, and term identity must not change.

**Guardrails:** Ship only together with an approved visible-copy change. Keep DefinedTerm names and @ids unchanged; each description must match the visible definition text exactly.

## TR-31 — CL-2026-12-04 (group:guides) — **Approve with Guardrails**
Pages: guides, guides__how-to-automatically-reject-cookie-banners-uk, guides__how-to-block-reddit-sponsored-promoted-posts-in-feed, guides__how-to-block-sponsored-ads-on-google-search-2026, guides__how-to-block-sponsored-ads-on-yahoo-finance, guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter, guides__how-to-block-tab-freeze-crypto-miner-scripts, guides__how-to-block-twitch-midroll-commercials-without-black-screen, guides__how-to-block-youtube-ads-chrome-manifest-v3-2026, guides__how-to-bypass-anti-adblock-inspect-element-blockers, guides__how-to-fix-high-cpu-usage-from-youtube-anti-adblock, guides__how-to-fix-high-ram-usage-on-vivaldi-browser, guides__how-to-reduce-browser-ram-speed-up-slow-tabs, guides__how-to-stop-facebook-meta-pixel-tracking, guides__how-to-stop-fake-robot-captcha-verification-popups, guides__how-to-stop-malvertising-popunders-and-redirects, guides__how-to-stop-temu-shein-scam-popups-and-tracking, guides__strip-utm-fbclid-gclid-tracking-links

**Proposed:** Move #glueStatusCard (website/guides/index.html:162) to the bottom of <main>. | Move #glueStatusCard (website/guides/how-to-automatically-reject-cookie-banners-uk.html:162) below the answer box and cut its second sentence. | Move #glueStatusCard (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:162) below the answer box and cut its second sentence. | Move #glueStatusCard (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:162) below the answer box and cut its second sentence. | Move #glueStatusCard (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:162) below the answer box and cut its second sentence. | Move #glueStatusCard (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:162) below the answer box and cut its second sentence. | Move #glueStatusCard (website/guides/how-to-block-tab-freeze-crypto-miner-s

**Challenger:** #glueStatusCard is the first element in <main>, above the h1 on 18 guide pages; on mobile it pushes the answer below the first screen. Searchers came for the answer (Front-Load Information, Serial Position Effect, Selective Attention). Moving the card below the answer box keeps it, and its second sentence is generic. CL-P1-3 card survives, only position changes. Strong UX case.

**Defender** (CL-2026-12-04 (fe5e70d, 9cff722); CL-P1-3 glue status card): The card shipped today (CL-2026-12-04), so its placement has no data. The 18 guides are indexable sitemap URLs. Concede moving it below the answer box (not to the bottom of main), and keep id #glueStatusCard for selectors. Cutting the second sentence is fine. No ranking objection.

**Judge:** The answer should come first. The card stays, with a shorter text.

**Guardrails:** Move #glueStatusCard below the answer box (not to the bottom of <main>) on all 18 guides; keep the id; cut its second sentence. Verify with render data: the h1 and answer box appear in the first 390px mobile viewport.

## TR-32 — CL-P1-3 (group:guides) — **Approve with Guardrails**
Pages: guides, guides__how-to-automatically-reject-cookie-banners-uk, guides__how-to-block-reddit-sponsored-promoted-posts-in-feed, guides__how-to-block-sponsored-ads-on-google-search-2026, guides__how-to-block-sponsored-ads-on-yahoo-finance, guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter, guides__how-to-block-tab-freeze-crypto-miner-scripts, guides__how-to-block-twitch-midroll-commercials-without-black-screen, guides__how-to-block-youtube-ads-chrome-manifest-v3-2026, guides__how-to-bypass-anti-adblock-inspect-element-blockers, guides__how-to-fix-high-cpu-usage-from-youtube-anti-adblock, guides__how-to-fix-high-ram-usage-on-vivaldi-browser, guides__how-to-reduce-browser-ram-speed-up-slow-tabs, guides__how-to-stop-facebook-meta-pixel-tracking, guides__how-to-stop-fake-robot-captcha-verification-popups, guides__how-to-stop-malvertising-popunders-and-redirects, guides__how-to-stop-temu-shein-scam-popups-and-tracking, guides__strip-utm-fbclid-gclid-tracking-links

**Proposed:** Delete Next Steps (website/guides/index.html:307). | Delete the Next Steps section (nextStepHeading, website/guides/how-to-automatically-reject-cookie-banners-uk.html:316). | Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:286). | Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:286). | Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:285). | Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:286). | Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:284). | Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-twitch-midroll-comme

**Challenger:** Guides end with a CTA block plus a Next Steps block: about 11 end-of-page choices (Hick's Law, Choice Overload). The two blocks duplicate links. Deleting Next Steps leaves one clear decision. Honest weakness: CL-P1-3 added these cards for journeys and internal linking; if data-sweepr-related clicks are healthy, merge rather than delete.

**Defender** (CL-P1-3 (CRM 259); CL-P0-3 recrawl ~24 Dec; handover.md GSC): Deleting Next Steps on 18 indexable guides removes internal links to money pages that were not indexed at audit time (/pricing, /download, /benchmarks: handover.md), while indexation sits at ~34% and the recrawl runs to ~24 Dec. Rebuttal: the Challenger itself prefers merge. Merge into the CTA block, keep the data-sweepr-related links, and do not delete before the gate clears.

**Judge:** Eleven end-of-page choices is too many, but the internal links matter while indexation is at ~34%. Merging solves both.

**Guardrails:** Merge Next Steps into the CTA block instead of deleting it: at most 3 buttons, other links kept as text with data-sweepr-related. Verify by crawl diff that each guide's internal links to /pricing, /download and /benchmarks stay the same or increase. With links preserved, the edit can ship before the gate.

## TR-33 — CL-notes-SOT (group:guides) — **Approve with Guardrails**
Pages: guides__how-to-automatically-reject-cookie-banners-uk, guides__how-to-block-sponsored-ads-on-google-search-2026, guides__how-to-stop-temu-shein-scam-popups-and-tracking

**Proposed:** Replace the Safari claim at website/guides/how-to-automatically-reject-cookie-banners-uk.html:221 with "Safari is in App Store review". | None for this page; confirm CL-notes-SOT lists no AI-slop/scam filtering for v1.4.1 (BRIEF correction). | None for this page. Confirm in CL-notes-SOT that AI-slop/scam filtering and fake-shop warnings are not v1.4.1 features (already corrected in BRIEF, 4 Dec).

**Challenger:** Only the cookie-banner item is a change: :221 claims Safari support against the canonical fact. The other two items propose no edit; they ask to confirm the source of truth records that AI-slop/scam filtering is not in v1.4.1, which the BRIEF already corrected. That is housekeeping, not a page change. Strong for the Safari fix; the rest is a confirmation.

**Defender** (CL-notes-SOT notes.md section 1): No objection. The Safari fix restores CL-notes-SOT. The other two items are no-ops. Guardrail: any CL-notes-SOT update must land in notes.md section 1 and the CRM changelog together, because notes.md is the 'Never Drift' source.

**Judge:** Restores the canonical fact. The other two items are records-only.

**Guardrails:** Change only the Safari line at how-to-automatically-reject-cookie-banners-uk.html:221. Record the 'no AI-slop/scam filtering or fake-shop warnings in v1.4.1' correction in notes.md section 1 and the CRM changelog in the same commit.

## TR-34 — CRM-ga4-firstparty (group:guides) — **Approve with Guardrails**
Pages: guides__how-to-stop-facebook-meta-pixel-tracking, guides__strip-utm-fbclid-gclid-tracking-links

**Proposed:** Disclose (or drop) GA4 on privacy guides. | Disclose that own domains are exempt from param stripping (preserves ?ref= and UTM attribution into sweeprdeepblock.com).

**Challenger:** The Meta Pixel guide sells tracker blocking while the site proxies GA4 to evade blockers; a reader comparing both is a likely reviewer. Disclosure costs one line. The UTM guide should state own domains are exempt from param stripping, because a privacy guide that hides a self-serving exemption fails if discovered. Credibility gain high, tracking unchanged.

**Defender** (CRM-ga4-firstparty; CRM-referral-ref server.js referral routes): Approve disclosure; reject the 'drop GA4' option. Guides are top-of-funnel landing pages, and removing GA4 strips landing-page source from later begin_checkout and purchase sessions. The own-domain exemption keeps ?ref= referral credit (CRM-referral-ref) and first-party UTMs working. Disclose it; do not remove it.

**Judge:** A privacy guide must disclose its own exceptions, and disclosure keeps attribution.

**Guardrails:** Add the GA4 disclosure on the Meta Pixel guide and the own-domain stripping exemption disclosure on the UTM guide. Do not drop GA4 or remove the exemption; keep ?ref= and first-party UTMs working.

## TR-35 — CRM-install-param (group:guides) — **Approve with Guardrails**
Pages: guides__how-to-block-youtube-ads-chrome-manifest-v3-2026

**Proposed:** New step 1 button "Add Sweepr DeepBlock to Chrome" linking to /download?install=1.

**Challenger:** The MV3 YouTube guide has no in-step install button; readers must hunt for it (Fitts's Law, Goal-Gradient Effect). A step-1 button to /download?install=1 uses the registered param and adds attribution rather than breaking it. Low risk; additive.

**Defender** (CRM-install-param; CRM-event-extension_install_started download.html:684): Additive, uses the registered param, no SEO risk. The only catch is that ?install=1 currently fires a zero-click extension_install_started on landing (download.html:788). Ship after or with TR-12 so this new button does not inflate the funnel.

**Judge:** Additive and uses the registered param, but it should not add to the zero-click inflation.

**Guardrails:** Exact href /download?install=1, label 'Add Sweepr DeepBlock to Chrome'. Ship with or after TR-12.

## TR-36 — SEO:body copy (group:guides) — **Approve with Guardrails**
Pages: guides__how-to-automatically-reject-cookie-banners-uk, guides__how-to-block-reddit-sponsored-promoted-posts-in-feed, guides__how-to-block-sponsored-ads-on-google-search-2026, guides__how-to-block-sponsored-ads-on-yahoo-finance, guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter, guides__how-to-block-tab-freeze-crypto-miner-scripts, guides__how-to-block-twitch-midroll-commercials-without-black-screen, guides__how-to-block-youtube-ads-chrome-manifest-v3-2026, guides__how-to-bypass-anti-adblock-inspect-element-blockers, guides__how-to-fix-high-cpu-usage-from-youtube-anti-adblock, guides__how-to-fix-high-ram-usage-on-vivaldi-browser, guides__how-to-reduce-browser-ram-speed-up-slow-tabs, guides__how-to-stop-facebook-meta-pixel-tracking, guides__how-to-stop-fake-robot-captcha-verification-popups, guides__how-to-stop-malvertising-popunders-and-redirects, guides__how-to-stop-temu-shein-scam-popups-and-tracking, guides__strip-utm-fbclid-gclid-tracking-links

**Proposed:** Update TechArticle dateModified to match the visible verified date.

**Challenger:** TechArticle dateModified disagrees with the visible 'verified' date on 17 guides. Mismatched dates confuse Google's freshness reading and, if the schema date is newer than reality, look like date-spoofing. Aligning to the real date is a structured-data correctness fix. No copy, slug or title change. Strong, low risk.

**Defender** (SEO-guides__* (17); CL-2026-12-04 static card): Agree in principle, but the visible date is the static 'Last verified 4 Dec 2026' card stamped on 39 pages in one commit (CL-2026-12-04). Copying it into 17 TechArticle dateModified values with no body change is a mass date bump, which Google discounts as spoofing. Set dateModified to each page's real last substantive edit, and change the card to match, not the reverse.

**Judge:** Dates must be true. Bumping 17 pages in bulk would be its own form of date spoofing.

**Guardrails:** Set each TechArticle dateModified to that page's last substantive content commit (git log), and change the visible 'Last verified' card to the same date. No bulk bump to 4 Dec 2026 on pages whose body did not change. Verify: per page, schema date == card date == git date of last body edit.

## TR-37 — SEO:h1 (group:guides) — **Approve with Guardrails**
Pages: guides, guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter

**Proposed:** h1 "Ad-Block, Cookie and RAM Guides: 17 Fixes for Chrome, Edge, Brave, Opera and Firefox" (drop "Technical" and "Verified" unless dates are shown). | h1 to "What You Can Block on X / Twitter Web (and What You Can't)"

**Challenger:** Hub h1 says 'Verified' with no verification dates shown, and 'Technical' signals expert-only content to a general reader (Information Scent). The X/Twitter h1 promises blocking the body says it cannot do; that gap causes pogo-sticking. New h1s keep the core keywords. Moderate gain; title is untouched so ranking risk is limited.

**Defender** (SEO-guides h1; SEO-guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter title/h1): Hub h1: fine, it keeps Ad-Block/Cookie/RAM to match the title. X/Twitter: the current h1 ('How to Stop Spam Ads and Promoted Posts on X / Twitter Web') mirrors the title. The proposed h1 drops 'Spam Ads' and 'Promoted Posts', the page's query terms. Narrow: 'Stop Promoted Posts and Spam Ads on X / Twitter Web: What Works and What Doesn't'.

**Judge:** Fixes the overclaim without dropping the query terms.

**Guardrails:** Hub h1 as drafted (keeps Ad-Block / Cookie / RAM). X/Twitter h1 becomes 'Stop Promoted Posts and Spam Ads on X / Twitter Web: What Works and What Doesn't', keeping 'Spam Ads' and 'Promoted Posts'. Titles unchanged.

## TR-38 — SEO:meta description (group:guides) — **Approve**
Pages: guides__how-to-stop-facebook-meta-pixel-tracking

**Proposed:** Meta description: remove the em-dash (AT7).

**Challenger:** One em-dash removed from a meta description; keywords unchanged. House style bans em-dashes as an AI tell. The SEO risk is essentially nil, and the gain is small too. Weak but harmless.

**Defender** (SEO-guides__how-to-stop-facebook-meta-pixel-tracking metaDescription): Clearly harmless. One em-dash, keywords unchanged. No objection.

**Judge:** Removes the em-dash; keywords unchanged.

## TR-39 — SEO:schema (group:guides) — **Approve with Guardrails**
Pages: guides

**Proposed:** Add ItemList of the 17 guides to CollectionPage JSON-LD.

**Challenger:** Adding ItemList of the 17 guides to CollectionPage JSON-LD makes the schema describe what is visible and helps crawlers discover each guide. Additive, no change to existing nodes. Small but clean gain.

**Defender** (SEO-guides schemaTypes CollectionPage; CL-P0-3): Harmless and additive. Guardrail: ItemList URLs must be the 17 canonical sitemap URLs exactly (no 410'd or 301'd slugs), or the schema points crawlers at purged URLs during the recrawl.

**Judge:** Additive schema that matches the visible list.

**Guardrails:** ItemList URLs must be exactly the 17 canonical sitemap URLs (no 410'd or 301'd slugs). Verify against sitemap.xml and with Rich Results Test.

## TR-40 — SEO:title (group:guides) — **Reject**
Pages: guides__how-to-stop-temu-shein-scam-popups-and-tracking

**Proposed:** Title to "Block Temu & Shein Retargeting Ads and Tracking Links" (drop "Popups" scam framing).

**Challenger:** Title says 'Scam Popups' while the body correctly says there is no scam scanner in v1.4.1 (BRIEF correction). A title that promises a feature the product lacks is a false claim in the SERP and drives disappointed clicks (Information Scent). The new title keeps 'Temu & Shein' and 'Tracking'. Strong honesty case; test CTR after.

**Defender** (SEO-guides__how-to-stop-temu-shein-scam-popups-and-tracking title): Factual rebuttal: the current title is 'Block Temu & Shein Retargeting Ads, Popups & Tracking'. It contains no 'Scam'. The proposal only drops 'Popups', a term in the slug and h1, so there is no honesty gain and a keyword is lost. Reject the title edit. If the scam framing matters, fix the slug at the gate (301) or the body.

**Judge:** Verified: the title is 'Block Temu & Shein Retargeting Ads, Popups & Tracking'. It has no 'Scam', so the edit gains no honesty and loses 'Popups'. Any scam framing is only in the slug, which is a separate gate decision.

## TR-41 — CL-P0-3 (group:locale) — **Approve with Guardrails**
Pages: en-au, en-ca, en-ie, en-nz

**Proposed:** Any decision to launch /en-au (lift noindex, add hreflang) | Any decision to launch /en-ca (lift noindex, add hreflang) | Any decision to launch /en-ie (lift noindex, add hreflang) | Any decision to launch /en-nz (lift noindex, add hreflang)

**Challenger:** This is not a proposal to launch now; it logs that any launch of /en-au, /en-ca, /en-ie, /en-nz must pass the gate. The case FOR is procedural: requiring tribunal sign-off before lifting noindex avoids thin regional duplicates of the UK homepage. Weak as a 'change'; it is a guardrail.

**Defender** (CL-P0-3 notes.md section 2; OPERATOR_CHECKLIST.md Gate 3 P4-1): Endorse, and tighten it: OPERATOR_CHECKLIST Gate 3 (P4-1) sets a stricter bar for geo pages, '>= 90% indexation' before lifting noindex on en-au/ca/ie/nz. These pages must not launch at the ~24 Dec 85% gate.

**Judge:** This strengthens the gate and matches the stricter geo bar.

**Guardrails:** No en-au/ca/ie/nz launch at the ~24 Dec 85% gate. Lift noindex and add hreflang only at OPERATOR_CHECKLIST Gate 3 (>= 90% indexation) with tribunal sign-off.

## TR-42 — CL-P2 (group:locale) — **Approve with Guardrails**
Pages: en-au, en-ca, en-ie, en-nz

**Proposed:** Rewrite or merge the staged en-au draft (h1, title, body). A merge would 301 /en-au after the gate. | Rewrite or merge the staged en-ca draft (h1, title, body). A merge would 301 /en-ca after the gate. | Rewrite or merge the staged en-ie draft (h1, title, body). A merge would 301 /en-ie after the gate. | Rewrite or merge the staged en-nz draft (h1, title, body). A merge would 301 /en-nz after the gate.

**Challenger:** Four near-identical English regional drafts risk duplicate-content dilution of the homepage. Rewriting with genuine regional facts (local currency, store availability) or merging with a 301 after the gate are both better than launching clones. Held pages, no ranking cost. Good case, needs the gate review data.

**Defender** (CL-P2 (CRM 260); OPERATOR_CHECKLIST.md Gate 3 P4-1): Rewriting held drafts is free. Merging with a 301 a page that was never indexed adds a redirect for nothing. Just leave it noindex and out of the sitemap. Decide at Gate 3 (>=90%), not now. If merged, add no hreflang that points at the retired URLs.

**Judge:** Rewriting held drafts is fine, but the merge decision needs Gate 3 data.

**Guardrails:** Keep the drafts noindex and out of the sitemap; decide rewrite vs merge at Gate 3. Any rewrite uses only real regional facts (prices from PRICING_BY_CURRENCY; no Suite offer for CAD/AUD/NZD, which have no suiteAnnualAmount). If merged, remove the draft and every hreflang reference to it; a 301 is optional since it was never indexed.

## TR-43 — CL-tech-seo-log (group:locale) — **Approve with Guardrails**
Pages: de, es, fr

**Proposed:** Change the h1/title/meta of /de, translate nav/footer, change number formatting (no SEO-de registry entry exists; the hreflang 5-tag set on locale hubs is logged here) | Change the h1/title/meta of /es, translate nav/footer, change number formatting (no SEO-es registry entry exists; the hreflang 5-tag set on locale hubs is logged here) | Change the h1/title/meta of /fr, translate nav/footer, change number formatting (no SEO-fr registry entry exists; the hreflang 5-tag set on locale hubs is logged here)

**Challenger:** German, Spanish and French hubs with English nav/footer and UK number formats break the language promise in the first screen (Jakob's Law, Mental Model). Translating chrome and formatting numbers locally is expected. hreflang tags stay. Moderate gain; risk is limited if the hreflang 5-tag set is preserved exactly.

**Defender** (CL-tech-seo-log (5-tag hreflang); CL-P0-6 BOFU footer): /de, /fr and /es are live, hreflang-linked hubs. Guardrails: keep the reciprocal 5-tag hreflang set and canonicals byte-identical. Translated nav and footer must keep the same hrefs as the curated BOFU footer (CL-P0-6). Localising numbers must not change prices, which come from PRICING_BY_CURRENCY (server.js:242). Change title and h1 in separate steps for measurement.

**Judge:** Hubs with English chrome break the language promise. Staging the changes keeps them measurable.

**Guardrails:** Keep the reciprocal 5-tag hreflang set and canonicals byte-identical. Translated nav and footer keep the same hrefs as the CL-P0-6 footer. Number formatting must not change price values from PRICING_BY_CURRENCY (server.js:242). Translate nav and footer first; change title and h1 in separate releases at least 14 days apart, each after a 14-day GSC CTR baseline.

## TR-44 — CRM-checkout-plan-param (group:locale) — **Reject**
Pages: de, en-au, en-ca, en-ie, en-nz, es, fr

**Proposed:** Add &currency=eur to the /order?plan= links at website/de/index.html:160-161, 248, 256, 264, 272 | Add /order?plan=...&currency=aud links on the plan cards | Add /order?plan=...&currency=cad links on the plan cards | Add /order?plan=...&currency=eur links on the plan cards | Add /order?plan=...&currency=nzd links on the plan cards | Add &currency=eur to the /order?plan= links at website/es/index.html:160-161, 248, 256, 264, 272 | Add &currency=eur to the /order?plan= links at website/fr/index.html:160-161, 248, 256, 264, 272

**Challenger:** Without &currency=, EU, AU, CA and NZ visitors land on GBP checkout after a localised page, a classic price-shock drop-off (Peak-End Rule, Error Prevention). PRICING_BY_CURRENCY exists server-side. Adding the param keeps plan= intact. Caveat: confirm checkout reads &currency= before shipping, or the links do nothing.

**Defender** (CRM-checkout-plan-param; CRM-stripe-coupon; CRM-event-purchase order.html:1410): server.js:368-374 already picks currency from cf-ipcountry, so &currency= is redundant for locals and forces EUR on a UK reader browsing /de. CAD, AUD and NZD have no suiteAnnualAmount (server.js:245-247). The intro coupon is sweepr_intro_gbp_300 (GBP-named). Purchase events switch currency and split revenue reports. Narrow: rely on geo, or add EUR to /de, /fr and /es only after a coupon test. The en-* pages stay held.

**Judge:** Verified at server.js:368-374: currency already comes from cf-ipcountry, so &currency= adds nothing for local readers and forces EUR on UK readers of /de. CAD, AUD and NZD have no Suite price. Revisit only after an intro-coupon test in EUR.

## TR-45 — CRM-install-param (group:locale) — **Approve with Guardrails**
Pages: de, es, fr

**Proposed:** Hero CTA text change at website/de/index.html:159 (href /download?install=1 unchanged) | Hero CTA text change at website/es/index.html:159 (href /download?install=1 unchanged) | Hero CTA text change at website/fr/index.html:159 (href /download?install=1 unchanged)

**Challenger:** Text-only change on the de/es/fr hero CTA; href /download?install=1 and cta_click (nav.js:533) stay. Better localised action labels improve click intent (Prioritize Action-Oriented Labels). No tracking risk. Clean approve case.

**Defender** (CRM-install-param; CRM-event-extension_install_started nav.js:520): Harmless; the href is unchanged. Note: /download?install=1 clicks fire extension_install_started with cta_text (nav.js:514-520), not cta_click. A new label splits reports grouped by cta_text. Annotate the change date.

**Judge:** A text-only change. The annotation keeps reports readable.

**Guardrails:** Href stays /download?install=1. Annotate the label change date, because these clicks are reported as extension_install_started grouped by cta_text (nav.js:514-520).

## TR-46 — CL-2026-12-04 (group:setup) — **Approve with Guardrails**
Pages: setup, setup__arc-browser-windows-mac, setup__brave-browser-deepstealth, setup__chromium-linux-ubuntu, setup__floorp-browser-firefox-fork, setup__google-chrome-manifest-v3, setup__kiwi-browser-android, setup__librewolf-hardened-firefox, setup__microsoft-edge-windows-11, setup__mozilla-firefox-desktop-android, setup__opera-gx-gaming-browser, setup__orion-browser-macos-ios, setup__ungoogled-chromium-mv3, setup__vivaldi-power-user-browser, setup__waterfox-privacy-browser, setup__zen-browser-privacy-tabs

**Proposed:** Move the static "Last verified" card below the browser list on the hub. | Change the static "Last verified" card body on this page to a Arc-specific line and move the card below the install steps. | Change the static "Last verified" card body on this page to a Brave-specific line and move the card below the install steps. | Change the static "Last verified" card body on this page to a Linux Chromium-specific line and move the card below the install steps. | Change the static "Last verified" card body on this page to a Floorp-specific line and move the card below the install steps. | Change the static "Last verified" card body on this page to a Chrome-specific line and move the card below the install steps. | Change the static "Last verified" card body on this page to a Firefox for Android-specific line and move the card below the install steps. | Change the static "Last verified" card bo

**Challenger:** The 'Last verified' card added this session pushes the H1 to y=393px on mobile and has identical body text on every setup page, so it is filler and fails the Swap Test. A browser-specific line below the steps keeps the freshness signal where it is useful (Front-Load Information, Eliminate Redundancy). CL-P1-3 card kept, just moved and made specific.

**Defender** (CL-2026-12-04; CL-notes-winners notes.md section 3): The card shipped today on 39 pages (CL-2026-12-04). Moving it below the steps is fine. Risk: browser-specific lines would imply per-browser verification that was not done, the same false-test problem as TR-54. Keep the wording truthful ('release tests', not 'tested on Arc'). Exclude the protected setup winners thorium and brave-macos-apple-silicon (notes.md section 3).

**Judge:** A filler card above the h1 is wrong, and implying per-browser tests that did not happen would be a new false claim.

**Guardrails:** Move the card below the install steps; keep its id. Wording must stay true: 'v1.4.1 release tests' unless that browser was actually tested, never 'tested on <browser>' without a test record. Exclude the protected /setup/thorium-chromium-browser and /setup/brave-macos-apple-silicon.

## TR-47 — CL-notes-SOT (group:setup) — **Approve**
Pages: setup, setup__mozilla-firefox-desktop-android, setup__orion-browser-macos-ios, setup__zen-browser-privacy-tabs

**Proposed:** Rewrite four Safari/iOS availability statements to "in App Store review". | Replace the two Safari availability statements with "in App Store review". | Replace both Safari availability statements with "in App Store review". | Remove Safari from the licence-sharing list.

**Challenger:** Four setup pages say Safari is available; canonical fact is App Store review. Telling an Orion or Safari user they can install, then failing, is the worst kind of error (Error Prevention). Zen's licence list including Safari implies a device slot for an unavailable browser. Restores the protected fact. Strong.

**Defender** (CL-notes-SOT notes.md section 1): No objection. This restores CL-notes-SOT. Change only the Safari statements. Orion's macOS support for Chrome/Firefox extensions is a separate claim and should be left as is.

**Judge:** Restores 'Safari = App Store review'. Change only the Safari statements; Orion's own extension-support claims are a separate matter.

## TR-48 — CRM-checkout-plan-param (group:setup) — **Approve with Guardrails**
Pages: setup

**Proposed:** Remove the hero /order?plan=suite_annual button from this page (link elsewhere unchanged).

**Challenger:** The setup hub hero offers a £89.99 Suite upsell before the visitor has installed anything; the user's goal is setup (Goal-Gradient Effect, Hick's Law). Removing one button from one page leaves the param untouched elsewhere. Moderate gain; Suite revenue from this button is likely tiny but should be checked.

**Defender** (CRM-checkout-plan-param; CRM-event-select_item nav.js:527): suite_annual is the highest-value plan (£89.99) and has few entry points. This button feeds select_item (nav.js:527) with source_page=/setup. Deleting it before checking CRM select_item counts is blind. Narrow: move it below the browser list instead of deleting it, and keep the param.

**Judge:** Setup intent comes first, but the highest-value plan keeps an entry point.

**Guardrails:** Move the /order?plan=suite_annual button below the browser list; do not delete it. Keep the exact param. Compare select_item with source_page=/setup for 14 days before and after.

## TR-49 — CRM-event-extension_install_started (group:setup) — **Approve with Guardrails**
Pages: setup__microsoft-edge-windows-11, setup__opera-gx-gaming-browser

**Proposed:** Treat microsoftedge.microsoft.com links as official_store installs in nav.js:512-517. | Treat addons.opera.com links as official_store installs.

**Challenger:** nav.js:512-517 only treats chromewebstore and addons.mozilla.org as store installs, so Edge and Opera primary CTAs fire nothing attributable. Adding microsoftedge.microsoft.com and addons.opera.com fixes a blind spot: install funnel reports currently undercount two live browsers. Pure measurement improvement, no copy change. Strong.

**Defender** (CRM-event-extension_install_started nav.js:520): Measurement gain, support it. Warning: Edge and Opera clicks currently fire nothing, so 'official_store' installs will step up on ship day. Annotate it so the jump is not read as growth. Keep install_method values unchanged.

**Judge:** Fixes a blind spot for two live browsers. The step-up must not be read as growth.

**Guardrails:** Add microsoftedge.microsoft.com and addons.opera.com to the isStore check in nav.js:512-517; keep install_method values 'official_store' / 'direct_installer'. Annotate the ship date as a measurement change.

## TR-50 — CRM-install-param (group:setup) — **Approve with Guardrails**
Pages: setup__arc-browser-windows-mac, setup__brave-browser-deepstealth, setup__chromium-linux-ubuntu, setup__floorp-browser-firefox-fork, setup__google-chrome-manifest-v3, setup__kiwi-browser-android, setup__librewolf-hardened-firefox, setup__microsoft-edge-windows-11, setup__mozilla-firefox-desktop-android, setup__opera-gx-gaming-browser, setup__orion-browser-macos-ios, setup__ungoogled-chromium-mv3, setup__vivaldi-power-user-browser, setup__waterfox-privacy-browser, setup__zen-browser-privacy-tabs

**Proposed:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages | Mobile sticky button: replace 'Install Now' -> /download?install=1 with a new 'Copy install link' action that copies the /download?install=1 URL (fire the existing install-intent event on copy). | Point the mobile sticky button at the store this page is about, keeping ?install=1 attribution via /download?install=1&store=... | Mobile sticky button: replace 'Install Now' -> /download?install=1 with 'Add to Firefox' -> https://addons.mozilla.org/firefox/addon/sweepr-deepblock/ (add a src/utm param to keep install attribution). | Hero link from /download to /download/sweepr-deepblock-extension.zip (direct file).

**Challenger:** Arc, Brave desktop, Chromium-Linux and similar pages show a mobile sticky 'Install Now' to phone visitors who cannot install on that browser; it leads to a store dead end (Error Prevention, Mental Model). 'Copy install link' keeps the /download?install=1 URL and fires the existing intent event. 31 items but one template change. Watch that Android-capable browsers (Kiwi, Firefox) keep the button.

**Defender** (CRM-install-param (~470 links); CRM-event-extension_install_started): The cluster lists kiwi-browser-android and mozilla-firefox-desktop-android, both of which install on phones. Excluding them is required, not a watch item. Firing extension_install_started on 'copy link' mixes intent with install start. Use a distinct event (install_link_copied). Implement it as one body-class template switch and keep the ?install=1 links intact.

**Judge:** A store link phones cannot use is a dead end. The exclusions and a separate event keep the funnel honest.

**Guardrails:** Exclude kiwi-browser-android and mozilla-firefox-desktop-android (and any browser that installs extensions on Android); also exclude the protected setup winners. Implement as one body-class switch, mobile only. 'Copy install link' fires a new event install_link_copied, not extension_install_started. Template ?install=1 hrefs stay intact.

## TR-51 — SEO:body copy (group:setup) — **Approve with Guardrails**
Pages: setup__arc-browser-windows-mac, setup__brave-browser-deepstealth, setup__chromium-linux-ubuntu, setup__floorp-browser-firefox-fork, setup__google-chrome-manifest-v3, setup__kiwi-browser-android, setup__librewolf-hardened-firefox, setup__microsoft-edge-windows-11, setup__mozilla-firefox-desktop-android, setup__opera-gx-gaming-browser, setup__orion-browser-macos-ios, setup__ungoogled-chromium-mv3, setup__vivaldi-power-user-browser, setup__waterfox-privacy-browser, setup__zen-browser-privacy-tabs

**Proposed:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page.

**Challenger:** dateModified that disagrees with the visible date weakens freshness trust, and an AggregateOffer on every setup page duplicates /pricing, which can surface stale prices in rich results. Setting the real date and dropping offers focuses pricing signals on /pricing. Schema types otherwise unchanged. Good, low-risk case; exclude the 2 protected setup winners from this cluster.

**Defender** (SEO-setup__* schemaTypes; CL-notes-SOT pricing): Real dateModified: agree. Dropping AggregateOffer: reject. Google requires offers (or ratings) for SoftwareApplication rich results, so removing it makes 15 indexable setup pages ineligible for price snippets. Keep one Offer with the CL-notes-SOT price instead. The protected winners (thorium, brave-macos) are rightly excluded.

**Judge:** Verified that setup pages carry no aggregateRating, so no rich result depends on the AggregateOffer. One accurate Offer keeps the schema valid and honest.

**Guardrails:** Set each page's TechArticle dateModified to the real last-edit date (git). Replace the AggregateOffer with one Offer: price 1.99 GBP, description 'First month, then £4.99/month', matching CL-notes-SOT. Never add ratings or reviews to make the page eligible. Exclude thorium and brave-macos-apple-silicon. Verify with Rich Results Test.

## TR-52 — SEO:h1 (group:setup) — **Approve with Guardrails**
Pages: setup, setup__orion-browser-macos-ios

**Proposed:** H1 "Browser & OS Setup Guides for SWEEPR Deepblock (17 Verified Guides)" to "Sweepr DeepBlock Setup Guides for 17 Browsers" (keeps "Setup Guides" keyword). | H1 to "Orion Browser Ad Blocker for macOS: Setup Guide (iOS limits explained)"; meta description keeps "Kagi Orion".

**Challenger:** 'SWEEPR Deepblock' misspells the brand on its own hub, and 'Verified' is unproven. The new h1 keeps 'Setup Guides'. The Orion h1 implies iOS support that does not exist; the new h1 keeps 'Orion' and explains limits, cutting disappointed iOS visitors (Information Scent). Clear credibility gain; ranking risk is small for an h1-only edit.

**Defender** (SEO-setup h1; SEO-setup__orion-browser-macos-ios h1): Hub: fine. 'Setup Guides' is kept and the title still carries 'Browser MV3 Ad Blocker'. Orion: the current h1 already says 'WebKit Extension Reality', so the gain is small, and the slug (orion-browser-macos-ios) targets iOS queries. The proposed h1 keeps 'iOS'. Accept.

**Judge:** Fixes the brand spelling and the unproven 'Verified' and iOS overclaims.

**Guardrails:** Hub h1: 'Sweepr DeepBlock Setup Guides for 17 Browsers' (keeps 'Setup Guides'). Orion h1 keeps 'Orion' and 'iOS'. Titles, slugs and canonicals unchanged.

## TR-53 — SEO:title (group:setup) — **Approve with Guardrails**
Pages: setup__arc-browser-windows-mac, setup__vivaldi-power-user-browser

**Proposed:** Post-22-Dec body and hero swap to a migration page; slug kept, title/h1 reviewed by tribunal. | If unverified, change title/H1/meta from "Disable Partner Ads" to "Fix YouTube Detection".

**Challenger:** Arc stops getting updates; after 22 Dec an install guide becomes a dead end, while a migration guide serves the same searchers (Information Scent). Slug kept. The Vivaldi item is conditional: only if the 'partner ads' claim cannot be sourced. An unsourced competitor claim in a title is a reputational risk. Reasonable, but both are future/conditional, so low urgency.

**Defender** (SEO-setup__arc-browser-windows-mac; SEO-setup__vivaldi-power-user-browser; CL-P0-3 ~24 Dec): Rebuttal: the Arc h1 already reads '+ Dec 2026 Sunset Zen Migration Guide', so the migration content exists. A 22 Dec body swap lands inside the P0-3 recrawl window (~24 Dec) and muddies measurement; defer it to after the gate. The Vivaldi title ('Vivaldi Ad Blocker Setup Guide') has no 'Partner Ads'. Only the h1 does. Change the h1 only, and only if the claim cannot be sourced.

**Judge:** Verified that the Arc h1 already carries migration content and the Vivaldi claim is only in the h1, so the edits are narrow and timed after the recrawl.

**Guardrails:** Arc: no body or hero swap before the ~24 Dec gate; after it, keep slug and title, and swap the body only once Arc updates actually stop. Vivaldi: title stays (it has no 'Partner Ads'); change only the h1 'Disable Partner Ads', and only if no primary source for Vivaldi partner ads/speed dials is cited on the page by 24 Dec.

## TR-54 — CL-2026-12-04 (group:solutions) — **Approve**
Pages: solutions__crunchyroll-anime-streams-block-video-ads

**Proposed:** Change the static 'Last verified 4 Dec 2026 (v1.4.1 release tests)' card to say the release tests were not run on crunchyroll.com

**Challenger:** The card says 'Last verified 4 Dec 2026 (v1.4.1 release tests)' on a Crunchyroll page, implying a Crunchyroll check the page does not evidence. Implied testing that did not happen is the type of claim reviewers catch. Changing the wording to the truth keeps the card. Small edit, real honesty gain.

**Defender** (CL-2026-12-04; notes.md section 2 P2-5): No objection. Truthful wording of the CL-2026-12-04 card. Keep the card, date and position. This matches P2-5's 'crunchyroll browser-only scope'.

**Judge:** The card implies a Crunchyroll check that did not happen. True wording keeps the card and the date.

## TR-55 — CL-notes-SOT (group:solutions) — **Approve with Guardrails**
Pages: solutions__roblox-web-community-filter-ai-slop-and-scams

**Proposed:** Confirm whether 'fake-shop warnings' and 'AI-slop/scam search filtering' ship in v1.4.1; this page says they do not.

**Challenger:** This is a confirmation request, not a page edit: the page already says scam/fake-shop features are not in v1.4.1, which matches the BRIEF's code-verified correction. The case is to update CL-notes-SOT so other pages stop contradicting it. Strong as housekeeping; nothing on this page changes.

**Defender** (CL-notes-SOT notes.md section 1): No page change, so it is harmless. Guardrail: record the correction in notes.md section 1 (Never Drift) and the CRM changelog together, so later audits do not flag the page as off-SOT.

**Judge:** The page is already accurate. The record has to catch up.

**Guardrails:** No page change. Record the correction in notes.md section 1 and the CRM changelog in the same commit.

## TR-56 — CRM-ga4-firstparty (group:solutions) — **Approve with Guardrails**
Pages: solutions__anilist-myanimelist-tracker-block-video-ads, solutions__anime-streaming-portals-stop-malvertising-popunders, solutions__automotive-car-classifieds-block-video-ads, solutions__bilibili-anime-video-block-video-ads, solutions__bing-copilot-search-reduce-browser-ram-usage, solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders, solutions__crunchyroll-anime-streams-block-video-ads, solutions__curseforge-gaming-mods-stop-malvertising-popunders, solutions__dailymotion-vimeo-embeds-block-video-ads, solutions__dex-token-screeners-block-video-ads, solutions__espn-sports-streaming-block-video-ads, solutions__f1-motorsport-news-block-video-ads, solutions__fextralife-game-wikis-stop-malvertising-popunders, solutions__github-copilot-dev-portals-block-video-ads, solutions__imdb-movie-database-block-video-ads, solutions__linkedin-feed-ads-block-video-ads

**Proposed:** Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages

**Challenger:** Sixteen solution pages tell readers how to block trackers while the site routes GA4 around blockers via /metrics. A short footer disclosure is cheap and closes an obvious 'hypocrisy' line a reviewer or Reddit thread could run with. The transport stays, so no data loss. Dropping GA4 from /solutions is the stronger option but costs attribution. Recommend disclose; protected winner pages should get footer-only change.

**Defender** (CRM-ga4-firstparty; CL-notes-winners (1337x pos 2.00)): Approve the footer disclosure; reject 'drop GA4 from /solutions/*'. /solutions is the site's ranking surface (1337x holds position 2.00), and organic sessions start there. Without GA4 on the landing page, begin_checkout and purchase lose source attribution. A footer edit is fine site-wide, but the 1337x body, title and h1 must stay untouched.

**Judge:** Closes the obvious inconsistency without losing landing-page attribution.

**Guardrails:** Footer disclosure of GA4 via /metrics on all 16 pages. Do not drop GA4. On the 1337x winner, change the shared footer only: title, h1, body, slug untouched.

## TR-57 — SEO:h1 (group:solutions) — **Approve with Guardrails**
Pages: solutions, solutions__automotive-car-classifieds-block-video-ads, solutions__smart-tv-web-browsers-block-video-ads

**Proposed:** h1 and meta: '38' -> '40' (or remove number); h1 draft 'Ad-block guides for 40 sites and streaming platforms' | h1 'Header-Bidding Lag' -> 'slow ad auctions' | Make the h1 answer the slug query, e.g. 'Can You Block Ads on a Smart TV Browser?'

**Challenger:** Hub h1 says '38' while 40 guides exist: a visible counting error erodes trust. Car-classifieds h1 uses 'Header-Bidding Lag', jargon most readers will not know (Use Plain, Everyday Language). The smart-TV h1 talks about HTPCs while the slug asks a smart-TV question (Information Scent). Keywords kept in all three. Good case.

**Defender** (SEO-solutions h1; SEO-solutions__smart-tv-web-browsers-block-video-ads title): Hub count: remove the number rather than set '40'. Gate-day prunes (and 301s of fandom cannibal siblings, notes.md section 3) will change it again. Car classifieds: fine, it keeps the keyword. Smart TV: the title is 'Desktop & HTPC Streaming Browser Ad Blocker', so a Smart TV h1 creates a title/h1 mismatch unless the title changes too, which needs its own ruling.

**Judge:** A wrong count is fixed by removing it. The smart-TV mismatch is fixed in the body so title and h1 do not split.

**Guardrails:** Hub: remove the number from h1 and meta ('Ad-block guides for sites and streaming platforms'), keeping 'Ad-Block', the slug and CollectionPage schema. Car classifieds h1 approved. Smart TV: do not change the h1 alone. Add a short body section answering 'Can you block ads on a smart TV browser?' honestly; a title + h1 change needs its own ruling.

## TR-58 — SEO:meta description (group:solutions) — **Approve with Guardrails**
Pages: solutions__curseforge-gaming-mods-stop-malvertising-popunders, solutions__mangadex-web-reader-block-video-ads, solutions__roblox-web-community-filter-ai-slop-and-scams, solutions__soundcloud-audio-player-block-video-ads

**Proposed:** Meta description: remove 'Playwire' | Slug and meta promise video-ad blocking on a site the page says has no ads; propose a slug about copy sites and pop-ups after the prune gate. | Either add genuine scam/fake-shop content matching the slug, or 301 to a pop-under/ads slug after the prune gate; update meta description to match. | Slug says 'block-video-ads' for an audio player page; leave slug, but align meta description to say outside ad servers only.

**Challenger:** CurseForge meta names Playwire, but no rule file in extension/rules contains 'playwire' (grep count 0). That is a false claim in a SERP snippet. Soundcloud and MangaDex metas promise video-ad blocking the page denies. Roblox slug promises scam filtering that does not ship. Aligning metas now is low risk; slug moves wait for the gate. Strong on the metas.

**Defender** (SEO-solutions__* metaDescription; CL-P0-3; CL-notes-winners): Approve the CurseForge (Playwire) and SoundCloud meta fixes; they correct false SERP claims. Defer the MangaDex and Roblox slug moves: 301s during the recrawl of 1,645 410s and 66 301s add noise. The Roblox slug shares its 'filter-ai-slop-and-scams' pattern with the protected investing-tradingview winner (sole GenAI impression), so handle it with care.

**Judge:** False SERP claims are fixed now; URL moves wait for data.

**Guardrails:** Now: remove 'Playwire' from the CurseForge meta (no rule file contains it), align the SoundCloud meta, and rewrite the Roblox and MangaDex metas so they do not claim scam filtering or video-ad blocking. Slug changes for MangaDex and Roblox wait until after the gate and 28 days of GSC data; 301 only, never 410. The protected investing-tradingview page is untouched.

## TR-59 — SEO:schema (group:solutions) — **Approve with Guardrails**
Pages: solutions__lyrics-and-chords-tabs-block-video-ads, solutions__manga-comic-readers-block-video-ads, solutions__mangadex-web-reader-block-video-ads, solutions__nexus-mods-community-stop-malvertising-popunders, solutions__online-chess-gaming-block-video-ads, solutions__quora-digest-answers-stop-malvertising-popunders, solutions__roblox-web-community-filter-ai-slop-and-scams, solutions__rumble-video-streams-block-video-ads, solutions__smart-tv-web-browsers-block-video-ads, solutions__soundcloud-audio-player-block-video-ads, solutions__student-study-hubs-block-video-ads, solutions__substack-newsletter-blogs-auto-reject-cookie-popups, solutions__tech-gadget-review-blogs-auto-reject-cookie-popups, solutions__threads-web-feed-stop-malvertising-popunders, solutions__tiktok-web-reels-reduce-browser-ram-usage, solutions__tradingview-charts-web-reduce-browser-ram-usage, solutions__tumblr-blog-feeds-block-video-ads, solutions__uk-news-websites-auto-reject-cookie-popups, solutions__webtoon-manhwa-readers-block-video-ads, solutions__x-twitter-feed-ads-block-video-ads

**Proposed:** Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer.

**Challenger:** SoftwareApplication.url points at each solution page, so Google sees 98 separate 'apps'; pointing it at the homepage consolidates the entity. The £1.99 Offer with no description can show in rich results as the full price; describing it as first-month only avoids a misleading price (and CMA/ASA risk). Types unchanged. Strong; exclude protected winners or check them separately.

**Defender** (SEO-solutions__* schema; CL-notes-winners notes.md section 3): Mostly harmless. Pointing SoftwareApplication.url at the homepage consolidates the entity, and the Offer description is honest. Guardrail: the 'all 98 pages' rationale must not sweep in the protected winners (1337x, fandom, geeksforgeeks, investing-tradingview). Apply the change to these 20 only and rule on winners separately.

**Judge:** Consolidates the entity, and the price shown is no longer misleading.

**Guardrails:** Apply only to these 20 pages; protected winners (1337x, fandom, geeksforgeeks, investing-tradingview) excluded and ruled on separately. SoftwareApplication.url -> https://sweeprdeepblock.com/; Offer description 'First month £1.99, then £4.99/month'. Verify with Rich Results Test.

## TR-60 — SEO:slug/URL (group:solutions) — **Approve with Guardrails**
Pages: solutions__manga-comic-readers-block-video-ads, solutions__nexus-mods-community-stop-malvertising-popunders, solutions__threads-web-feed-stop-malvertising-popunders, solutions__x-twitter-feed-ads-block-video-ads

**Proposed:** Slug says 'block-video-ads' but the page is about pop-unders; consider a 301 to a '-stop-popunders' slug after the prune gate. | Slug promises pop-unders; page is about sticky ads and tab RAM. Either add real pop-under content or 301 to an ads/RAM slug after the prune gate. | Align slug with tracker content after the prune gate (301). | Slug promises video ads; align after the prune gate (301) or add tested video-ad content.

**Challenger:** Four slugs promise content the pages do not have (video ads vs pop-unders, trackers vs pop-unders). Mismatched slugs hurt scent and CTR. Honest weakness: slug changes carry redirect risk and these may already have impressions; the change is explicitly deferred to after the prune gate, and adding matching content is an alternative. Moderate case; content fix first, 301 only if data supports it.

**Defender** (SEO-solutions__* slugs; CL-P0-3 handover.md (1,645 410, 66 301)): Slug 301s on indexable pages move signals to URLs that start out unindexed, at ~34% site indexation, and in the middle of recrawling 1,645 410s and 66 301s. For Nexus, Threads and X the title and h1 already match the content, so scent is mostly fixed. Content first. Only 301 after the gate, with 28 days of GSC showing zero impressions.

**Judge:** Slug moves during a recrawl at ~34% indexation risk more than they gain. Content alignment comes first.

**Guardrails:** Fix content or title/h1 first. A 301 to a new slug only after the gate and only if 28 days of GSC show zero impressions for the current URL; never 410.

## TR-61 — SEO:title (group:solutions) — **Reject**
Pages: solutions__quora-digest-answers-stop-malvertising-popunders

**Proposed:** Slug promises malvertising/pop-unders; title/h1 already say 'Ad & Tracker Blocker'. Align slug after the prune gate (301).

**Challenger:** Slug says malvertising/pop-unders while title and h1 already say 'Ad & Tracker Blocker'. Aligning the slug fixes scent. Weak: the title already matches the content, so the user gain from a slug-only 301 is small and the redirect risk is real. Defer unless the page has no impressions.

**Defender** (SEO-solutions__quora-digest-answers-stop-malvertising-popunders): The Challenger concedes the core point: the title already says 'Quora Ad & Tracker Blocker', so a slug-only 301 gains little and risks a lot. Reject. Revisit only after the gate if GSC shows zero impressions.

**Judge:** The title and h1 already say 'Quora Ad & Tracker Blocker', so a slug-only 301 adds risk for almost no gain. Revisit after the gate only if GSC shows zero impressions.

## TR-62 — CL-2026-12-04 (group:videos) — **Approve**
Pages: videos__test-lab-8-of-8-walkthrough

**Proposed:** Swap button styles so 'Run 8/8 Live Test Lab' is btn-go and 'Start 7-Day Free Trial' is secondary on this page only. Hrefs unchanged.

**Challenger:** On the Test Lab walkthrough page, the visitor's job is to run the test, yet the trial button is primary. Making 'Run 8/8 Live Test Lab' the btn-go matches intent (Von Restorff Effect, Hick's Law); the trial stays as secondary. Hrefs unchanged, one page only. Small but coherent gain.

**Defender** (CL-2026-12-04; CL-P0-3): Harmless. The page is held, hrefs are unchanged, and the trial CTA shipped today with no data. Note that the page has no real video (TR-63/64), so it will not launch soon anyway.

**Judge:** On a Test Lab walkthrough, the test should be the primary action. Hrefs stay unchanged and the page is held.

## TR-63 — CL-P0-3 (group:videos) — **Approve**
Pages: videos, videos__block-youtube-ads-chrome-mv3

**Proposed:** Gate rule: /videos stays out of the sitemap until at least one watch page has a real media file. | Add a gate check that /videos/* contentUrl returns video/* before these URLs enter the sitemap.

**Challenger:** VideoObject schema with no real media file is a structured-data violation and can trigger a manual action. A gate rule requiring a real video/* contentUrl before /videos enters the sitemap prevents that on launch day. It strengthens CL-P0-3, it does not weaken it. Strong, zero cost now.

**Defender** (CL-P0-3 notes.md section 2; handover.md Gate 1): Endorse. This strengthens CL-P0-3: no VideoObject without a real video/* contentUrl. It matches handover Gate 1 ('record 5 human screen-capture videos'). No objection.

**Judge:** No VideoObject or /videos sitemap entry until a contentUrl returns a video/* content type. This strengthens the gate.

## TR-64 — CL-P2 (group:videos) — **Approve with Guardrails**
Pages: videos, videos__auto-reject-cookie-banners, videos__block-youtube-ads-chrome-mv3, videos__tab-ram-tamer-demo, videos__test-lab-8-of-8-walkthrough, videos__total-adblock-cancel-comparison

**Proposed:** Remove hub VideoObject; replace later with CollectionPage + ItemList. Meta description and H1 to 'Demos (Coming Soon)' wording until recorded. | Remove VideoObject (line 52) until a real file exists; meta description to 'Script and screenshots' wording. | Remove VideoObject from line 52 until a real media file exists; later re-add with real contentUrl/embedUrl/uploadDate/duration. | Title '(Demo)' and meta 'Watch how...' changed to 'Script and screenshots' wording until recorded. | Remove VideoObject; title/H1 'Total Tab & RAM Tamer...' -> 'Tab & RAM Tamer: Idle Tabs Sleep After 10 Minutes'. | Remove VideoObject; meta to AT10. | Remove VideoObject; H1 to AT11; meta to 'Script and screenshots' wording.

**Challenger:** Hub and watch pages declare VideoObjects and 'Watch how...' metas for videos that do not exist. That is fake structured data and broken Information Scent: users click for a demo and get none. Removing the schema and changing to 'Script and screenshots' wording until recorded is honest. Held pages, so no ranking loss. Strong.

**Defender** (CL-P2 P2-2 staged /videos; handover.md Gate 1): Agree: remove the VideoObject now. Reject rewriting titles and metas to 'Coming Soon'/'Script and screenshots'. The pages are held, and under TR-63 they stay unlaunched until real videos exist (handover Gate 1), so the copy would churn twice. Keep the P2-2 titles for launch day.

**Judge:** The fake schema goes now. Copy churn on pages that stay held gains nothing.

**Guardrails:** Remove every VideoObject now. Keep titles and metas as they are while the pages are held; under TR-63 they cannot launch until real videos exist. The tab-ram-tamer rename follows TR-65. Verify: grep -c VideoObject website/videos/*.html returns 0.

## TR-65 — CL-notes-SOT (group:videos) — **Approve with Guardrails**
Pages: videos__auto-reject-cookie-banners, videos__tab-ram-tamer-demo

**Proposed:** Add trial/Pro line to the page; confirm whether cookie auto-reject and scroll unlock are Pro-gated from day 8. | Rename feature to 'Tab & RAM Tamer' across site and JSON-LD featureList (index.html:42, vs/total-adblock.html:52).

**Challenger:** Two separate items. Clarifying whether cookie auto-reject is Pro-gated from day 8 prevents a trial user being surprised when it stops (Error Prevention). Renaming 'Total Tab & RAM Tamer' to the canonical 'Tab & RAM Tamer' fixes a naming drift, and 'Total' collides with competitor Total Adblock. Both serve the source of truth. Moderate, low risk.

**Defender** (CL-notes-SOT; CL-v141; SEO-home schema): The rename touches SEO-home featureList (index.html:42) and /vs/total-adblock JSON-LD, both indexable. 'Total Tab & RAM Tamer' may also appear in the extension UI, store listings and Stripe ramTamer products (server.js:243), all under CL-v141 parity. A site-only rename forks the name. Confirm the store and extension name first, then rename everywhere in one sweep. Pro-gating clarification: fine.

**Judge:** The canonical name avoids 'Total', which collides with a competitor. Doing it in one sweep stops the name forking.

**Guardrails:** Check the code for whether cookie auto-reject and scroll unlock are Pro-gated from day 8, then state the result on the page. For the rename, first confirm the name in the Chrome/Edge/Firefox store listings and the extension UI, then rename 'Total Tab & RAM Tamer' to 'Tab & RAM Tamer' in one sweep: site copy, JSON-LD featureList (index.html:42, vs/total-adblock.html:52), store listings and store-creatives text. Stripe product ids stay unchanged.

## TR-66 — SEO:body copy (group:videos) — **Approve with Guardrails**
Pages: videos__total-adblock-cancel-comparison

**Proposed:** Align the Total Adblock year-2 price and currency across /vs/total-adblock:179, :208 and this page to one dated, sourced figure.

**Challenger:** /vs/total-adblock:179 says 'near £99 in Year 2'; :208 says '~$99/yr'. Currency flips on a comparative price claim are the kind of error that gets a comparison page reported or ridiculed, and UK advertising rules require comparative prices to be accurate and verifiable. One dated, sourced figure fixes it. Strong credibility and compliance case.

**Defender** (SEO-vs__total-adblock; CL-P1-4; OPERATOR_CHECKLIST.md Gate 3): Concede. A comparative price must be accurate. Guardrail: /vs/total-adblock is a planned Gate 3 paid-test page (OPERATOR_CHECKLIST), so use one dated, sourced figure in GBP and do not touch the title, h1 or slug in this edit.

**Judge:** A comparative price that flips between £ and $ is inaccurate and fails UK advertising rules.

**Guardrails:** Use one GBP figure, with its source URL and access date shown, across /vs/total-adblock:179, :208 and this page. Title, h1 and slug of /vs/total-adblock untouched in this edit.

## TR-67 — CL-2026-12-04 (group:vs) — **Approve with Guardrails**
Pages: vs__total-adblock

**Proposed:** Remove #glueStatusCard on this page (or merge with the Updated badge)

**Challenger:** /vs/total-adblock shows #glueStatusCard and an 'Updated' badge in the same screen: two date stamps (Eliminate Redundancy, Cognitive Load). Merging them keeps one freshness signal. Small but clear gain.

**Defender** (CL-2026-12-04; CL-P1-3): Low risk. Prefer a merge over removal. #glueStatusCard is a logged CL-P1-3 component, and the 'Updated' badge must show a real date. Keep one freshness signal with a true date.

**Judge:** One freshness signal, kept true.

**Guardrails:** Merge into one freshness element with a true date; keep the id #glueStatusCard.

## TR-68 — CL-P1-3 (group:vs) — **Approve with Guardrails**
Pages: vs, vs__adblock-plus, vs__adguard-extension, vs__brave-shields, vs__ghostery-privacy-ad-blocker, vs__pie-adblock, vs__total-adblock, vs__ublock-origin-lite, vs__windscribe-robert-adblock

**Proposed:** Fix demo images/copy | 6-step demo becomes 5 steps (delete step 4 "AI Search Slop Cleansed", website/vs/index.html:317); Next Steps card 1 retitled per aiTells final vs-AT15 ("Run the 8-check Test Lab" + disclosure that checks 1 and 7 need Sweepr DeepBlock) (website/vs/index.html:352), href unchanged. | Move #interactiveDemo above the explainers and swap step 3/5/6 images and copy; keep demo_step_completed event name and payload | 6-step demo becomes 5 steps (delete step 4 "AI Search Slop Cleansed", website/vs/adblock-plus.html:331); Next Steps card 1 retitled per aiTells final vs__adblock-plus-AT15 ("Run the 8-check Test Lab" + disclosure that checks 1 and 7 need Sweepr DeepBlock) (website/vs/adblock-plus.html:366), href unchanged. | 6-step demo becomes 5 steps (delete step 4 "AI Search Slop Cleansed", website/vs/adguard-extension.html:321); Next Steps card 1 retitled per aiTells final 

**Challenger:** Step 4 'AI Search Slop Cleansed' (e.g. index.html:403 pattern, vs/index.html:317) sells filtering that v1.4.1 does not ship (background.js:290-300 only stores a list). Showing an unimplemented feature in an interactive demo is a false claim on 18 comparison pages. Retitling the Test Lab card with a disclosure that checks 1 and 7 need Sweepr DeepBlock fixes an unfair test claim. Strong honesty case.

**Defender** (CL-P1-3; CRM-event-demo_step_completed (vs/*.html)): Accept deleting the false step 4. Reject moving #interactiveDemo above the explainers on indexable /vs pages: it pushes the keyword-bearing comparison text down on BOFU pages that have no baseline, while the ~24 Dec recrawl runs. The Test Lab retitle with its disclosure is fine. Keep the demo_step_completed name and payload.

**Judge:** A demo of a feature v1.4.1 does not have is a false claim on decision pages. Reordering the layout is a separate, unmeasured bet.

**Guardrails:** Delete step 4 'AI Search Slop Cleansed' on all 9 /vs pages now, before the gate. Approve the Test Lab card retitle with the checks 1 and 7 disclosure (hrefs unchanged). Reject moving #interactiveDemo above the explainers. demo_step_completed keeps its name and payload, with indices per TR-72.

## TR-69 — CL-P1-4 (group:vs) — **Approve with Guardrails**
Pages: vs__total-adblock, vs__ublock-origin-lite

**Proposed:** Rewrite hero lede and table cells (already rewritten once to FKGL 8.5 / I voice) | Small copy edits to an already rewritten page

**Challenger:** Sourcing fix, not a voice change: the Total Adblock lede and table mix £ and $ (see TR-66) and need sources; uBO Lite edits are small. FKGL and first person are kept. Weakness: these pages were rewritten once under CL-P1-4; edits must be minimal and preserve the rewritten structure.

**Defender** (CL-P1-4 (CRM 259); OPERATOR_CHECKLIST.md Gate 3): /vs/total-adblock and /vs/ublock-origin-lite are the named Gate 3 BOFU test pages (OPERATOR_CHECKLIST), so their copy needs to stay stable for baselines. Restrict edits to sourcing and price cells. No lede rewrite, and keep FKGL 8.5 and 'I' voice as the CL-P1-4 rewrite set them.

**Judge:** Fixes the facts while keeping the Gate 3 test pages stable.

**Guardrails:** Edits limited to sourcing and the price cells, plus removing any statement that is false or unsourced. No restructure of the lede. Keep FKGL <= 8.5, the 'I' voice, title, h1 and slug.

## TR-70 — CL-P1-6 (group:vs) — **Approve with Guardrails**
Pages: vs__adblock-plus, vs__adguard-extension, vs__brave-shields, vs__ghostery-privacy-ad-blocker, vs__pie-adblock, vs__windscribe-robert-adblock

**Proposed:** Replace hashed-pool og:image with a real per-page image at /og/vs-adblock-plus.png | Replace hashed-pool og:image with a real per-page image at /og/vs-adguard-extension.png | Replace hashed-pool og:image with a real per-page image at /og/vs-brave-shields.png | Replace hashed-pool og:image with a real per-page image at /og/vs-ghostery-privacy-ad-blocker.png | Replace hashed-pool og:image with a real per-page image at /og/vs-pie-adblock.png | Replace hashed-pool og:image with a real per-page image at /og/vs-windscribe-robert-adblock.png

**Challenger:** The changelog says unique og:image shipped, but six /vs pages use a hashed pool image. Shared links on Reddit or X show a generic card, lowering click-through on social, where comparison pages are shared most. Real per-page images fulfil the logged change. Modest gain, needs design time.

**Defender** (CL-P1-6; CL-P2 P2-1 (31536000 immutable)): No ranking risk. Guardrail: static assets carry 1-year immutable caching (CL-P2 P2-1), so give the new /og/*.png files versioned names. Otherwise later edits will not refresh at the CDN or on social caches.

**Judge:** Delivers the logged change. Versioned names get around the 1-year immutable cache.

**Guardrails:** New per-page images at versioned paths (e.g. /og/vs-adblock-plus.v1.png), 1200x630, unique per page.

## TR-71 — CL-notes-SOT (group:vs) — **Approve**
Pages: vs, vs__brave-shields, vs__ghostery-privacy-ad-blocker, vs__pie-adblock, vs__windscribe-robert-adblock

**Proposed:** Remove Safari from live-browser lists | Align browser list with canonical facts (Safari = in review)

**Challenger:** Five comparison pages list Safari as live. A comparison page is where users decide; a wrong availability claim leads to a failed install and a refund request (Error Prevention). Restores the canonical fact. Strong.

**Defender** (CL-notes-SOT notes.md section 1): No objection. This restores CL-notes-SOT on comparison pages.

**Judge:** Restores the canonical Safari status on the pages where people choose.

## TR-72 — CRM-event-demo_step_completed (group:vs) — **Approve with Guardrails**
Pages: vs, vs__adblock-plus, vs__adguard-extension, vs__brave-shields, vs__ghostery-privacy-ad-blocker, vs__pie-adblock, vs__total-adblock, vs__ublock-origin-lite, vs__windscribe-robert-adblock

**Proposed:** Event name and payload keys unchanged; step values become 1-5 after the AI-slop step is deleted.

**Challenger:** This is the tracking consequence of TR-68: event name and keys stay, only step values renumber 1-5. Keeping a step for a feature that does not exist to protect dashboards would keep a false claim live. Annotate the dashboard on the ship date. Low risk, strong reason.

**Defender** (CRM-event-demo_step_completed (index.html:429, vs/*.html)): Renumbering silently breaks continuity. Today's step 5 becomes step 4, so any report of step-4 completion compares two different screens. Narrow: keep the original step_index values (1,2,3,5,6) or add a demo_version param. Do not reuse index 4.

**Judge:** Removing the false step must not quietly merge two different screens in reports.

**Guardrails:** Keep the original step_index values (1,2,3,5,6); never reuse 4. Add demo_version='5step-2026-12' to the payload. Annotate the dashboards on ship day.

## TR-73 — CRM-event-retargeting_audience_hit (group:vs) — **Approve with Guardrails**
Pages: vs__adblock-plus, vs__adguard-extension, vs__brave-shields, vs__ghostery-privacy-ad-blocker, vs__pie-adblock, vs__total-adblock, vs__windscribe-robert-adblock

**Proposed:** Stop firing on /vs/* (or disclose it) | Stop firing on /vs/*

**Challenger:** nav.js:492-497 tags /vs/ readers as 'Competitor_VS_Readers' and fires retargeting_audience_hit, while those pages promise no browsing history is logged. No ad pixels remain (CL-P0-1), so the event likely feeds nothing; stopping it costs little. If kept, disclosure is the minimum. Strong trust case on the highest-scrutiny pages.

**Defender** (CRM-event-retargeting_audience_hit nav.js:496; CRM-analytics-endpoint; OPERATOR_CHECKLIST.md Gate 3): The event is first-party (sendBeacon to /api/analytics/event); ad pixels went in CL-P0-1. It records a segment and page path, not browsing history. Competitor_VS_Readers is the cohort for measuring /vs conversion in the Gate 3 pixel-free tests. Narrow: rename it neutrally and disclose it on /privacy; do not drop it.

**Judge:** Verified at nav.js:484-497 that it is a first-party segment event, not ad retargeting. The name 'retargeting' is still misleading on a privacy product, so a rename plus disclosure fixes it without losing the cohort.

**Guardrails:** Rename the event to a neutral name (e.g. audience_segment_seen); keep the audience_segment and page_path payload and the segment values. Disclose it on /privacy. Update CRM queries in the same release.

## TR-74 — CRM-install-param (group:vs) — **Approve with Guardrails**
Pages: vs__adblock-plus, vs__adguard-extension, vs__brave-shields, vs__ghostery-privacy-ad-blocker, vs__pie-adblock, vs__total-adblock, vs__ublock-origin-lite, vs__windscribe-robert-adblock

**Proposed:** New primary hero install button linking to /download?install=1 (replaces the current hero primary). | New hero install button linking to /download?install=1.

**Challenger:** /vs readers are at decision stage; a hero install button to /download?install=1 is the shortest path to action (Goal-Gradient Effect, Fitts's Law). Uses the registered param. Weakness: it replaces the current hero primary; check that CTA's click data first so a working button is not swapped blindly.

**Defender** (CRM-install-param; CRM-checkout-plan-param): Rebuttal: the /vs hero primary already links to /download?install=1 ('Install Extension', e.g. vs/adblock-plus.html:172), so this is mostly a relabel. Guardrail: do not remove any hero /order?plan= link (it feeds select_item and begin_checkout). Ship after TR-12 to avoid zero-click install inflation.

**Judge:** A small gain that keeps the checkout entry points.

**Guardrails:** Verified that the hero primary is already /download?install=1 (e.g. vs/adblock-plus.html:172), so this is a label change only. Do not remove any hero /order?plan= link. Ship with or after TR-12.

## TR-75 — SEO:meta description (group:vs) — **Approve**
Pages: vs__adblock-plus, vs__pie-adblock, vs__windscribe-robert-adblock

**Proposed:** Meta description mentions "RAM" with no RAM data on page; change to drop RAM until harness data exists | Meta description: replace "Honey-founder background" with "how it makes money" | Remove em-dash from meta description (wording otherwise unchanged)

**Challenger:** Adblock Plus meta promises RAM comparison with no RAM data on page (Information Scent). Pie meta's 'Honey-founder background' is unsourced personal framing in a SERP snippet, a defamation-adjacent risk; 'how it makes money' is factual. Windscribe edit is just an em-dash. First two are strong; the third is trivial.

**Defender** (SEO-vs__adblock-plus; SEO-vs__pie-adblock; SEO-vs__windscribe-robert-adblock): Largely harmless. Adblock Plus: dropping 'RAM' is accurate. Pie: factual and lower risk. Windscribe: one em-dash. Each page keeps its 'vs' keyword, and no title or h1 changes.

**Judge:** Removes an unsupported RAM promise and unsourced personal framing. The em-dash fix is trivial. Keywords are kept.

## TR-76 — SEO:title (group:vs) — **Approve with Guardrails**
Pages: vs__total-adblock, vs__ublock-origin-lite

**Proposed:** H1 "Pricing & Speed" -> "Renewal Price and How to Cancel"; title drop "[Just Updated]" | Drop "Honest MV3 Test [Just Updated]" from title unless the test is published

**Challenger:** /vs/total-adblock h1 says 'Pricing & Speed' but the page has no speed data; 'Renewal Price and How to Cancel' matches what it has and what switchers search for. '[Just Updated]' is permanent bracket bait. uBO Lite title promises an 'Honest MV3 Test' that is not published, a false promise in the SERP. Credibility gain clear; measure CTR before and after.

**Defender** (SEO-vs__total-adblock; SEO-vs__ublock-origin-lite; OPERATOR_CHECKLIST.md Gate 3): These are the top BOFU pages with no CTR baseline, and changing title and h1 together makes the result unreadable. Do the h1 now, keeping the 'Sweepr DeepBlock vs Total Adblock:' prefix. Change the title only after 14 days of CTR data. uBO Lite: keep an honesty hook, e.g. 'Honest MV3 Comparison', which the meta already uses.

**Judge:** 'Pricing & Speed' with no speed data and a 'Test' that does not exist are false promises. Fixing them beats protecting an unmeasured CTR, and staggering the commits keeps the effects readable.

**Guardrails:** Change the h1s now, keeping the prefix 'Sweepr DeepBlock vs Total Adblock:'. Titles: remove '[Just Updated]' from both and change 'Honest MV3 Test' to 'Honest MV3 Comparison' (no test is published on the page, verified). Keep 'Sweepr DeepBlock vs Total Adblock' / 'vs uBlock Origin Lite', the slugs and canonicals. Ship titles in a separate commit at least 7 days after the h1s and before ~24 Dec. If GSC shows impressions, first capture a 14-day CTR baseline.

## TR-77 — CL-P1-3 (home) — **Approve with Guardrails**
Pages: home

**Proposed:** 6-step homepage demo becomes 5 steps (delete step 4, website/index.html:340 and :403).

**Challenger:** Homepage step 4 (index.html:403) shows 'AI Search Slop Cleansed: low-quality AI spam domains are filtered out of Google search results'. v1.4.1 has no content script that does this (BRIEF, background.js:290-300). The homepage is the most-read false claim on the site. Deleting one step is the smallest possible fix. Strong.

**Defender** (CL-P1-3; SEO-home): Concede. A false feature on the homepage outweighs demo continuity. Pair it with TR-78's guardrail: keep step indices stable or add demo_version. The SEO-home title and h1 are unaffected.

**Judge:** The most-read false claim on the site goes.

**Guardrails:** Delete step 4 (index.html:340, :403) now. Keep step indices per TR-72/TR-78. SEO-home title and h1 unchanged.

## TR-78 — CRM-event-demo_step_completed (home) — **Approve with Guardrails**
Pages: home

**Proposed:** Swap demo images per step; keep the event name and step_index/step_title params, but step_title strings will change

**Challenger:** Demo images per step must match the step text, or users see the wrong screenshot (Aesthetic-Usability Effect). Event name and step_index stay; step_title strings change, so note the date in reports. Necessary follow-on from TR-77. Low risk.

**Defender** (CRM-event-demo_step_completed index.html:429): Low risk if step_title changes are versioned. Add a demo_version param (or keep the step_index gaps) so funnel reports from index.html:429 do not merge old and new steps.

**Judge:** Necessary follow-on to TR-77, versioned so reports stay clean.

**Guardrails:** Keep the event name, step_index gaps (no reuse of 4) and add demo_version; annotate the step_title change date.

## TR-79 — CRM-ga4-firstparty (home) — **Approve with Guardrails**
Pages: home

**Proposed:** Reword 'Zero browsing data collected' and document GA4 proxy, or remove GA4 from the homepage

**Challenger:** index.html:281 says 'Zero browsing data collected' while the page loads GA4 via a first-party proxy. 'Zero' is an absolute claim a single network tab disproves. Rewording to 'The extension collects no browsing data' keeps the claim true; BOT_UA_RE gating and the transport stay. Strong credibility gain, no tracking cost if reworded rather than removed.

**Defender** (CRM-ga4-firstparty (P0-5); CRM-event-begin_checkout; CRM-event-purchase): Approve rewording ('The extension collects no browsing data'). Reject removing GA4 from the homepage: it is the main brand landing page, and without a landing pageview begin_checkout (order.html:1537) and purchase (order.html:1410) lose source attribution. Keep the P0-5 !BOT_UA_RE gate.

**Judge:** An absolute 'zero' claim that one look at the network tab disproves gets fixed, and attribution stays.

**Guardrails:** Reword index.html:281 to 'The extension collects no browsing data' and link the /privacy note about site analytics. Do not remove GA4 from the homepage; keep the P0-5 !BOT_UA_RE gate. Title and h1 unchanged.

## TR-80 — CRM-install-param (home) — **Reject**
Pages: home

**Proposed:** On iOS replace the /download?platform=ios hero href with an 'Email me the link' action

**Challenger:** Safari is not live, so iOS visitors who tap the hero reach a dead end. 'Email me the link' turns a lost visit into a desktop install later (Zeigarnik Effect). Weakness: it needs a new email capture flow and consent, and removes one tracked entry path for iOS. Moderate gain, moderate cost.

**Defender** (CRM-install-param; CRM-forms; CL-notes-SOT (Safari = review)): /download?platform=ios is a tracked entry path that Cloudflare bypasses (OPERATOR_CHECKLIST Gate 0: platform=). 'Email me' adds a new CRM-forms flow with consent and DLQ, and Safari could clear App Store review any day, which would make the original link correct again. Narrow: keep the href and let /download show the Safari review status. No email capture.

**Judge:** Keep /download?platform=ios. Safari could clear review any day, and email capture adds a consent and DLQ flow. Instead, /download should show the Safari review status on iOS, which needs no registry change.

## TR-81 — SEO:title (home) — **Approve with Guardrails**
Pages: home

**Proposed:** Keep h1 and title unchanged; only subhead and body copy change. Logged because the subhead is the canonical SVO sentence from notes.md

**Challenger:** h1 and title stay. Only the subhead changes, adding real numbers (36,019 rules, 160 CMPs) to the canonical SVO sentence. Specific numbers pass the Swap Test where generic claims fail. Weakness: notes.md defines the SVO sentence as canonical; any wording change should update notes.md in the same commit so it stays the single source of truth.

**Defender** (CL-notes-SOT notes.md section 1 (Unified SVO Sentence); SEO-home): notes.md section 1 marks the SVO sentence 'Never Drift'. It is reused in the fact sheet and in JSON-LD descriptions. Adding numbers to it forks the canonical string. Narrow: keep the SVO subhead verbatim and put 36,019 rules and 160 CMPs in a separate following sentence. The h1 and title are rightly left alone.

**Judge:** The numbers add proof without forking the 'Never Drift' string.

**Guardrails:** Keep the notes.md SVO sentence verbatim as the subhead. Add '36,019 rules' and '160 cookie-banner frameworks' in a separate following sentence. h1 and title unchanged.

## TR-82 — CRM-ga4-firstparty (ios-app) — **Approve with Guardrails**
Pages: ios-app

**Proposed:** Remove the direct googletagmanager gtag on /ios-app and use the first-party nav.js path

**Challenger:** Strong. ios-app.html:329-335 loads gtag straight from www.googletagmanager.com, the only third-party host on the whole site (render-digest), with no consent, on a page selling privacy. Routing through nav.js restores the registry's own rule (first-party /metrics, gated by !BOT_UA_RE) rather than breaking it, so measurement continuity is kept. Credibility: a privacy brand caught calling Google directly is a Cognitive Bias trigger for sceptical buyers. Risk of not changing: page stays the one outlier any blocker-savvy visitor or reviewer will spot.

**Defender** (CRM-ga4-firstparty (nav.js:50-60, rule: gated behind !BOT_UA_RE); CL-P0-5 notes.md section 2 / handover.md section 5): Narrow, don't block. Moving /ios-app onto nav.js keeps G-01MNBQSL9K, but the swap must carry the !BOT_UA_RE gate and /metrics transport_url exactly, or bot hits re-inflate GA4 (the P0-5 fix removed a 12x-32x inflation bug). Challenger is right that the direct googletagmanager load is the outlier. Guardrail: annotate GA4 on deploy day, because /ios-app sessions move from the gtag client to the nav.js client and the series will step.

**Judge:** Verified: ios-app.html:329-335 loads gtag straight from googletagmanager.com, the only page that bypasses the registry's own first-party rule, so the change restores CRM-ga4-firstparty rather than breaking it.

**Guardrails:** Keep measurement ID G-01MNBQSL9K, the /metrics transport_url and the !BOT_UA_RE gate exactly as nav.js:50-60 uses them; delete ios-app.html:329-335 and load nav.js instead. Add a dated GA4 annotation on deploy day. Verify: render/ios-app thirdPartyHosts no longer lists www.googletagmanager.com and a bot-UA curl of /ios-app sends no /metrics hit. Not a gated route; ship now.

## TR-83 — CRM-forms (login) — **Approve with Guardrails**
Pages: login

**Proposed:** Add autocomplete attributes; change 'have a code' behaviour; generic no-account response

**Challenger:** Moderate. login.html:162/178 lack autocomplete=email and one-time-code (Postel's Law); iOS/Android cannot auto-fill the OTP, adding friction at the most frequent retention touchpoint. 'Already have a code' (553-561) actually requests a new code, breaking the Mental Model and invalidating the code the user is holding. The generic no-account reply closes an account-enumeration leak (server.js:6491-6498). Field names (email, code) stay unchanged, so the CRM-forms contract is intact; only attributes and behaviour change.

**Defender** (CRM-forms (portal login OTP: email, code; login.html, server.js:7725); CL-P1-4 notes.md section 2 (CRM 259)): Mostly harmless. Autocomplete attributes leave the field names email and code that /api/login and the CRM read unchanged. Risk sits in the behaviour change: if 'have a code' stops calling the send-code path, users whose first email bounced get no code. The generic no-account reply removes the 'no account, start trial' nudge that leads people into the funnel. Approve the attributes; ship the other two only with a test of the OTP flow.

**Judge:** Verified: the 'have a code' button requests a fresh OTP and the 404 'No account found' leaks account existence; both are real defects, and field names stay so CRM-forms is intact.

**Guardrails:** Ship autocomplete="email" and autocomplete="one-time-code" now, keeping field names email and code. 'Already have a code' must show the code field without calling requestOtpForSignedUpEmail (login.html:553-561), with a visible 'Send me a new code' link kept for bounced mail. The generic reply (server.js:6491-6498) must return the same status and text for known and unknown emails and add 'No account? Start a free trial' as a link. Verify by a manual OTP run for an existing and a non-existent email before deploy.

## TR-84 — CL-notes-SOT (order) — **Approve with Guardrails**
Pages: order

**Proposed:** Ticker must show 36,019 not 38,231+

**Challenger:** Strong and low-risk. The /order ticker (nav.js:155 via data-live-proof-ticker) shows '38,231+' rules while every other page and the canonical facts say 36,019. A contradicting number on the checkout page, where users weigh trust most, is a Cognitive Bias/credibility hit and invites the question 'which figure is real?'. Fix is a static canonical string; no analytics, param or price is touched. Not changing it keeps a false number on the highest-intent page.

**Defender** (CL-notes-SOT notes.md section 1 (36,019 static DNR rules); CRM-event-paywall_ab_impression nav.js:135): Plainly harmless to SEO and CRM; I do not oppose it. 36,019 is the canonical figure and '38,231+' contradicts it. The only condition: change the data-live-proof-ticker source in nav.js:155 once, not the /order markup, so every page that uses the ticker stays in step. Changing the source also leaves paywall_ab_impression, which shares nav.js, alone.

**Judge:** A contradictory rule count on the checkout page is a false claim; the canonical 36,019 wins with no SEO or CRM cost.

**Guardrails:** Change the source string behind data-live-proof-ticker (nav.js:155) once, to '36,019', not the /order markup. Leave paywall_ab_impression and other nav.js code untouched. Verify: grep the built site for '38,231' returns 0 hits.

## TR-85 — CRM-ab-paywall (order) — **Approve with Guardrails**
Pages: order

**Proposed:** Replace data-ab-paywall-headline/subheadline copy with AT1/AT2 for all variants

**Challenger:** Moderate, with a caveat. The bandit's headline/subheadline slots currently serve copy flagged in order AT1/AT2 (hype, unbacked claims). Replacing every variant's copy removes AI tells and contradictions at Fogg's 'ability' moment. But this resets the experiment: honest framing is to rewrite variants inside the bandit (new arms) rather than overwrite all at once, so learning is preserved. The case is for cleaner variant copy, not for disabling the A/B.

**Defender** (CRM-ab-paywall (server.js /api/ab/paywall, nav.js); CRM-event-paywall_ab_impression nav.js:135): Against overwriting all variants. The bandit (/api/ab/paywall) has accumulated reward for each arm; replacing headline/subheadline copy in place keeps the arm IDs but silently changes what they mean, so paywall_ab_impression and conversion history attribute old wins to new copy. Challenger concedes this. Narrower version: add AT1/AT2 copy as new arms, retire the old arms explicitly, and leave the impression event unchanged.

**Judge:** Replacing copy inside existing arm IDs would credit old wins to new copy; new arms fix the copy and keep the experiment history readable.

**Guardrails:** Do not overwrite existing arms. Add the AT1/AT2 copy as new arms in /api/ab/paywall with new arm IDs, retire the flagged arms explicitly (weight 0, logged with date), and keep event name paywall_ab_impression and its params unchanged. Any retired arm that makes a false claim (features not in v1.4.1, wrong price) must be retired at once, not left to the bandit. Verify: arm list shows old IDs retired and new IDs live.

## TR-86 — CRM-checkout-plan-param (order) — **Approve with Guardrails**
Pages: order

**Proposed:** order.html:1528-1530: apply the £1.99 intro by default when /order?plan=monthly is opened by a first-time buyer; delete the plan-switch modal.

**Challenger:** Strongest case in the order batch. Pricing.html:271-278 promises '£1.99 first month' yet /order?plan=monthly charges £4.99 unless an exit-intent modal fires (order.html:1050, 1528-1530). That is a broken promise at payment: Error Prevention, Mental Model, and a refund/chargeback and consumer-law (misleading price) risk. Applying the intro by default keeps ?plan=monthly unchanged as a URL; only the charged amount matches what was advertised. Deleting the modal removes a dark pattern (Peak-End Rule).

**Defender** (CRM-checkout-plan-param (rule: ?plan= drives preselection and begin_checkout attribution); CRM-event-begin_checkout order.html:1537; CRM-stripe-coupon): Accept the price-integrity aim; oppose deleting the modal now. ?plan=monthly preselection and begin_checkout at order.html:1537 are untouched, but begin_checkout value drops £4.99 to £1.99 overnight, so funnel revenue breaks without an annotation. Removing the modal also deletes the only path that fires order_plan_switched via modal (order.html:1246). Narrower: send applyDiscount=true by default for plan=monthly; keep the modal code dark-launched for one cycle; annotate GA4/CRM.

**Judge:** Verified: order.html:1048-1050 and 1528-1530 charge £4.99 on plan=monthly unless the exit modal fires, so the advertised '£1.99 first month' is false at payment; the price must match the promise.

**Guardrails:** Ship as one release with TR-92/TR-93/TR-95: /order?plan=monthly sends applyDiscount=true by default for first-time buyers (server eligibility at server.js:4937-4942 unchanged). Keep the ?plan= values, preselection logic and begin_checkout (order.html:1537) name and params. Keep the modal code behind a disabled flag for one billing cycle, then delete. Requires the TR-92 coupon fallback fix first. Add a dated GA4/CRM annotation for the begin_checkout value step (4.99 to 1.99). Verify: a fresh-email /order?plan=monthly checkout in test mode charges the intro price in GBP, USD, EUR and CAD.

## TR-87 — CRM-event-add_payment_info (order) — **Approve with Guardrails**
Pages: order

**Proposed:** Fire on Pay click instead of email blur

**Challenger:** Weak-to-moderate. add_payment_info firing on email blur (order.html:2187) records 'payment info' before any card is entered, inflating the funnel step and hiding real drop-off between email and Pay. Firing on Pay click aligns with GA4's definition and gives honest Visibility of System Status in reports. It is a measurement-accuracy fix, not a user-facing one; the conversion benefit is indirect (better diagnosis). Needs an annotation in GA4 for the break in series.

**Defender** (CRM-event-add_payment_info order.html:2187; CRM-event-begin_checkout order.html:1537; CRM-event-purchase order.html:1410): Against a straight move. add_payment_info on email blur (order.html:2187) is the only step between begin_checkout (:1537) and purchase (:1410) that records partial intent; moving it to Pay click makes it nearly the same as order_payment_error + purchase, so the email-to-Pay drop-off the Challenger wants to see disappears. Narrower: keep the event name, fire on the first card-field change from Stripe Elements, and add a new email_entered event so history stays comparable.

**Judge:** The current timing reports payment info before any card is entered; moving it to card entry is accurate without losing the email-stage signal.

**Guardrails:** Keep the event name add_payment_info but fire it on the first Stripe Elements card-field change, not email blur (order.html:2187). Add a new email_entered event on email blur so the email-step drop-off stays visible. Annotate GA4 on deploy day. Verify in GA4 DebugView: email blur fires email_entered only; card entry fires add_payment_info once.

## TR-88 — CRM-event-order_plan_switched (order) — **Approve with Guardrails**
Pages: order

**Proposed:** Plan switching via modal removed; event still fires from tabs

**Challenger:** Weak as a standalone item; it is a consequence of TR-86. The event name and tab-based firing stay; only modal-driven switches disappear, so volume drops because a dark-pattern path is gone. The honest gain is cleaner data: switches will reflect user choice on tabs, not modal nudges. If TR-86 is approved this should follow; on its own it carries no UX benefit.

**Defender** (CRM-event-order_plan_switched order.html:1246; CRM-checkout-plan-param): Dependent on TR-86. If the modal goes, order_plan_switched volume drops for a structural reason that dashboards will read as fewer users changing plans. No objection to the event surviving on tabs; require a GA4/CRM annotation and a 'source' parameter (tab vs modal) added before the cut, so the before/after is readable. If TR-86 is rejected, this item is moot.

**Judge:** The volume drop is structural, not lost demand; a source param and annotation keep the series readable.

**Guardrails:** Only ships if TR-86 ships. Before the modal is disabled, add a source param ('tab' or 'modal') to order_plan_switched (order.html:1246); keep the event name. Annotate GA4/CRM on the same day as TR-86.

## TR-89 — CRM-event-retargeting_audience_hit (order) — **Approve with Guardrails**
Pages: order

**Proposed:** Stop firing on /order

**Challenger:** Strong on credibility. nav.js:490-499 fires retargeting_audience_hit 'Order_Page_Abandoners' on every /order load. A privacy product building retargeting segments of its own checkout visitors contradicts privacy.html:240 ('Zero Third-Party Advertising Pixels') and the brand promise. If ever discovered (the event name is visible in page source), it is a reputational hit with exactly the audience the site sells to. The site runs no ad pixels, so the segment has little practical use to lose.

**Defender** (CRM-event-retargeting_audience_hit nav.js:496; CL-P0-1 notes.md section 2 (CRM 258); handover.md rule 8): Little CRM case to defend. retargeting_audience_hit (nav.js:496, segment 'Order_Page_Abandoners' at :491) has no consumer: P0-1 removed fbq/rdt/uetq/oaiq, and the handover bans cross-site retargeting pixels, so nothing uses the segment. The one loss: it is the only per-session /order abandon marker. Narrower: drop the segment, but confirm no CRM win-back job reads it first, and keep begin_checkout without purchase as the abandon signal.

**Judge:** Verified: nav.js tags every /order visitor 'Order_Page_Abandoners' while the privacy page promises no advertising pixels, and P0-1 left the segment with no consumer.

**Guardrails:** Before removal, check the CRM and any scheduled job for reads of audience_segment 'Order_Page_Abandoners' and record the result. Then delete the /order and /checkout branch in nav.js:483-499. Keep begin_checkout without purchase as the abandon signal. Verify: loading /order fires no retargeting_audience_hit in DebugView.

## TR-90 — CRM-forms (order) — **Approve with Guardrails**
Pages: order

**Proposed:** Remove the two consent checkboxes; replace with consent sentence; stop /api/lead on blur

**Challenger:** Strong, legal as well as UX. order.html:711/718 pre-tick consent boxes and auto-tick them on wallet click (1970-1971, 2015-2016); UK GDPR/PECR do not accept pre-ticked consent. /api/lead on email blur (2179-2206) sends the email to the CRM before purchase without notice. Replacing with a consent sentence above Pay reduces fields (Hick's Law, Cognitive Load) and removes a trust breach at the payment moment. Stripe Elements and the email field name are unchanged.

**Defender** (CRM-forms (order: email, card via Stripe Elements; server.js:7725 DLQ); CRM-event-add_payment_info order.html:2187): Split this. Removing pre-ticked boxes is legally sound and I do not defend them. But /api/lead on email blur (order.html:2179-2206) is the CRM's only capture of abandoned checkouts; cutting it ends abandoned-cart recovery and the lead row the DLQ backs. Narrower: unticked opt-in checkbox (not just a sentence, which records no consent state), and keep /api/lead behind a visible notice. The email and Stripe Elements field contract must not change.

**Judge:** Pre-ticked consent is not valid consent under UK GDPR/PECR; an unticked box fixes the law and records consent state, while a disclosed lead capture keeps abandoned-cart recovery.

**Guardrails:** Remove the pre-ticked boxes and the auto-tick on wallet click (order.html:711/718, 1970-1971, 2015-2016) now. Replace them with one unticked marketing opt-in checkbox whose state is sent with the order. Keep /api/lead on email blur only with a visible line under the email field saying the address is saved to send a checkout reminder, and do not send marketing unless the box is ticked. Keep the email and Stripe Elements field contract. Verify: page loads and wallet clicks leave the box unticked.

## TR-91 — CRM-ga4-firstparty (order) — **Reject**
Pages: order

**Proposed:** Remove GA4 /metrics script from /order

**Challenger:** Moderate. GA4 loads eagerly on /order (order.html:288-297) with no consent; checkout is where card details and email are entered, and loading Google's script there is the hardest thing to defend for a privacy brand. The first-party beacon (/api/analytics/event) still records begin_checkout/purchase, so funnel attribution survives. Downside: GA4 session stitching on checkout is lost. Honest case: worth it if purchase is still recorded server-side.

**Defender** (CRM-ga4-firstparty (nav.js:50-60, P0-5 gate); OPERATOR_CHECKLIST.md P4-2; CRM-event-purchase order.html:1410): Against removing GA4 from /order. OPERATOR_CHECKLIST P4-2 plans pixel-free Google Ads tests with 'GA4 conversion verification only'; GA4 on /order is that verification. Without it, begin_checkout (:1537) and purchase (:1410) lose GA4 session stitching to the landing page, so the 1337x and thorium attribution paths vanish. Narrower: consent default 'denied' (TR-100) on /order, keep /metrics and !BOT_UA_RE, so Google gets modelled conversions.

**Judge:** Removing GA4 from /order breaks the GA4 conversion check that OPERATOR_CHECKLIST P4-2 relies on (verified at line 99) and the landing-to-purchase join; the privacy fix belongs in the site-wide consent decision in TR-100.

## TR-92 — CRM-stripe-coupon (order) — **Approve with Guardrails**
Pages: order

**Proposed:** Apply intro coupon by default on plan=monthly; remove modal path

**Challenger:** Strong, same evidence as TR-86. STRIPE_COUPON sweepr_intro_gbp_300 exists but is only applied via the modal path, so the advertised £1.99 is conditional on an exit-intent trick. Applying it by default for first-time monthly buyers (server already limits one intro per email) makes checkout match pricing.html:271 and every '£1.99 first month' claim. Avoids chargebacks and consumer-protection exposure. Coupon ID stays unchanged; only the trigger condition changes.

**Defender** (CRM-stripe-coupon (STRIPE_COUPON sweepr_intro_gbp_300, server.js:234/529/4937/5059); CL-notes-SOT notes.md section 1 (£1.99 then £4.99)): Real billing risk. The intro coupon is created per currency (getOrCreateIntroCoupon, server.js:506) and falls back to STRIPE_COUPON sweepr_intro_gbp_300, a fixed £3.00 GBP coupon (server.js:234, 529), when creation fails. If it applies by default, every USD/EUR/CAD monthly checkout hits that fallback on failure; Stripe rejects a GBP coupon on a USD subscription and checkout fails. Guardrail: fix the fallback, keep the one-per-email check at :4937, test all four currencies.

**Judge:** Verified: getOrCreateIntroCoupon falls back to the fixed GBP £3.00 coupon (server.js:529), and non-GBP intro amounts differ (e.g. CAD 500, JPY 590), so defaulting the coupon would break non-GBP checkout on any creation failure. Fix the fallback, then honour the advertised price.

**Guardrails:** Before the default ships, change the catch at server.js:528-530 so a failed coupon creation never returns STRIPE_COUPON 'sweepr_intro_gbp_300' for a non-GBP currency: return the currency's own coupon id via a retry, or fail with a logged error and show the full price with a message. Keep coupon ID naming sweepr_intro_<currency>_<amount>, keep the eligibility check at server.js:4937-4942. Verify in Stripe test mode with coupon creation forced to fail for GBP, USD, EUR, CAD, AUD and JPY (zero-decimal) that no checkout errors and no GBP coupon is attached to a non-GBP subscription.

## TR-93 — CRM-checkout-plan-param (pricing) — **Approve with Guardrails**
Pages: pricing

**Proposed:** Keep ?plan= values; change /order handling so plan=monthly applies the intro coupon

**Challenger:** Strong; it is the pricing-side half of TR-86/92. The ?plan= values are untouched; only /order's handling of plan=monthly changes so the price shown on the pricing card is the price charged. begin_checkout value will drop from £4.99 to £1.99 for these sessions, but that value is currently overstated against what the user was promised. Keeping it means every monthly click from /pricing lands on a different price (Mental Model break).

**Defender** (CRM-checkout-plan-param (~380 links; rule: renaming breaks preselection and begin_checkout attribution); CRM-event-begin_checkout order.html:1537): No objection to keeping ?plan= values; that is the registry rule. The risk is the side effect: every /pricing monthly click changes begin_checkout value from 499 to 199 pence, which breaks week-on-week revenue in GA4 and the CRM sync. Guardrail: ship TR-86/92/93 as one change with one dated annotation, and confirm the ~380 /order?plan= links are untouched.

**Judge:** The plan values stay; only the charge changes to match the pricing card, and an annotation handles the revenue series step.

**Guardrails:** Same release and annotation as TR-86. All ~380 /order?plan= links and their values stay unchanged; verify by a link crawl count before and after. Annotate the begin_checkout value step in GA4 and the CRM sync on deploy day.

## TR-94 — CRM-event-view_item_list (pricing) — **Approve with Guardrails**
Pages: pricing

**Proposed:** No change to event; flagged because cards and plan list change if 6-month is demoted

**Challenger:** Weak; informational only. No change to the event. Demoting the 6-month card (pricing action P2, Choice Overload/Hick's Law: three cards to two plus a link) changes items listed in view_item_list. The UX gain is modest and the 6-month demotion itself is a P2. Only argue for it if the 6-month plan shows low share; no data was given here. Flagged for continuity, not as a strong case.

**Defender** (CRM-event-view_item_list pricing.html:87; CRM-event-select_item nav.js:527; CL-notes-SOT (£19.99/6mo)): No change proposed to the event, so nothing to defend on its own. If the 6-month card is demoted, view_item_list at pricing.html:87 must still list all four items (monthly, six_month, annual, suite_annual) so item-level reports and select_item (nav.js:527) keep matching. Otherwise one item disappears from the list report and looks like a demand drop. With no share data offered, I would defer the demotion.

**Judge:** No event change is proposed; the guard keeps item reports whole if the P2 demotion ever ships.

**Guardrails:** If the 6-month card is demoted later, view_item_list (pricing.html:87) must still list monthly, six_month, annual and suite_annual, and select_item (nav.js:527) must still fire for six_month via the text link. Do not demote until 28 days of select_item share by plan exist.

## TR-95 — CRM-stripe-coupon (pricing) — **Approve with Guardrails**
Pages: pricing

**Proposed:** Apply sweepr_intro_gbp_300 by default for first-time monthly buyers

**Challenger:** Strong, duplicate of TR-92 on the pricing page. The pricing card's promise is only true if sweepr_intro_gbp_300 applies by default. The fix keeps the coupon ID and server-side one-per-email limit; it changes when it applies. Not changing it leaves an advertised price that checkout does not honour, the most damaging credibility failure a subscription site can have.

**Defender** (CRM-stripe-coupon (sweepr_intro_gbp_300, server.js:234, eligibility :4937); CL-P1-4 notes.md section 2 (pricing copy, CRM 259)): Duplicate of TR-92; same guardrail. Additionally, /pricing currently shows £1.99 everywhere with no first-buyer qualifier. Defaulting the coupon makes returning customers (blocked by usedIntroDiscountEmails, server.js:4937) see £4.99 at checkout with no explanation, a new mismatch that hurts trust. Require the 'first month for new customers' qualifier on the card when the coupon defaults.

**Judge:** Defaulting the coupon makes the advertised price true; the qualifier stops a new mismatch for returning customers.

**Guardrails:** Same release as TR-92 and gated on its fallback fix. Add the qualifier 'first month for new customers' next to £1.99 on the pricing card in the same release, and show returning customers a line at checkout explaining the £4.99 price. Verify with a test email already in usedIntroDiscountEmails.

## TR-96 — SEO:title (pricing) — **Approve with Guardrails**
Pages: pricing

**Proposed:** Remove '[Just Updated]' from <title>; keep h1; add schema ListPrice for monthly

**Challenger:** Moderate. '[Just Updated]' in the <title> is a classic AI/SEO-bait tell; it is evergreen and therefore false most of the time, and it truncates the title in SERPs. Removing it improves Information Scent and credibility; h1 stays (and is bandit-owned). Adding ListPrice for monthly makes schema match the real £4.99 after-intro price. Risk: a title change on an indexed page can wobble CTR; small edit, keyword 'Pricing' and '7-Day Trial' kept.

**Defender** (SEO-pricing title; CL-P0-3 notes.md section 2 (gate held to ~24 Dec); handover.md section 6 (money pages not indexed); OPERATOR_CHECKLIST.md P2-4): Against touching the title now. /pricing is one of the money pages handover.md notes were not indexed at audit time; GSC indexation is ~34% with recrawl pending until ~24 Dec. A title change during recrawl gives Google a different document to evaluate and leaves no CTR baseline. '[Just Updated]' is house pattern (OPERATOR_CHECKLIST P2-4 thorium test uses it). ListPrice schema is fine. Narrower: schema now; title after it is indexed with a 14-day baseline.

**Judge:** '[Just Updated]' is a permanent freshness claim that is false most days; /pricing has little CTR to lose during recrawl, so the false claim goes now and the keyword stays.

**Guardrails:** Remove only ' [Just Updated]' from the <title>; keep 'Sweepr DeepBlock Pricing & 7-Day Trial Plans', the h1, slug /pricing and canonical. Add the monthly ListPrice (4.99 GBP) to the Offer schema and validate in the Rich Results Test. Ship now; record GSC impressions and CTR for /pricing from the deploy date for 14 days.

## TR-97 — CRM-analytics-endpoint (privacy) — **Approve with Guardrails**
Pages: privacy

**Proposed:** Stop setting _uip and full dl URL query strings in /api/analytics/event

**Challenger:** Strong. server.js:8379-8390 sets _uip (client IP) and full dl URLs with query strings on /api/analytics/event and forwards to Google, undisclosed in privacy.html. Query strings can carry emails, ?ref codes and keys. Stopping this removes undisclosed personal-data transfer while event names stay, so dashboards keep working. Credibility and legal (UK GDPR transparency) gain is large; measurement loss is only GA4's IP-based geo, which can be approximated.

**Defender** (CRM-analytics-endpoint (nav.js:39-46, server.js); CRM-checkout-plan-param; CRM-referral-ref; CRM-src-param): Partly harmless. Dropping _uip from /api/analytics/event costs GA4 its geo report: Google falls back to the Railway server IP, so every event shows one country. Stripping query strings from dl removes ?plan=, ?ref= and &src=ram_calculator from page_location, which is how checkout and referral attribution are read in GA4. Narrower: truncate IP (anonymise last octet) and whitelist plan/ref/src/utm params, dropping the rest.

**Judge:** Verified: server.js:8389 forwards the raw client IP and full URLs to Google undisclosed; truncation and an allowlist end the leak while keeping geo and ?plan=/?ref=/&src= attribution.

**Guardrails:** Keep event names and the endpoint. Before forwarding, truncate _uip to /24 (IPv4) or /48 (IPv6) at server.js:8389, and filter dl to an allowlist of query params: plan, ref, src, install and utm_*; drop all others. Disclose IP-based location and the GA4 forwarding in privacy.html in the same release. Verify with a request carrying ?email=x@y.z&plan=monthly that only plan reaches the forwarded payload.

## TR-98 — CRM-event-retargeting_audience_hit (privacy) — **Reject**
Pages: privacy

**Proposed:** Rename event to audience_segment_hit

**Challenger:** Moderate. The name retargeting_audience_hit with segments like 'Order_Page_Abandoners' (nav.js:483-499) is visible in page source and contradicts 'zero advertising' (privacy.html:240). Renaming to audience_segment_hit and mapping the old name in GA4 keeps continuity. Honest limit: a rename is cosmetic if the behaviour stays; the stronger fix is TR-89/147/152 (stop the segments). As a minimum step it removes the most quotable contradiction.

**Defender** (CRM-event-retargeting_audience_hit nav.js:496): Against a rename alone. Renaming retargeting_audience_hit splits a series and breaks any GA4 audience or CRM query keyed on the name, and the Challenger concedes the rename is cosmetic. If the segments are stopped (TR-89/147/152), the event is dead and a rename is wasted. Rule: either keep the name and stop the segments, or drop the event; do not rename.

**Judge:** A rename changes nothing about the behaviour and splits the series; the segments are stopped under TR-89, TR-147 and TR-152 instead.

## TR-99 — CRM-ext-telemetry (privacy) — **Approve with Guardrails**
Pages: privacy

**Proposed:** Either disclose device_id/IP forwarding or drop x-sweepr-forwarded-ip

**Challenger:** Strong. Privacy policy says extension telemetry has 'no IPs or personal IDs', but background.js:533-543/652-657/679-690 sends a persistent device_id and the server forwards x-sweepr-forwarded-ip to the CRM. A false privacy policy on an extension is a store-review and regulatory risk, not a copy nit. Either option (disclose, or drop the header) makes policy match payload. Dropping the IP header is the cheaper and more on-brand option.

**Defender** (CRM-ext-telemetry (extension/background.js:679, POST /api/telemetry); CL-v141 notes.md section 5 (CRM 265, store parity)): Accept 'disclose'; oppose 'drop the header' without a replacement. x-sweepr-forwarded-ip is how /api/telemetry de-duplicates and geo-buckets device_ids in the CRM; dropping it with no substitute merges install counts per country. Narrower: disclose now (copy-only, no payload change), and replace the raw IP with a country code server-side before dropping it. Store listing privacy fields must change in the same release.

**Judge:** The policy says 'no IPs or personal IDs' while background.js sends a device_id and the server forwards the IP; the false policy is fixed today and the payload follows.

**Guardrails:** Ship the disclosure now: privacy.html must state that extension telemetry sends a persistent device_id and that the server forwards the IP to the CRM. In the next release replace x-sweepr-forwarded-ip with a server-derived country code, then drop the raw IP. Update the Chrome/Edge/Firefox store privacy fields in the same release as each change. Verify payload with a captured /api/telemetry request.

## TR-100 — CRM-ga4-firstparty (privacy) — **Approve with Guardrails**
Pages: privacy

**Proposed:** Add consent default 'denied' and stop forwarding _uip in the /metrics proxy

**Challenger:** Strong. GA4 loads before consent on every page (privacy.html:55-75, nav.js:50-60 'works even in Brave') and /metrics forwards _uip (server.js:8318-8324). PECR requires consent for analytics cookies; a site selling cookie-banner rejection without its own consent default is an obvious hypocrisy. Consent mode 'denied' keeps the measurement ID and first-party path and still yields modelled conversions. Loss: some GA4 volume; gain: legal compliance and a defensible privacy story.

**Defender** (CRM-ga4-firstparty (nav.js:50-60, P0-5 !BOT_UA_RE rule); CL-P0-1 notes.md section 2; handover.md section 6 (7 clicks / 521 impressions)): Consent default 'denied' is defensible, but it cuts observed GA4 sessions sharply on a site with 7 clicks in the GSC window, where every session matters for reading the thorium/1337x funnel. Dropping _uip in /metrics flattens geo. Narrower: consent 'denied' for ad_storage/ad_user_data (unused since P0-1) and a banner for analytics_storage; IP truncated, not removed; keep !BOT_UA_RE gate intact.

**Judge:** A site that sells cookie-banner rejection must not set analytics cookies before consent; Consent Mode keeps modelled data and the first-party path.

**Guardrails:** Set gtag consent default to denied for ad_storage, ad_user_data and ad_personalization on all pages now. Set analytics_storage to denied until the visitor accepts a plain consent banner (UK users at minimum). Keep G-01MNBQSL9K, /metrics transport and !BOT_UA_RE. Truncate _uip at server.js:8319 as in TR-97. Record 14 days of GA4 sessions before and after with a dated annotation. Verify: a fresh session with no consent sets no _ga cookie.

## TR-101 — SEO:meta description (privacy) — **Approve with Guardrails**
Pages: privacy

**Proposed:** Rewrite meta description to drop 'full GDPR ... CCPA compliance' and 'zero browsing logs uploaded'

**Challenger:** Strong. Meta description claims 'zero browsing logs uploaded' and 'full GDPR, UK DPA 2018 and CCPA compliance'; code shows IP forwarding and pre-consent GA4 (TR-97/100). That snippet appears in Google results, so the false claim is public. Unbacked compliance claims in search snippets are a regulatory and credibility liability. Privacy is not a ranking page; a meta rewrite carries minimal traffic risk. Rewrite should state what is true (on-device filtering).

**Defender** (SEO-privacy meta description; CL-P0-4 notes.md section 2 (sole-trader entity sync)): Little to defend. /privacy is not a ranking page and the meta description is not in the protected winner set; rewriting it leaves slug, title, h1 and WebPage schema intact. Condition: keep 'Benjamin Cook' and 'Sweepr DeepBlock' in it (the P0-4 entity sync), and make the new wording match whatever TR-97/99/100 actually ship, or it becomes a new false claim.

**Judge:** The snippet makes compliance claims the code contradicts; the false parts come out now and the new text must match the shipped fixes.

**Guardrails:** Rewrite only after TR-97/99/100 ship, and describe only what ships (e.g. filtering runs on your device; this site uses Google Analytics through my own server after you agree). Keep 'Benjamin Cook' and 'Sweepr DeepBlock'. Drop 'full GDPR ... CCPA compliance' and 'zero browsing logs uploaded' now, even if the full rewrite waits. Slug, title, h1, canonical and schema unchanged.

## TR-102 — CL-P1-4 (reddit) — **Approve with Guardrails**
Pages: reddit

**Proposed:** Rewrite the reddit body copy (165-200)

**Challenger:** Moderate. /reddit is held from the sitemap (CL-P1-5) so a rewrite now carries no ranking risk. The body's self-labels ('zero marketing spin', 'Honest Q&A') are filler that Reddit readers distrust (Cognitive Bias); AT5 is the important one: the privacy answer omits GA4 and funnel telemetry, which a Reddit thread would surface fast. Linking lessons to real threads adds proof. The CL-P1-4 rewrite is not undone in voice, only corrected.

**Defender** (CL-P1-4 notes.md section 2 (CRM 259); CL-P0-3 gate notes.md section 2; CL-P0-1 (no cross-site UTMs)): Low SEO risk: /reddit is held. The CL-P1-4 voice (FKGL <= 8.5, 0 em-dashes, 'I' voice) is the rule here. Rewrites must hold that, not reintroduce longer copy. Linking 'real threads' must not add outbound UTMs (P0-1 removed cross-site UTMs). Most important: do not add /reddit to sitemap.xml or IndexNow as part of this edit; it stays held until ~24 Dec and 85% indexation.

**Judge:** /reddit is held, so a rewrite costs nothing, and the current privacy answer omits analytics a Reddit reader will find.

**Guardrails:** Keep the CL-P1-4 voice: FKGL <= 8.5, 0 em-dashes, first person. The privacy answer (AT5) must mention GA4 through /metrics and funnel telemetry. Links to Reddit threads carry no UTM params. Do not add /reddit to sitemap.xml or IndexNow before the Prune-Before-Launch Gate clears (~24 Dec, >=85% indexation). Verify with computeFkglFromHtml and countEmDashes.

## TR-103 — CL-P1-5 (reddit) — **Approve with Guardrails**
Pages: reddit

**Proposed:** Change the title and h1 of the held page /reddit

**Challenger:** Moderate. Held page, not indexed, so title/h1 change now is the cheapest time to do it. 'Honest Q&A for Reddit & Power Users' is a self-label (AT2); 'Sweepr DeepBlock questions from Reddit, answered by the developer' front-loads the brand and the author (Front-Load Information) and passes the swap test. Weak spot: no search data exists for this page, so the SEO benefit is unproven; the gain is credibility.

**Defender** (CL-P1-5 notes.md section 2 (CRM 259); CL-P0-3 Prune-Before-Launch Gate held to ~2026-12-24): Harmless now precisely because /reddit is held (CL-P1-5) and unindexed; no ranking to lose. Condition: the change must not trigger submission. No sitemap.xml or IndexNow ping until Gate 0 clears (~24 Dec, >=85%). Keep the slug /reddit and the canonical. The proposed title is fine.

**Judge:** Held and unindexed, so the cheapest time to fix a self-label is now.

**Guardrails:** Keep slug /reddit and its canonical. Change title and h1 to the proposed developer-answers wording and drop '[Just Updated]'. No sitemap.xml or IndexNow submission until the gate clears (~24 Dec).

## TR-104 — CL-P1-4 (refund) — **Approve with Guardrails**
Pages: refund

**Proposed:** Edit refund body copy (AT1-AT8) that was rewritten in CRM changelog 259

**Challenger:** Moderate. Refund page repeats the 14-day promise four times (Eliminate Redundancy) and has filler ('I stand behind Sweepr DeepBlock', AT1) and vague phrasing ('1-Day Handling', AT3). AT2-AT8 keep every price fact and the 14-day term unchanged; they cut words and make the refund timeline concrete ('Refund sent in 1 working day'). It refines the CL-P1-4 voice rather than undoing it. Benefit is readability at a friction point, not conversion.

**Defender** (CL-P1-4 notes.md section 2 (refund, CRM 259); CL-notes-SOT (14-day refund, /login cancel); SEO-refund): Narrow. /refund copy was rewritten in CRM 259 to FKGL <= 8.5 and is indexed in sitemap.xml (98). Edits must keep the exact facts 14-day refund and 1-click /login cancel, which are referenced in the support meta and pricing. 'Refund sent in 1 working day' is a new operational promise; do not publish it unless Stripe refund handling actually meets it. Otherwise the edits are harmless.

**Judge:** Cutting repetition and filler is fine; a new operational promise must be backed before it is published.

**Guardrails:** Keep the facts '14-day refund' and '1-click cancel at /login' word for word. Do not publish 'Refund sent in 1 working day' unless 30 days of Stripe refund records show it is met; otherwise write 'I process refunds within 2 working days; your bank may take 5-10 days' only if true, or omit the timeline. Keep FKGL <= 8.5 and 0 em-dashes.

## TR-105 — SEO:title (refund) — **Approve**
Pages: refund

**Proposed:** Optional h1 change 'Cancel Policy' to 'Cancellation Policy' to match title

**Challenger:** Weak; consistency only, as the auditor says. Title says 'Cancellation Policy', h1 says 'Cancel Policy'. Matching them is a small Jakob's Law/Information Scent improvement and reads less clipped. No meaningful conversion or credibility gain; reasonable to defer.

**Defender** (SEO-refund h1/title): Harmless. 'Cancel Policy' to 'Cancellation Policy' keeps '14-Day Refund' at the front, matches the title, and touches no schema, slug or canonical. /refund is not a winner. No objection.

**Judge:** 'Cancellation Policy' matches the existing title and touches no slug, canonical or schema on a non-winner.

## TR-106 — CL-P1-5 (releases) — **Approve with Guardrails**
Pages: releases

**Proposed:** Change the title and add dates and schema dateModified on held /releases

**Challenger:** Moderate-strong. /releases is held (not indexed), so changes are free now. Undated release cards cannot prove a living product; adding <time> dates and dateModified is the core proof-of-work the page exists for (Visibility of System Status). '[Just Updated]' in the title (AT1) is a fake-freshness tell. Dates must come from store dashboards, not invented. Also removes adult-network names (AT5) from a public changelog, a brand-safety gain.

**Defender** (CL-P1-5 notes.md section 2; CL-v141 notes.md section 5 (CRM 265); OPERATOR_CHECKLIST.md (post-Gate 0 /releases PR)): Mostly harmless while held. Two conditions: dates in <time> and dateModified must come from the real CRM 265 / store dates, not today's build date, or the page repeats the fake-freshness problem. And it stays out of sitemap.xml and IndexNow until Gate 0. OPERATOR_CHECKLIST also plans a /releases PR announcement after Gate 0, so the title should be settled before then, not changed again after.

**Judge:** Dated releases are the page's proof; fake freshness and invented dates would defeat it.

**Guardrails:** Remove '[Just Updated]' from the title; keep slug /releases and canonical. Every <time> and dateModified must come from the real CRM 265 / store release dates, never the build date. Remove adult-network names from release notes. Stays out of sitemap.xml and IndexNow until the gate clears (~24 Dec); settle the title before the planned post-gate announcement.

## TR-107 — CL-2026-12-04 (setup__brave-macos-apple-silicon) — **Approve with Guardrails**
Pages: setup__brave-macos-apple-silicon

**Proposed:** Change the static "Last verified" card body on this page to a Brave on Mac-specific line and move the card below the install steps.

**Challenger:** Moderate. The 'Last verified' card (this session) pushes the H1 to y=393px on mobile and its text is identical across 39 pages, so it fails the swap test and delays Information Scent on a ranking winner. A Brave-on-Mac line makes the freshness claim specific and checkable; moving it below the steps puts the task first (Front-Load Information). Title, h1, slug untouched. Caution: the card was a deliberate freshness signal; keep it, just relocate and specify it.

**Defender** (CL-notes-winners notes.md section 3 (brave-macos: 1 click, Indexed); CL-2026-12-04 (static card, 39 pages, commits fe5e70d/9cff722)): Against moving the card. /setup/brave-macos-apple-silicon is a protected winner: 1 click, Indexed, 'keep slug/<title>/<h1>/core copy intact'. The card was shipped across 39 pages in CL-2026-12-04 only today; moving it changes DOM order above the fold on a winner days into recrawl. Narrower: change only the card text to a Brave-on-Mac line; keep its position until a 14-day post-recrawl CTR baseline exists.

**Judge:** Boilerplate repeated on 39 pages fails the swap test, so the text is fixed now; moving it on a 1-click winner waits for a baseline.

**Guardrails:** Replace the card text with a Brave-on-Mac line now (Brave version tested, macOS on Apple Silicon, extension v1.4.1, date of the real test). Do not move the card: keep its DOM position until the Prune-Before-Launch Gate (~24 Dec) has passed and a 14-day GSC CTR baseline exists (earliest ~7 Jan). Keep slug, <title>, h1 and canonical.

## TR-108 — CL-notes-SOT (setup__brave-macos-apple-silicon) — **Approve with Guardrails**
Pages: setup__brave-macos-apple-silicon

**Proposed:** Align version string with canonical v1.4.1.

**Challenger:** Strong, low risk. Page says v1.4.0 (10 strings) while canonical facts, JSON-LD and the store say v1.4.1 (CL-v141 mandates parity everywhere). A visible version older than the store listing makes a careful reader think the guide is stale. Pure string swap; no title, h1 or slug change. CL-v141 itself supports this edit, so the conflict is between two registry entries, and the newer one should win.

**Defender** (CL-v141 notes.md section 5 (CRM 265); CL-notes-winners notes.md section 3): I do not oppose v1.4.0 to v1.4.1 in body strings. CL-v141 (CRM 265) mandates parity and the JSON-LD already says 1.4.1. Condition: string-only, no surrounding sentence rewrites under this ruling, title and h1 untouched, and verify with technical-seo-audit.mjs (0 stale schema) so the winner's markup is byte-identical except the version.

**Judge:** A stale version is a factual error and CL-v141 already mandates parity.

**Guardrails:** Token-only swap of 'v1.4.0' to 'v1.4.1' in body strings; no sentence rewrites; title, h1, slug, canonical unchanged. Verify: grep shows 0 'v1.4.0' and technical-seo-audit.mjs reports 0 stale schema.

## TR-109 — CL-notes-winners (setup__brave-macos-apple-silicon) — **Approve with Guardrails**
Pages: setup__brave-macos-apple-silicon

**Proposed:** Body copy edits on this protected page: aiTells drafts (subhead, Direct Answer, tips bullet, architecture paragraph, step 1, FAQ 3), v1.4.0 to v1.4.1, and removal of the date-forging script. | Template copy drafts on this page (status card body, CTA block, Next Steps, sticky bar, step reordering) also touch protected body copy and layout.

**Challenger:** Strong on the trust items, moderate on the rest. The status script (lines 168-181) builds 'Verified Working as of <month> / <visitor's own browser + version>' from the visitor's clock: fabricated freshness Google and users can both catch. The 'form-dirty tabs' claim is not in the code and contradictory Shields advice risks YouTube breakage tickets. These are factual corrections. Template-copy items (CTA block, sticky bar, step reorder) are polish; approve corrections first, layout later.

**Defender** (CL-notes-winners notes.md section 3 (keep slug/title/h1/core copy); SEO-setup__brave-macos-apple-silicon): Split. The date-forging script and false claims ('form-dirty') are factual fixes; accept them. Reject the rest: aiTells rewrites of subhead, Direct Answer, architecture paragraph and FAQ, plus template moves (CTA block, sticky bar, step reorder), change exactly the body copy notes.md section 3 freezes on an Indexed 1-click winner. Body text is what Google matched; restructuring during recrawl means any loss can't be traced to one change.

**Judge:** False claims go now even on a winner; style rewrites of the matched body copy wait for a baseline so any rank change is traceable.

**Guardrails:** Approve now: delete the date-forging status script, the v1.4.1 swap, removal of the 'form-dirty tabs' claim, and correction of contradictory Shields advice, each as the smallest sentence-level edit. Reject now: aiTells rewrites of subhead, Direct Answer, architecture paragraph, step 1 and FAQ 3, plus CTA block, Next Steps, sticky bar and step reordering; revisit after the gate (~24 Dec) with a 14-day GSC CTR baseline. Keep slug, <title>, h1, canonical.

## TR-110 — CRM-install-param (setup__brave-macos-apple-silicon) — **Approve with Guardrails**
Pages: setup__brave-macos-apple-silicon

**Proposed:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages | Mobile sticky button: replace 'Install Now' -> /download?install=1 with a new 'Copy install link' action that copies the /download?install=1 URL (fire the existing install-intent event on copy).

**Challenger:** Moderate. On a desktop-only browser guide, the mobile sticky 'Install Now' sends phone visitors to a store they cannot install from (dead end; Fitts's/Flow). A 'Copy install link' action keeps /download?install=1 as the URL being copied and fires the same install-intent event, so the param and attribution survive. Risk: mobile install-intent counts may fall, but those were never real installs. Benefit: fewer bounced mobile sessions and a usable next step.

**Defender** (CRM-install-param (~470 links; P0-2 cache bypass); CRM-event-extension_install_started download.html:684, nav.js:520; CL-notes-winners): Against. /download?install=1 is the attribution hop (Cloudflare bypass in P0-2, ~470 links), and extension_install_started fires at download.html:684 / nav.js:520 on that path. Replacing the mobile click with clipboard copy removes the hop, so mobile sessions from this winner stop reaching /download and stop being counted. A 'copied' event is not equal to install-intent. Narrower: keep the link, add 'send to my desktop' secondary.

**Judge:** The /download?install=1 hop is the attribution path; an extra action helps phone visitors without removing it.

**Guardrails:** Keep the mobile sticky link to /download?install=1 and the extension_install_started firing path (nav.js:520, download.html:684). Add 'Copy link for your computer' as a secondary action that fires a new event install_link_copied. Do not replace the link. Review after 28 days of mobile click data.

## TR-111 — SEO:body copy (setup__brave-macos-apple-silicon) — **Approve with Guardrails**
Pages: setup__brave-macos-apple-silicon

**Proposed:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page.

**Challenger:** Moderate. Visible 'Last verified' date and TechArticle dateModified disagree, a mixed freshness signal. Setting dateModified to the real edit date is honest and matches Google's guidance on accurate dates. Dropping AggregateOffer avoids duplicating /pricing offers on a how-to page where offers are not the main entity. Gain is consistency and lower structured-data spam risk; ranking upside is unproven. Lower priority than TR-108/109.

**Defender** (SEO-setup__brave-macos-apple-silicon schemaTypes; CL-tech-seo-log TECHNICAL_SEO_AUDIT_LOG.md (schema cleanup); CL-notes-winners): Narrow. Real dateModified is fine. Dropping AggregateOffer changes the schemaTypes set the registry records for this winner (BreadcrumbList, SoftwareApplication, Person, AggregateOffer, Offer, TechArticle), and the page is Indexed with 1 click. Removing a type during recrawl is a structured-data change with no upside proven. Guardrail: set dateModified now; leave AggregateOffer until a site-wide schema decision is tested off-winner.

**Judge:** An accurate date is a factual fix; removing a schema type on a winner has no proven upside.

**Guardrails:** Set TechArticle dateModified to the real last-edit date now. Keep AggregateOffer and the registered schemaTypes until the gate passes and a site-wide schema decision is tested on a non-winner. Validate in the Rich Results Test.

## TR-112 — SEO:title (setup__brave-macos-apple-silicon) — **Approve with Guardrails**
Pages: setup__brave-macos-apple-silicon

**Proposed:** Meta description "Configure SWEEPR Deepblock v1.4.0" to "v1.4.1"; title/h1 unchanged.

**Challenger:** Strong and minimal. Meta description reads 'Configure SWEEPR Deepblock v1.4.0'; canonical is v1.4.1 and brand style is 'Sweepr DeepBlock'. The snippet is the first thing searchers see; an old version in it signals a stale guide (Information Scent). Title and h1 untouched. A two-token edit has low CTR risk and aligns with CL-v141.

**Defender** (SEO-setup__brave-macos-apple-silicon meta description; CL-v141 (CRM 265); CL-notes-winners notes.md section 3): Weakest objection. Meta description is not title/h1/slug, and v1.4.0 to v1.4.1 is a CL-v141 parity fix. Only condition: change exactly the version token. Do not also recase 'SWEEPR Deepblock' or rewrite the rest, so any CTR movement on this Indexed 1-click winner is attributable.

**Judge:** A stale version in the snippet is a factual error; a one-token edit keeps CTR movement attributable.

**Guardrails:** Change only the token 'v1.4.0' to 'v1.4.1' in the meta description; do not recase 'SWEEPR Deepblock' or rewrite the rest. Title and h1 untouched.

## TR-113 — CL-2026-12-04 (setup__thorium-chromium-browser) — **Approve with Guardrails**
Pages: setup__thorium-chromium-browser

**Proposed:** Change the static "Last verified" card body on this page to a Thorium-specific line and move the card below the install steps.

**Challenger:** Moderate, same as TR-107. The identical 'Last verified' card pushes the H1 to y=393px on mobile on a page that carries most of the site's clicks; a Thorium-specific line (Thorium version, Chromium base, extension v1.4.1) is checkable proof instead of boilerplate. Moving below the install steps front-loads the task. Because thorium is the top traffic page, the case for a careful, minimal edit (relocate plus specify) is stronger than for a rewrite.

**Defender** (CL-notes-winners notes.md section 3 (thorium: 4 clicks, title test only after CNI->Indexed); OPERATOR_CHECKLIST.md P2-4; CL-2026-12-04): Strongly against moving it. Thorium holds 4 of the site's 7 Search clicks and is currently 'Crawled - currently not indexed' (OPERATOR_CHECKLIST P2-4); the only approved experiment is a <title> CTR test after it returns to Indexed. Reordering above-the-fold DOM now confounds that test and the reindex. Narrower: text-only swap to a Thorium line if needed; no position change until Indexed + 14-day baseline.

**Judge:** Boilerplate text is fixed now; layout changes on the top-click page would confound the reindex and the P2-4 test.

**Guardrails:** Replace the card text with a Thorium-specific line (Thorium version and Chromium base tested, extension v1.4.1, real test date) now. Do not move the card until thorium is Indexed in GSC and a 14-day CTR baseline exists, and not before the P2-4 title test finishes. Keep slug, <title>, h1, canonical.

## TR-114 — CL-notes-winners (setup__thorium-chromium-browser) — **Approve with Guardrails**
Pages: setup__thorium-chromium-browser

**Proposed:** Body copy edits: all aiTells drafts, v1.4.0 to v1.4.1, delete the status script, remove "form-dirty" and "guaranteed" claims. | Template copy drafts on this page (status card body, CTA block, Next Steps, sticky bar, step reordering) also touch protected body copy and layout.

**Challenger:** Strong on the factual items. The status script fakes 'Verified Working as of' from the visitor's own browser; 11 'v1.4.0' strings contradict CL-v141; 'form-dirty' tab exemption is not in the code; 'guaranteed long-term MV2' is unbackable for a single-maintainer fork. On the page bringing most clicks, false claims cost the most trust and support time. Template polish (CTA block, sticky bar, reordering) is weaker and can wait for a CTR baseline.

**Defender** (CL-notes-winners notes.md section 3 (thorium); SEO-setup__thorium-chromium-browser; OPERATOR_CHECKLIST.md P2-4): Split. Accept: delete the status script (lines 168-181 forge 'Verified Working as of' from the visitor's browser), v1.4.1 strings, remove unbackable 'guaranteed' and 'form-dirty'. Reject: aiTells rewrites and template moves. Thorium is 4 of 7 clicks and in CNI; notes.md says keep body intact and the only sanctioned test is the title. Rewriting body now makes reindexing and the CTR test unreadable.

**Judge:** False claims are removed regardless of rank; voice rewrites wait so the reindex and title test stay readable.

**Guardrails:** Approve now: delete the status script (lines 168-181), swap v1.4.0 to v1.4.1, and remove the 'form-dirty' and 'guaranteed long-term MV2' claims with the smallest sentence-level edits. Reject aiTells rewrites and template moves until thorium is Indexed and the P2-4 title test has a 14-28 day result. Keep slug, <title>, h1, canonical.

## TR-115 — CRM-install-param (setup__thorium-chromium-browser) — **Approve with Guardrails**
Pages: setup__thorium-chromium-browser

**Proposed:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages | Mobile sticky button: replace 'Install Now' -> /download?install=1 with a new 'Copy install link' action that copies the /download?install=1 URL (fire the existing install-intent event on copy).

**Challenger:** Moderate, same as TR-110. Thorium is desktop-only; a mobile sticky 'Install Now' to /download?install=1 is a dead end on a phone. Copying the same URL keeps the param and fires the existing install-intent event. On the highest-traffic page, the share of mobile visitors who could finish later on desktop is the real conversion gain. Unproven size; worth instrumenting before and after.

**Defender** (CRM-install-param (P0-2); CRM-event-extension_install_started nav.js:520; CL-notes-winners (thorium 4 clicks)): Against, more strongly than TR-110. Thorium is the site's main traffic source (4/7 clicks). Its sticky /download?install=1 is the main install hop, firing extension_install_started (nav.js:520). Swapping to clipboard copy on mobile removes that hop and its P0-2 cache-bypass path; the Challenger admits the size is 'unproven'. Narrower: instrument mobile clicks first; add copy-link as a secondary action, keep the link.

**Judge:** Thorium's install hop carries the site's main attribution; add, do not replace.

**Guardrails:** Same as TR-110: keep the /download?install=1 sticky link and extension_install_started; add copy-link as a secondary action with event install_link_copied; review after 28 days of mobile click data.

## TR-116 — SEO:body copy (setup__thorium-chromium-browser) — **Approve with Guardrails**
Pages: setup__thorium-chromium-browser

**Proposed:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page.

**Challenger:** Moderate, as TR-111. A dateModified that does not match the visible date sends mixed freshness signals; using the real edit date is accurate. AggregateOffer on a setup guide duplicates /pricing. Low effort, structural only. Not a strong conversion case; mainly removing a structured-data inconsistency on the page Google already favours.

**Defender** (SEO-setup__thorium-chromium-browser schemaTypes; OPERATOR_CHECKLIST.md P2-4 (CNI); CL-notes-winners): As TR-111, with higher stakes. Thorium is CNI. Real dateModified is acceptable and arguably helps recrawl. Removing AggregateOffer changes the registered schemaTypes on the 4-of-7-click page while Google is deciding whether to index it. Guardrail: dateModified only; AggregateOffer stays until thorium is Indexed and the title test (P2-4) has finished.

**Judge:** Accurate dates help recrawl; schema type removal waits.

**Guardrails:** Set dateModified to the real last-edit date now. Keep AggregateOffer until thorium is Indexed and P2-4 is finished.

## TR-117 — SEO:title (setup__thorium-chromium-browser) — **Approve with Guardrails**
Pages: setup__thorium-chromium-browser

**Proposed:** Meta description "run SWEEPR Deepblock v1.4.0" to "v1.4.1"; title and h1 unchanged.

**Challenger:** Strong and minimal. Meta description says 'run SWEEPR Deepblock v1.4.0'; canonical is v1.4.1 (CL-v141). Snippet freshness matters most on the top click page. Two-token edit, title and h1 unchanged, so ranking risk is low. Not changing it keeps a stale version visible in every impression.

**Defender** (SEO-setup__thorium-chromium-browser meta description; OPERATOR_CHECKLIST.md P2-4; CL-v141): Against shipping now, not against the edit. OPERATOR_CHECKLIST P2-4 already schedules a thorium <title> and <meta description> test from m4_roadmap_patches_copy.md section 3.6 after it returns to Indexed. A token change now consumes that test's baseline. Narrower: fold v1.4.1 into the planned P2-4 meta and ship both together after CNI->Indexed.

**Judge:** Verified: thorium.html:15 says v1.4.0; a stale version in the snippet is false and a one-token fix does not consume a baseline the CNI page does not yet have.

**Guardrails:** Change only the token 'v1.4.0' to 'v1.4.1' in the meta description now; nothing else. The page is 'Crawled - currently not indexed', so no CTR baseline exists to protect; the P2-4 meta test starts after Indexed and must keep v1.4.1. The P2-4 test title must not use '[Just Updated]'.

## TR-118 — CL-P0-3 (solutions__1337x-torrent-indexer-block-video-ads) — **Approve with Guardrails**
Pages: solutions__1337x-torrent-indexer-block-video-ads

**Proposed:** Keep 1337x indexed (no change), but port to shared template

**Challenger:** Moderate. The page uses a bespoke dark header with no nav, no mobile drawer, no shared footer (1337x.html:72-78), and link contrast 2.07:1 on mobile. Porting to the shared template fixes Jakob's Law and Aesthetic-Usability without touching copy, slug or index state (CL-P0-3 is about indexation, which stays). Risk: template change alters DOM and internal links on a position-2 page; mitigate by keeping main content identical.

**Defender** (CL-P0-3 notes.md section 2 (1337x restored, gate held to ~24 Dec); CL-notes-winners notes.md section 3 (1337x pos 2.00); CL-P0-6 footer): Against a template port now. The 1337x page holds position 2.00 for '1337x ads' and was just restored to index, follow + sitemap under P0-3, with Googlebot recrawl pending to ~24 Dec. The shared template adds nav, drawer and a 12-18 link footer: new internal links, new DOM, new content-to-boilerplate ratio. notes.md says 'restored ... ONLY'. Narrower: fix link contrast (CSS only) now; template port after recrawl with rank tracking.

**Judge:** The page holds position 2.00 during recrawl; contrast is a pure fix, the DOM change waits for a baseline.

**Guardrails:** Do the CSS-only link contrast fix (>= 4.5:1) now. Defer the template port until after the Prune-Before-Launch Gate (~24 Dec) and a 14-day rank and CTR baseline for '1337x ads'. When ported, keep main content byte-identical, slug, <title>, h1, canonical and index,follow, and track position daily for 28 days.

## TR-119 — CL-notes-SOT (solutions__1337x-torrent-indexer-block-video-ads) — **Approve with Guardrails**
Pages: solutions__1337x-torrent-indexer-block-video-ads

**Proposed:** Align '150+' CMP and Safari claims with canonical facts

**Challenger:** Strong. '150+' CMPs (canonical 160) and Safari listed as a setup option (Safari is in App Store review) are factual errors. A Safari user following step :139 hits a dead end. Correcting under-claims (150 to 160) and false availability is low risk and removes a support ticket source. Keyword '1337x ads' and title/h1 untouched.

**Defender** (CL-notes-SOT notes.md section 1 (160 CMPs, Safari in review); CL-notes-winners notes.md section 3 (1337x pos 2.00)): Accept narrowly. 150+ to 160 and removing Safari as a live setup option are CL-notes-SOT facts (Safari = App Store review). Conditions: replace tokens in place, keep every '1337x' mention and the step count, and do not touch the title/h1, so 'keep body copy intact' is honoured as closely as possible on the position-2.00 page.

**Judge:** Both are factual errors; one sends Safari users to a dead end.

**Guardrails:** Replace tokens in place: '150+' to '160', and remove Safari as a live setup option (or label it 'in App Store review'). Keep every '1337x' mention, step count, title and h1. Ship now.

## TR-120 — CL-notes-winners (solutions__1337x-torrent-indexer-block-video-ads) — **Approve with Guardrails**
Pages: solutions__1337x-torrent-indexer-block-video-ads

**Proposed:** Permit factual corrections on this winner

**Challenger:** Strong in principle. This is the permission to make factual corrections (TR-119/122/123) on a winner that the audit rates the least credible page in the batch: 'native C++ DNR' (invented term), unsourced benchmark table, '62%' RAM claim four times. Position 2 is earned by relevance, not by these sentences; corrections that keep title, h1, slug and keyword density limit ranking risk. Not correcting leaves false claims at the top of a high-visibility result.

**Defender** (CL-notes-winners notes.md section 3; CL-P0-3 notes.md section 2 (recrawl ~24 Dec)): Against a blanket permission. 'Factual corrections' can expand into rewrites; notes.md says keep slug/target/<title>/<h1>/body copy intact on the page holding position 2.00 for '1337x ads'. Narrower: approve a closed list (150+ to 160, Safari, v1.4.1, '8/8', 'native C++') as token-level edits, with keyword count and word count kept within +/-5%, shipped after P0-3 recrawl (~24 Dec).

**Judge:** False claims are not worth protecting; a closed list stops corrections turning into a rewrite of the position-2 page.

**Guardrails:** Closed list only: '150+' to '160', Safari, v1.4.1, '8/8', 'native C++ DNR', the unsourced benchmark table numbers and '62%' RAM claim (remove or cite a published test). Keep '1337x ads' keyword count and total word count within +/-5%, slug, <title>, h1, canonical. Ship the factual list now rather than after the gate.

## TR-121 — CRM-checkout-plan-param (solutions__1337x-torrent-indexer-block-video-ads) — **Reject**
Pages: solutions__1337x-torrent-indexer-block-video-ads

**Proposed:** Demote /order?plan=annual links at :77 and :153

**Challenger:** Moderate. /order?plan=annual links at :77 and :153 ask a cold torrent-site visitor for £29.99 before they have tried anything, while the real offer is a 7-day no-card trial (Fogg Behavior Model: ability is highest with no card). Demoting, not deleting, keeps the param and links. Unproven: no data on annual conversions from this page; recommend a before/after on install and begin_checkout rates.

**Defender** (CRM-checkout-plan-param; CRM-event-begin_checkout order.html:1537; CL-notes-winners (1337x pos 2.00)): Against. /order?plan=annual links at :77 and :153 are the only direct checkout path on the site's position-2.00 page; they carry begin_checkout attribution (order.html:1537) from the best-ranking query. The Challenger admits there is no data. Demoting changes visible CTA layout on a frozen winner. Narrower: leave as is; measure begin_checkout from this landing page for 28 days first.

**Judge:** No data shows the annual links hurt, and they are the only checkout path from the best-ranking page; measure 28 days of begin_checkout from this landing page before changing CTA layout.

## TR-122 — SEO:body copy (solutions__1337x-torrent-indexer-block-video-ads) — **Approve with Guardrails**
Pages: solutions__1337x-torrent-indexer-block-video-ads

**Proposed:** Remove "8/8" claims at website/solutions/1337x-torrent-indexer-block-video-ads.html:96, :116, :141 (body copy on protected winner).

**Challenger:** Strong. '8/8 Anti-Detection' (:96, :116, :141) comes from the Test Lab, which passes only when the extension's own DOM flag exists (test-lab.html:448) and the server probe is rigged to DeepStealth (server.js:3982). Citing a self-certifying score as proof is a Cognitive Bias exploit that a reviewer can expose. Removing three phrases leaves the keyword and structure intact.

**Defender** (SEO-solutions__1337x-torrent-indexer-block-video-ads body; CL-notes-winners notes.md section 3; CL-P0-3): Accept with care. Three '8/8' phrases (:96, :116, :141) are body copy on the 1337x winner, but they are claims, not the '1337x ads' keyword. Condition: remove or reword the phrase only; do not delete the surrounding sentences or the comparison table, which carry relevance terms (pop-under, fake download). Ship as one change after recrawl so a rank move is attributable.

**Judge:** The 8/8 score is self-certifying (test-lab.html:448), so citing it as proof is misleading.

**Guardrails:** Remove or reword only the '8/8' phrases at :96, :116, :141; keep the surrounding sentences and the comparison table. Ship now.

## TR-123 — SEO:meta description (solutions__1337x-torrent-indexer-block-video-ads) — **Approve with Guardrails**
Pages: solutions__1337x-torrent-indexer-block-video-ads

**Proposed:** Body: remove 'native C++ DNR', unsourced numbers, Safari, '150+', '4 apps', v1.4.0; meta description rewrite; JSON-LD operatingSystem drop iOS/Safari

**Challenger:** Strong on facts, moderate on scope. 'native C++ DNR' is invented (DNR is a Chrome API), FKGL 13.67, Safari/iOS in JSON-LD operatingSystem is false, '4 apps' contradicts Suite = Pro + VPN + Cleaner, v1.4.0 is stale. Schema falsely claiming iOS support is a rich-result policy risk. Meta rewrite is the riskiest part on a position-2 page; consider correcting facts only and keeping the meta's '1337x ads' phrasing.

**Defender** (SEO-solutions__1337x-torrent-indexer-block-video-ads meta description; CL-notes-winners (pos 2.00); CL-notes-SOT): Split. Body fact fixes and dropping iOS/Safari from JSON-LD operatingSystem are acceptable (CL-notes-SOT). The meta rewrite is not: the current snippet leads 'Searching for how to block 1337x ads?' and the page sits at position 2.00 on that query; rewriting it risks CTR at the best-ranking slot. Narrower: replace only the 'native C++ DNR' phrase in the meta; keep its opening.

**Judge:** Invented tech and false platform support must go, including in the snippet, but the snippet's matching opening is kept.

**Guardrails:** Body: remove 'native C++ DNR', '4 apps', Safari and '150+', v1.4.0, and unsourced numbers per TR-120. JSON-LD operatingSystem: drop iOS/Safari. Meta description: keep the opening 'Searching for how to block 1337x ads?' and replace only 'in native C++ DNR' with a true phrase such as 'with Chrome's built-in blocking rules'. Ship now; record position for '1337x ads' daily for 28 days.

## TR-124 — CL-notes-winners (solutions__fandom-game-wikis-reduce-browser-ram-usage) — **Approve with Guardrails**
Pages: solutions__fandom-game-wikis-reduce-browser-ram-usage

**Proposed:** Permit factual-correction edits on this winner

**Challenger:** Strong. Step 2 says the element zapper applies 'across all Fandom wikis' (line 222); the zapper saves per-host rules, so a user who zaps on one wiki will see the element on another and file a support ticket. Correcting a feature claim users act on is Error Prevention, not copy polish. Title, h1, slug stay.

**Defender** (CL-notes-winners notes.md section 3 (fandom: 1 click; 301 cannibal siblings here); CL-P0-3 (301 consolidations)): Accept narrowly. The zapper scope ('across all Fandom wikis', :222) is a feature claim users act on, and correcting it is a single-sentence fix. Condition: change that sentence only; title 'Why Does Fandom Use So Much RAM?', h1 and slug stay, and the 301 cannibal siblings pointed here must not be retargeted. The 1-click winner stays frozen otherwise.

**Judge:** A feature claim users act on is wrong; one sentence fixes it.

**Guardrails:** Change only the step 2 sentence at :222 so it says zaps apply to the wiki you zapped on. Title, h1, slug and the 301 targets stay. Ship now.

## TR-125 — CL-v141 (solutions__fandom-game-wikis-reduce-browser-ram-usage) — **Approve with Guardrails**
Pages: solutions__fandom-game-wikis-reduce-browser-ram-usage

**Proposed:** Apply v1.4.1 parity to this frozen page

**Challenger:** Strong. 18 'v1.4.0' strings in the body while JSON-LD says 1.4.1 (CL-v141 parity). Same-page contradiction is the cheapest credibility fix available. CL-v141 is itself a registry mandate, so this resolves a conflict between two protections in favour of the newer one.

**Defender** (CL-v141 notes.md section 5 (CRM 265); SEO-solutions__fandom-game-wikis-reduce-browser-ram-usage meta): No objection to string parity. CL-v141 (CRM 265) mandates v1.4.1 and the JSON-LD already says 1.4.1. Condition: string-only (18 tokens). Note the meta description also says 'v1.4.0' (SEO-fandom metaDescription) — change that token too or the snippet still contradicts the page.

**Judge:** Same-page version contradiction; CL-v141 mandates parity.

**Guardrails:** Token-only swap of all 18 'v1.4.0' strings and the meta description token to 'v1.4.1'. No other edits under this ruling.

## TR-126 — CRM-ga4-firstparty (solutions__fandom-game-wikis-reduce-browser-ram-usage) — **Approve with Guardrails**
Pages: solutions__fandom-game-wikis-reduce-browser-ram-usage

**Proposed:** Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages

**Challenger:** Moderate. The page sells tracker blocking but its gtag uses transport_url '/metrics', a proxy the code comments say is built to survive blockers (nav.js:50-60). A one-line footer disclosure ('This site uses Google Analytics through my own server') is cheap and honest. Dropping GA4 from /solutions/* is stronger but loses ranking-page engagement data; disclosure is the proportionate option for a winner.

**Defender** (CRM-ga4-firstparty (/metrics, P0-5); CL-P0-5 notes.md section 2 (gsc-ga4-cloud-sync); CL-notes-winners): Prefer disclosure; oppose dropping GA4 from /solutions/*. Those pages include four of the six protected winners; removing GA4 there loses landing-page engagement and the GSC-to-GA4 join that gsc-ga4-cloud-sync.mjs (P0-5, CRM 257) relies on. The footer line must go in the shared footer, not page body, to keep winner body copy unchanged.

**Judge:** Disclosure is honest and keeps winner body copy and the GSC-to-GA4 join.

**Guardrails:** Add the GA4 disclosure line to the shared footer template, not page body. Do not remove GA4 from /solutions/*. Wording must match the TR-100 consent outcome.

## TR-127 — SEO:body copy (solutions__fandom-game-wikis-reduce-browser-ram-usage) — **Approve with Guardrails**
Pages: solutions__fandom-game-wikis-reduce-browser-ram-usage

**Proposed:** Body edits: v1.4.0 -> v1.4.1, fix step 2 zap scope, remove ABP clauses, intro/answer drafts

**Challenger:** Strong on corrections. v1.4.0 to v1.4.1, fixing the zap scope claim, and removing ABP clauses (the ABP file is not loaded as protection, :187/:212) correct false claims without touching title, h1 or slug. Intro/answer drafts (AT1-AT2) cut hype ('notorious') and lead with the outcome (RAM). The rewrites are the weaker part; facts first.

**Defender** (SEO-solutions__fandom-game-wikis-reduce-browser-ram-usage; CL-notes-winners notes.md section 3): Split. Version, zap-scope and ABP-clause corrections: accept as token-level fixes. Intro/answer rewrites (AT1-AT2): reject. The intro and direct answer are the text Google matches to 'why does Fandom use so much RAM'; notes.md freezes body copy on this 1-click winner and the Challenger rates them 'weaker'. Keep title/h1/slug.

**Judge:** Factual fixes go now; rewrites of the text Google matches wait for a baseline.

**Guardrails:** Approve the v1.4.1 tokens, the zap-scope sentence and removal of the ABP-protection clauses (:187, :212). Remove 'notorious' as a single-word cut. Reject the AT1-AT2 intro and answer rewrites until after the gate with a 14-day GSC CTR baseline. Keep title, h1, slug.

## TR-128 — CL-notes-winners (solutions__geeksforgeeks-dev-portals-block-video-ads) — **Approve with Guardrails**
Pages: solutions__geeksforgeeks-dev-portals-block-video-ads

**Proposed:** Body edits on this protected winner: v1.4.0 -> v1.4.1, FAQ rewrites at :234-235 and :239, captures h2 rename at :246, CTA paragraph at :285.

**Challenger:** Moderate. Procedural: this winner's body edits were never logged under CL-notes-winners while the other five were, so this records them. Substance: v1.4.1 parity, FAQ rewrites at :234-235/:239 (current answers cite file names like deepstealth-main.js instead of telling users what to do), and renaming 'Verified screenshots' (they are store mock-ups, not taken on GfG) at :246. The h2 rename removes a false proof claim.

**Defender** (CL-notes-winners notes.md section 3 (geeksforgeeks: 1 click)): Narrow. Logging these under CL-notes-winners is correct procedure. Accept v1.4.1 and renaming 'Verified screenshots' (it is a factual mislabel). Reject the FAQ rewrites at :234-235/:239 and the CTA paragraph for now: the GfG page holds 1 click and FAQ text is matched content. Ship FAQ changes after a 14-day post-recrawl baseline.

**Judge:** The h2 is a false proof claim; FAQ wording is matched content and waits.

**Guardrails:** Log under CL-notes-winners. Approve now: v1.4.1 and renaming the 'Verified screenshots' h2 at :246 to a true label (e.g. 'Store screenshots'). Defer FAQ rewrites at :234-235/:239 and the CTA paragraph at :285 until after the gate with a 14-day CTR baseline. Keep title, h1, slug.

## TR-129 — CL-v141 (solutions__geeksforgeeks-dev-portals-block-video-ads) — **Approve with Guardrails**
Pages: solutions__geeksforgeeks-dev-portals-block-video-ads

**Proposed:** v1.4.1 parity on this frozen page

**Challenger:** Strong. 12 'v1.4.0' strings in the body vs JSON-LD softwareVersion 1.4.1. Same-page contradiction; string-only edit; CL-v141 mandates it.

**Defender** (CL-v141 notes.md section 5 (CRM 265); CL-notes-winners): No objection. CL-v141 mandates v1.4.1; 12 string swaps, title/h1/slug untouched. Condition: string-only under this ruling.

**Judge:** CL-v141 parity on a same-page contradiction.

**Guardrails:** Token-only swap of the 12 'v1.4.0' strings; nothing else.

## TR-130 — CRM-ga4-firstparty (solutions__geeksforgeeks-dev-portals-block-video-ads) — **Approve with Guardrails**
Pages: solutions__geeksforgeeks-dev-portals-block-video-ads

**Proposed:** Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages

**Challenger:** Moderate, as TR-126. GA4 via /metrics, undisclosed, on a page selling tracker blocking to developers, the audience most likely to open DevTools and notice. Footer disclosure is a low-cost honesty fix; removal is stronger but costs data.

**Defender** (CRM-ga4-firstparty (P0-5); CL-notes-winners notes.md section 3): Same as TR-126: disclose in the shared footer, keep GA4. Dropping it from /solutions/* loses engagement data on 4 of 6 winners, including this 1-click page.

**Judge:** Disclosure is the proportionate fix for a developer audience.

**Guardrails:** As TR-126: shared-footer disclosure only; GA4 stays on /solutions/*.

## TR-131 — SEO:body copy (solutions__geeksforgeeks-dev-portals-block-video-ads) — **Approve with Guardrails**
Pages: solutions__geeksforgeeks-dev-portals-block-video-ads

**Proposed:** Body edits: v1.4.1, plainer answer box, FAQ rewrite, CTA label

**Challenger:** Moderate. Plainer answer box and FAQ (current text lists rule IDs '#1-#5' and file names, FKGL high) help a scanning developer (Write for Scannability, Use Plain Language). CTA label aligned to 'Start 7-day free trial' (Law of Similarity). Keyword 'GeeksforGeeks Ad Blocker', title, h1, slug kept. Gain is readability; ranking effect unknown, so ship after a CTR baseline.

**Defender** (SEO-solutions__geeksforgeeks-dev-portals-block-video-ads; CL-2026-12-04 (CTA); CRM-install-param): Against now. Answer box, FAQ and CTA label are body copy on a 1-click winner; the Challenger itself says ship after a CTR baseline. CTA label must still point at /download?install=1 so install attribution holds. Narrower: CTA label alignment to 'Start 7-Day Free Trial' (matches CL-2026-12-04 site-wide CTA) only; answer box and FAQ after recrawl.

**Judge:** Label alignment is low-risk; matched body copy waits.

**Guardrails:** Ship now only the CTA label change to 'Start 7-Day Free Trial' with href /download?install=1 unchanged. Answer box and FAQ rewrites wait until after the gate with a 14-day GSC CTR baseline. Keep 'GeeksforGeeks Ad Blocker', title, h1, slug.

## TR-132 — CL-2026-12-04 (solutions__investing-tradingview-charts-filter-ai-slop-and-scams) — **Approve with Guardrails**
Pages: solutions__investing-tradingview-charts-filter-ai-slop-and-scams

**Proposed:** Replace the dynamic 'Verified Working as of' card with the static 'Last verified' card the changelog says was shipped

**Challenger:** Strong. This page still runs the dynamic 'Verified Working as of <month> / <visitor's browser + version>' script (lines 169-182), while changelog CL-2026-12-04 says the static card shipped. The current card prints whatever browser the visitor uses, so a Firefox reader sees 'Firefox vX verified' for a test never run. Replacing it brings the page in line with the changelog itself; it is a fabricated claim, not a style choice.

**Defender** (CL-2026-12-04 (static card, 39 pages); CL-notes-winners notes.md section 3 (investing: sole GenAI imp, keep index, follow)): Accept. This brings the page in line with CL-2026-12-04, which claimed the static card shipped. The dynamic script is the anomaly. Condition: use exactly the static card markup from the 39 pages (same text, same position), not a new design, so the winner's DOM change is the minimum. Keep index, follow — it holds the sole GenAI impression.

**Judge:** Verified the dynamic card prints the visitor's own browser as 'verified'; that is fabricated and the changelog already said it was gone.

**Guardrails:** Use exactly the static card markup from the 39 CL-2026-12-04 pages, in the same position; keep index,follow. Verify: no script on the page writes the visitor's browser or month.

## TR-133 — CL-notes-winners (solutions__investing-tradingview-charts-filter-ai-slop-and-scams) — **Approve with Guardrails**
Pages: solutions__investing-tradingview-charts-filter-ai-slop-and-scams

**Proposed:** Allow trust-fix edits on this winner (date script, version, unshipped feature)

**Challenger:** Strong on the trust items. Fake date script, v1.4.0, and the AI-slop filtering claim (:190, :208, :256) for a feature not in v1.4.1 (background.js:290-300 only stores a list). Selling an unshipped feature on a ranking page is a refund and review risk. Keeps title, slug and 'Investing.com' keyword. The slug itself still says 'filter-ai-slop-and-scams'; leave it, but body must not claim the feature.

**Defender** (CL-notes-winners notes.md section 3 (investing: do not 410, keep index, follow)): Accept the trust fixes. Selling an unshipped AI-slop filter is a refund risk. Limits: the slug 'filter-ai-slop-and-scams' stays (do not 410, keep index, follow per notes.md section 3), and body edits should reword AI-slop claims to what ships rather than strip the term entirely, since it is probably what earned the sole GenAI impression.

**Judge:** Selling an unshipped feature is a false claim; the slug can stay while the body tells the truth.

**Guardrails:** Approve the trust fixes now: date script, v1.4.1, and rewording every AI-slop/scam filtering claim (:190, :208, :256) to what v1.4.1 ships (ad, tracker and cookie-banner blocking on these sites). Do not state or imply search filtering or scam warnings work. Keep slug 'filter-ai-slop-and-scams', index,follow, title and h1.

## TR-134 — CRM-checkout-plan-param (solutions__investing-tradingview-charts-filter-ai-slop-and-scams) — **Reject**
Pages: solutions__investing-tradingview-charts-filter-ai-slop-and-scams

**Proposed:** Demote /order?plan=annual button to secondary; make /download?install=1 primary

**Challenger:** Moderate. Primary /order?plan=annual on a market-news page asks for £29.99 before trial; the trial is no-card (Fogg: raise ability). Making /download?install=1 primary and annual secondary keeps both params. Unproven on this page; recommend measuring install and checkout starts.

**Defender** (CRM-checkout-plan-param; CRM-event-begin_checkout order.html:1537; CRM-install-param; CL-notes-winners): Against. Swapping primary/secondary CTAs on a frozen winner changes above-fold layout; /order?plan=annual is the begin_checkout entry from this page. No data on either path (Challenger concedes). Narrower: keep both, measure 28 days of begin_checkout and extension_install_started from this landing page, then decide.

**Judge:** No data on either path and the swap changes above-fold layout on a winner; measure 28 days of begin_checkout and extension_install_started from this page first.

## TR-135 — CRM-ga4-firstparty (solutions__investing-tradingview-charts-filter-ai-slop-and-scams) — **Approve with Guardrails**
Pages: solutions__investing-tradingview-charts-filter-ai-slop-and-scams

**Proposed:** Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages

**Challenger:** Moderate, as TR-126. Undisclosed GA4 via a blocker-resistant proxy on a page about filtering junk; disclosure line is cheap and honest.

**Defender** (CRM-ga4-firstparty (P0-5); CL-notes-winners notes.md section 3 (investing)): As TR-126: footer disclosure yes, removal no. This page's engagement data is the only signal on its sole GenAI impression.

**Judge:** Disclosure fixes the honesty gap without losing the page's only engagement data.

**Guardrails:** As TR-126: shared-footer disclosure only; GA4 stays.

## TR-136 — SEO:h1 (solutions__investing-tradingview-charts-filter-ai-slop-and-scams) — **Approve with Guardrails**
Pages: solutions__investing-tradingview-charts-filter-ai-slop-and-scams

**Proposed:** Body copy: remove AI-slop claims, v1.4.0 -> v1.4.1, delete the date script, rewrite CTA; h1 drop 'Sponsored Junk'

**Challenger:** Mixed. Body: strong (fake date script, v1.4.0, unshipped AI-slop claim, CTA with '4 apps'). H1: weak-to-moderate. Dropping 'Sponsored Junk' removes a duplicated phrase ('Sponsored Clutter, Sponsored Junk') and keeps the 'Investing.com' keyword, but an H1 change on a ranking winner is the riskiest edit. Honest position: approve body corrections now; h1 tidy only after re-index and a CTR baseline.

**Defender** (SEO-solutions__investing-tradingview-charts-filter-ai-slop-and-scams h1; CL-notes-winners notes.md section 3): Split, as the Challenger concedes. Body fixes: accept. H1 change: reject. notes.md section 3 freezes the h1; the H1 is 'How to Clean Up Investing.com ...' and is the page's only matched heading for its sole GenAI impression. Removing 'Sponsored Junk' is cosmetic. Revisit after recrawl (~24 Dec) with a baseline.

**Judge:** The body corrections are factual; the h1 tidy is cosmetic and waits.

**Guardrails:** Body fixes as TR-133 ship now, plus removing '4 apps' from the CTA (Suite is Pro + VPN + Cleaner). H1 change rejected for now; revisit after the gate (~24 Dec) with a 14-day CTR baseline. Keep h1, title, slug.

## TR-137 — CL-P0-3 (ssr__410) — **Approve with Guardrails**
Pages: ssr__410

**Proposed:** Change the 410 body HTML only; status code, X-Robots-Tag and the retired path list stay

**Challenger:** Strong, low risk. The 410 body is unstyled serif text with no viewport meta (mobile renders 980px wide), one link to '/' and the h1 '410 Gone' for 1,645 retired URLs. Reusing the 404 template with prefix-aware links (Flow, Jakob's Law, Helpful Microcopy) recovers visitors from old links. Status code, X-Robots-Tag and the retired list are unchanged, so the CL-P0-3 purge decision is untouched.

**Defender** (CL-P0-3 notes.md section 2 (1,645 410s, IndexNow 2026-12-03, recrawl ~24 Dec); OPERATOR_CHECKLIST.md 410 verification): Mostly harmless; accept with one hard guardrail. CL-P0-3 depends on 1,645 URLs returning HTTP 410 with X-Robots-Tag while Googlebot recrawls (to ~24 Dec). The 404 template must not ship a canonical, meta robots index, or JSON-LD that conflicts, and it must not add links to held routes (/ai-info, /faq/*). Verify with gsc-consolidation-redirect-guard.mjs --check --strict after deploy.

**Judge:** Body-only UX recovery with no effect on the CL-P0-3 purge.

**Guardrails:** Status 410, X-Robots-Tag and the 1,645-path list unchanged. New body: viewport meta, links to / , /download and /support only; no canonical, no meta robots index, no JSON-LD, no links to held routes. Verify with gsc-consolidation-redirect-guard.mjs --check --strict and a curl -I on 3 retired paths.

## TR-138 — CRM-checkout-plan-param (ssr__checkout-cancel) — **Approve with Guardrails**
Pages: ssr__checkout-cancel

**Proposed:** Return link would carry ?plan=

**Challenger:** Weak. The route is never reached (cancel_url at server.js:5083/5131 goes to /order). Carrying ?plan= on its return link only matters if the route is wired up; otherwise delete it (Occam's Razor). The Flow argument (preserve plan after cancel) is sound in principle but has zero current traffic.

**Defender** (CRM-checkout-plan-param): Harmless; zero traffic since cancel_url goes to /order (server.js:5083/5131). If kept, the return link must use the existing ?plan= values unchanged. Deleting the dead route is also fine for SEO (noindex SSR).

**Judge:** Zero traffic; Occam's Razor.

**Guardrails:** Prefer deleting the unreached route (cancel_url goes to /order at server.js:5083/5131). If kept, its return link uses the existing ?plan= values unchanged.

## TR-139 — CRM-event-purchase (ssr__checkout-success) — **Approve with Guardrails**
Pages: ssr__checkout-success

**Proposed:** Change purchase value to the real invoice amount

**Challenger:** Strong. The purchase event value for monthly is always introMonthlyAmount even when £4.99 was charged (server.js:3106-3111 vs order.html:1050). Revenue reports are wrong today. Using latest_invoice.amount_paid makes GA4 match Stripe. This is a data-accuracy fix with no user-facing risk; the only cost is a series break, which an annotation handles.

**Defender** (CRM-event-purchase order.html:1410 / checkout-success; CRM-stripe-coupon): Support, with an annotation. Purchase value is the revenue source of truth in GA4; today it reports £1.99 even when £4.99 is charged. Using latest_invoice.amount_paid fixes it. Guardrail: annotate GA4 and the CRM sync on deploy day and keep the event name and currency field unchanged, or historical comparisons break.

**Judge:** Verified: server.js:3104-3111 reports introMonthlyAmount for every monthly purchase, so revenue is wrong today.

**Guardrails:** Use latest_invoice.amount_paid for value; keep event name purchase, the currency field and transaction_id. Annotate GA4 and the CRM sync on deploy day. Verify a test-mode £4.99 and £1.99 purchase each report the charged amount.

## TR-140 — CRM-ga4-firstparty (ssr__checkout-success) — **Reject**
Pages: ssr__checkout-success

**Proposed:** Consider removing GA4 from the success page (keep first-party beacon)

**Challenger:** Weak-moderate. Loading GA4 on the success page adds a third-party script after payment for a privacy product, but the purchase event is the single most valuable conversion signal. The first-party beacon could carry it alone. Honest view: only worth doing as part of a site-wide consent decision (TR-100), not on its own.

**Defender** (CRM-ga4-firstparty; CRM-event-purchase; OPERATOR_CHECKLIST.md P4-2): Against. The purchase event is the single conversion OPERATOR_CHECKLIST P4-2 needs for GA4 conversion verification of pixel-free Google Ads tests. Removing GA4 from the success page breaks that import; the first-party beacon does not feed Google Ads. The Challenger agrees this belongs in the site-wide consent decision (TR-100). Reject standalone.

**Judge:** The purchase event is the GA4 conversion that P4-2 relies on; the privacy question is handled site-wide by TR-100.

## TR-141 — CRM-event-test_lab_referral_shared (ssr__test-lab-results) — **Approve with Guardrails**
Pages: ssr__test-lab-results

**Proposed:** Share action would point to /test-lab/results/<id> (stored) instead of /test-lab?ref=; keep ?ref= on the CTA

**Challenger:** Strong. The results page fabricates certificates: missing grade defaults to A and score to 100 (server.js:3314-3321) and ?ads/?dns/?fp in the share URL set the score. Sharing a stored /test-lab/results/<id> ends the ability to mint fake 'verified' results that circulate under the brand. ?ref= stays on the CTA, so referral attribution is kept. Credibility gain is large; risk is a code change in share flow.

**Defender** (CRM-event-test_lab_referral_shared test-lab.html:699; CRM-referral-ref; CL-P0-3 (indexation ~34%, gate held)): Accept with continuity guardrail. Existing shared /test-lab?ref= URLs are in the wild; they must keep resolving and crediting ?ref=. The test_lab_referral_shared event name (test-lab.html:699) stays. New stored /test-lab/results/<id> pages must be noindex so they don't add thin URLs during the 34%-indexation recovery.

**Judge:** Verified the results page mints certificates from URL params; stored results end that while ?ref= keeps attribution.

**Guardrails:** Existing /test-lab?ref= URLs keep resolving and crediting ?ref=. Event name test_lab_referral_shared (test-lab.html:699) unchanged. Stored /test-lab/results/<id> pages are noindex and absent from sitemap.xml. Server must stop defaulting a missing grade to A and score to 100 (server.js:3314-3321). Verify: a results URL with forged ?ads= params shows no score.

## TR-142 — CRM-referral-ref (ssr__test-lab-results) — **Approve with Guardrails**
Pages: ssr__test-lab-results

**Proposed:** Carry ?ref=<code> on the "Run your own free test" button

**Challenger:** Moderate. Shared result pages currently drop ?ref= on 'Run your own free test', so a referrer gets no credit when their friend converts. Carrying the code keeps attribution and makes the referral programme actually work (Goal-Gradient for the referrer). Low effort, additive, no existing param renamed.

**Defender** (CRM-referral-ref (server.js referral routes)): Harmless and additive; supports CRM-referral-ref. Condition: pass the existing ref code param unchanged (?ref=<code>), no new name.

**Judge:** Additive, and it makes referral credit work.

**Guardrails:** Pass the existing param name ref with its code unchanged; no new param name.

## TR-143 — CRM-forms (support) — **Approve with Guardrails**
Pages: support

**Proposed:** Add browser, os, extension_version and plan_state fields to the support form payload; keep email, subject, message names unchanged

**Challenger:** Strong. The form sends only name, email, category, subject, message; server.js:7735 already accepts 'os' but the page never sends it. Most extension tickets need browser, OS, version and plan, so each ticket starts with a back-and-forth (Tesler's Law: move complexity to the system). Adding hidden fields keeps email/subject/message names unchanged, so CRM mapping is safe. Disclose the captured fields beside the button.

**Defender** (CRM-forms (support: email, subject, message -> /api/support -> CRM with DLQ, server.js:7725)): Mostly safe. email, subject, message names stay. Risks: /api/support -> CRM DLQ mapping (server.js:7725) only accepts known fields; new fields may be dropped or fail validation and send tickets to the DLQ. Guardrail: confirm the CRM schema accepts browser/os/extension_version/plan_state first, and disclose collection on the form.

**Judge:** Verified the server whitelists fields, so new fields would be dropped silently unless the payload is extended.

**Guardrails:** Extend ticketPayload in server.js:7728-7736 to include browser, os, extension_version and plan_state; until the CRM /api/support/contact schema is confirmed to accept them, append them as a block at the end of message instead. Keep email, subject, message, name, category names. Add a line beside the button listing what is sent. Verify one test ticket shows all four values in the CRM.

## TR-144 — SEO:h1 (support) — **Approve with Guardrails**
Pages: support

**Proposed:** Change h1 'How Can I Help You Today?' to 'Get help with Sweepr DeepBlock'

**Challenger:** Moderate. 'How Can I Help You Today?' is a generic help-desk phrase that fails the swap test and front-loads nothing; the reply promise sits below three cards (:213). 'Get help with Sweepr DeepBlock' puts brand and task first (Front-Load Information, Information Scent) and is a stronger match for brand+support queries. Title unchanged. Support is not a ranking winner, so risk is small.

**Defender** (SEO-support h1; CL-P0-6 notes.md section 2 (heading hierarchy)): Low risk. /support is not a winner and the title keeps 'Support, Help Center'. Condition: h1 'Get help with Sweepr DeepBlock' must keep the H1->H2->H3 order CL-P0-6 fixed, and ContactPage schema stays.

**Judge:** Brand and task first in the h1 on a non-winner; low risk.

**Guardrails:** Keep the H1 -> H2 -> H3 order fixed in CL-P0-6, ContactPage schema, the title and slug.

## TR-145 — CL-notes-SOT (terms) — **Approve**
Pages: terms

**Proposed:** Remove '391 ABP cosmetic/video filters' figure

**Challenger:** Strong. '391 ABP cosmetic/video filters' (terms.html:207) is not in the canonical facts and has no source; putting an unsourced number in a legal licence grant makes it a contractual statement. Removing it reduces legal exposure and contradiction. No ranking impact on /terms.

**Defender** (CL-notes-SOT notes.md section 1): No objection. '391 ABP filters' is not in CL-notes-SOT, and /terms has no ranking value. Removing an unsourced figure from a licence grant is a legal fix with no SEO/CRM cost.

**Judge:** An unsourced number in a licence grant is a legal liability with no SEO or CRM cost to remove.

## TR-146 — SEO:title (terms) — **Approve**
Pages: terms

**Proposed:** Title/meta casing 'SWEEPR Deepblock' to 'Sweepr DeepBlock'

**Challenger:** Weak-moderate. Title/meta use 'SWEEPR Deepblock', while house style rule 7 says 'Sweepr DeepBlock'. Inconsistent brand casing in SERP snippets looks templated (Keep Voice Consistent). Purely cosmetic; zero ranking risk on /terms since search is case-insensitive.

**Defender** (SEO-terms title): Harmless. Casing change on /terms title/meta; no ranking value, search is case-insensitive. No objection.

**Judge:** House style casing on a non-ranking legal page.

## TR-147 — CRM-event-retargeting_audience_hit (tools) — **Approve with Guardrails**
Pages: tools

**Proposed:** Stop tagging /tools/* visitors as TestLab_Runners_NoPurchase, or disclose it

**Challenger:** Strong. /tools promises 'Zero browsing history logged' (index.html:168) while nav.js:488-499 tags visitors as 'TestLab_Runners_NoPurchase' for retargeting. The promise is false on its own page. Either stop the segment or disclose it; stopping is the on-brand choice because the site runs no ad pixels to use it.

**Defender** (CRM-event-retargeting_audience_hit nav.js:489/496; CL-P0-1 notes.md section 2; CRM-event-test_lab_benchmark_completed): No CRM consumer exists: P0-1 removed every ad pixel and the handover bans retargeting pixels, so 'TestLab_Runners_NoPurchase' (nav.js:489) feeds nothing. Stopping the segment is fine. Do not stop test_lab_benchmark_completed (test-lab.html:643), which is the real Test Lab engagement signal.

**Judge:** Verified the segment contradicts 'Zero browsing history logged' on /tools and has no consumer after P0-1.

**Guardrails:** Delete the /tools/* branch in nav.js:487-489 only. Keep test_lab_benchmark_completed (test-lab.html:643) and test_lab_referral_shared. Verify /tools pages fire no retargeting_audience_hit.

## TR-148 — SEO:meta description (tools) — **Approve with Guardrails**
Pages: tools

**Proposed:** Meta description: "Live Anti-Detection Test Lab" -> "Adblock Test"

**Challenger:** Moderate. The meta says 'Live Anti-Detection Test Lab' while the H1 and cards use other names; one name per tool (Law of Similarity, Information Scent) helps searchers recognise the result. 'Adblock Test' is plainer and more searched. Hub page with little traffic, so ranking risk is small.

**Defender** (SEO-tools meta description): Narrow. /tools is indexed in sitemap.xml (98) but was not ranking. 'Adblock Test' is fine; keep 'RAM' and 'v1.4.1 MV3' terms so the hub still matches the calculator and benchmarks intents. Low risk.

**Judge:** One name per tool on a hub with little traffic.

**Guardrails:** Keep 'RAM' and 'v1.4.1 MV3' in the meta; use 'Adblock Test' as the tool name consistently.

## TR-149 — CRM-checkout-plan-param (tools__browser-ram-calculator) — **Reject**
Pages: tools__browser-ram-calculator

**Proposed:** Remove /order?plan=annual link from calculator

**Challenger:** Moderate. The calculator's CTA goes to /order?plan=annual with '£2.50/mo eq.' beside it while the charge is £29.99 today (browser-ram-calculator.html:218): a misleading framing at the decision point and a high ask for a cold, curious visitor. Trial-first fits Fogg (raise ability) and the real offer. Unproven by data on this page.

**Defender** (CRM-checkout-plan-param; CRM-src-param (browser-ram-calculator.html)): Against removing; prefer a fix. The calculator is the source of &src=ram_calculator checkout attribution; removing /order?plan=annual ends the only calculator-to-checkout path. Fix the misleading '£2.50/mo eq.' framing (show £29.99/yr first) instead. If removed, TR-150 is required.

**Judge:** Verified: the calculator shows '£29.99/yr' first and in the CTA (browser-ram-calculator.html:218, :222), so the framing is not misleading enough to remove the only &src=ram_calculator checkout path; add a trial link instead (TR-150).

## TR-150 — CRM-src-param (tools__browser-ram-calculator) — **Approve with Guardrails**
Pages: tools__browser-ram-calculator

**Proposed:** Keep &src=ram_calculator but move it to /download?install=1&src=ram_calculator

**Challenger:** Strong, and protective. It keeps &src=ram_calculator, just on /download?install=1 instead of /order, so calculator attribution survives the CTA change in TR-149. Without this, approving TR-149 would lose the src signal. Additive, no param renamed.

**Defender** (CRM-src-param; CRM-install-param (/download handler); CRM-event-extension_install_started): Support if TR-149 is approved; it preserves &src=ram_calculator. Condition: /download handler must carry src through to the store redirect or extension_install_started payload, or the param is dropped at the hop.

**Judge:** Additive attribution for the trial path; must not drop at the hop.

**Guardrails:** Add /download?install=1&src=ram_calculator as a secondary trial link; keep the existing /order?plan=annual&src=ram_calculator link. /download currently does not read src, so carry src into the extension_install_started payload before shipping. Verify in DebugView that src=ram_calculator appears on extension_install_started.

## TR-151 — SEO:h1 (tools__browser-ram-calculator) — **Approve**
Pages: tools__browser-ram-calculator

**Proposed:** H1 drop "Live"; meta keep keywords

**Challenger:** Moderate. 'Live' in the H1 is false: figures are fixed estimates (165 MB / 0.55 / 140), not read from the browser, and initial HTML hard-codes results crawlers index as facts. Removing one word makes the claim true; title and meta keep 'Browser RAM Calculator' keywords. Low ranking risk; credibility gain.

**Defender** (SEO-tools__browser-ram-calculator h1): Harmless. Dropping 'Live' keeps 'Browser RAM Tab Bloat Calculator' and the title keyword. No objection.

**Judge:** 'Live' is false for fixed estimates; removing one word keeps the keywords.

## TR-152 — CRM-event-retargeting_audience_hit (tools__test-lab) — **Approve with Guardrails**
Pages: tools__test-lab

**Proposed:** Remove TestLab_Runners_NoPurchase segment

**Challenger:** Strong, as TR-147. The Test Lab page asks visitors to run a privacy test while tagging them 'TestLab_Runners_NoPurchase' for retargeting. The contradiction is visible in source and undermines the very trust the test is meant to build.

**Defender** (CRM-event-retargeting_audience_hit nav.js:489; CL-P0-1): Same as TR-147: segment has no consumer since P0-1. Stop it; keep test_lab_benchmark_completed and test_lab_referral_shared.

**Judge:** The segment contradicts the trust the test is meant to build and feeds nothing.

**Guardrails:** Same edit as TR-147 (one nav.js change covers both). Keep test_lab_benchmark_completed and test_lab_referral_shared.

## TR-153 — CRM-event-test_lab_benchmark_completed (tools__test-lab) — **Approve with Guardrails**
Pages: tools__test-lab

**Proposed:** Keep event name; add blocking_score and stealth_score fields when checks are split

**Challenger:** Moderate. Keeping the event name and adding blocking_score and stealth_score fields only makes sense if the checks are split as the audit recommends (current checks reward the extension's own flag). Additive params do not break existing reports. The gain is honest measurement of what the test actually tests; it depends on the Test Lab rebuild, so it is low priority on its own.

**Defender** (CRM-event-test_lab_benchmark_completed test-lab.html:643): Harmless additive params. Keep event name and existing params so reports keep working.

**Judge:** Additive params, no report breaks.

**Guardrails:** Only with the Test Lab check split; keep event name and existing params, add blocking_score and stealth_score.

## TR-154 — CRM-event-test_lab_referral_shared (tools__test-lab) — **Approve with Guardrails**
Pages: tools__test-lab

**Proposed:** Create referral code on click, not on page load

**Challenger:** Moderate. test-lab.html:672-677 stores a device ID and POSTs /api/referral/create on every run, before the user chooses to share: personal-ish data collected with no intent. Moving the call to the click keeps the event and timing of test_lab_referral_shared; only the API call moves. Fewer junk referral codes, cleaner data, privacy-consistent.

**Defender** (CRM-event-test_lab_referral_shared test-lab.html:699; CRM-referral-ref): Mild concern: referral code creation on load guarantees the code exists before share; moving to click adds latency and a failure point. Guardrail: generate on click with a fallback that still fires test_lab_referral_shared even if /api/referral/create fails.

**Judge:** Stops storing device IDs and codes for visitors who never share.

**Guardrails:** Create the code on share click; if /api/referral/create fails, still fire test_lab_referral_shared and share a /test-lab link without ?ref= rather than block. Keep the event name.

## TR-155 — CRM-referral-ref (tools__test-lab) — **Approve**
Pages: tools__test-lab

**Proposed:** Disclose 180-day cap and 14-day referral trial

**Challenger:** Strong. The friend gets a 14-day trial while every other page says 7 days, and the +30 days per referral is capped at 180 days (server.js:837) but not shown. Undisclosed caps on rewards are a consumer-law and trust problem; the 14 vs 7 mismatch confuses (Mental Model). Copy-only disclosure; ?ref= mechanics unchanged.

**Defender** (CRM-referral-ref; CL-notes-SOT (7-day trial)): No objection. Copy-only disclosure; ?ref= mechanics unchanged.

**Judge:** Verified MAX_REFERRAL_BONUS_DAYS = 180 at server.js:837; disclosing the cap and the 14-day friend trial is copy only.

## TR-156 — SEO:h1 (tools__test-lab) — **Approve with Guardrails**
Pages: tools__test-lab

**Proposed:** H1 and meta: describe a detection test, drop "cookie banners" until a cookie check exists

**Challenger:** Strong. H1 and meta promise cookie-banner checks (test-lab.html:15) that do not exist among the 8 checks. Promising a test the page does not run is a false claim in search results. Describing what is actually tested matches intent to page; add 'cookie banners' back when a cookie check ships.

**Defender** (SEO-tools__test-lab h1/meta; handover.md section 6 (/test-lab not indexed at audit)): Low risk on an indexed but not-yet-ranking page. Keep 'Free Adblock Test' and 'Tracker' in the H1 (primary keyword). Dropping 'cookie banners' from meta is fine.

**Judge:** Promising a check the page does not run is a false claim in search results.

**Guardrails:** Keep 'Free Adblock Test' and 'Tracker' in the h1; remove 'cookie banners' from h1, meta, og and twitter descriptions (test-lab.html:13/27/35) and JSON-LD description until a cookie check exists.

## TR-157 — CRM-event-extension_uninstalled_feedback (uninstall) — **Approve with Guardrails**
Pages: uninstall

**Proposed:** Keep the event and reason param; drop the free-text 'site' param; add new reason values

**Challenger:** Strong. Free text typed into 'site' is sent to GA4 as an event parameter (uninstall.html:185; server.js:8382-8392 copies into ep.*), so emails or full URLs can reach Google, against GA4's PII policy and the privacy promise. Keeping the event and reason param preserves the churn report; new reasons ('Something else') fix Hick's Law mis-categorisation. Domain feedback can go to /api/support instead.

**Defender** (CRM-event-extension_uninstalled_feedback uninstall.html:185; CRM-uninstall-url): Accept. Keep event name and 'reason' param; the churn report depends on them. Map new reason values to existing buckets in reporting so historical churn mix stays comparable.

**Judge:** Free text can carry PII to GA4; the churn report stays comparable.

**Guardrails:** Keep event extension_uninstalled_feedback and the reason param; remove the free-text site param from the GA4 payload; map new reason values to existing buckets in reports.

## TR-158 — CRM-uninstall-url (uninstall) — **Approve**
Pages: uninstall

**Proposed:** No URL change

**Challenger:** No change proposed; guardrail only. The case is simply that improvements on /uninstall (TR-157, billing warning AT3) are safe because setUninstallURL keeps pointing at /uninstall. Nothing to argue against.

**Defender** (CRM-uninstall-url background.js:2200; CL-P1-5): No change proposed. Guardrail: setUninstallURL (background.js:2200) must keep pointing at /uninstall, which stays noindex.

**Judge:** No change; setUninstallURL keeps pointing at /uninstall, which stays noindex.

## TR-159 — CL-P1-5 (welcome) — **Approve**
Pages: welcome

**Proposed:** No change to noindex

**Challenger:** No change proposed; guardrail only. Noindex on /welcome is correct and stays. Recorded so that copy fixes on /welcome do not touch it.

**Defender** (CL-P1-5 notes.md section 2): No change proposed. /welcome stays noindex.

**Judge:** No change; /welcome stays noindex.

## TR-160 — CRM-event-welcome_friction_survey (welcome) — **Approve with Guardrails**
Pages: welcome

**Proposed:** Keep the event name; change the visible survey copy and optionally also POST the answer to /api/support

**Challenger:** Strong. The survey says the answer 'goes straight to me' (welcome.html:173) but it only calls sweeprTrackEvent into GA4. That is a false statement to a brand-new user. Either fix the copy or also POST to /api/support so it is true; event name stays. Honest microcopy on day 0 sets the tone for retention (Peak-End Rule).

**Defender** (CRM-event-welcome_friction_survey welcome.html:193; CRM-forms (/api/support)): Accept. Keep welcome_friction_survey (welcome.html:193). If POSTing to /api/support, mark those entries so they don't count as support tickets in CRM.

**Judge:** Verified the survey says the answer 'goes straight to me' but only sends a GA4 event.

**Guardrails:** Keep event welcome_friction_survey (welcome.html:193). Either change the copy to say the answer is recorded anonymously, or also POST to /api/support with category 'welcome_survey' so it is not counted as a ticket; the copy must match what ships.

## TR-161 — CRM-welcome (welcome) — **Approve with Guardrails**
Pages: welcome

**Proposed:** Link /welcome from the extension welcome, or retire it with a 301

**Challenger:** Moderate. /welcome has no inbound link: background.js:2207 opens the extension's own welcome.html and nothing links /welcome. An orphan lifecycle page wastes the build and splits onboarding (Flow). Linking it from the extension welcome or retiring it with a 301 to /download both resolve it. The 301 is simpler; noindex means no ranking loss either way.

**Defender** (CRM-welcome (extension/welcome.html + website/welcome.html); CRM-event-welcome_friction_survey welcome.html:193; CL-P1-5): Prefer linking over a 301. The registry lists /welcome as half of the CRM-welcome install hook (extension welcome + /welcome), and it hosts welcome_friction_survey (welcome.html:193), the only day-0 friction signal. A 301 to /download deletes that event source. Link it from the extension welcome (background.js:2207) instead; keep noindex per CL-P1-5. With noindex, neither option has ranking cost.

**Judge:** Verified nothing links to /welcome; linking keeps the only day-0 friction event that a 301 would remove.

**Guardrails:** Link /welcome from the extension welcome.html (opened at background.js:2207); do not 301. Keep noindex and welcome_friction_survey. Verify a fresh install shows a link to /welcome.

## TR-162 — CL-P1-5 / CL-notes-SOT (en-au, en-ca, en-ie, en-nz, faq__is-sweepr-deepblock-free) — **Approve**
Pages: en-au, en-ca, en-ie, en-nz, faq__is-sweepr-deepblock-free

**Proposed:** Change these descriptions (meta, og and twitter on all five pages, plus the JSON-LD WebPage description on the four en-* pages):
- en-au: "...across Australia with flat AUD pricing (A$54.99/yr or A$2.99 first month) across 5 devices." -> "...across Australia with AUD pricing (A$54.99/yr, same at renewal, or A$2.99 first month) across 5 devices."
- en-ca: "...in Canada with flat CAD pricing (CA$49.99/yr or CA$2.99 first month) across 5 devices." -> "...in Canada with CAD pricing (CA$49.99/yr, same at renewal, or CA$2.99 first month) across 5 devices."
- en-ie: "...in Ireland with flat EUR pricing (€34.99/yr or €1.99 first month) across 5 devices." -> "...in Ireland with EUR pricing (€34.99/yr, same at renewal, or €1.99 first month) across 5 devices."
- en-nz: "...in New Zealand with flat NZD pricing (NZ$59.99/yr or NZ$2.99 first month) across 5 devices." -> "...in New Zealand with NZD pricing (NZ$59.99/yr, same at renewal, or NZ$2.99 first month) across 5 devices."
- faq/is-sweepr-deepblock-free: "After Day 7, pick a flat plan from £1.99 first month or £29.99/yr." -> "After Day 7, pick a plan from £1.99 first month or £29.99/yr (same price at renewal)."

**Challenger:** "flat ... pricing" covered Monthly, which can change price under terms §5 (owner decision 1/2, 5 Dec 2026).

**Defender** (CL-P1-5; CL-notes-SOT): Held, noindex routes with no ranking at stake; keep the slug, title, h1, canonical, robots and noindex.

**Judge:** Approve. The wording now matches terms §3 and §5, and these routes are not in the sitemap.

**Guardrails:** Title, h1 and noindex unchanged; JSON-LD stays valid.
