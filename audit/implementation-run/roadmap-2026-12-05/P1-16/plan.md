# P1-16 plan: Rewrite /solutions hero leads and answer boxes in plain language

Lane: `/home/claude/wt/L5` (branch `lane/L5`). Machine-readable companion: `changes.json` in this folder (36 entries, exact old and new HTML for every edit). The executor should apply edits from `changes.json` with a small script (exact string replace, assert each old string occurs exactly once) and then spot-check.

## 1. Goal and the findings it closes

Every non-winner `/solutions/*` page opens with a jargon hero lead, then an answer box that lists DNR rule IDs (`#1–#3`), ruleset and file names (`UNIVERSAL_AD_COSMETIC_CSS`, `deepstealth-main.js`, `autoRamTamer`), the off-brand "SWEEPR Deepblock", and a closing CTA paragraph that is a rule-count list ("36,019 static declarativeNetRequest rules (20,000 EasyList ...") instead of the trial and price facts.

Audit issues closed (per page, `CACHE/pages/solutions__<slug>.json` aiTells, all status `final`):
- "hero intro" / "hero lead paragraph" (30 pages have a critic final; 6 get a planner draft, see 3.1)
- "answer box h2" (33 pages)
- "answer box paragraph" (36 pages)
- "closing CTA paragraph" (36 pages)
- Content principles: Use Plain, Everyday Language; Practice Progressive Disclosure; UX law: Cognitive Load (action P1-16, sourcePages 39 incl. hub and winners).

Action fix text: "Answer box: 'Yes. Sweepr DeepBlock blocks the video and banner ads on <site>. Install it, open <site>, and the ads are gone.'; move rule IDs, ruleset names and DNR terms into `<details><summary>How it works</summary>`; replace the rule-count CTA paragraph with the trial and price facts."

Decision: use the critic-approved per-page finals instead of the one-line template (ROLES rule 4: "Prefer the critic-approved finals ... when the action covers that copy"). The template would also be false on pages where the ads are first-party and cannot be blocked (Bilibili, LinkedIn promoted posts, X promoted posts, SoundCloud own-server ads, Smart TV, GitHub has no video ads, Substack/Threads/TikTok are not ad pages). The finals answer the box's question honestly and in plain words.

## 2. Scope

In scope: 36 files, `website/solutions/*.html` minus the 4 protected winners and the hub:

1. `website/solutions/anilist-myanimelist-tracker-block-video-ads.html`
2. `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html`
3. `website/solutions/automotive-car-classifieds-block-video-ads.html`
4. `website/solutions/bilibili-anime-video-block-video-ads.html`
5. `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html`
6. `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html`
7. `website/solutions/crunchyroll-anime-streams-block-video-ads.html`
8. `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html`
9. `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html`
10. `website/solutions/dex-token-screeners-block-video-ads.html`
11. `website/solutions/espn-sports-streaming-block-video-ads.html`
12. `website/solutions/f1-motorsport-news-block-video-ads.html`
13. `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html`
14. `website/solutions/github-copilot-dev-portals-block-video-ads.html`
15. `website/solutions/imdb-movie-database-block-video-ads.html`
16. `website/solutions/linkedin-feed-ads-block-video-ads.html`
17. `website/solutions/lyrics-and-chords-tabs-block-video-ads.html`
18. `website/solutions/manga-comic-readers-block-video-ads.html`
19. `website/solutions/mangadex-web-reader-block-video-ads.html`
20. `website/solutions/nexus-mods-community-stop-malvertising-popunders.html`
21. `website/solutions/online-chess-gaming-block-video-ads.html`
22. `website/solutions/quora-digest-answers-stop-malvertising-popunders.html`
23. `website/solutions/roblox-web-community-filter-ai-slop-and-scams.html`
24. `website/solutions/rumble-video-streams-block-video-ads.html`
25. `website/solutions/smart-tv-web-browsers-block-video-ads.html`
26. `website/solutions/soundcloud-audio-player-block-video-ads.html`
27. `website/solutions/student-study-hubs-block-video-ads.html`
28. `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html`
29. `website/solutions/tech-gadget-review-blogs-auto-reject-cookie-popups.html`
30. `website/solutions/threads-web-feed-stop-malvertising-popunders.html`
31. `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html`
32. `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html`
33. `website/solutions/tumblr-blog-feeds-block-video-ads.html`
34. `website/solutions/uk-news-websites-auto-reject-cookie-popups.html`
35. `website/solutions/webtoon-manhwa-readers-block-video-ads.html`
36. `website/solutions/x-twitter-feed-ads-block-video-ads.html`

NOT in scope (do not touch):
- Protected winners (TR-127, TR-128, TR-131, TR-133): `1337x-torrent-indexer-block-video-ads.html`, `fandom-game-wikis-reduce-browser-ram-usage.html`, `geeksforgeeks-dev-portals-block-video-ads.html`, `investing-tradingview-charts-filter-ai-slop-and-scams.html`. Guardrail quote: "intro and answer rewrites on fandom, geeksforgeeks, investing-tradingview and 1337x wait until after the gate with a 14-day GSC CTR baseline." TR-127: "Reject the AT1-AT2 intro and answer rewrites until after the gate with a 14-day GSC CTR baseline. Keep title, h1, slug." TR-131: "Answer box and FAQ rewrites wait until after the gate with a 14-day GSC CTR baseline." TR-128: "Defer FAQ rewrites ... and the CTA paragraph at :285 until after the gate with a 14-day CTR baseline." So the winners' CTA paragraphs also stay.
- Hub `website/solutions/index.html`: has no answer box; its hero is owned by P2-12 ("Trim hub heroes") and its closing CTA by P1-11. Leave it.
- `<title>`, `<h1>`, meta description, canonical, slug, JSON-LD (incl. `featureList`), hreflang: unchanged on every page (registry rule "Keep slug; keep the primary keyword in <title>/<h1>; keep schema types and canonical").
- Eyebrow pills above the h1 (P2-2), section h2s, FAQ blocks, tables, figcaptions, related-links, the closing CTA `<h2>` and the CTA button (`/download?install=1` stays exactly as is), sticky bar.
- The other `36,019` mentions in body copy (e.g. `online-chess-gaming-block-video-ads.html` FAQ answer, `bing-copilot-search-reduce-browser-ram-usage.html`); only the closing CTA paragraph changes.
- No sitemap.xml / IndexNow / noindex changes.

## 3. Exact changes (identical pattern on each of the 36 files)

All four edits sit in the first screen and the closing CTA. Locate by content (line numbers are about 169, 174, 175, 285; crunchyroll is about 176, 181, 182, 299).

### 3.1 Hero lead
Locator: the only `<p class="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl">…</p>` (directly under the `<h1>`). Replace the inner text only; keep the tag and classes. New text per page in section 5 (`hero.new` in `changes.json`, already HTML-escaped).
Six pages have no critic final for the hero, so the planner drafted one from the facts already in that page's critic-approved answer final (FKGL measured with `computeFkglFromHtml`): bilibili 7.2, dailymotion 7.6, dex 3.9, espn 7.4, fextralife 5.4, github 6.4. They make no new product claims.

### 3.2 Answer box h2 (33 pages)
Locator: the `<h2 class="text-base font-extrabold text-gray-900 mb-1.5">` inside `<div class="bg-emerald-50/70 border border-emerald-200 border-l-4 rounded-2xl p-5 ...">`. Replace inner text with `answerH2.new`. Pages with no h2 final keep their h2: automotive, dex, espn.

### 3.3 Answer box paragraph + "How it works" disclosure
Current structure (single line):
```html
      <div><p class="leading-relaxed">SWEEPR Deepblock v1.4.1 blocks ... (<code>#1–#3</code>) ...</p></div>
```
New structure (35 pages):
```html
      <div><p class="leading-relaxed">{answer.new}</p>
      <details class="mt-3 border-t border-emerald-200 pt-3"><summary class="cursor-pointer font-semibold text-emerald-900">How it works</summary><p class="mt-2 leading-relaxed text-gray-700">{howItWorks}</p></details></div>
```
`{howItWorks}` = the current paragraph's inner HTML moved verbatim (rule IDs, ruleset and file names, `<code>` tags kept), with these corrections only (already applied in `changes.json` → `howItWorks`):
- `SWEEPR Deepblock` → `Sweepr DeepBlock` (brand rule) on all 36.
- Remove the `abp_filter_list.txt` clauses (TR-127: "the ABP file is not loaded as protection"; same edit P0-28 made on lane L6): crunchyroll (", alongside Crunchyroll rules in <code>abp_filter_list.txt</code>"), espn (" Our <code>abp_filter_list.txt</code> also tracks ... cosmetic definitions."), roblox (" Our maintained <code>abp_filter_list.txt</code> also tracks Roblox-specific definitions (...)."), soundcloud (" while our maintained <code>abp_filter_list.txt</code> defines SoundCloud-specific selectors (...)." → "."), tiktok (" (and our <code>abp_filter_list.txt</code> definitions ...)").
- curseforge: `Venatus/Playwire/SSPs` → `Venatus and other ad exchanges` (TR-58: "no rule file contains it"; matches P0-28 on L6).

Exception, `crunchyroll-anime-streams-block-video-ads.html` (`howItWorksMode: "visible-div"`): test T4-10 (`tests/e2e-seo-master/tier4-scenarios.test.mjs` ~line 469) asserts this page has 0 `<details>` in `<main>` (P2-5 "unfolded details" SEO decision, notes.md section 2). Use a visible, de-emphasised block instead:
```html
      <div><p class="leading-relaxed">{answer.new}</p>
      <div class="mt-3 border-t border-emerald-200 pt-3"><p class="font-semibold text-emerald-900">How it works</p><p class="mt-1 leading-relaxed text-gray-700">{howItWorks}</p></div></div>
```
Do not use `<h3>` for "How it works" (would add a heading level under an h2 inside the box; keep heading outline unchanged).

### 3.4 Closing CTA paragraph
Locator (identical, occurs exactly once on each of the 36 files):
```html
<p class="text-sm text-gray-600 leading-relaxed">36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab &amp; RAM Tamer.</p>
```
Replace with `cta.new` (same tag and classes; trial and price facts from the critic final). Some finals contain `<a href="/login">your account page</a>`; keep that link as is. Prices match BRIEF canonical facts and the page JSON-LD (£1.99 first month, £4.99/mo, £29.99/yr, 5 devices, 1-click cancel, 7 days, no card).

### 3.5 Escaping
`changes.json` values are final HTML (`&` → `&amp;`, `>` → `&gt;`; e.g. "Q&amp;A", "Lists &amp; Tabs &gt; Hidden"). Insert them as is. Do not edit the wording; the critic finals are binding copy. A few finals measure FKGL 8.7 to 10.5 as single short paragraphs because of proper nouns (automotive answer 10.5, f1 hero 9.6 / answer 9.5, webtoon answer 9.5, lyrics hero 9.2, roblox hero 9.1, tech-gadget hero 9.0, uk-news answer 8.8, espn and anime answers 8.7); accept them, they replace text that scored far higher.

## 4. Guardrails to honour
- TR-127/TR-128/TR-131/TR-133: no edits at all to the 4 winner files in this action.
- Registry (every page): "Keep slug; keep the primary keyword in <title>/<h1>; keep schema types and canonical." None of these change.
- BRIEF CORRECTION: no copy may claim AI-slop/scam search filtering or fake-shop warnings. Checked: no new string contains "slop" or "scam"; roblox finals talk only about pop-unders, ad tabs and tab sleeping.
- Funnel params: CTA button `href="/download?install=1"` and every `?plan=` link untouched. No analytics event or id changes (the answer box and CTA paragraph carry no ids).
- House style: no em-dashes, brand "Sweepr DeepBlock". Verified on all new strings.
- Merge note for the owner: lane L6 commit 8988446 (P0-28) edited the same answer-box lines on crunchyroll, curseforge and espn and the curseforge hero line. When merging, take this lane's version of those lines: it already includes P0-28's corrections inside "How it works".

## 5. Per-page new copy
### 5.1 `anilist-myanimelist-tracker-block-video-ads`
- Hero (solutions__anilist-myanimelist-tracker-block-video-ads-AT1): AniList shows almost no ads. MyAnimeList is different: banner and video slots load on season and character pages. Sweepr DeepBlock blocks the ad networks that fill those slots before they load, and your list updates still save.
- Answer h2 (solutions__anilist-myanimelist-tracker-block-video-ads-AT2): Does Sweepr DeepBlock block ads on MyAnimeList?
- Answer (solutions__anilist-myanimelist-tracker-block-video-ads-AT3): Yes, when the ads come from outside ad networks. Its 20,000 ad and tracker rules block networks such as DoubleClick, Criteo and Taboola before they load. It clicks Reject All if the cookie pop-up is one of the 160 it knows, and your list updates still save.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__anilist-myanimelist-tracker-block-video-ads-AT16): For 7 days, every Pro feature runs on MyAnimeList, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.

### 5.2 `anime-streaming-portals-stop-malvertising-popunders`
- Hero (solutions__anime-streaming-portals-stop-malvertising-popunders-AT1): Free anime sites often hide a see-through layer over the play button. Click it and a pop-under ad opens behind your window. Sweepr DeepBlock blocks the pop-under ad networks, and closes a pop-under tab from a known ad host the moment it opens. It also blocks 18 known crypto-miner domains.
- Answer h2 (solutions__anime-streaming-portals-stop-malvertising-popunders-AT2): How do I stop pop-unders on free anime sites?
- Answer (solutions__anime-streaming-portals-stop-malvertising-popunders-AT3): Sweepr DeepBlock blocks the main pop-under networks (PopAds, PopCash, PropellerAds, ExoClick, Adsterra, Clickadu) before they load. If a pop-under tab from a known ad host still opens, it closes it and brings your video tab back. It also blocks 18 known crypto-miner domains.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__anime-streaming-portals-stop-malvertising-popunders-AT16): For 7 days, pop-under tab closing and every other Pro feature are yours, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.

### 5.3 `automotive-car-classifieds-block-video-ads`
- Hero (solutions__automotive-car-classifieds-block-video-ads-AT2): Each time you change a filter on a car listing site, a new round of ad auctions can load and slow the photos. Sweepr DeepBlock blocks those auctions before they load. It cannot remove paid Featured listings, because the site serves them itself.
- Answer h2: unchanged
- Answer (solutions__automotive-car-classifieds-block-video-ads-AT3): Sweepr DeepBlock blocks ad auction networks such as Criteo and PubMatic, Teads video ads, and the Hotjar and Clarity session recorders before they load. It clicks Reject All on dealer cookie pop-ups it knows, and strips 229 named tracking tags, such as gclid and fbclid, from listing links.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__automotive-car-classifieds-block-video-ads-AT16): For 7 days, every Pro feature runs on your car searches, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.

### 5.4 `bilibili-anime-video-block-video-ads`
- Hero (PLANNER DRAFT (no critic final)): Bilibili serves most of its own ads and promo cards, so a blocker can do less here than on most sites. Here is what Sweepr DeepBlock can and cannot do on Bilibili in a desktop browser.
- Answer h2 (solutions__bilibili-anime-video-block-video-ads-AT1): What can I block on Bilibili?
- Answer (solutions__bilibili-anime-video-block-video-ads-AT2): Bilibili serves most of its ads and promo cards from its own servers, so a blocker can do less here than on most sites. Sweepr DeepBlock still blocks outside trackers if they load, lets you hide promo cards from the right-click menu, and puts video tabs to sleep after 10 idle minutes. Tabs still playing sound are skipped.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__bilibili-anime-video-block-video-ads-AT16): For 7 days, Element Zapper and tab sleeping run on Bilibili, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.

### 5.5 `bing-copilot-search-reduce-browser-ram-usage`
- Hero (solutions__bing-copilot-search-reduce-browser-ram-usage-AT1): Sweepr DeepBlock sleeps tabs you leave idle for 10 minutes. On Bing it hides sponsored results and strips msclkid from links. On the sites you open, it blocks Microsoft's bat.bing.com and Clarity trackers. It cannot change Edge's own sidebar.
- Answer h2 (solutions__bing-copilot-search-reduce-browser-ram-usage-AT2): Can Sweepr DeepBlock cut Bing tab memory use?
- Answer (solutions__bing-copilot-search-reduce-browser-ram-usage-AT3): Yes. Tabs you leave idle for 10 minutes go to sleep, or straight away with Alt+Shift+Z. It also hides Bing's sponsored results and strips msclkid from links.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__bing-copilot-search-reduce-browser-ram-usage-AT15): For 7 days, Bing ad hiding and tab sleeping run with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.

### 5.6 `coinmarketcap-crypto-prices-stop-malvertising-popunders`
- Hero (solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT1): Sweepr DeepBlock blocks crypto ad networks such as Coinzilla and A-Ads on CoinMarketCap. If you keep it open all day, click Keep Site Awake so CoinMarketCap tabs stay live while other tabs sleep.
- Answer h2 (solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT2): How do I block crypto ads on CoinMarketCap and CoinGecko?
- Answer (solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT3): Sweepr DeepBlock blocks the crypto ad networks Coinzilla and A-Ads, other outside ad networks, and 18 known crypto-miner domains. It hides the empty Coinzilla and A-Ads boxes. Open the popup on CoinMarketCap and click Keep Site Awake, so it stays live while other tabs sleep.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT17): For 7 days, crypto ad blocking and Keep Site Awake run with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.

### 5.7 `crunchyroll-anime-streams-block-video-ads`
- Hero (solutions__crunchyroll-anime-streams-block-video-ads-AT2): If Crunchyroll's player asks Google's ad service for an ad, Sweepr DeepBlock blocks it and tells the player the ad has finished. That avoids the black screen other blockers can leave. It cannot help in the phone or TV apps.
- Answer h2 (solutions__crunchyroll-anime-streams-block-video-ads-AT3): Can I block Crunchyroll ads without a black screen?
- Answer (solutions__crunchyroll-anime-streams-block-video-ads-AT4): Yes, in a desktop browser, when the player uses Google's ad service. Many blockers just cut the ad call, so the player waits for an ad that never ends and shows black. Sweepr DeepBlock blocks the call, then tells the player the ad has finished, so the episode starts. I have not yet logged a test on a Crunchyroll episode.
- How it works: visible div (T4-10 exception); content = `howItWorks` in changes.json
- CTA (solutions__crunchyroll-anime-streams-block-video-ads-AT18): For 7 days, the ad-finished stand-in runs on Crunchyroll, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.

### 5.8 `curseforge-gaming-mods-stop-malvertising-popunders`
- Hero (solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT1): A CurseForge modpack can mean dozens of open dependency tabs, each running banner auctions and a floating video. Sweepr DeepBlock blocks the auctions and sleeps tabs you have not used for 10 minutes.
- Answer h2 (solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT2): How do I stop ads and pop-unders on CurseForge?
- Answer (solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT3): Sweepr DeepBlock blocks ad auction networks such as pub.network and Kargo, and known pop-under networks, before they load. It hides the sticky video box. Press Alt+Shift+Z to sleep every tab except the one you are on.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT17): For 7 days, ad blocking and tab sleeping run on your CurseForge tabs, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.

### 5.9 `dailymotion-vimeo-embeds-block-video-ads`
- Hero (PLANNER DRAFT (no critic final)): News sites and blogs embed video players from Dailymotion, Teads, Connatix, Primis and Aniview that play loud ads first. Here is how Sweepr DeepBlock stops those ads without leaving the player stuck.
- Answer h2 (solutions__dailymotion-vimeo-embeds-block-video-ads-AT1): Can I skip pre-roll ads on Dailymotion and news-site players?
- Answer (solutions__dailymotion-vimeo-embeds-block-video-ads-AT2): Yes, when the player gets its ads from Google's ad service. Sweepr DeepBlock blocks the ad request, then tells the player the ad is done, so the video starts. It also blocks the floating corner players from Teads, Connatix, Primis and Aniview.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__dailymotion-vimeo-embeds-block-video-ads-AT14): For 7 days, the pre-roll stand-in runs on embedded players, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.

### 5.10 `dex-token-screeners-block-video-ads`
- Hero (PLANNER DRAFT (no critic final)): If you keep 10 or more DEX Screener tabs open, the crypto ad banners and the tab memory add up. Some of those ads link to risky sites. Here is what Sweepr DeepBlock blocks on DEX Screener.
- Answer h2: unchanged
- Answer (solutions__dex-token-screeners-block-video-ads-AT1): Sweepr DeepBlock blocks the crypto ad networks Coinzilla and A-Ads and 18 known miner domains. Hide static banner slots from the right-click menu. Click Keep Site Awake on DEX Screener so your chart stays live while other tabs sleep.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__dex-token-screeners-block-video-ads-AT15): For 7 days, crypto ad blocking and Keep Site Awake run on DEX Screener, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.

### 5.11 `espn-sports-streaming-block-video-ads`
- Hero (PLANNER DRAFT (no critic final)): Box scores and highlight clips on ESPN.com come with video ads before clips, Outbrain and Taboola link grids, and banners that reload while you read. Here is what Sweepr DeepBlock blocks on ESPN in a desktop browser.
- Answer h2: unchanged
- Answer (solutions__espn-sports-streaming-block-video-ads-AT1): Sweepr DeepBlock blocks Google's video ad server behind highlight pre-rolls, then tells the player the ad is done, so the clip starts. It also blocks Outbrain and Taboola grids and the ad exchanges that reload banners while you read.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__espn-sports-streaming-block-video-ads-AT13): Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click.

### 5.12 `f1-motorsport-news-block-video-ads`
- Hero (solutions__f1-motorsport-news-block-video-ads-AT1): On race weekends, live blogs refresh all day, and each refresh can load new ads and floating video. Sweepr DeepBlock blocks the Teads and Connatix floating players, clicks Reject All on OneTrust, Quantcast and Didomi pop-ups, and unlocks the page so you can scroll.
- Answer h2 (solutions__f1-motorsport-news-block-video-ads-AT2): Will it block ads on F1 news sites?
- Answer (solutions__f1-motorsport-news-block-video-ads-AT3): Yes, for ads from the common outside networks: Teads, Taboola, Outbrain, Connatix, Primis and Google's ad tags. It also clicks Reject All on OneTrust, Quantcast and Didomi pop-ups and unlocks the page so you can scroll.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__f1-motorsport-news-block-video-ads-AT15): Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click.

### 5.13 `fextralife-game-wikis-stop-malvertising-popunders`
- Hero (PLANNER DRAFT (no critic final)): Fextralife wikis for games like Elden Ring and Baldur's Gate 3 show banner ads and a Twitch player on the page. Here is how to block the ads and hide the player.
- Answer h2 (solutions__fextralife-game-wikis-stop-malvertising-popunders-AT1): How do I hide the Twitch player and ads on Fextralife?
- Answer (solutions__fextralife-game-wikis-stop-malvertising-popunders-AT2): Sweepr DeepBlock blocks Google's and pub.network's ad and video servers before they load. Fextralife embeds the Twitch player, so network rules leave it alone. To hide it (a Pro feature), right-click the Twitch box's edge, choose Hide distracting element on this page, then click the edge again. Press Alt+Shift+Z to sleep idle guide tabs.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__fextralife-game-wikis-stop-malvertising-popunders-AT17): Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click.

### 5.14 `github-copilot-dev-portals-block-video-ads`
- Hero (PLANNER DRAFT (no critic final)): GitHub itself shows no outside video ads. The ads and trackers are on the docs, tutorials and Q&amp;A sites you open beside it, often in dozens of tabs at once.
- Answer h2 (solutions__github-copilot-dev-portals-block-video-ads-AT1): Does GitHub have video ads?
- Answer (solutions__github-copilot-dev-portals-block-video-ads-AT2): No. github.com shows no outside video ads. The clutter is on the docs, blogs and Q&amp;A sites around it. There, Sweepr DeepBlock blocks Carbon Ads, Google Analytics, Hotjar and Microsoft Clarity, strips 229 tracking tags from links, and puts doc tabs to sleep after 10 minutes idle.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__github-copilot-dev-portals-block-video-ads-AT14): Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click.

### 5.15 `imdb-movie-database-block-video-ads`
- Hero (solutions__imdb-movie-database-block-video-ads-AT1): IMDb is owned by Amazon and shows Amazon ads, banner ads and sometimes an ad before a trailer. Here is what Sweepr DeepBlock blocks, and what it cannot touch in the IMDb app or Prime Video.
- Answer h2 (solutions__imdb-movie-database-block-video-ads-AT2): Can I block ads on IMDb?
- Answer (solutions__imdb-movie-database-block-video-ads-AT3): Yes, on imdb.com in a desktop browser or Firefox on Android. Sweepr DeepBlock blocks Amazon's ad system, Google's ad tags, the ScorecardResearch tracker and the pre-roll ad server. It hides the empty boxes and rejects the cookie pop-up for you.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__imdb-movie-database-block-video-ads-AT15): Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click.

### 5.16 `linkedin-feed-ads-block-video-ads`
- Hero (solutions__linkedin-feed-ads-block-video-ads-AT1): Sweepr DeepBlock blocks the outside ad and tracking scripts on LinkedIn. Promoted posts come from LinkedIn itself, so you hide those by hand.
- Answer h2 (solutions__linkedin-feed-ads-block-video-ads-AT2): Can an extension hide LinkedIn ads?
- Answer (solutions__linkedin-feed-ads-block-video-ads-AT3): Partly. Sweepr DeepBlock blocks outside ad and tracking scripts, such as The Trade Desk and Google's, and strips tracking tags from links you open from the feed. Promoted posts come from LinkedIn itself, so it cannot block them before they load. To hide a right-rail ad card, right-click it, choose Hide distracting element on this page, then click the card (a Pro feature). Feed posts may come back when LinkedIn changes its page code.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (solutions__linkedin-feed-ads-block-video-ads-AT14): Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click.

### 5.17 `lyrics-and-chords-tabs-block-video-ads`
- Hero (lyrics-and-chords-tabs-block-video-ads-AT1): Ultimate Guitar and lyrics sites float video players and banners over the chords while you play. Sweepr DeepBlock's ad rules stop the Teads, Connatix and Primis players loading and collapse the empty slots, so the chords stay put.
- Answer h2 (lyrics-and-chords-tabs-block-video-ads-AT2): Which video ads Sweepr DeepBlock blocks on tab sites
- Answer (lyrics-and-chords-tabs-block-video-ads-AT3): Sweepr DeepBlock blocks the ad networks Ultimate Guitar and lyrics sites use, such as Mediavine, AdThrive, Teads and Connatix. The blocks target ad servers, not the tab page, so auto-scroll is left alone. If the site shows its own upgrade banner, right-click it and choose Hide distracting element on this page.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (lyrics-and-chords-tabs-block-video-ads-AT12): Ad blocking, ad-slot collapsing and the right-click hide tool are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.18 `manga-comic-readers-block-video-ads`
- Hero (manga-comic-readers-block-video-ads-AT1): Unofficial manga sites often open a new ad tab when you click a page. Sweepr DeepBlock blocks the pop-under networks they use. If a PopAds, PopCash or PropellerAds tab still opens, it closes it and takes you back to your chapter.
- Answer h2 (manga-comic-readers-block-video-ads-AT2): How Sweepr DeepBlock stops pop-unders on manga sites
- Answer (manga-comic-readers-block-video-ads-AT3): Sweepr DeepBlock blocks the pop-under networks manga sites use, such as PopAds, PopCash, PropellerAds and Adsterra. If a PopAds, PopCash or PropellerAds tab opens, it closes it and takes you back to your chapter. Chapter images are not on ad-network addresses, so they still load.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (manga-comic-readers-block-video-ads-AT12): Pop-under blocking, ad-tab closing and miner blocking are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.19 `mangadex-web-reader-block-video-ads`
- Hero (mangadex-web-reader-block-video-ads-AT1): The real mangadex.org shows no ads. If you see pop-unders, you are on a copy site. Sweepr DeepBlock blocks the pop-under networks copy sites use, and if a known pop-under tab still opens, it closes it.
- Answer h2 (mangadex-web-reader-block-video-ads-AT2): Why you see pop-ups when you look for MangaDex
- Answer (mangadex-web-reader-block-video-ads-AT3): Pop-ups usually come from copy sites, not mangadex.org. Sweepr DeepBlock blocks the pop-under networks those copies use. It also strips tracking tags from links you click, and Alt+Shift+Z puts old chapter tabs to sleep.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (mangadex-web-reader-block-video-ads-AT11): Pop-under blocking, link cleaning and Alt+Shift+Z tab sleeping are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.20 `nexus-mods-community-stop-malvertising-popunders`
- Hero (nexus-mods-community-stop-malvertising-popunders-AT1): A big modlist can mean dozens of Nexus Mods tabs, each with banners and a sticky video player. Sweepr DeepBlock blocks those ads, and Alt+Shift+Z puts idle mod tabs to sleep.
- Answer h2 (nexus-mods-community-stop-malvertising-popunders-AT2): What Sweepr DeepBlock blocks on Nexus Mods
- Answer (nexus-mods-community-stop-malvertising-popunders-AT3): Sweepr DeepBlock blocks the ad networks on Nexus Mods pages, such as Google's ad servers, Amazon and Pub.network. It answers the site's ad-blocker check with stand-in ad scripts, so no 'turn off your ad blocker' box appears. Press Alt+Shift+Z to put idle mod tabs to sleep. It does not skip the free download wait.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (nexus-mods-community-stop-malvertising-popunders-AT12): Ad blocking, the DeepStealth answer to ad-blocker checks and Alt+Shift+Z are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.21 `online-chess-gaming-block-video-ads`
- Hero (online-chess-gaming-block-video-ads-AT1): On Chess.com, ads load in the sidebar and between games. Sweepr DeepBlock blocks Google's video ad server (IMA) and the sidebar ad networks before they load. Your moves and clock run on Chess.com's own connection, which it leaves alone.
- Answer h2 (online-chess-gaming-block-video-ads-AT2): What Sweepr DeepBlock blocks on Chess.com
- Answer (online-chess-gaming-block-video-ads-AT3): Sweepr DeepBlock blocks the Google, Criteo, PubMatic and OpenX ad calls around the board, plus video ads between games. It does not touch the live game connection. To keep a second game tab awake, open the popup on chess.com and click Keep Site Awake.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (online-chess-gaming-block-video-ads-AT12): Ad blocking and Keep Site Awake are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.22 `quora-digest-answers-stop-malvertising-popunders`
- Hero (quora-digest-answers-stop-malvertising-popunders-AT1): Quora answers opened from Google often come with ads and a sign-in box. Sweepr DeepBlock blocks the outside ads and strips 229 tracking tags from the links you click. A right-click hides a sign-in box over an answer that has loaded.
- Answer h2 (quora-digest-answers-stop-malvertising-popunders-AT2): What Sweepr DeepBlock blocks on Quora
- Answer (quora-digest-answers-stop-malvertising-popunders-AT3): Sweepr DeepBlock blocks the outside ad networks on Quora and strips tracking tags such as utm and fbclid from links you click. If a sign-in box covers an answer that has loaded, right-click it and choose Hide distracting element on this page. It cannot show text Quora has not sent.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (quora-digest-answers-stop-malvertising-popunders-AT11): Ad blocking, link cleaning and the right-click hide tool are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.23 `roblox-web-community-filter-ai-slop-and-scams`
- Hero (roblox-web-community-filter-ai-slop-and-scams-AT1): Roblox value sites and fan wikis often carry pop-unders and fake download buttons. Sweepr DeepBlock blocks the pop-under networks they use and closes ad tabs as they open, before you click something by mistake.
- Answer h2 (roblox-web-community-filter-ai-slop-and-scams-AT2): How Sweepr DeepBlock stops pop-unders on Roblox wikis
- Answer (roblox-web-community-filter-ai-slop-and-scams-AT3): Sweepr DeepBlock blocks the ad and pop-under networks on Roblox value sites and wikis, and closes ad tabs from known pop-under networks. Alt+Shift+Z puts idle wiki tabs to sleep before you start the game. Always sign in at roblox.com, never through a link.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (roblox-web-community-filter-ai-slop-and-scams-AT13): Pop-under blocking, ad-tab closing and Alt+Shift+Z are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.24 `rumble-video-streams-block-video-ads`
- Hero (rumble-video-streams-block-video-ads-AT1): Rumble plays Google IMA pre-roll ads and shows MGID and Outbrain ad grids under the video. Sweepr DeepBlock blocks those networks and tells the player the ad is over, so the video starts straight away.
- Answer h2 (rumble-video-streams-block-video-ads-AT2): How Sweepr DeepBlock stops Rumble pre-roll ads
- Answer (rumble-video-streams-block-video-ads-AT3): Sweepr DeepBlock blocks Google's video ad server and the ad grids under the Rumble player. Blocking alone can leave the player stuck on black, so it also sends the 'ad finished' signal and the video starts. Sponsor reads in the video itself still play.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (rumble-video-streams-block-video-ads-AT10): Pre-roll blocking and the stand-in 'ad finished' signal are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.25 `smart-tv-web-browsers-block-video-ads`
- Hero (smart-tv-web-browsers-block-video-ads-AT1): Smart TVs cannot run browser extensions. Samsung, LG, Roku and Fire TV do not allow them. To block ads on your TV, plug in a laptop or mini PC and use Chrome, Edge, Brave, Opera or Firefox on it.
- Answer h2 (smart-tv-web-browsers-block-video-ads-AT2): Can you block ads in a smart TV browser?
- Answer (smart-tv-web-browsers-block-video-ads-AT3): Not on the TV itself. Sweepr DeepBlock runs on the PC or laptop you plug into the TV. There it blocks video ads, closes pop-under tabs and brings your video back to the front, and clicks Reject on cookie pop-ups, so you rarely need the mouse.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (smart-tv-web-browsers-block-video-ads-AT12): Video ad blocking, pop-under tab closing and cookie rejection are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.26 `soundcloud-audio-player-block-video-ads`
- Hero (soundcloud-audio-player-block-video-ads-AT1): On soundcloud.com, Sweepr DeepBlock blocks outside ad servers such as Targetspot. Some audio ads come from SoundCloud's own servers and may still play. Its tab sleeper skips tabs playing sound, so your music keeps going.
- Answer h2 (soundcloud-audio-player-block-video-ads-AT2): Can a browser extension block SoundCloud audio ads?
- Answer (soundcloud-audio-player-block-video-ads-AT3): Partly. Sweepr DeepBlock blocks outside audio and banner ad servers on soundcloud.com. Ads sent from SoundCloud's own servers, and all ads in the app, are out of reach. Music in a background tab never gets put to sleep.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (soundcloud-audio-player-block-video-ads-AT11): Outside ad blocking and tab sleeping (which skips tabs playing sound) are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.27 `student-study-hubs-block-video-ads`
- Hero (student-study-hubs-block-video-ads-AT1): Twenty-five research tabs, each running ad auctions, can slow a laptop down. Sweepr DeepBlock blocks the ad networks on study sites and puts tabs you have not used for 10 minutes to sleep.
- Answer h2 (student-study-hubs-block-video-ads-AT2): How Sweepr DeepBlock handles ads and tabs on study sites
- Answer (student-study-hubs-block-video-ads-AT3): Sweepr DeepBlock blocks the ad networks study sites use, such as Mediavine and AdThrive, and rejects cookie pop-ups for you. Idle tabs go to sleep and reload when you click them. It cannot open answers behind a paywall.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (student-study-hubs-block-video-ads-AT12): Ad blocking, cookie rejection and 10-minute tab sleeping are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.28 `substack-newsletter-blogs-auto-reject-cookie-popups`
- Hero (substack-newsletter-blogs-auto-reject-cookie-popups-AT1): Substack posts rarely carry banner ads. Sweepr DeepBlock clicks Reject on the cookie bar and strips mc_eid and utm tags from email links.
- Answer h2 (substack-newsletter-blogs-auto-reject-cookie-popups-AT2): How Sweepr DeepBlock rejects cookie pop-ups on Substack
- Answer (substack-newsletter-blogs-auto-reject-cookie-popups-AT3): Sweepr DeepBlock clicks Reject on cookie pop-ups, blocks outside trackers such as Google Analytics and Meta Pixel, and removes tags like utm and mc_eid from email links. Right-click a subscribe pop-up to hide it on that site. Undo it under Lists &amp; Tabs &gt; Hidden.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (substack-newsletter-blogs-auto-reject-cookie-popups-AT11): Cookie rejection, link cleaning and the right-click hide tool are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.29 `tech-gadget-review-blogs-auto-reject-cookie-popups`
- Hero (tech-gadget-review-blogs-auto-reject-cookie-popups-AT1): Tech review sites often stack a cookie pop-up and a floating video player on top of the specs table. Sweepr DeepBlock clicks Reject on 160 known cookie pop-up types and blocks the video ad networks, so the table is readable.
- Answer h2 (tech-gadget-review-blogs-auto-reject-cookie-popups-AT2): How Sweepr DeepBlock clears cookie pop-ups on review sites
- Answer (tech-gadget-review-blogs-auto-reject-cookie-popups-AT3): Sweepr DeepBlock clicks Reject on OneTrust, Quantcast, Didomi and Usercentrics pop-ups (4 of the 160 it knows), and unlocks scrolling if the page froze. It blocks floating video ads from Connatix, Primis and Teads. Sites that offer only pay or accept still need your choice.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (tech-gadget-review-blogs-auto-reject-cookie-popups-AT11): Cookie rejection and floating video ad blocking are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.30 `threads-web-feed-stop-malvertising-popunders`
- Hero (threads-web-feed-stop-malvertising-popunders-AT1): When you click a link on Threads, Meta adds tags like fbclid so the next site knows where you came from. Sweepr DeepBlock strips those tags and blocks the Meta Pixel on the sites you land on.
- Answer h2 (threads-web-feed-stop-malvertising-popunders-AT2): How Sweepr DeepBlock cleans the links you click on Threads
- Answer (threads-web-feed-stop-malvertising-popunders-AT3): Sweepr DeepBlock removes tracking tags such as fbclid and igshid from links you click on Threads, and blocks the Meta Pixel on other websites. It cannot remove posts Meta puts in your feed, and it does not work in the Threads app.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (threads-web-feed-stop-malvertising-popunders-AT11): Link cleaning and Meta Pixel blocking are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.31 `tiktok-web-reels-reduce-browser-ram-usage`
- Hero (tiktok-web-reels-reduce-browser-ram-usage-AT1): A TikTok tab you leave paused in the background still holds video in memory. Sweepr DeepBlock puts it to sleep after 10 idle minutes, or right away with Alt+Shift+Z, and strips the ttclid tag from links.
- Answer h2 (tiktok-web-reels-reduce-browser-ram-usage-AT2): How to stop a TikTok tab using memory in the background
- Answer (tiktok-web-reels-reduce-browser-ram-usage-AT3): Sweepr DeepBlock puts idle tabs to sleep after 10 minutes, and Alt+Shift+Z does it now. A tab you are watching, or one playing sound, is left alone. It also rejects the cookie pop-up and strips ttclid from links.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (tiktok-web-reels-reduce-browser-ram-usage-AT12): Tab sleeping, cookie rejection and ttclid stripping are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.32 `tradingview-charts-web-reduce-browser-ram-usage`
- Hero (tradingview-charts-web-reduce-browser-ram-usage-AT1): TradingView's live charts use memory that blocking ads cannot remove. Sweepr DeepBlock blocks the outside ad networks and puts idle research tabs to sleep. Pin your main chart tab and it never sleeps.
- Answer h2 (tradingview-charts-web-reduce-browser-ram-usage-AT2): How to keep TradingView fast with many chart tabs open
- Answer (tradingview-charts-web-reduce-browser-ram-usage-AT3): Sweepr DeepBlock blocks the outside ads on TradingView, then puts idle tabs to sleep after 10 minutes. Pin your main chart tab and it never sleeps. Other TradingView tabs sleep as normal.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (tradingview-charts-web-reduce-browser-ram-usage-AT12): Ad blocking and tab sleeping are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.33 `tumblr-blog-feeds-block-video-ads`
- Hero (tumblr-blog-feeds-block-video-ads-AT1): Tumblr's web dashboard mixes outside video ads with Blaze posts that Tumblr sells itself. Sweepr DeepBlock blocks the outside ads, and you can hide Blaze cards with a right-click.
- Answer h2 (tumblr-blog-feeds-block-video-ads-AT2): How to block video ads and hide Blaze posts on Tumblr
- Answer (tumblr-blog-feeds-block-video-ads-AT3): Sweepr DeepBlock blocks outside ads and video players on Tumblr before they load. Blaze posts come from Tumblr itself, so right-click one and choose Hide distracting element on this page to hide that card. Infinite scroll keeps working. After a big Tumblr redesign you may need to hide it again.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (tumblr-blog-feeds-block-video-ads-AT10): Ad blocking and the right-click hide tool are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.34 `uk-news-websites-auto-reject-cookie-popups`
- Hero (uk-news-websites-auto-reject-cookie-popups-AT1): UK news sites often hit you with a cookie pop-up and a floating video before you read a line. Sweepr DeepBlock clicks Reject on 160 known cookie pop-up types and blocks the video ad networks. Sites that offer only pay or accept still need your choice.
- Answer h2 (uk-news-websites-auto-reject-cookie-popups-AT2): How Sweepr DeepBlock rejects cookie pop-ups on UK news
- Answer (uk-news-websites-auto-reject-cookie-popups-AT3): Sweepr DeepBlock clicks Reject on OneTrust, Quantcast, Didomi and Usercentrics pop-ups and unlocks scrolling. It blocks floating video and ad auctions from Teads, Snigel, Kargo and Pub.network. It cannot get past pay-or-accept walls or paywalls.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (uk-news-websites-auto-reject-cookie-popups-AT12): Cookie rejection, scroll unlocking and news ad blocking are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.35 `webtoon-manhwa-readers-block-video-ads`
- Hero (webtoon-manhwa-readers-block-video-ads-AT1): Unofficial manhwa sites often open ad tabs when you click. Sweepr DeepBlock blocks the pop-under networks they use, and if a known pop-under tab still opens, it closes it and takes you back to your episode.
- Answer h2 (webtoon-manhwa-readers-block-video-ads-AT2): How Sweepr DeepBlock stops pop-unders on manhwa sites
- Answer (webtoon-manhwa-readers-block-video-ads-AT3): On unofficial manhwa sites, Sweepr DeepBlock blocks pop-under networks such as PopAds and Adsterra, and closes any PopAds or PropellerAds tab that still opens. On webtoons.com, right-click an end-of-episode promo to hide it. Episode images are left alone.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (webtoon-manhwa-readers-block-video-ads-AT11): Pop-under blocking, ad-tab closing and the right-click hide tool are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

### 5.36 `x-twitter-feed-ads-block-video-ads`
- Hero (x-twitter-feed-ads-block-video-ads-AT1): On x.com, Sweepr DeepBlock blocks X's outside ad tracker (ads-twitter.com) and strips twclid from links you click. Promoted posts come from X itself, so it cannot remove them all.
- Answer h2 (x-twitter-feed-ads-block-video-ads-AT2): What Sweepr DeepBlock can and cannot block on X
- Answer (x-twitter-feed-ads-block-video-ads-AT3): Sweepr DeepBlock cannot remove every promoted post, because X serves them with your timeline. It does block ads-twitter.com and strips tracking tags such as twclid from links. You can right-click side panels like 'Who to follow' and choose Hide distracting element on this page.
- How it works: <details>; content = `howItWorks` in changes.json
- CTA (x-twitter-feed-ads-block-video-ads-AT13): Blocking ads-twitter.com and link cleaning are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.

## 6. Tests
1. Apply-time asserts: every `old` string in `changes.json` found exactly once in its file before replacement; after, 0 files still contain the old CTA string; `git -C /home/claude/wt/L5 diff --stat` lists exactly 36 files, none of the 4 winners nor `index.html`.
2. Targeted grep checks (all must print nothing / 0):
   - Answer-box brand: for each of the 36 files, the text between `bg-emerald-50/70 border border-emerald-200 border-l-4` and the next `</details>` (or, for crunchyroll, the box's closing `</div></div>`) contains no `SWEEPR Deepblock` (the brand still appears in JSON-LD and body sections on these pages; that is out of scope here, do not change it).
   - `grep -c '36,019 static declarativeNetRequest rules (20,000 EasyList' website/solutions/*.html` → 0 for the 36 files.
   - `grep -L '<summary class="cursor-pointer font-semibold text-emerald-900">How it works</summary>' <35 files>` → empty; crunchyroll has 0 `<details`.
   - No `abp_filter_list` inside any answer box; no `—` added (`git diff | grep '^+' | grep -c '—'` → 0).
3. Small node check with `tests/e2e-seo-master/lib/master-harness.mjs`: for each of the 36 files, `analyzeHeadings(html).skips.length` unchanged from before (0 new skips), and the T1-19 image ratio still holds (`/tmp`-style script: words in `<main>` vs `extractImgSources`; current headroom is at least 241 words per page, the change adds about 40 to 90).
4. HTML sanity: each changed file still has balanced `<details>`/`</details>` and `<div>`/`</div>` counts equal to before plus the added ones (count before and after).
5. `node scripts/technical-seo-audit.mjs`
6. `node scripts/schema-pricing-parity-audit.mjs` (visible prices now appear in the CTA; must still match schema).
7. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (36-page template edit; T1-19, T2-29, T4-10 touch /solutions). Record pass/fail counts; compare any failure with a run on `git stash` to separate pre-existing failures.
9. Afterwards: `git -C /home/claude/wt/L5 checkout -- data/ && rm -rf /home/claude/wt/L5/extension/_metadata` before handing to review.

## 7. Owner steps
None required to ship this. Owner-side follow-ups (outside this action):
- Winners (1337x, fandom, geeksforgeeks, investing-tradingview): intro, answer box and CTA paragraph rewrites wait for the Prune-Before-Launch Gate (~24 Dec) plus a 14-day GSC CTR baseline (TR-127/128/131/133).
- Merge conflict with lane L6 (P0-28) on crunchyroll, curseforge, espn answer-box lines and the curseforge hero: keep the L5 lines.

## 8. Likely grade changes (conservative)
No letter-grade change expected. Every page keeps its other open issues (eyebrow pills, unverified "Verified" labels and mock-up figures, missing real on-site captures (P1-17), jargon in the "how it works" sections, FAQ copy, 11px text). Most pages are D, a few C, roblox F; this fixes the first-screen copy and the closing CTA only. Record as `resolved` (grade unchanged) on each of the 36 pages: the "hero intro"/"hero lead paragraph" (30 pages; the 6 drafted ones only if the critic accepts the draft), "answer box h2" (33), "answer box paragraph" (36), "closing CTA paragraph" (36) aiTells, and the page action "Replace rule-count CTA paragraph with trial and price facts" / "Move implementation detail behind <details>" (answer box part only; body sections still carry rule IDs, so mark that action partly resolved).
