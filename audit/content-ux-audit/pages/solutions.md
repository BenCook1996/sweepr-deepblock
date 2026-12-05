# /solutions audit

- URL: `/solutions`
- File: `website/solutions/index.html`
- Grade: **D**  
- Pillars: A D, B D, C C, D D, E C

**Rationale:** The h1, intro and meta say 38 solutions while the page lists 40 cards, and the last group pill says '8 Solutions' over 10 cards. Group blurbs are mechanism jargon ('popunder tab killers', 'IMA SDK surrogates'), 6 card descriptions use em-dashes, and the hero offers 6 equal-weight buttons.

**Summary:** A usable index undermined by wrong counts, jargon and a crowded hero.

## AI tells and rewrites (16)

### solutions-AT1 (Filler) [final]
- Location: `website/solutions/index.html:168` (h1)
- Before: "Platform & Streaming Ad-Block Solutions (38 Verified Platform Solutions)"
- Draft: "Ad-block guides for 40 sites and streaming platforms"
- Round 1: rejected. Critic notes: Registry SEO-solutions: the h1 change is logged; keep 'ad-block guides' and 'streaming' (the draft does). C6: '40 sites' is wrong. There are 40 guides (index.html links), but several cover groups (UK news websites, student study hubs, manga readers). Suggest '40 ad-block guides for streaming and everyday sites', or drop the number so it cannot drift. Under 70 characters.
  - Revised (round 2 proposal): "40 ad-block guides for streaming and everyday sites"
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "40 ad-block guides for streaming and everyday sites"
- Iteration note: R1 caught '40 sites' (they are 40 guides); R2 counts guides and keeps the title keyword.

### solutions-AT2 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/index.html:169` (hero intro)
- Before: "Select any of the 38 verified platforms below to inspect exact v1.4.1 declarativeNetRequest rulesets (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 URL stripper (229 tracking parameters)), DeepStealth IMA surrogates, Element Zapper usage, Total Tab & RAM Tamer, and honest desktop vs mobile scope."
- Draft: "Pick a site to see what Sweepr DeepBlock blocks there, what it cannot block, and how to set it up. Each guide says plainly where an extension stops working, such as in phone and TV apps."
- Round 1: rejected. Critic notes: C10: 'says plainly' praises the copy; cut it. Sentence 2 also repeats 'what it cannot block'. Suggest: 'Pick a site to see what Sweepr DeepBlock blocks there and how to set it up. Each guide also lists what no extension can reach, such as phone and TV apps.'
  - Revised (round 2 proposal): "Pick a site to see what Sweepr DeepBlock blocks there and how to set it up. Each guide also lists what no extension can reach, such as phone and TV apps."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Pick a site to see what Sweepr DeepBlock blocks there and how to set it up. Each guide also lists what no extension can reach, such as phone and TV apps."
- Iteration note: R1 cut 'says plainly' and a repeat; R2 is two plain sentences.

### solutions-AT3 (Feature-not-outcome) [final]
- Location: `website/solutions/index.html:186` (group blurb)
- Before: "Pre-roll IMA SDK surrogates, popunder tab killers, and honest OTT/HTPC streaming browser scope."
- Draft: "Crunchyroll, Bilibili, Dailymotion, Rumble, SoundCloud and more. Skip pre-rolls without a black screen."
- Round 1: approved. Critic notes: Pass: names five sites in the group, puts the result first, and 'without a black screen' maps to the IMA stub (deepstealth-main.js). Fits a card blurb.
- Final: "Crunchyroll, Bilibili, Dailymotion, Rumble, SoundCloud and more. Skip pre-rolls without a black screen."
- Iteration note: R1 pass: swapped 'IMA SDK surrogates' jargon for named sites and the user-visible result.

### solutions-AT4 (Feature-not-outcome) [final]
- Location: `website/solutions/index.html:224` (group blurb)
- Before: "Stop Prebid/header-bidding RAM bloat on Fandom & mod hubs, zap sticky embeds, and keep chapter images fast."
- Draft: "Fandom, Fextralife, CurseForge, Nexus Mods, manga readers and chess. Fewer ads and lighter tabs."
- Round 1: rejected. Critic notes: C3/C2: 'Fewer ads and lighter tabs' is two adjectives with no mechanism, and it passes the Competitor Swap. Say how: 'Ad auctions blocked before they load; idle wiki tabs sleep after 10 minutes.'
  - Revised (round 2 proposal): "Fandom, Fextralife, CurseForge, Nexus Mods, manga readers and chess. Ad auctions blocked before they load; idle wiki tabs sleep after 10 minutes."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Fandom, Fextralife, CurseForge, Nexus Mods, manga readers and chess. Ad auctions blocked before they load; idle wiki tabs sleep after 10 minutes."
- Iteration note: R1 replaced 'fewer ads, lighter tabs' with the mechanism; R2 names blocking before load and 10-minute sleep.

### solutions-AT5 (Feature-not-outcome) [final]
- Location: `website/solutions/index.html:274` (group blurb)
- Before: "Cosmetic Element Zapper workflows, 229 tracking parameters URL stripping, and automated GDPR/CCPA cookie banner rejection."
- Draft: "LinkedIn, X, TikTok, Quora, developer docs and news sites. Hide promoted cards and say no to cookie pop-ups."
- Round 1: approved. Critic notes: Pass: concrete site list; both actions are real (Element Zapper, cookie auto-reject).
- Final: "LinkedIn, X, TikTok, Quora, developer docs and news sites. Hide promoted cards and say no to cookie pop-ups."
- Iteration note: R1 pass: swapped feature jargon for named sites and two plain actions.

### solutions-AT6 (Filler) [final]
- Location: `website/solutions/index.html:334` (group count pill)
- Before: "8 Solutions"
- Draft: "10 guides"
- Round 1: approved. Critic notes: Pass: count checked; lines 332-383 hold 10 guide links.
- Final: "10 guides"
- Iteration note: R1 pass: corrected the stale '8' count to the 10 guides actually listed.

### solutions-AT7 (Feature-not-outcome) [final]
- Location: `website/solutions/index.html:336` (group blurb)
- Before: "Coinzilla/A-Ads & cryptominer DNR blocking, TradingView workspace RAM rules, sports clips, and automotive portals."
- Draft: "CoinMarketCap, DEX Screener, TradingView, ESPN, IMDb, Bing and more. Block crypto ads and keep live charts awake."
- Round 1: rejected. Critic notes: Brand spelling: the guide spells it 'DEXScreener' (line ~339); match it. Otherwise this passes: 'keep live charts awake' maps to the real Keep Site Awake control.
  - Revised (round 2 proposal): "CoinMarketCap, DEXScreener, TradingView, ESPN, IMDb, Bing and more. Block crypto ads and keep live charts awake."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "CoinMarketCap, DEXScreener, TradingView, ESPN, IMDb, Bing and more. Block crypto ads and keep live charts awake."
- Iteration note: R1 fixed the DEXScreener spelling; R2 applied it.

### solutions-AT8 (Em-dash) [final]
- Location: `website/solutions/index.html:206` (card description)
- Before: "Block SoundCloud web ad endpoints, Targetspot audio ad servers, and banner overlays in Chrome and Firefox desktop—plus mobile app limitations."
- Draft: "Block SoundCloud web ad endpoints, Targetspot audio ad servers and banner overlays in Chrome and Firefox. The mobile app is not covered."
- Round 1: rejected. Critic notes: C8: 'web ad endpoints' is jargon. 'In Chrome and Firefox' drops Edge, Brave and Opera, which are live. Suggest: 'Block SoundCloud's audio ads (Targetspot) and banners in your browser. The SoundCloud app is not covered.'
  - Revised (round 2 proposal): "Block SoundCloud's audio ads (Targetspot) and banners in your browser. The SoundCloud app is not covered."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Block SoundCloud's audio ads (Targetspot) and banners in your browser. The SoundCloud app is not covered."
- Iteration note: R1 cut 'endpoints' jargon and the partial browser list; R2 applied both.

### solutions-AT9 (Em-dash) [final]
- Location: `website/solutions/index.html:210` (card description)
- Before: "Honest guide: Smart TV OSes cannot run MV3 extensions—use a Windows, macOS, or Linux HTPC desktop browser with SWEEPR v1.4.1 for hands-free ad-free TV."
- Draft: "Smart TVs cannot run browser extensions. Use a Windows, macOS or Linux PC on your TV with Sweepr DeepBlock instead."
- Round 1: approved. Critic notes: Pass: front-loaded fact, gives the working alternative, em-dash gone, brand corrected.
- Final: "Smart TVs cannot run browser extensions. Use a Windows, macOS or Linux PC on your TV with Sweepr DeepBlock instead."
- Iteration note: R1 pass: removed the em-dash and 'hands-free' fluff, kept the PC-on-TV workaround.

### solutions-AT10 (Em-dash) [final]
- Location: `website/solutions/index.html:244` (card description)
- Before: "Block Venatus, Playwire, GPT, and IMA video ads on Nexus Mods web pages and snooze 20+ mod tabs with Alt+Shift+Z—with honest countdown/speed notes."
- Draft: "Block GPT and video ads on Nexus Mods web pages and put 20 or more mod tabs to sleep with Alt+Shift+Z. Includes honest notes on the download countdown."
- Round 1: rejected. Critic notes: C8: most readers will take 'GPT' to mean ChatGPT; say 'Google'. 'honest notes' labels the copy as honest, which is filler. Suggest: 'Block Google and video ads on Nexus Mods and put idle mod tabs to sleep with Alt+Shift+Z. Explains why the download countdown stays.' First confirm the guide says the countdown stays.
  - Revised (round 2 proposal): "Block Google and video ads on Nexus Mods and put idle mod tabs to sleep with Alt+Shift+Z. Explains why the 5-second download wait and speed cap stay."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Block Google and video ads on Nexus Mods and put idle mod tabs to sleep with Alt+Shift+Z. Explains why the 5-second download wait and speed cap stay."
- Iteration note: R1 swapped 'GPT' for Google and cut 'honest notes'; R2 states the 5-second wait and speed cap from the guide.

### solutions-AT11 (Em-dash) [final]
- Location: `website/solutions/index.html:256` (card description)
- Before: "Official mangadex.org is ad-free—learn how SWEEPR v1.4.1 protects against unofficial MangaDex mirror popunders, strips outbound UTM links, and tames tab RAM."
- Draft: "The official mangadex.org has no ads. This guide covers fake mirror sites with pop-unders, plus link tracking and tab memory."
- Round 1: approved. Critic notes: Pass: leads with the honest fact (official site has no ads) and states the guide's scope.
- Final: "The official mangadex.org has no ads. This guide covers fake mirror sites with pop-unders, plus link tracking and tab memory."
- Iteration note: R1 pass: removed the em-dash and 'protects' claim, led with the no-ads fact.

### solutions-AT12 (Em-dash) [final]
- Location: `website/solutions/index.html:282` (card description)
- Before: "Block ads-twitter.com telemetry, strip twclid/utm tracking parameters, and hide sidebar promo cards on X desktop web—plus first-party GraphQL limits."
- Draft: "Block ads-twitter.com tracking, strip twclid and utm tags, and hide sidebar promo cards on X. Promoted posts from X itself are not covered."
- Round 1: approved. Critic notes: Pass: named host, named params, honest limit on X's own promoted posts.
- Final: "Block ads-twitter.com tracking, strip twclid and utm tags, and hide sidebar promo cards on X. Promoted posts from X itself are not covered."
- Iteration note: R1 pass: removed the em-dash and 'GraphQL' jargon, kept the twclid detail.

### solutions-AT13 (Em-dash) [final]
- Location: `website/solutions/index.html:310` (card description)
- Before: "Block header-bidding ads, floating videos, and GDPR cookie walls on student study portals and tame 25+ open research tabs—plus honest paywall limits."
- Draft: "Block ad auctions, floating videos and cookie walls on study sites, and put 25 or more research tabs to sleep. Paywalls are not bypassed."
- Round 1: approved. Critic notes: Pass: plain verbs, real tab threshold carried from the guide, honest paywall limit.
- Final: "Block ad auctions, floating videos and cookie walls on study sites, and put 25 or more research tabs to sleep. Paywalls are not bypassed."
- Iteration note: R1 pass: removed the em-dash and 'header-bidding' jargon.

### solutions-AT14 (Swap Test fail) [final]
- Location: `website/solutions/index.html:384` (closing CTA h2)
- Before: "Protect Chrome, Edge, Brave, Opera & Firefox Across 5 Devices"
- Draft: "Try every Pro feature free for 7 days"
- Round 1: approved. Critic notes: Pass for a hub CTA: front-loaded offer that matches the 7-day no-card fact. Site Swap does not apply on the index.
- Final: "Try every Pro feature free for 7 days"
- Iteration note: R1 pass: swapped a browser list for the trial offer.

### solutions-AT15 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/index.html:385` (closing CTA paragraph)
- Before: "Run our Free Adblock Test Lab or install SWEEPR Deepblock free with 36,019 static DNR rules and automatic GDPR cookie rejection."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: rejected. Critic notes: C10 redundancy: the h2 (AT14) already says 'Try every Pro feature free for 7 days', and sentence 1 repeats it. Start with what is new: 'No card needed. After 7 days, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click.' The figures match BRIEF.
  - Revised (round 2 proposal): "No card needed. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "No card needed. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Iteration note: R1 cut the repeat of the h2; R2 says plainly what stops on day 8 and the prices.

### solutions-AT16 (Hedged/neutral) [final]
- Location: `website/solutions/index.html:424` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Pass: pairs with the 'Install Now' button, front-loaded, 5 words, accurate (no card at install). The refund line belongs after purchase, not before install.
- Final: "7 days free. No card."
- Iteration note: R1 pass: swapped a refund line for the no-card trial fact that matters before install.

## Proof of work to add

- A 'Last tested on this site' date and browser on each card, filled only for guides with a real dated capture
- A one-line 'what I could not block' column per card, pulled from each guide's limits section

## Content (UX writing) issues

- **Front-Load Information** (Needs Work): website/solutions/index.html:169 first sentence is a ruleset breakdown; the reader's task (pick your site) is implied. Fix: Use the intro draft; add a search/filter input above the groups.
- **Use Plain, Everyday Language** (Fail): FKGL 12.89 (harness); blurbs at website/solutions/index.html:186, :224, :274, :336 use 'IMA SDK surrogates', 'popunder tab killers', 'Prebid/header-bidding RAM bloat'. Fix: Use the blurb drafts that list site names and one plain outcome.
- **Eliminate Redundancy** (Needs Work): Ruleset breakdown appears in badge website/solutions/index.html:167, intro :169 and CTA :385. Fix: Keep the rule count once (badge) or not at all.

## UX law issues

- **Hick's Law** (Fail): website/solutions/index.html:171-176 six equal-sized hero buttons (Trial, Test Lab, RAM Calculator, Benchmarks, vs Total Adblock, Pricing); mobile fold shows 4 stacked (screenshots/solutions.mobile.fold.jpg). Fix: Keep 'Start 7-day free trial' + one text link 'Test your current blocker'; drop the other 4 (they are in the footer).
- **Cognitive Bias** (Fail): '38 Verified Platform Solutions' (website/solutions/index.html:168-169) vs 40 cards (hrefs at :188-374); '8 Solutions' pill at :334 over 10 cards. Fix: Make the counts right (40, 10) or drop numbers from headings.
- **Serial Position Effect** (Needs Work): Highest-traffic protected winners (1337x, Investing) sit at the very end of the last group (:370, :374). Fix: Order cards within each group by search demand, or alphabetically, and say which.
- **Working Memory** (Needs Work): 40 cards with 2-3 line descriptions and no filter; render mobile docHeightPx 11751. Fix: Add a client-side filter input (by site name) and shorten descriptions to one line.

## Responsive

- **mobile**: Page is 11,751px tall; hero buttons alone fill the first screen (render/solutions.json mobile docHeightPx 11751; screenshots/solutions.mobile.fold.jpg). Fix: Hero: 1 button + 1 link; cards: one-line descriptions (line-clamp-1) on <640px.
- **mobile**: 6 text elements under 12px (render mobile fontUnder12=6). Fix: text-[11px] -> text-xs on pills.

## Privacy, pricing and trust

- Closing CTA says 'install free' with no mention of day-8 gating (website/solutions/index.html:385). Fix: Use the CTA draft (trial length, no card, prices, cancel).
- Mobile sticky sells refund at the install step (website/solutions/index.html:424). Fix: '7 days free. No card.'

## SaaS lifecycle

- **Discovery**: Hub card for Fandom promises 'v1.4.1' while the Fandom page body says v1.4.0; CurseForge card promises Playwire blocking with no rule (website/solutions/index.html:228, :240). Fix: Align after the tribunal rules on Fandom; drop 'Playwire' from :240.

## Technical SEO

- Count in h1/meta is wrong (38 vs 40) (website/solutions/index.html:168, meta description 'Explore 38 verified'). Fix: Tribunal: change to 40 or remove the number (keep 'Ad-Block' keyword and slug).
- Em-dashes in hub card copy (website/solutions/index.html:206, :210, :244, :256, :282, :310). Fix: Drafts above.

## What to delete / cut

- website/solutions/index.html:172-176 four secondary hero buttons (Test Lab, RAM Calculator, Benchmarks, vs Total Adblock, Pricing): already in footer and nav
- website/solutions/index.html:383 'SWEEPR Deepblock v1.4.1' pill on CTA: decorative

## Registry conflicts (to tribunal)

- `SEO-solutions`: h1 and meta: '38' -> '40' (or remove number); h1 draft 'Ad-block guides for 40 sites and streaming platforms'. Why: Current count is false; keep 'Ad-Block' keyword, slug, CollectionPage schema

## Actions

- **P0** Fix the guide counts [A / Cognitive Bias; effort Low, impact Med] (website/solutions/index.html): Line 334 '8 Solutions' -> '10 guides'; h1/intro/meta '38' -> '40' via tribunal.
- **P1** Cut hero to one primary action [D / Hick's Law; effort Low, impact Med] (website/solutions/index.html): Delete buttons at :172-176; add text link 'Test your current blocker' -> /tools/test-lab.
- **P2** Add a site filter [D / Working Memory; effort Med, impact Med] (website/solutions/index.html): <input type=search> above groups filtering cards by text (vanilla JS, 20 lines).

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected technicalSeo[1] -> fix: "Replace each em-dash at website/solutions/index.html:206, :210, :244, :256, :282, :310 with a full stop or a colon (e.g. 'Crunchyroll — pre-roll ads' -> 'Crunchyroll: pre-roll ads'); the aiTells finals for these lines give the exact text."
