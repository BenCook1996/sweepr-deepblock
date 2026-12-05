# P0-12 plan: Correct every claim that Safari is live

LANE: /home/claude/wt/L4 (all edits there only). Re-locate every edit by the quoted text, not the line number.

## Goal and findings closed

Canonical fact (BRIEF.md, CL-notes-SOT): live on Chrome, Edge, Brave, Opera, Firefox (desktop + Android). Safari: in App Store review (not live).

Findings closed:
- ios-app: "lists Safari as 'Available Now' on desktop and says the Safari extension 'shipped'" (AT1, AT2, AT3; action "Fix Safari status copy").
- vs__pie-adblock: privacyPricing "Safari listed as live" (AT8).
- vs__brave-shields: "Remove the false Safari availability claim" (AT3).
- vs__ghostery-privacy-ad-blocker: privacyPricing "Safari listed as live in my column" (AT5).
- vs__windscribe-robert-adblock: privacyPricing "Safari listed as live" (AT7).
- vs: privacyPricing "Safari listed as live twice" (:169, :259; AT7).
- setup: "Remove all false Safari/iOS availability claims from the hub" (lines 175, 186, 229, 233; AT2, AT3, AT5, AT6).
- setup__mozilla-firefox-desktop-android: "Remove the false iOS Safari advice" (AT2, AT3).
- setup__orion-browser-macos-ios: false Safari availability (AT1, AT7). The "unproven test claim" part of that page's action is NOT in scope.
- setup__zen-browser-privacy-tabs: "Remove Safari from the live-browser list in step 4" (AT5).
- benchmarks: privacyPricing "Safari claimed live in the lede and methodology" (TR-6).
- terms: "a false claim that Safari on macOS and iOS is covered" (AT2). The unsourced "391" figure is NOT in scope.
- guides__how-to-automatically-reject-cookie-banners-uk: "Cross-page fact conflict: Safari listed as shipping" (AT3).
- faq__is-safari-supported-yet: contentIssue "no 'tell me when it ships' route" (closed the TR-25 way: support form with preset subject) and the broken promise "I never list Safari as live" (fixed by the ios-app edit).
- solutions__1337x-torrent-indexer-block-video-ads: "Safari listed as installable" and "'150+' vs 160 CMPs" (TR-119).
- README.md: Safari listed under "Official Browser Extension Listings" as "distributed via /download".

Site-wide check done: other Safari mentions (index.html, ai-info.html, releases.html, en-*/index.html, faq/index.html, download.html, solutions/investing-tradingview...) already say "in review"; the UA-sniff `ua.indexOf('Safari/')` lines in setup/brave-macos-apple-silicon.html and setup/thorium-chromium-browser.html are code, not claims. Do not touch them.

## Exact changes (15 files)

### 1. website/ios-app.html (4 edits)
a) Find:
`<span>Desktop Extension (Chrome / Edge / Firefox / Safari / Brave)</span><span style="color:var(--accent-fg)">Available Now</span>`
Replace with:
`<span>Desktop: Chrome, Edge, Brave, Opera and Firefox</span><span style="color:var(--accent-fg)">Live</span>`

b) Find:
`<span>Native iOS Safari Web Extension (v1.4.1)</span><span style="color:var(--accent-fg)">App Store Submission in Progress</span>`
Replace with:
`<span>Safari (Mac, iPhone and iPad)</span><span style="color:var(--muted)">Waiting for App Store approval</span>`

c) Find:
`<div>• <strong>iOS &amp; macOS Safari Web Extension (v1.4.1):</strong> Native Safari Web Extension shipped in v1.4.1 (App Store submission in progress), covered under your 5-device Pro license and no-card 7-day full Pro trial.</div>`
Replace with (AT2 final):
`<div>• <strong>Safari on Mac and iPhone:</strong> The Safari version is built and waiting for App Store approval. When it goes live, your Pro licence covers it as one of your 5 devices.</div>`

d) JS iOS branch in `refreshMobileShieldStatus`:
- `if (headline) headline.textContent = 'Native Safari Web Extension (v1.4.1)';` -> `if (headline) headline.textContent = 'Safari: waiting for App Store approval';`
- `msg.textContent = 'SWEEPR Deepblock v1.4.1 ships a native Safari Web Extension for macOS & iOS (App Store submission in progress), plus Chrome/Edge/Firefox on desktop and Firefox for Android.';` -> `msg.textContent = 'Sweepr DeepBlock for iPhone and iPad is waiting for App Store approval. Today you can use it on a computer in Chrome, Edge, Brave, Opera or Firefox.';` (AT3 final)
- `if (orbLabel) orbLabel.textContent = 'SAFARI v1.4.1';` -> `if (orbLabel) orbLabel.textContent = 'SAFARI IN REVIEW';`
Leave the "iOS Safari / v1.4.1 Web Extension (App Store Review)" metric box (already accurate). Do NOT touch the GTM load, viewport or missing h1 (other actions).

### 2. website/vs/pie-adblock.html
In the "Supported Browsers" row, find cell text
`Chrome, Edge, Firefox (Desktop &amp; Android), Safari (macOS &amp; iOS), Brave, Opera`
Replace with (AT8 final): `Chrome, Edge, Brave, Opera, Firefox (desktop and Android). Safari is in App Store review.`

### 3. website/vs/brave-shields.html
Find `Chrome, Edge, Firefox (Desktop &amp; Android), Safari (macOS &amp; iOS), Brave, Opera (5 devices)`
Replace with (AT3 final): `Chrome, Edge, Brave, Opera, Firefox (desktop and Android). Safari is in App Store review.`

### 4. website/vs/ghostery-privacy-ad-blocker.html
In the "Browsers" row, find our cell `Chrome, Edge, Firefox (Desktop &amp; Android), Safari (macOS &amp; iOS), Brave, Opera`
Replace with (AT5 final): `Chrome, Edge, Brave, Opera, Firefox (desktop and Android). Safari is in App Store review.`
Do NOT change Ghostery's cell (AT6 is a separate item).

### 5. website/vs/windscribe-robert-adblock.html
Find `Browser only (Chrome, Edge, Firefox, Safari macOS &amp; iOS, Brave, Opera; no-card 7-day full Pro trial)`
Replace with (AT7 final): `Browser only: Chrome, Edge, Brave, Opera, Firefox (desktop and Android). Safari is in App Store review.`

### 6. website/vs/index.html (2 edits)
a) In the :169 paragraph find
`across Chrome, Edge, Firefox (128.0+ Desktop and Android), Safari (macOS and iOS), Brave, and Opera for 5 devices.`
Replace with
`across Chrome, Edge, Brave, Opera and Firefox (128.0+, desktop and Android) for 5 devices. Safari is in App Store review.`
Leave every number in that paragraph (36,019, 160, 229 etc.) untouched.
b) Find `Try the extension with a no-card 7-day full Pro trial across Chrome, Edge, Firefox, Safari, Brave, or Opera plus a 14-day money-back guarantee and zero Year-2 price hikes.`
Replace with (vs-AT7 final): `Try every Pro feature free for 7 days, no card, on Chrome, Edge, Brave, Opera or Firefox. Safari is in App Store review. 14-day refund if you pay and change your mind.`

### 7. website/setup/index.html (4 edits, finals from setup.json)
a) :175 hero paragraph text `Every browser engine handles content blocking differently—from Chrome, ... and Apple Safari (macOS &amp; iOS).` (whole inner text) -> `It is live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Forks of those use the same stores. Safari is in App Store review.` (AT2; also removes the em-dash). Keep the `<p>` tag and classes.
b) :186 `<p>Verified distribution channels: ... and offline <code>.zip</code> at <a href="/download" ...>/download</a>.</p>` -> `<p>Where to get it: Chrome Web Store, Edge Add-ons, Opera Add-ons, Firefox Add-ons (desktop and Android) or the offline ZIP at <a href="/download" class="text-emerald-700 underline font-semibold">/download</a>. Safari: in App Store review, not live yet.</p>` (AT3; keeps the existing /download link).
c) :229 FAQ answer (under "Which browsers officially support SWEEPR Deepblock v1.4.1?") -> `It is live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Chromium browsers such as Vivaldi install from the Chrome Web Store; Firefox forks such as Zen use Firefox Add-ons. Safari is in App Store review.` (AT5)
d) :233 FAQ answer (under "Does SWEEPR Deepblock work on iOS or Apple browsers today?") -> `Not yet. The Safari version is in App Store review, so there is nothing to install on iPhone or iPad today. On a Mac, use Chrome, Edge, Brave or Firefox.` (AT6)
Check the page for any FAQPage JSON-LD mirroring these two answers; if present, update its text to match exactly (none found at plan time). Do NOT change the h1 "17 Verified Guides", title, meta, or regroup cards (P1 action).

### 8. website/setup/mozilla-firefox-desktop-android.html (2 edits)
a) :189 find `so Firefox iOS cannot load desktop <code>.xpi</code> extensions (on iPhone &amp; iPad, use SWEEPR Deepblock v1.4.1&rsquo;s native Apple Safari Web Extension instead).`
Replace with `so Firefox iOS cannot load desktop <code>.xpi</code> extensions. Sweepr DeepBlock for Safari is waiting for App Store review, so there is no iPhone version yet.` (AT2)
b) :210 find `; use SWEEPR Deepblock v1.4.1&rsquo;s native Safari Web Extension on iOS instead</td>`
Replace with `; no iPhone version yet; Safari is in App Store review</td>` (AT3)

### 9. website/setup/orion-browser-macos-ios.html (2 edits)
a) :184 find `<strong>SWEEPR Deepblock v1.4.1 ships a native Apple Safari Web Extension for macOS &amp; iOS, while Orion browser itself remains unsupported on iOS/WKWebView.</strong>`
Replace with `<strong>The Safari version of Sweepr DeepBlock is in App Store review. Until it is live there is nothing to install on iPhone or iPad.</strong>` (AT1). Leave the macOS Orion extension-bridge sentence alone (TR-47 defender).
b) :241 answer under "Is SWEEPR Deepblock available on iOS or as an Apple DNS profile?" -> `Not yet. The Safari version is in App Store review. Today it runs on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Orion is not supported on iPhone or iPad, and Sweepr DeepBlock does not offer a DNS profile.` (AT7 final plus the two existing true facts the question asks about, kept so the DNS part is still answered). If a FAQPage JSON-LD mirrors this answer, update it identically (none found at plan time).

### 10. website/setup/zen-browser-privacy-tabs.html
Find `(activate your Pro key before day 7, shared with Arc/Chrome/Edge/Safari up to 5 devices)`
Replace with `(activate your Pro key before day 7; one Pro key covers 5 devices across Chrome, Edge, Brave, Opera and Firefox)` (AT5).

### 11. website/benchmarks.html (2 edits; TR-6: do NOT touch title or meta)
a) :185 lede find `across Chromium Manifest V3 (Chrome, Edge, Brave, Opera), Gecko 128.0+ (Firefox Desktop &amp; Android), and Apple Safari (macOS &amp; iOS), backed by a no-card 7-day full Pro trial on install.`
Replace with `across Chromium Manifest V3 (Chrome, Edge, Brave, Opera) and Gecko 128.0+ (Firefox desktop and Android), backed by a no-card 7-day full Pro trial on install. Safari is in App Store review.`
(Minimal token change instead of the full AT1 lede rewrite, so this action does not collide with P0-8's benchmarks edits; the rest of the lede is outside P0-12.)
b) :314 methodology find `Create a fresh Chromium, Firefox (Gecko 128.0+), or Safari profile` -> `Create a fresh Chromium or Firefox (Gecko 128.0+) profile`.
Leave line ~383 "(Safari in review)" as is (already correct).

### 12. website/terms.html
Find `(for Google Chrome, Microsoft Edge, Mozilla Firefox Desktop &amp; Firefox for Android, Apple Safari on macOS &amp; iOS, Brave, and Opera across Windows, macOS, Linux, iOS, and Android)`
Replace with `(for Chrome, Edge, Brave and Opera on desktop, and Firefox on desktop and Android; Safari is waiting for App Store approval and will be covered when it goes live)` (terms-AT2 final, joined with a semicolon to stay inside the sentence). Change nothing else on the page (no em-dash/391/clause work here).

### 13. website/guides/how-to-automatically-reject-cookie-banners-uk.html (TR-33: only this line)
Find `<p>SWEEPR Deepblock v1.4.1 ships for Chrome, Edge, Brave, Opera (MV3), Firefox (Desktop &amp; Android), and Apple Safari (macOS &amp; iOS).</p>`
Replace with `<p>Sweepr DeepBlock works on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is in App Store review and not out yet.</p>` (cookie-AT3 final). Do not touch anything else in this file. (TR-33's notes.md/CRM-changelog record is about the AI-slop correction, handled by P0-7; not part of this action.)

### 14. website/faq/is-safari-supported-yet.html (held route: keep noindex; title/h1/meta unchanged)
After the paragraph `I never list Safari as live before Apple approves the build. Once review finishes, existing 5-device Pro keys will cover Safari too.</p>` insert:
`      <p class="text-base text-gray-700 leading-relaxed max-w-prose m-0">Want to know when it is live? <a href="/support?subject=Safari%20notify" class="text-emerald-700 underline font-semibold">Get notified through the support form</a> and I will email you once Apple approves it.</p>`
No other changes here (AT1-AT6 rewrites and CTA grid are the P1/P2 actions).

### 15. website/support.html (prefill only; no new field, per TR-25)
In the inline script, after the category-chip listener block (the `if (chipsWrap && categoryInput) { ... }` block) and before `form.addEventListener('submit', ...)`, insert:
```js
      try {
        const presetSubject = new URLSearchParams(window.location.search).get('subject');
        const subjectInput = document.getElementById('supportSubject');
        if (presetSubject && subjectInput && !subjectInput.value) {
          subjectInput.value = presetSubject.slice(0, 120);
          if (presetSubject === 'Safari notify') {
            const messageInput = document.getElementById('supportMessage');
            if (messageInput && !messageInput.value) messageInput.value = 'Please email me when Sweepr DeepBlock for Safari is live.';
            const generalChip = chipsWrap && chipsWrap.querySelector('[data-category-val="general"]');
            if (generalChip) generalChip.click();
          }
        }
      } catch (e) {}
```
Uses `.value` only (no innerHTML), so no reflection/XSS. Does not change the POST body shape, field names or `/api/support-ticket`.

### 16. README.md
Find the line starting `- **Apple Safari (macOS 13+ & iOS 16+):** Native Web Extension wrapper (` ... `distributed via [https://sweeprdeepblock.com/download](https://sweeprdeepblock.com/download)`
Replace with
`- **Apple Safari (macOS 13+ & iOS 16+):** In App Store review, not live yet. The native Web Extension wrapper is in this repo (\`safari/SWEEPR DeepBlock.xcodeproj\`, bundle ID \`com.sweeprdeepblock.safari\`).`
Leave README line 36 ("guarded where unsupported (e.g., Safari)") alone: it is a code note, not an availability claim.

### 17. website/solutions/1337x-torrent-indexer-block-video-ads.html (PROTECTED WINNER, TR-119: tokens in place)
a) Step 1 at :139 find `to Chrome, Firefox, Edge, Brave, Opera, Vivaldi, Arc, Orion, or Safari.</li>`
Replace with `to Chrome, Firefox, Edge, Brave, Opera, Vivaldi, Arc or Orion. Safari is in App Store review.</li>`
(Token edit, not the AT14 full rewrite: TR-119 says replace in place and keep the step count. Keep the "3-Step Setup for 1337x ..." h2 and all three steps.)
b) :145 find `on 150+ GDPR and CCPA cookie consent frameworks` -> `on 160 GDPR and CCPA cookie consent frameworks`.
Do NOT change: title, h1, any "1337x" mention, the JSON-LD (see owner steps), "native C++" wording, or anything else.

File count: 16 HTML/JS files under website/ (ios-app, 4 vs pages, vs/index, setup/index, 3 setup pages, benchmarks, terms, cookie guide, faq, support, 1337x) + README.md = 17 files.

## Guardrails to honour (quoted)
- TR-6: "Leave the title and meta alone in this edit so the effect can be measured on its own." (benchmarks)
- TR-33: "Change only the Safari line at how-to-automatically-reject-cookie-banners-uk.html:221."
- TR-47: "Change only the Safari statements; Orion's own extension-support claims are a separate matter."
- TR-71 / TR-22: approve restoring "Safari = App Store review"; no extra changes.
- TR-119: "Replace tokens in place: '150+' to '160', and remove Safari as a live setup option (or label it 'in App Store review'). Keep every '1337x' mention, step count, title and h1."
- TR-25 (Reject): no new notify email field; "Use the existing support form with a preset 'Safari notify' subject instead, which needs no new CRM field."
- ROLES rules: no sitemap/IndexNow changes; keep noindex on /faq/*; keep analytics events and ?plan/?install/?ref/&src params (none touched; the sticky `/download?install=1` links stay); no em-dashes in new copy; brand "Sweepr DeepBlock" in new copy (existing "SWEEPR Deepblock" elsewhere is not renamed by this action).

NOT to change: any <title>, <h1>, meta description, canonical, JSON-LD (except mirroring a visible FAQ answer if one exists), sitemap, the 1337x JSON-LD `operatingSystem`, the ios-app GTM/viewport/h1 issues, the setup hub h1 "17 Verified Guides", benchmarks 8/8 or rival price, terms 391 figure, download.html (already says "App Store review").

## Tests
1. `node --check` is not applicable to HTML; extract and syntax-check the two changed inline scripts:
   `node -e "const fs=require('fs');for(const f of ['website/support.html','website/ios-app.html']){const t=fs.readFileSync(f,'utf8');const s=[...t.matchAll(/<script(?![^>]*(?:src=|application\/ld\+json))[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);s.forEach((c,i)=>{try{new Function(c)}catch(e){console.error(f,i,e.message);process.exitCode=1}})}"`
2. Leftover grep (must print nothing):
   `grep -rn -i -E "Safari \(macOS|Safari macOS|Apple Safari on macOS|Available Now|ships a native (Apple )?Safari|Safari Web Extension shipped|/Safari/ ?Brave|Brave, Opera, Vivaldi, Arc, Orion, or Safari|Safari profile|Edge/Safari|150\+ GDPR" website/ios-app.html website/vs website/setup website/benchmarks.html website/terms.html website/guides/how-to-automatically-reject-cookie-banners-uk.html website/solutions/1337x-torrent-indexer-block-video-ads.html README.md`
   (the 1337x JSON-LD `"...Firefox, Safari, Brave..."` operatingSystem string is expected to remain; exclude it when judging).
3. Em-dash check on changed lines: `git -C /home/claude/wt/L4 diff -U0 | grep '^+' | grep -c '—'` must be 0.
4. Protected 1337x: `git diff` of that file shows only the two token edits; title/h1 unchanged.
5. `node scripts/technical-seo-audit.mjs`
6. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
7. `node scripts/schema-pricing-parity-audit.mjs`
8. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 / Safari packaging, Windows-only)
9. `node --test tests/e2e-competitive-gaps/tier5-hardening.test.mjs tests/e2e-competitive-gaps/tier1-features.test.mjs` if they run locally (T5H-10 checks for stale 150+; F6.5 checks vs/index still says 150+ params, which this plan does not touch).
10. After tests: `git -C /home/claude/wt/L4 checkout -- data/ && rm -rf /home/claude/wt/L4/extension/_metadata` before review.

## Owner steps (non-blocking)
- 1337x JSON-LD `operatingSystem` still lists "iOS" and "Safari" (website/solutions/1337x-torrent-indexer-block-video-ads.html:40). That is a schema change on a protected winner; TR-119 covers body tokens only. Needs its own tribunal/registry decision before editing.
- Terms change narrows the covered-browser list to fact; owner may want to glance at it as a legal text change (not a new obligation).
- Safari notify tickets: the FAQ now promises an email once Apple approves. When Safari goes live, reply to support tickets with subject "Safari notify", then flip all "in App Store review" lines site-wide (grep "App Store review").

## Grade outlook (conservative)
- setup (F): its F rationale is mostly the four Safari claims; after this the hub still has "17 Verified Guides"/unverified forks, 17 flat links and no matrix. Possible F -> D; reviewer to judge against all remaining issues.
- guides__how-to-automatically-reject-cookie-banners-uk (D): the Safari claim is the lead reason, but FKGL 13.71 remains. Likely stays D; possible C only if the rest of its issue list is light.
- All others (ios-app F, vs D, vs__pie-adblock D, vs__brave-shields C, vs__ghostery C, vs__windscribe C, setup__mozilla D, setup__orion D, setup__zen C, benchmarks D, terms D, faq C, 1337x F): Safari issue resolved, grade unchanged (other issues drive the grade).
