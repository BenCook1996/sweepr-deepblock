# P1-15 plan: Rewrite /setup CTA and Next Steps blocks with the aiTells finals

LANE: `/home/claude/wt/L6` (branch HEAD 2564c35, after P1-12/13/14). Data extract used for this plan: `CACHE/impl/P1-15/extract.json`.

## Goal and findings closed

Action fix (actions.json): "Replace the template CTA paragraph and the Next Steps grid with the per-page aiTells final copy: one primary install button and one text link to /pricing." Principle: Eliminate Redundancy; Hick's Law.

Today every /setup page ends with two near-identical closing zones: a CTA card ("Block Ads, Cookie Banners & Trackers Across 5 Devices" + the 50-word 36,019-rule paragraph + "Download Extension" and "Compare Pro Plans" buttons) and a 3-card "Next Steps" grid (test lab first, "Install in 1 click", "Keep renewals flat"). Both offer download and pricing.

Findings closed (page audits, `CACHE/pages/<slug>.json`):
- Every target page: aiTells "closing CTA block h2", "closing CTA block paragraph" (type Swap Test fail / Feature-not-outcome), "Next Steps card 2 body" (Filler: "Install in 1 click with no credit card needed."), "Next Steps card 3 body" (Hedged/neutral: "Keep renewals flat with 1-click portal cancellation.").
- contentIssues "Eliminate Redundancy" (e.g. setup__google-chrome-manifest-v3: "The 36,019-rule breakdown ... again in the CTA block ... Three CTA zones close the page"; setup: "CTA block and Next Steps both offer download and pricing").
- uxLawIssues "Serial Position Effect" (Next Steps puts the test lab before install), "Occam's Razor" (CTA block + Next Steps), deleteList item "Closing CTA block section ... duplicates Next Steps".
- setup (hub) uxLawIssues "Choice Overload" partly: Suite button moved out of the hero per TR-48.
- Also removes the "Run 8/8 Adblock Test Lab" card title from 15 pages (P0-8 theme: no "8/8" proof framing).

## Scope: 16 files

Edit (16): `website/setup/` arc-browser-windows-mac, brave-browser-deepstealth, chromium-linux-ubuntu, floorp-browser-firefox-fork, google-chrome-manifest-v3, kiwi-browser-android, librewolf-hardened-firefox, microsoft-edge-windows-11, mozilla-firefox-desktop-android, opera-gx-gaming-browser, orion-browser-macos-ios, ungoogled-chromium-mv3, vivaldi-power-user-browser, waterfox-privacy-browser, zen-browser-privacy-tabs (15 browser guides) + `index.html` (hub).

DO NOT TOUCH (protected winners): `website/setup/thorium-chromium-browser.html`, `website/setup/brave-macos-apple-silicon.html`. `git diff --stat` must show no change to these two.

## Design (one closing block per page)

Merge the CTA card and the Next Steps grid into ONE section that keeps the `aria-labelledby="nextStepHeading"` hook (required by tests: tier1 T1-11, tier3 T3-14, tier4 T4-10 assert `section[aria-labelledby="nextStepHeading"]` exists on all /setup pages). It sits where the Next Steps section is now (last block in `<main>`, after "Related Browser Setups & Guides"). The old CTA card section is deleted.

### Step A (15 browser guides): delete the old CTA card

Locate by content (one per file): the `<section class="glass-card p-6 sm:p-8 bg-white border border-emerald-200 rounded-2xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">` ... `</section>` that contains the `SWEEPR Deepblock v1.4.1` pill, the h2 "Block Ads, Cookie Banners &amp; Trackers Across 5 Devices", the "36,019 static declarativeNetRequest rules (...)" paragraph and the two buttons "Download Extension" / "Compare Pro Plans". Delete the whole section (plus the blank line after it). Regex that matches exactly one per file: `<section class="glass-card p-6 sm:p-8 bg-white border border-emerald-200 rounded-2xl shadow-sm flex[^"]*">.*?</section>\n\n?` (DOTALL). Assert count == 1 before replacing.

Run Step A before Step B in each file (the new section reuses the card classes, but it starts with `aria-labelledby`, so the Step A regex `<section class="glass-card ...` will not match it either way).

### Step B (15 browser guides): replace the Next Steps section

Locate: `<section aria-labelledby="nextStepHeading" ...>` ... `</section>` (the 3-card grid "1. Verify Now / 2. Try Free / 3. Compare Plans"; identical template in every file, indentation varies). Regex: `[ \t]*<section aria-labelledby="nextStepHeading".*?</section>` (DOTALL), count == 1. Replace with this exact markup (4-space indent, to match siblings):

```html
    <section aria-labelledby="nextStepHeading" class="glass-card p-6 sm:p-8 bg-white border border-emerald-200 rounded-2xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
      <div class="space-y-2 max-w-2xl">
        <h2 id="nextStepHeading" class="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">{H2}</h2>
        <p class="text-sm text-gray-600 leading-relaxed">{P} Cancel in 1 click from your account.</p>
      </div>
      <div class="flex flex-col gap-2 shrink-0 w-full md:w-auto">
        {INSTALL_ANCHOR}
        <a href="/pricing" class="inline-flex items-center justify-center min-h-[44px] text-sm font-semibold text-emerald-700 underline">See all plans and prices</a>
      </div>
    </section>
```

- `{H2}` = the page's aiTells "closing CTA block h2" final (table below). HTML-escape `&` as `&amp;`; apostrophe may stay literal.
- `{P}` = the page's aiTells "closing CTA block paragraph" final, then the sentence "Cancel in 1 click from your account." (taken verbatim from each page's approved "Next Steps card 3 body" final; it keeps the 1-click-cancel reassurance that card carried).
- `{INSTALL_ANCHOR}` = a copy of the page's existing step-1 install button inside `<ol class="list-decimal ...">` (added by P1-12): same `href`, same `target="_blank" rel="noopener noreferrer"` when present, same inner text, but class `btn btn-go px-5 py-3 rounded-xl font-bold text-sm justify-center no-underline`. Copy it programmatically from the file (first `<a ... class="btn btn-go ...">` inside the first `<ol class="list-decimal`), then assert it equals the table below. This keeps install tracking: nav.js:504-538 fires `extension_install_started` for chromewebstore / addons.mozilla.org / `/download*` hrefs and `cta_click` for `/pricing`. No event names or params change.
- The "SWEEPR Deepblock v1.4.1" pill is NOT carried over (wrong brand casing; version already shown in #glueStatusCard).
- The test lab card is dropped: every target page still links `/tools/test-lab` in #glueStatusCard and/or install step 4 (verified: 1-3 links per page in `<main>` outside Next Steps; tier1 T1-11 only needs one).
- The "Next Steps card 2 body" finals are superseded: their content (store name + no card) is in the paragraph final. Mention this in exec.md.

### Per-page copy and install anchor (15 guides)

| File | {H2} (aiTell id) | {P} (aiTell id) | Install anchor href / text |
|---|---|---|---|
| arc-browser-windows-mac | One licence: Arc now, Zen after 22 December (AT9) | Add it to Arc from the Chrome Web Store and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT10) | CWS / `Add to Arc &rarr;` |
| brave-browser-deepstealth | Keep Shields on Standard and add the Reject clicks (AT10) | Add it to Brave from the Chrome Web Store and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT11) | CWS / `Add to Brave &rarr;` |
| chromium-linux-ubuntu | Snap, Flatpak or ZIP: one licence, 5 devices (AT7) | Add it to Chromium from the Chrome Web Store, or load the offline ZIP, and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT8) | CWS / `Add to Chromium &rarr;` |
| floorp-browser-firefox-fork | Floorp on Firefox 128 or newer: one licence, 5 devices (AT10) | Add it to Floorp from Firefox Add-ons and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT11) | AMO / `Add to Floorp &rarr;` |
| google-chrome-manifest-v3 | One licence: Chrome, your Chromebook and 3 more devices (AT12) | Add it to Chrome from the Chrome Web Store and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT13) | CWS / `Add to Chrome &rarr;` |
| kiwi-browser-android | Leaving Kiwi? One licence covers 5 devices (AT8) | Add it to Firefox for Android from Firefox Add-ons and get 7 days of Pro, no card. Tab sleep works on desktop only. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT9) | AMO / `Add to Firefox for Android &rarr;` |
| librewolf-hardened-firefox | Swap LibreWolf's uBlock Origin for one licence, 5 devices (AT7) | Add it to LibreWolf from Firefox Add-ons and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT8) | AMO / `Add to LibreWolf &rarr;` |
| microsoft-edge-windows-11 | One licence: Edge on Windows 11 or Mac, plus 4 more devices (AT8) | Add it to Edge from Edge Add-ons and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT9) | Edge Add-ons (microsoftedge.microsoft.com/addons/detail/pbidlabhfmaoghmofkaegcgjgmaajhop) / `Add to Edge &rarr;` |
| mozilla-firefox-desktop-android | One licence: Firefox on desktop and Android, 5 devices (AT8) | Add it from Firefox Add-ons and get 7 days of Pro, no card. Tab sleep works on desktop only. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT9) | AMO / `Add to Firefox &rarr;` |
| opera-gx-gaming-browser | One licence: GX on your gaming PC and 4 more devices (AT7) | Add it to Opera GX from Opera Add-ons and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT8) | Opera Add-ons / `Add to Opera &rarr;` |
| orion-browser-macos-ios | Orion on Mac: experimental, but one licence covers 5 devices (AT9) | Add it to Orion on your Mac from Firefox Add-ons and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT10) | AMO / `Add to Orion &rarr;` |
| ungoogled-chromium-mv3 | ZIP or chromium-web-store: one licence, 5 devices (AT7) | Load the offline ZIP in Ungoogled Chromium and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT8) | `/download` (no target) / `Get the offline ZIP &rarr;` |
| vivaldi-power-user-browser | Idle tabs in your Tab Stacks sleep: one licence, 5 devices (AT7) | Add it to Vivaldi from the Chrome Web Store and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT8) | CWS / `Add to Vivaldi &rarr;` |
| waterfox-privacy-browser | Waterfox on Firefox 128+: one licence, 5 devices (AT6) | Add it to Waterfox from Firefox Add-ons and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT7) | AMO / `Add to Waterfox &rarr;` |
| zen-browser-privacy-tabs | Moving from Arc to Zen? Bring the same licence (AT8) | Add it to Zen from Firefox Add-ons and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund. (AT9) | AMO / `Add to Zen &rarr;` |

CWS = `https://chromewebstore.google.com/detail/sweepr-deepblock-ad-cooki/bkdfhdgmglfancgpkcbdceinfdlccmpc`; AMO = `https://addons.mozilla.org/firefox/addon/sweepr-deepblock/`; Opera = `https://addons.opera.com/en/extensions/details/sweepr-deepblock/`. Source of truth for the strings: the `final` field of the named aiTell in `CACHE/pages/setup__<file>.json` (read them from JSON rather than retyping).

### Step C: hub `website/setup/index.html`

C1. Delete the old CTA card section (h2 "Zero Ads. Automated Cookie Auto-Reject. 36,019 Static MV3 Rules.", paragraph "Protect up to 5 browsers/devices ...", buttons "Download Extension" + "Compare Plans"). Same regex as Step A, count == 1.

C2. Replace the Next Steps section (same regex as Step B) with the Step B template using:
- {H2} = setup-AT7 final: `One licence covers 5 devices on Chrome, Edge, Brave, Opera and Firefox`
- paragraph (whole `<p>` text, no extra sentence appended; it already has the cancel line) = setup-AT9 final + " " + setup-AT10 final: `Get it from the Chrome Web Store, Edge Add-ons, Opera Add-ons or Firefox Add-ons. No card needed. £1.99 for month one, then £4.99 a month or £29.99 a year. Cancel in 1 click from your account.`
- install anchor: `<a href="/download" class="btn btn-go px-5 py-3 rounded-xl font-bold text-sm justify-center no-underline">Download Extension</a>` (href and label unchanged from the old hub CTA; no new funnel params).
- pricing text link as in the template.

C3. TR-48: move (do not delete) the hero Suite button. Remove from the hero button row (`<div class="flex flex-wrap gap-3 pt-2">`) this exact line:
`<a href="/order?plan=suite_annual" rel="nofollow" class="btn px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs sm:text-sm border border-amber-200 no-underline">Complete Suite (£89.99/yr)</a>`
and insert, directly after the closing `</section>` of the "Android Mobile &amp; Migration Advisories" section (the last browser-list section, containing `/setup/kiwi-browser-android`) and before the FAQ section:

```html
    <div class="flex flex-wrap items-center gap-3 text-sm text-gray-700">
      <span>Want Sweepr VPN and Sweepr Cleaner as well?</span>
      <a href="/order?plan=suite_annual" rel="nofollow" class="btn px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs sm:text-sm border border-amber-200 no-underline">Complete Suite (£89.99/yr)</a>
    </div>
```
Keep the anchor byte-identical (href, rel, class, text) so `select_item` (nav.js:527) keeps the same `destination` and `cta_text`, making the 14-day before/after comparison clean. The lead-in uses only BRIEF facts (Suite = Pro + Sweepr VPN + Sweepr Cleaner).

Leave the rest of the hub hero (Download, View Pro & Suite Pricing, Run Live Test Lab), the "Explore SWEEPR Deepblock Directories & Tools" block, the Ground Truth callout, FAQs and h1 unchanged (other actions: P1-33, P0-12, and the hub's own regroup/hero actions).

## Guardrails to honour

- TR-48 (quote): "Move the /order?plan=suite_annual button below the browser list; do not delete it. Keep the exact param. Compare select_item with source_page=/setup for 14 days before and after." -> Step C3; comparison is an owner step.
- TR-51 (quote): "Set each page's TechArticle dateModified to the real last-edit date (git). Replace the AggregateOffer with one Offer: price 1.99 GBP, description 'First month, then £4.99/month' ... Never add ratings or reviews ... Exclude thorium and brave-macos-apple-silicon." -> NOT part of this action's fix (it belongs to P2-4, structured-data clean-up). Do not edit any `<script type="application/ld+json">` in this action; do not add ratings. Note in exec.md that TR-51 is deferred to P2-4.
- Protected winners: thorium-chromium-browser and brave-macos-apple-silicon untouched (slug/title/h1/body).
- No change to `<title>`, `<h1>`, meta, canonical, hreflang, JSON-LD, sitemap, IndexNow, noindex.
- Keep analytics event names and funnel params: no new `?plan=`/`?install=`/`?ref=`/`&src=`; reuse existing hrefs exactly.
- Do not touch the mobile sticky bar / copy-install-link fallback (P1-14) or the install steps/permission note (P1-12/P1-13).
- House style: all new copy above is either an approved final or short plain UI text ("See all plans and prices", "Want Sweepr VPN and Sweepr Cleaner as well?"). No em-dashes, brand "Sweepr DeepBlock".
- No `git stash` (use a throwaway worktree for any baseline run).

## Tests

1. Targeted node/python check (write to `/tmp`, not the repo), for the 16 edited files:
   - exactly 1 `aria-labelledby="nextStepHeading"` section, containing exactly 1 `btn btn-go` anchor and exactly 1 `href="/pricing"` anchor, and no other links;
   - 0 matches for: `Compare Pro Plans`, `>Next Steps</h2>`, `Run 8/8 Adblock Test Lab`, `Install in 1 click with no credit card needed`, `Keep renewals flat`, `Block Ads, Cookie Banners &amp; Trackers Across 5 Devices`, `Zero Ads. Automated Cookie Auto-Reject`, `rounded-2xl shadow-sm flex flex-col md:flex-row` outside the nextStepHeading section;
   - h2 text equals the aiTells final (unescaped) and the `<p>` starts with the paragraph final;
   - install anchor href equals the step-1 anchor href;
   - `<main>` still contains `/tools/test-lab`;
   - hub: `order?plan=suite_annual` appears exactly once in the file, after the `/setup/kiwi-browser-android` link and before "Frequently Asked Questions", and not inside the hero `<header>`;
   - no `—` (em-dash) in the new section text.
2. `git -C /home/claude/wt/L6 diff --stat -- website/setup/thorium-chromium-browser.html website/setup/brave-macos-apple-silicon.html` is empty; diff touches only the 16 files.
3. Heading skips 0 on the 16 files (`analyzeHeadings` from `tests/e2e-seo-master/lib/master-harness.mjs`).
4. `node scripts/technical-seo-audit.mjs`
5. `node scripts/schema-pricing-parity-audit.mjs` (visible prices still match: £1.99 / £4.99 / £29.99 / £89.99).
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template change on 16 pages; T1-11, T3-14, T4-10 cover the nextStepHeading hook). Compare failures against a baseline worktree (`git -C /home/claude/wt/L6 worktree add /tmp/base-P1-15 HEAD`, then remove) so pre-existing failures are not blamed on this change.
7. Afterwards: `git -C /home/claude/wt/L6 checkout -- data/ && rm -rf /home/claude/wt/L6/extension/_metadata` before handing over.

## Owner steps

- TR-48 monitoring: in GA4 (first-party /metrics), compare `select_item` events with `source_page=/setup` and `destination=/order?plan=suite_annual` for the 14 days before and the 14 days after this ships. If it drops materially, review placement. This is monitoring, not a blocker for the code change.

## Pages likely to change grade (conservative)

No letter-grade change expected. Each target page keeps other open issues (FKGL > 8 in Direct Answer/architecture copy, remaining "SWEEPR Deepblock" casing in FAQs/schema, Related block, hero/hub structure, schema items for P2-4). Record as resolved with grade unchanged:
- 15 guides: resolved = aiTells "closing CTA block h2", "closing CTA block paragraph", "Next Steps card 2 body", "Next Steps card 3 body"; uxLaw "Serial Position Effect" (Next Steps order); contentIssue "Eliminate Redundancy" (two closing CTA zones) partly; deleteList "Closing CTA block section".
- setup (hub, D): resolved = setup-AT7, setup-AT9, setup-AT10; deleteList "Closing CTA section"; TR-48 Suite button move (part of "Choice Overload"). Grade stays D.
