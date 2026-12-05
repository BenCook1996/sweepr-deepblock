# ext__popup (chrome-extension://…/popup.html)

**File:** `extension/popup.html`  
**Grade:** D  
**Pillars:** A: D, B: D, C: D, D: D, E: D

**Rationale:** Up to four promo banners (milestone upsell, win-back/step-up, Suite cross-sell, review ask) can stack under the main CTA (popup.html:985-1030). They use fear framing ('threats') that counts unblocked ads, internal labels shown to users ('D90 Win-Back'), em-dashes and emoji, and a wrong saving: '6-Month Plan, Save 25%' when £19.99 vs 6 x £4.99 is 33%. Body text is mostly 9-11.5px. No render data; audited from source and CSS.

**Summary:** The core controls (site switch, Pause 5m, Hide Element) are well chosen, but the popup is turned into an ad slot for the product's own upsells, which is a poor look for an ad blocker.

> Audited from extension/popup.html, popup.js and CSS only; no render data exists for extension UI.

## AI tells and copy rewrites (draft round)

### ext__popup-AT1: tier badge (Hedged/neutral)
- Location: `extension/popup.html:876; popup.js:531`
- Before: "Free Preview"
- Draft: "Free plan"
- Status: draft (final pending Editorial Critic)

### ext__popup-AT2: primary CTA (Filler)
- Location: `extension/popup.html:944`
- Before: "Unlock Full Pro Protection"
- Draft: "Get Pro: £1.99 first month"
- Status: draft (final pending Editorial Critic)

### ext__popup-AT3: expired CTA (Em-dash)
- Location: `extension/popup.js:529`
- Before: "Trial Expired — Upgrade to Pro"
- Draft: "Trial ended. Get Pro to switch blocking back on"
- Status: draft (final pending Editorial Critic)

### ext__popup-AT4: expired subtitle (Feature-not-outcome)
- Location: `extension/popup.js:552-553`
- Before: "Your 7-day Pro trial ended. Upgrade to restore YouTube Shield, Cookie Auto-Reject, OTA Delta, RAM Tamer & 5-device sync."
- Draft: "Your 7-day trial has ended. Pro brings back YouTube ad blocking, cookie banner rejection and tab sleeping on up to 5 devices."
- Status: draft (final pending Editorial Critic)

### ext__popup-AT5: milestone upsell (A3) (Hype adjective)
- Location: `extension/popup.js:622-623`
- Before: "🔥 1,000 threats spotted — unlock Annual Pro or Complete Security Suite"
- Draft: "Sweepr DeepBlock spotted 1,000 ads and cookie banners. Pro blocks them all. See plans"
- Status: draft (final pending Editorial Critic)

### ext__popup-AT6: win-back banner (A4) (Filler)
- Location: `extension/popup.js:664-672`
- Before: "⚡ D30 Win-Back (1,234 threats spotted): 6-Month Plan — Save 25% / ⚡ D60 Win-Back: Annual Pro (£29.99/yr — 50% Savings Across 5 Devices) / 🛡️ D90 Win-Back: Complete Security Suite (DeepBlock+VPN+Cleaner) — Save 45%"
- Draft: "6 months of Pro for £19.99 (£3.33 a month) / A year of Pro for £29.99 (£2.50 a month) / Pro + Sweepr VPN + Sweepr Cleaner: £89.99 a year"
- Status: draft (final pending Editorial Critic)

### ext__popup-AT7: step-up banner (Em-dash)
- Location: `extension/popup.js:663`
- Before: "💡 Intro Month Ending (1,234 blocks, 56 cookies) — Switch to Annual Pro"
- Draft: "Your £1.99 month ends soon. Switch to a year for £29.99 and pay less than 3 months at £4.99."
- Status: draft (final pending Editorial Critic)

### ext__popup-AT8: cross-sell (A5) (Filler)
- Location: `extension/popup.js:711-713`
- Before: "🧹 20 idle tabs snoozed — Bundle DeepBlock Pro + Cleaner + VPN / Bundle & Save ↗"
- Draft: "(do not show during the trial or the first 30 paid days)"
- Status: draft (final pending Editorial Critic)

### ext__popup-AT9: review prompt (Filler)
- Location: `extension/popup.js:574`
- Before: "🎉 500 ads & pop-ups blocked! Enjoying DeepBlock?"
- Draft: "Sweepr DeepBlock has blocked 500 ads and pop-ups for you. Would you rate it in the store?"
- Status: draft (final pending Editorial Critic)

### ext__popup-AT10: host permission banner (Feature-not-outcome)
- Location: `extension/popup.html:883-884`
- Before: "Site access needed for page ad & cookie blocking / Grant Site Access"
- Draft: "Sweepr DeepBlock needs access to websites to block ads and cookie banners. The pages you visit are never sent anywhere. / Allow on all sites"
- Status: draft (final pending Editorial Critic)

### ext__popup-AT11: Chrome identity button (Filler)
- Location: `extension/popup.html:965`
- Before: "Verify with Chrome Google account"
- Draft: "Find my paid plan with my Google email"
- Status: draft (final pending Editorial Critic)

### ext__popup-AT12: force-update overlay (Hype adjective)
- Location: `extension/popup.html:1116-1117`
- Before: "Mandatory Update Required / A critical security and ad-blocking engine update is required to continue using SWEEPR Deepblock."
- Draft: "Update needed / A new version is ready. Update now to keep blocking working."
- Status: draft (final pending Editorial Critic)

### ext__popup-AT13: engine row (Hype adjective)
- Location: `extension/popup.html:1076`
- Before: "100% Silent Mode"
- Draft: "Hide on-page notices"
- Status: draft (final pending Editorial Critic)

### ext__popup-AT14: quick-fix chip (Filler)
- Location: `extension/popup.html:908`
- Before: "Pause 5m (Fix)"
- Draft: "Pause 5 min"
- Status: draft (final pending Editorial Critic)

## Proof of work to add

- Replace the 'threats spotted' counter with a per-site 'blocked on this page' list (top 3 blocked domains, e.g. doubleclick.net x4), read from the existing DNR matched-rules data. It proves the work on the page the user is looking at.

## Content / UX writing issues

- **Use Plain, Everyday Language** (Fail): 'OTA Delta', 'MV3 Shield Active', 'CMP', 'Engines' (popup.js:420, 553; popup.html:1046). Fix: Apply AT4; rename 'Engines' tab to 'Features'.
- **Provide Helpful Microcopy at Friction Points** (Fail): Host-permission banner and Google identity button give no reason or data statement (popup.html:883, 965). Fix: Apply AT10 and AT11; add a sub-line under AT11: 'Sends your Google email to my licence server once.'
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Emoji and urgency (🔥 ⚡ 🛡️ 🎉) in upsells (popup.js:574, 622-623, 664-672) vs calm sole-trader voice on the site. Fix: Remove emoji; plain sentences.
- **Eliminate Redundancy** (Needs Work): Hidden 'sr-compat' nodes (popup.html:925-933, 950, 1036-1037) are display:none dead markup (popup.html:765-767). Fix: Delete them and their JS references.

## UX law issues

- **Choice Overload** (Fail): Four promo slots (A3 popup.html:985, A4 :994, A5 :1003, review :1026) can show together under the upgrade CTA. Fix: Show at most one promo at a time, chosen by priority, and never while the user is on a site they just paused.
- **Cognitive Bias** (Fail): 'threats spotted' totals include adsSpotted (ads not blocked) (popup.js:611-616); 'Save 25%' for 6-month (popup.js:669) is wrong: £19.99 vs £29.94 is 33%; 'Save 45%' Suite claim has no basis on the site. Fix: Say 'ads and cookie banners'; compute savings from PRICING_BY_CURRENCY or state the per-month price instead (AT6).
- **Fogg Behavior Model** (Needs Work): Suite cross-sell fires for trial users after 150 blocks (popup.js:705 uses isPro, which is true in trial); milestone upsell at 100 for free users. Fix: Gate A5 to paid users after 30 days; gate A3 to day 5+ of trial or post-trial.
- **Fitts's Law** (Needs Work): popup.html CSS has 16 rules at 10px, 7 at 11px, 2 at 9px; banner dismiss buttons are '✕' glyphs. Fix: Minimum 12px text; 32px minimum dismiss targets with aria-label='Dismiss'.
- **Visibility of System Status** (Needs Work): Engine rows show the word 'PRO' in place of a switch state for locked features (popup.html:1058-1094). Fix: Show the switch state (on/off) with a small lock icon and 'Pro' label beside it.
- **Information Scent** (Needs Work): Footer 'Settings & Tabs' (popup.html:1036) opens 'Engines' / 'Lists & Tabs'. Fix: Label 'Settings' and tabs 'Features' / 'Site lists'.

## Responsive

- **desktop**: Fixed 360px popup with 9-11.5px text (evidence: popup.html:46-50 width 360px; font-size counts from CSS). Fix: Raise base text to 13px and labels to 12px minimum; keep 360px width.
- **desktop**: Shortcut hints only appear on hover or focus (evidence: popup.html:297-299 .has-kbd-tooltip:hover). Fix: Fine for desktop; also list shortcuts once in Settings so keyboard-only and touch users can find them.

## Privacy and pricing

- Savings figures are wrong or unbacked in paid prompts (evidence: popup.js:669 'Save 25%' (actual 33%), :665 'Save 45%' (no comparison on site)). Fix: Use AT6 per-month prices.
- Google identity auto-check runs at install without a click; the popup button implies it only happens on request (evidence: extension/background.js:2172, 2240 (interactive:false); popup.html:965). Fix: Run only on click; add the data sub-line.

## SaaS lifecycle

- **Expansion/Advocacy**: Cross-sell and annual step-up shown before or during the first paid month (evidence: popup.js:650-720). Fix: One promo at a time; Suite only after 30 paid days.
- **Retention/Renewal**: Win-back labels 'D30/D60/D90 Win-Back' are internal CRM names shown to users (evidence: popup.js:664-672). Fix: Use AT6 copy; keep the winback= URL params.
- **Onboarding**: Host-permission rescue is correct in intent but the copy does not reassure (evidence: popup.html:882-885). Fix: AT10.

## Technical / SEO

None flagged.

## What to delete / cut

- Hidden 'sr-compat' compatibility nodes (popup.html:925-933, 950, 1036-1037): display:none dead DOM.
- Suite cross-sell card during trial (popup.html:1003-1009 / popup.js:695-725): upsell before value.
- Emoji in all promo strings (popup.js:574, 622-623, 664-672, 711-713).
- 'Mandatory Update Required' fear wording (popup.html:1116-1117).

## Registry conflicts (to tribunal)

- `CRM-ab-paywall`: Change variant subtitle text '14-Day 100% Risk-Free Guarantee · 1-Click Portal Cancel' (popup.js:557) to 'Full refund within 14 days. Cancel in 1 click.'. Why: Copy only; keep variant id variant_b_risk_free_14d and impression event
- `CRM-checkout-plan-param`: Keep order?plan=, winback= and utm_source values in A3/A4/A5 links; change only visible text. Why: Attribution must survive the copy change

## Actions

- **P0** Fix the wrong savings figures [extension/popup.js] Pillar A, Cognitive Bias, effort Low, impact High. Replace 'Save 25%'/'Save 45%' with per-month prices (AT6).
- **P0** Show at most one promo banner at a time [extension/popup.js] Pillar D, Choice Overload, effort Low, impact High. Priority: expired-trial CTA > step-up > milestone > review > cross-sell; render the first eligible only.
- **P1** Rewrite permission and Google identity microcopy [extension/popup.html] Pillar B, Provide Helpful Microcopy at Friction Points, effort Low, impact High. AT10, AT11.
- **P1** Gate cross-sell and milestone upsells by tenure [extension/popup.js] Pillar E, Fogg Behavior Model, effort Low, impact Med. A5: paid >= 30 days; A3: trial day >= 5 or post-trial.
- **P2** Raise minimum text size to 12px and delete dead nodes [extension/popup.html] Pillar C, Fitts's Law, effort Low, impact Med. CSS pass; delete sr-compat nodes.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### ext__popup-AT1 (tier badge, `extension/popup.html:876; popup.js:531`)
- **Before:** Free Preview
- **Final:** Free plan
- **Iteration note:** R1 approved: 'Free Preview' to 'Free plan'.

### ext__popup-AT2 (primary CTA, `extension/popup.html:944`)
- **Before:** Unlock Full Pro Protection
- **Final:** Get Pro
- **Iteration note:** R1 caught a GBP-only price shown to all users; R2 approved a price-free label.

### ext__popup-AT3 (expired CTA, `extension/popup.js:529`)
- **Before:** Trial Expired — Upgrade to Pro
- **Final:** Trial ended. Get Pro to switch blocking back on
- **Iteration note:** R1 approved: em-dash removed; verified blocking really stops after the trial.

### ext__popup-AT4 (expired subtitle, `extension/popup.js:552-553`)
- **Before:** Your 7-day Pro trial ended. Upgrade to restore YouTube Shield, Cookie Auto-Reject, OTA Delta, RAM Tamer & 5-device sync.
- **Final:** Your 7-day trial has ended. Pro brings back YouTube ad blocking, cookie banner rejection and tab sleeping on up to 5 devices.
- **Iteration note:** R1 approved: internal feature names replaced with what the user loses.

### ext__popup-AT5 (milestone upsell (A3), `extension/popup.js:622-623`)
- **Before:** 🔥 1,000 threats spotted — unlock Annual Pro or Complete Security Suite
- **Final:** Sweepr DeepBlock spotted 1,000 ads and cookie banners. On Free it only counts them. Pro blocks them. See plans
- **Iteration note:** R1 cut the 'blocks them all' overclaim and explained Free; R2 approved.

### ext__popup-AT6 (win-back banner (A4), `extension/popup.js:664-672`)
- **Before:** ⚡ D30 Win-Back (1,234 threats spotted): 6-Month Plan — Save 25% / ⚡ D60 Win-Back: Annual Pro (£29.99/yr — 50% Savings Across 5 Devices) / 🛡️ D90 Win-Back: Complete Security Suite (DeepBlock+VPN+Cleaner) — Save 45%
- **Final:** 6 months of Pro costs less per month than paying monthly. See price / A year of Pro costs less per month than 6 months. See price / Pro + Sweepr VPN + Sweepr Cleaner in one yearly plan. See price
- **Iteration note:** R1 caught hard-coded GBP; R2 approved currency-neutral comparisons.

### ext__popup-AT7 (step-up banner, `extension/popup.js:663`)
- **Before:** 💡 Intro Month Ending (1,234 blocks, 56 cookies) — Switch to Annual Pro
- **Final:** Your first month of Pro ends soon. A year of Pro costs less per month than paying monthly. See price
- **Iteration note:** R1 caught wrong maths (£29.99 is not less than 3 x £4.99); R2 approved a true comparison.

### ext__popup-AT8 (cross-sell (A5), `extension/popup.js:711-713`)
- **Before:** 🧹 20 idle tabs snoozed — Bundle DeepBlock Pro + Cleaner + VPN / Bundle & Save ↗
- **Final:** Sweepr DeepBlock put {n} idle tabs to sleep. Pro + Sweepr VPN + Sweepr Cleaner come in one yearly plan. / See the Suite
- **Iteration note:** R1 asked for copy beyond a display rule; R2 approved, display rule kept as a dev note.

### ext__popup-AT9 (review prompt, `extension/popup.js:574`)
- **Before:** 🎉 500 ads & pop-ups blocked! Enjoying DeepBlock?
- **Final:** Sweepr DeepBlock has blocked 500 ads and pop-ups for you. Would you rate it in the store?
- **Iteration note:** R1 approved: cut the emoji and 'Enjoying DeepBlock?' for a direct ask.

### ext__popup-AT10 (host permission banner, `extension/popup.html:883-884`)
- **Before:** Site access needed for page ad & cookie blocking / Grant Site Access
- **Final:** Sweepr DeepBlock needs access to websites to block ads and cookie banners. It never sends me the pages you visit. / Allow on all sites
- **Iteration note:** R1 caught a false 'never sent anywhere' (Chrome Sync); R2 approved 'never sends me'.

### ext__popup-AT11 (Chrome identity button, `extension/popup.html:965`)
- **Before:** Verify with Chrome Google account
- **Final:** Find my paid plan with my Google email
- **Iteration note:** R1 approved: 'Verify with Chrome Google account' became the user's goal.

### ext__popup-AT12 (force-update overlay, `extension/popup.html:1116-1117`)
- **Before:** Mandatory Update Required / A critical security and ad-blocking engine update is required to continue using SWEEPR Deepblock.
- **Final:** Update needed / A new version is ready. Update now to keep blocking working.
- **Iteration note:** R1 approved: removed alarm words from the forced-update overlay.

### ext__popup-AT13 (engine row, `extension/popup.html:1076`)
- **Before:** 100% Silent Mode
- **Final:** Quiet mode / No pop-up notices or block count on the icon
- **Iteration note:** R1 cut a title that repeated its subline; R2 approved.

### ext__popup-AT14 (quick-fix chip, `extension/popup.html:908`)
- **Before:** Pause 5m (Fix)
- **Final:** Pause 5 min
- **Iteration note:** R1 approved: '(Fix)' clutter removed.
