# /glossary: audit

- File: `website/glossary/index.html`
- Grade: **D**
- Pillars: A=D, B=F, C=C, D=D, E=C

**Rationale:** Calls itself "Plain-English" but scores FKGL 16.96, the hardest page in the batch. Its SSAI entry says the product handles server-side ad injection cleanly, contradicting the Twitch guide, and the three fingerprinting entries imply protection the extension does not have (no canvas, audio or WebGL spoofing in deepstealth-main.js or deepblock-content.js). Several "learn more" links point to unrelated pages.

**Summary:** A 16-term SEO glossary written at graduate reading level, with every definition ending in a product pitch, two of which overstate what v1.4.1 does.

## AI tells and copy rewrites (draft round)

### gloss-AT1 (Hype adjective)
- Where: `website/glossary/index.html:171` (hero intro)
- Before: "Plain-English and engineering-grade explanations of how Manifest V3 declarativeNetRequest filtering, TCF v2.2 cookie consent CMPs, CNAME cloaking, URL click-ID stripping, and tab hibernation operate inside modern Chromium and Firefox browsers."
- Draft: "Short definitions of the terms in my guides. Each one says what the thing is, then what Sweepr DeepBlock does about it, and what it can't do."

### gloss-AT2 (Filler)
- Where: `website/glossary/index.html:167` (hero badge)
- Before: "16 Core Privacy & Manifest V3 Concepts · v1.4.1"
- Draft: "Delete; the jump index shows the 16 terms."

### gloss-AT3 (Hedged/neutral)
- Where: `website/glossary/index.html:204` (DNR definition)
- Before: "Manifest V3 declarativeNetRequest (DNR) is the modern Chromium extension network-filtering API where extensions register declarative JSON rule tables evaluated natively by the browser C++ network stack rather than intercepting every URL inside a JavaScript background page."
- Draft: "declarativeNetRequest is how Chrome extensions block things now. The extension hands the browser a list of rules. The browser applies them itself, so the extension never sees the pages you visit."

### gloss-AT4 (Hype adjective)
- Where: `website/glossary/index.html:231` (Canvas fingerprinting "how we handle it")
- Before: "Slight differences in GPU shaders, graphics drivers, and OS font rasterization produce consistent signatures across sessions even in Incognito mode. SWEEPR Deepblock v1.4.1 blocks known third-party fingerprinting and analytics scripts at the DNR network layer before they execute."
- Draft: "Your graphics card draws text in a slightly unique way, so the hash can follow you, even in Incognito. Sweepr DeepBlock blocks known third-party scripts that run this check. It does not change what your canvas returns, so a site's own script can still read it."

### gloss-AT5 (Hype adjective)
- Where: `website/glossary/index.html:270` (SSAI "how we handle it")
- Before: "SWEEPR Deepblock v1.4.1 combines MV3 network rules with a document_start MAIN-world content script that strips ad-slot configurations and cleans residual pre-roll containers without tripping player warnings."
- Draft: "On YouTube, Sweepr DeepBlock removes the ad list from the video data before the player starts. On Twitch it can't, because the ads are inside the live stream. The Twitch guide lists what works there."

### gloss-AT6 (Em-dash)
- Where: `website/glossary/index.html:283` (Acceptable Ads "how we handle it")
- Before: "SWEEPR Deepblock accepts zero Acceptable Ads payments—every ad network is filtered strictly on technical criteria."
- Draft: "I take no money from ad networks. No ad gets through because someone paid."

### gloss-AT7 (Hedged/neutral)
- Where: `website/glossary/index.html:296` (AudioContext "how we handle it")
- Before: "Because CPU floating-point implementations and OS audio stacks process DSP math slightly differently, the resulting hash can contribute to a device fingerprint. Blocking third-party telemetry scripts in v1.4.1 prevents those scripts from running."
- Draft: "Your device does the maths in a slightly unique way, so the result can help identify you. Sweepr DeepBlock blocks known third-party scripts that do this. It does not disguise the result."

### gloss-AT8 (Hedged/neutral)
- Where: `website/glossary/index.html:218` (CNAME "how we handle it")
- Before: "Because Chromium MV3 extensions cannot perform synchronous DNS lookups during request evaluation, SWEEPR Deepblock v1.4.1 compiles known CNAME-cloaked tracker host patterns directly into its 36,019 static rules and 100 OTA filter delta rules."
- Draft: "Chrome extensions can't look up where a web address really points. So Sweepr DeepBlock can only block disguised trackers it already knows about. Firefox extensions can do the lookup; Sweepr DeepBlock does not use it yet."

### gloss-AT9 (Feature-not-outcome)
- Where: `website/glossary/index.html:411` (CTA h2)
- Before: "Put Manifest V3 Privacy Architecture to the Test"
- Draft: "See what gets through your browser now"

### gloss-AT10 (Filler)
- Where: `website/glossary/index.html:412` (CTA paragraph)
- Before: "Run live network and cosmetic probes in the Browser Test Lab, calculate background tab RAM overhead, or install SWEEPR Deepblock across 5 devices."
- Draft: "The test lab checks your browser in 30 seconds. If ads or trackers get through, try Sweepr DeepBlock free for 7 days, no card."

### gloss-AT11 (Hedged/neutral)
- Where: `website/glossary/index.html:429` (pricing card label)
- Before: "Plans From £29.99/yr, 14-Day Refund"
- Draft: "From £1.99 for the first month. 14-day refund."

## Proof of work to add

- For CNAME cloaking: the count of CNAME-cloaked hosts in the static rules and 3 named examples (grep static_ads_and_trackers.json), so "compiles known patterns" is checkable.
- For the fingerprinting entries: a link to a third-party fingerprint test (with and without Sweepr DeepBlock) and the honest result, or remove the "how we handle it" lines.
- A small diagram (SVG) under the DNR entry: extension gives rules to browser; browser blocks; extension never sees URLs.

## Content (UX writing principles)

- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml FKGL 16.96 over 1,240 words, 43 sentences (avg 29 words); intro website/glossary/index.html:171 promises "Plain-English". | **fix:** Max 2 sentences per definition, max 15 words each; AT3 pattern for all 16.
- **principle:** Focus on User Outcomes, Not Features | **status:** Fail | **evidence:** Every entry ends in "How SWEEPR Deepblock v1.4.1 Handles It" (website/glossary/index.html:205, 218, 231 ... 400), 16 product pitches; 3 overstate (canvas website/glossary/index.html:231, AudioContext website/glossary/index.html:296, WebGL website/glossary/index.html:309). | **fix:** Rename to "What Sweepr DeepBlock does (and doesn't)"; add the limit to each.
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Fail | **evidence:** SSAI entry website/glossary/index.html:270 "without tripping player warnings" vs Twitch guide guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:182 "ships zero Twitch HLS SSAI proxy rules". Em-dash website/glossary/index.html:283. | **fix:** AT5, AT6.
- **principle:** Practice Progressive Disclosure | **status:** Needs Work | **evidence:** All 16 entries fully expanded; mobile doc height 12709px (render/glossary.json), the longest in the batch. | **fix:** Show the 1-line definition; put "What Sweepr DeepBlock does" in <details>.

## UX laws

- **law:** Information Scent | **status:** Fail | **evidence:** Entry links point to unrelated pages: CNAME > "Run Browser Test Lab" (website/glossary/index.html:221), Canvas > "Run Browser Test Lab" (website/glossary/index.html:234), AudioContext > "Compare MV3 Content Blockers" /vs/ublock-origin-lite (website/glossary/index.html:299), WebGL > "Review v1.4.1 Benchmarks" (website/glossary/index.html:312). | **fix:** Link each term to the guide that uses it, or drop the link.
- **law:** Fitts's Law | **status:** Fail | **evidence:** render/glossary.json tapUnder24: 16 desktop / 16 mobile; entry links are 15px tall (e.g. "Run Browser Test Lab → 141x15"). These are standalone links, not inline text. | **fix:** article .pt-3 a { display:inline-flex; align-items:center; min-height:44px; }
- **law:** Cognitive Bias | **status:** Fail | **evidence:** Fingerprinting entries (website/glossary/index.html:231, 296, 309) frame script blocking as protection against fingerprinting; no spoofing code exists (0 matches for toDataURL/getImageData/OfflineAudioContext/WEBGL_debug_renderer_info in extension/content/*.js). | **fix:** AT4, AT7 and the same for WebGL.

## Responsive

- **viewport:** mobile | **issue:** 12709px tall page; 16 fully open cards. | **evidence:** render/glossary.json mobile.docHeightPx | **fix:** <details> per entry (see contentIssues).
- **viewport:** mobile | **issue:** 17 elements under 12px (11px category pills on every entry, 11px sticky sub-line). | **evidence:** render/glossary.json mobile.fontUnder12 | **fix:** Delete the category pills (website/glossary/index.html:201 etc.) or set them to 12px.
- **viewport:** desktop | **issue:** 1 line over 90ch (max 91ch). | **evidence:** render/glossary.json desktop | **fix:** article p { max-width: 68ch; }

## Privacy and pricing

- **issue:** "All filtering runs on your device" sits on a page that sends GA4 events through a first-party /metrics proxy. | **evidence:** website/glossary/index.html:448 vs website/glossary/index.html:42 (transport_url /metrics); registry CRM-ga4-firstparty | **fix:** Extend website/glossary/index.html:448: "All filtering runs on your device. This site uses Google Analytics through its own domain; see the privacy policy."
- **issue:** "Plans From £29.99/yr" hides the cheaper entry point and reads like the lowest price. | **evidence:** website/glossary/index.html:429 | **fix:** AT11.
- **issue:** Mobile sticky bar offers a money-back guarantee next to a no-card trial CTA. | **evidence:** website/glossary/index.html:484-487 | **fix:** Sub-line "Free for 7 days. No card."

## Lifecycle

- **stage:** Discovery | **issue:** Glossary readers are researchers, not buyers; the CTA block pushes a trial and 5-device install. | **evidence:** website/glossary/index.html:411-416 | **fix:** Lead with the test lab (AT9, AT10); trial as a secondary link.

## Technical SEO

- **issue:** DefinedTerm descriptions in JSON-LD should match the rewritten visible definitions after the plain-English pass. | **evidence:** website/glossary/index.html:36 (DefinedTerm in schema; registry SEO-glossary schemaTypes) | **fix:** Regenerate DefinedTerm.description from the new 2-sentence definitions (tribunal: schema change).
- **issue:** Breadcrumb label "Manifest V3 & Privacy Glossary" differs from h1 "Browser Privacy, Manifest V3 & Ad-Tech Glossary". | **evidence:** website/glossary/index.html:163 vs website/glossary/index.html:169 | **fix:** Use "Glossary" in the breadcrumb.

## What to delete / cut

- Hero badge "16 Core Privacy & Manifest V3 Concepts · v1.4.1" (website/glossary/index.html:166-168): count is visible in the index.
- Category pills on all 16 entries (e.g. "Browser Architecture" website/glossary/index.html:201): 11px decoration, no filter behind them.
- Unrelated entry links at website/glossary/index.html:221, 234, 299, 312: wrong destinations (see Information Scent).
- Duplicate "Run Browser Test Lab" link: appears on 2 entries plus the CTA block plus Next Steps (website/glossary/index.html:221, 234, 415, 431).

## Registry conflicts (tribunal)

- **registryId:** SEO-glossary | **proposedChange:** Update DefinedTerm descriptions in JSON-LD to the plain-English rewrites. | **why:** Schema should match visible text.
- **registryId:** CRM-ga4-firstparty | **proposedChange:** Disclose GA4 next to "All filtering runs on your device" (website/glossary/index.html:448). | **why:** Unqualified on-device claim on a page with analytics.

## Actions

- **P0** Fix the SSAI contradiction (website/glossary/index.html; pillar A; Keep Voice Consistent, Adapt Tone to Context; effort Low, impact High): AT5 at line 270.
- **P0** Stop implying fingerprint protection (website/glossary/index.html; pillar A; Cognitive Bias; effort Low, impact High): AT4, AT7, and WebGL (website/glossary/index.html:309) rewritten the same way.
- **P0** Fix "Plans From £29.99/yr" (website/glossary/index.html; pillar E; Cognitive Bias; effort Low, impact Med): AT11.
- **P1** Plain-English pass on all 16 entries (website/glossary/index.html; pillar B; Use Plain, Everyday Language; effort Med, impact High): AT3 pattern; target FKGL <= 8; <details> for the product part.
- **P1** Re-point entry links (website/glossary/index.html; pillar D; Information Scent; effort Low, impact Med): CNAME/Canvas/Audio/WebGL links to the Meta Pixel or strip-UTM guide, or remove.
- **P2** Enlarge entry link targets (website/style.css; pillar C; Fitts's Law; effort Low, impact Low): article .pt-3 a { display:inline-flex; min-height:44px; align-items:center; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### gloss-AT1 (hero intro, `website/glossary/index.html:171`)
- **Before:** Plain-English and engineering-grade explanations of how Manifest V3 declarativeNetRequest filtering, TCF v2.2 cookie consent CMPs, CNAME cloaking, URL click-ID stripping, and tab hibernation operate inside modern Chromium and Firefox browsers.
- **Final:** 16 terms from my guides, in plain English. Each one ends with what Sweepr DeepBlock v1.4.1 does about it, including where it falls short.
- **Iteration note:** R1 caught: 'what the thing is, then what Sweepr DeepBlock does about it, and what it can't do' is a rhythmic triplet; R2 fixed it and was approved.

### gloss-AT2 (hero badge, `website/glossary/index.html:167`)
- **Before:** 16 Core Privacy & Manifest V3 Concepts · v1.4.1
- **Final:** Delete; the jump index shows the 16 terms.
- **Iteration note:** R1 approved the deletion; the 16-term count moves into the intro (AT1 notes).

### gloss-AT3 (DNR definition, `website/glossary/index.html:204`)
- **Before:** Manifest V3 declarativeNetRequest (DNR) is the modern Chromium extension network-filtering API where extensions register declarative JSON rule tables evaluated natively by the browser C++ network stack rather than intercepting every URL inside a JavaScript background page.
- **Final:** declarativeNetRequest is the Chrome API that lets an extension hand the browser a list of block rules. The browser applies them itself, so the extension does not have to check each request. Sweepr DeepBlock ships 36,019 of these rules in 5 rulesets.
- **Iteration note:** R1 caught: 'so the extension never sees the pages you visit' is false for Sweepr DeepBlock, which has <all_urls> host access and runs content scripts on every page...; R2 fixed it and was approved.

### gloss-AT4 (Canvas fingerprinting "how we handle it", `website/glossary/index.html:231`)
- **Before:** Slight differences in GPU shaders, graphics drivers, and OS font rasterization produce consistent signatures across sessions even in Incognito mode. SWEEPR Deepblock v1.4.1 blocks known third-party fingerprinting and analytics scripts at the DNR network layer before they execute.
- **Final:** Your graphics card draws text a little differently from other machines, so the result can follow you, even in Incognito. Sweepr DeepBlock's 12,000 EasyPrivacy rules block known third-party tracking scripts, including some that run this check. It does not change what your canvas returns, so a site's own script can still read it.
- **Iteration note:** R1 caught: 'slightly unique' is self-contradicting; say 'a little differently from other machines'; R2 fixed it and was approved.

### gloss-AT5 (SSAI "how we handle it", `website/glossary/index.html:270`)
- **Before:** SWEEPR Deepblock v1.4.1 combines MV3 network rules with a document_start MAIN-world content script that strips ad-slot configurations and cleans residual pre-roll containers without tripping player warnings.
- **Final:** When YouTube sends its ads as a separate list, Sweepr DeepBlock deletes that list before the player starts. When ads are stitched into the video itself, as on Twitch, it can't. The Twitch guide lists what works there.
- **Iteration note:** R1 caught: this is the SSAI entry; R2 fixed it and was approved.

### gloss-AT6 (Acceptable Ads "how we handle it", `website/glossary/index.html:283`)
- **Before:** SWEEPR Deepblock accepts zero Acceptable Ads payments—every ad network is filtered strictly on technical criteria.
- **Final:** I take no money from ad networks. You pay for Sweepr DeepBlock, so no ad gets through because someone paid.
- **Iteration note:** R1 caught: 'I take no money from ad networks' works unchanged for uBlock Origin Lite; R2 fixed it and was approved.

### gloss-AT7 (AudioContext "how we handle it", `website/glossary/index.html:296`)
- **Before:** Because CPU floating-point implementations and OS audio stacks process DSP math slightly differently, the resulting hash can contribute to a device fingerprint. Blocking third-party telemetry scripts in v1.4.1 prevents those scripts from running.
- **Final:** Your device does the maths a little differently from other devices, so the result can help identify you. Sweepr DeepBlock's 12,000 EasyPrivacy rules block known third-party scripts that do this. It does not disguise the result.
- **Iteration note:** R1 caught: 'slightly unique' again; 'does the maths in a slightly unique way' -> 'does the maths a little differently from other devices'; R2 fixed it and was approved.

### gloss-AT8 (CNAME "how we handle it", `website/glossary/index.html:218`)
- **Before:** Because Chromium MV3 extensions cannot perform synchronous DNS lookups during request evaluation, SWEEPR Deepblock v1.4.1 compiles known CNAME-cloaked tracker host patterns directly into its 36,019 static rules and 100 OTA filter delta rules.
- **Final:** Chrome extensions can't look up where a web address really points. So Sweepr DeepBlock only blocks disguised trackers already listed in its rules. Firefox extensions can do this lookup; Sweepr DeepBlock does not.
- **Iteration note:** R1 caught: 'does not use it yet' implies a roadmap promise; there is no dns permission in manifest.json and no plan in the brief; R2 fixed it and was approved.

### gloss-AT9 (CTA h2, `website/glossary/index.html:411`)
- **Before:** Put Manifest V3 Privacy Architecture to the Test
- **Final:** See what gets through your browser now
- **Iteration note:** R1 approved: a direct, reader-centred CTA heading replaces 'Put Manifest V3 Privacy Architecture to the Test'.

### gloss-AT10 (CTA paragraph, `website/glossary/index.html:412`)
- **Before:** Run live network and cosmetic probes in the Browser Test Lab, calculate background tab RAM overhead, or install SWEEPR Deepblock across 5 devices.
- **Final:** The test lab checks your browser in 30 seconds. If ads or trackers get through, try Sweepr DeepBlock free for 7 days, no card.
- **Iteration note:** R1 approved: cuts three stacked offers down to one test and one trial fact (7 days, no card).

### gloss-AT11 (pricing card label, `website/glossary/index.html:429`)
- **Before:** Plans From £29.99/yr, 14-Day Refund
- **Final:** £1.99 first month, then £4.99 a month or £29.99 a year. 14-day refund.
- **Iteration note:** R1 caught: 'From £1.99 for the first month' without the renewal price reads as bait on a pricing label; R2 fixed it and was approved.
