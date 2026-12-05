# /videos/auto-reject-cookie-banners  (website/videos/auto-reject-cookie-banners.html)

**Grade: F**  Pillars: A F, B C, C D, D D, E F

Same core defect as every watch page: a 'verbatim transcript... recorded by Benjamin Cook' (line 157) for a clip the page itself says is not uploaded (line 146), plus a VideoObject with a fake upload date and a self-referencing contentUrl (line 52). The 'no leftover tracking cookies' claim (line 162) has no evidence anywhere on the page.

**Summary:** The mechanism is real and specific in the code (13 named scroll-lock classes), but the page shows none of it and claims a recording that does not exist.

## AI tells and rewrites

- **videos__auto-reject-cookie-banners-AT1** `website/videos/auto-reject-cookie-banners.html:141` (section h2; Hedged/neutral; swap fail: False; status: final)
  - Before: Video Walkthrough Preview
  - Draft: What the video will show
  - Round 1: approved. Critic: Pass. Honest heading for a section that holds a preview image and the recording status.
  - Final: What the video will show
  - Iteration note: R1 approved: 'Video Walkthrough Preview' implied a video exists; now says what it will show.
- **videos__auto-reject-cookie-banners-AT2** `website/videos/auto-reject-cookie-banners.html:146` (recording status note; Filler; swap fail: False; status: revise)
  - Before: Recording status: Benjamin Cook's real screen capture and voice recording for the Sweepr DeepBlock Reviews YouTube playlist is pending human upload. I never publish AI-generated avatars or synthetic voiceovers.
  - Draft: Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script and screenshots below show each step so you can try it yourself.
  - Round 1: rejected. Critic: Crit 6: 'the script and screenshots below show each step' is false; the page has one store-asset preview image above (line 143), no step screenshots. Use 'Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script below walks through each step so you can try it yourself.'
  - Revised: Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script below walks through each step so you can try it yourself.
- **videos__auto-reject-cookie-banners-AT3** `website/videos/auto-reject-cookie-banners.html:156-157` (transcript heading + note; Filler; swap fail: False; status: revise)
  - Before: Verbatim Transcript / Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough.
  - Draft: Script (not yet recorded) / This is what I'll say on camera. I'll swap in the real transcript after I record.
  - Round 1: rejected. Critic: Crit 10: '(not yet recorded)' repeats the status note 10 lines above. Heading: 'Script'. Keep the note: 'This is what I'll say on camera. I'll swap in the real transcript after I record.'
  - Revised: Script / This is what I'll say on camera. I'll swap in the real transcript after I record.
- **videos__auto-reject-cookie-banners-AT4** `website/videos/auto-reject-cookie-banners.html:149-151` (CTA row; Feature-not-outcome; swap fail: False; status: final)
  - Before: Start 7-Day Free Trial | Read Cookie Auto-Reject Guide | View Flat Pricing
  - Draft: Start 7-Day Free Trial | Read Cookie Auto-Reject Guide (drop 'View Flat Pricing')
  - Round 1: approved. Critic: Pass. Two clear actions; dropping 'View Flat Pricing' cuts the third, off-topic CTA.
  - Final: Start 7-Day Free Trial | Read Cookie Auto-Reject Guide (drop 'View Flat Pricing')
  - Iteration note: R1 approved: cut the third CTA so the trial and the topic link are the only choices.
- **videos__auto-reject-cookie-banners-AT5** `website/videos/auto-reject-cookie-banners.html:137` (intro p; Feature-not-outcome; swap fail: False; status: revise)
  - Before: This demo shows how Sweepr DeepBlock clicks Reject All on cookie pop-ups across 160 banner tools without locking page scroll.
  - Draft: Three news sites, three different cookie pop-ups. I load each one with Sweepr DeepBlock off, then on, and try to scroll.
  - Round 1: rejected. Critic: Crit 2: 'three news sites, three different cookie pop-ups' swaps to any blocker. Name the cookie tools DeepBlock handles (deepblock-content.js:10-13): 'Three news sites, three cookie tools: Didomi, OneTrust and Quantcast. I load each with Sweepr DeepBlock off, then on, and try to scroll.'
  - Revised: Three news sites, three cookie tools: Didomi, OneTrust and Quantcast. I load each with Sweepr DeepBlock off, then on, and try to scroll.
- **videos__auto-reject-cookie-banners-AT6** `website/videos/auto-reject-cookie-banners.html:159` (transcript 00:00; Hedged/neutral; swap fail: False; status: final)
  - Before: Hi, I am Benjamin Cook. Most basic blockers hide cookie banners with CSS, which often leaves the page locked so you cannot scroll.
  - Draft: I'm Ben. Here's the problem. A lot of blockers just hide the cookie pop-up. But the site has already locked scrolling, so you're stuck on a page you can't move.
  - Round 1: approved. Critic: Pass. Spoken, plain, names the real failure (hidden banner, scroll still locked).
  - Final: I'm Ben. Here's the problem. A lot of blockers just hide the cookie pop-up. But the site has already locked scrolling, so you're stuck on a page you can't move.
  - Iteration note: R1 approved: turned a written claim into a spoken problem statement a viewer recognises.
- **videos__auto-reject-cookie-banners-AT7** `website/videos/auto-reject-cookie-banners.html:160` (transcript 00:18; Feature-not-outcome; swap fail: False; status: final)
  - Before: In Sweepr DeepBlock v1.4.1, I find the real Reject All button across 160 cookie pop-up tools and click it for you.
  - Draft: Now with Sweepr DeepBlock on. The pop-up flashes and goes. It found the Reject All button and pressed it. It knows the buttons for 160 cookie tools.
  - Round 1: approved. Critic: Pass. Mechanism (finds and presses Reject All) plus the 160 count, in speech rhythm.
  - Final: Now with Sweepr DeepBlock on. The pop-up flashes and goes. It found the Reject All button and pressed it. It knows the buttons for 160 cookie tools.
  - Iteration note: R1 approved: moved from 'I find the button' to describing what the viewer sees on screen.
- **videos__auto-reject-cookie-banners-AT8** `website/videos/auto-reject-cookie-banners.html:161` (transcript 00:36; Filler; swap fail: False; status: final)
  - Before: Right after closing the banner, the tool clears any hidden scroll lock on the page body.
  - Draft: Look at the page's body tag here. The site added a class called didomi-popup-open to stop scrolling. It's gone now, and I can scroll.
  - Round 1: approved. Critic: Pass. Names the real class (didomi-popup-open) the code removes; fits the Didomi site from AT5.
  - Final: Look at the page's body tag here. The site added a class called didomi-popup-open to stop scrolling. It's gone now, and I can scroll.
  - Iteration note: R1 approved: replaced 'hidden scroll lock' with the actual class name shown on screen.
- **videos__auto-reject-cookie-banners-AT9** `website/videos/auto-reject-cookie-banners.html:162` (transcript 00:50; Hype adjective; swap fail: True; status: revise)
  - Before: You can read the article straight away with no pop-up and no leftover tracking cookies.
  - Draft: Here are the cookies this site set. (Show Application > Cookies. Only say 'no tracking cookies' if the list on screen proves it.)
  - Round 1: rejected. Critic: Crit 10: the line mixes script and a production note. Script: 'Here's this site's cookie list after Reject All. You can check your own in DevTools, under Application, then Cookies.' Move the 'only claim no tracking cookies if shown' check to actions.
  - Revised: Here's this site's cookie list after Reject All. You can check your own in DevTools, under Application, then Cookies.
- **videos__auto-reject-cookie-banners-AT10** `website/videos/index.html:153` (hub card blurb; AI cliche; swap fail: False; status: revise)
  - Before: See how Sweepr clicks Reject All on 160 cookie tools without lockups.
  - Draft: Sweepr DeepBlock presses Reject All for you, then unlocks scrolling.
  - Round 1: rejected. Critic: Crit 2: lost the 160 count, so it now swaps. Use 'Sweepr DeepBlock presses Reject All on 160 cookie tools, then unlocks scrolling.'
  - Revised: Sweepr DeepBlock presses Reject All on 160 cookie tools, then unlocks scrolling.
- **videos__auto-reject-cookie-banners-AT11** `website/videos/auto-reject-cookie-banners.html:15` (meta description; Feature-not-outcome; swap fail: False; status: revise)
  - Before: See how Sweepr DeepBlock v1.4.1 clicks Reject All across 160 cookie banner tools and unlocks page scroll right away.
  - Draft: Script and screenshots: Sweepr DeepBlock v1.4.1 presses Reject All on 3 real cookie pop-ups, then removes the scroll lock the site added.
  - Round 1: rejected. Critic: Crit 6: 'Script and screenshots' is false (one preview image only). Use 'Script: Sweepr DeepBlock v1.4.1 presses Reject All on 3 real cookie pop-ups, then removes the scroll lock the site added.' Title/h1/meta change: log to registryConflicts for tribunal (held page, not a protected winner; no keyword lock).
  - Revised: Script: Sweepr DeepBlock v1.4.1 presses Reject All on 3 real cookie pop-ups, then removes the scroll lock the site added.

## Proof of work

- Record the clip using the real mechanism in extension/content/deepblock-content.js:648-661 (CMP_SCROLL_LOCK_CLASSES). Shot list: 0:00 extension off, load a site running Didomi; banner up; DevTools Elements shows <html class="didomi-popup-open">; try to scroll, page does not move. 0:15 Repeat on a OneTrust site (onetrust-pc-dark-filter) and a Quantcast site (qc-cmp2-showing-ui). 0:30 Extension on, reload each: banner gone, class gone in Elements, scroll works. 0:50 Application > Cookies for one site: show the consent cookie set to reject. 1:00 Popup shows cookie count. Name the three sites on screen with the date.
- Replace slide-3 at line 143 with a split frame grab: body tag with didomi-popup-open (off) vs without (on).
- Add a short 'How it works' note naming the 13 classes the extension removes (from deepblock-content.js:648-661). A competitor cannot copy that list in one prompt.

## Content (UX writing) issues

- **principle:** Write Conversationally | **status:** Fail | **evidence:** website/videos/auto-reject-cookie-banners.html:159-162; 75 words for a claimed 64 s (1.2 words/s, normal speech is about 2.5) | **fix:** Use AT6 to AT9 and rewrite from the real recording.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/videos/auto-reject-cookie-banners.html:145-147 status below the image | **fix:** Move the status box under the H1 with AT2 text.
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Needs Work | **evidence:** extension/content/deepblock-content.js:664-665 entitlement gate; page silent on trial vs Pro | **fix:** Add the trial/Pro line from privacyPricing.
- **principle:** Eliminate Redundancy | **status:** Needs Work | **evidence:** website/videos/auto-reject-cookie-banners.html:137 and website/videos/auto-reject-cookie-banners.html:15 and website/videos/auto-reject-cookie-banners.html:160 all repeat 'Reject All ... 160' | **fix:** Say 160 once, in the transcript (AT7).

## UX law issues

- **law:** Mental Model | **status:** Fail | **evidence:** website/videos/auto-reject-cookie-banners.html:141-143 'Video Walkthrough Preview' over a store slide | **fix:** Rename H2 (AT1) and caption the image 'Static image. Video coming.'
- **law:** Cognitive Bias | **status:** Needs Work | **evidence:** website/videos/auto-reject-cookie-banners.html:162 'no leftover tracking cookies' unbacked | **fix:** Show the cookie list on screen or cut the claim.
- **law:** Choice Overload | **status:** Needs Work | **evidence:** website/videos/auto-reject-cookie-banners.html:149-151 three buttons | **fix:** Delete 'View Flat Pricing'.
- **law:** Peak-End Rule | **status:** Fail | **evidence:** website/videos/auto-reject-cookie-banners.html:140-164 no video | **fix:** Record per proofOfWork.

## Responsive

- **viewport:** mobile | **issue:** The 1280x800 promo image is served to a 390px screen with no srcset (imgOversized 1). Fine for now, but when the real player arrives its 16:9 frame will not match this 16:10 poster, so the box will jump. | **evidence:** render/videos__auto-reject-cookie-banners.json mobile imgOversized 1; website/videos/auto-reject-cookie-banners.html:143 width=1280 height=800 | **fix:** Wrap the future player in .video-frame{aspect-ratio:16/9;width:100%;border-radius:1rem;overflow:hidden} with video,iframe{width:100%;height:100%;display:block}; set poster/thumbnail to 1280x720 and add srcset 640w/1280w with sizes="(min-width:896px) 832px, 100vw". Use <video controls playsinline preload="none" poster=...> so mobile Safari does not go fullscreen on load.
- **viewport:** mobile | **issue:** 3 tap targets under 44px (none under 24px). The likely culprits are the text-xs breadcrumb links Home and Videos. | **evidence:** render/videos__auto-reject-cookie-banners.json mobile tapUnder44 3, tapUnder24 0; website/videos/auto-reject-cookie-banners.html:130 breadcrumb a.text-emerald-700 inside text-xs nav | **fix:** nav[aria-label=Breadcrumb] a{display:inline-flex;align-items:center;min-height:44px;padding-inline:4px}
- **viewport:** desktop | **issue:** 4 text lines run past 90 characters (max 91ch). Main <p> elements carry max-w-prose, so the long lines are in the full-width rows (breadcrumb/footer link rows). | **evidence:** render/videos__auto-reject-cookie-banners.json desktop longLinesOver90ch 4, maxLineCh 91 | **fix:** footer .max-w-5xl .flex-wrap{max-width:72ch;margin-inline:auto}

## Privacy and pricing

- **issue:** The 'preview capture' is a Chrome Web Store promo slide, not a capture. Where it is slide-2, the baked-in text says 'Zero Data Collected' while this page loads GA4 through the first-party /metrics proxy, and it contains an em-dash ('sweeprdeepblock.com — pin the green shield'). | **evidence:** website/videos/auto-reject-cookie-banners.html:143 alt '... preview capture'; website/store-assets/slide-2-video-streaming.webp (visual check); registry CRM-ga4-firstparty (nav.js:50-60) | **fix:** Stop calling store slides 'preview capture'. Swap to a real frame grab once recorded. Remove 'Zero Data Collected' from the slide source in store-creatives/ and replace with 'Filtering runs on your device'.
- **issue:** When the video is added, a standard YouTube iframe would set YouTube cookies on page load. That is the exact thing this product blocks. | **evidence:** website/videos/auto-reject-cookie-banners.html has no player yet; render/videos__auto-reject-cookie-banners.json thirdPartyHosts [] today | **fix:** Self-host the MP4 (preload=none), or use a click-to-load facade: a <button> with the poster that swaps in https://www.youtube-nocookie.com/embed/<id>?autoplay=1 only after the click. Add one line under it: 'Plays from YouTube. Nothing loads from YouTube until you press play.' Keep thirdPartyHosts at [] on first load.
- **issue:** Scroll unlock is gated on entitlement (unlockScrollIfFrozenByModal(isEntitled) returns early when isEntitled === false). The page never says which part of this demo still works after the trial ends on day 8. | **evidence:** extension/content/deepblock-content.js:664-665; BRIEF canonical facts (day 8 gates Pro features) | **fix:** Add one line under the CTA row: 'Included in the 7-day trial. From day 8 this needs Pro (from £1.99 first month).' Confirm against the entitlement map before publishing.

## Lifecycle

- **stage:** Discovery | **issue:** A visitor arrives expecting a video (title 'Demo', meta 'Watch how'), finds a picture and an amber 'pending' box. Peak moment fails at the first screen. | **evidence:** website/videos/auto-reject-cookie-banners.html:7, website/videos/auto-reject-cookie-banners.html:141-147 | **fix:** Either record before the gate opens, or reframe the page as 'Script and screenshots' (see aiTells) so the promise matches what is there.
- **stage:** Signup/Checkout | **issue:** 'Start 7-Day Free Trial' sends mobile visitors to /download?install=1 although most mobile browsers cannot install extensions. The page gives no desktop fallback. | **evidence:** website/videos/auto-reject-cookie-banners.html:149 href=/download?install=1; render/videos__auto-reject-cookie-banners.json mobile aboveFoldCtas ['EN','Login','Install Now'] | **fix:** Keep the href (CRM-install-param). Add a line under the button group at <768px: 'On a phone? Firefox for Android works. For Chrome, open this page on your computer.' Detail belongs to the /download page audit.

## Technical SEO

- **issue:** VideoObject JSON-LD describes a video that does not exist. contentUrl and embedUrl both point at this HTML page, not a media file or player; uploadDate claims a publish date and duration claims a running time for a clip that has not been recorded. | **evidence:** website/videos/auto-reject-cookie-banners.html:52 "contentUrl":"https://sweeprdeepblock.com/videos/auto-reject-cookie-banners","embedUrl":"https://sweeprdeepblock.com/videos/auto-reject-cookie-banners","uploadDate":"2026-12-03T09:00:00Z","duration":"PT1M04S"; 0 <video>/<iframe> elements in website/videos/auto-reject-cookie-banners.html | **fix:** Delete the VideoObject node now and keep only BreadcrumbList. Re-add it only when the file exists, with contentUrl = the real MP4 (e.g. https://sweeprdeepblock.com/media/videos/auto-reject-cookie-banners.mp4) or embedUrl = https://www.youtube-nocookie.com/embed/<real id>, uploadDate = real upload time, duration = ffprobe value, thumbnailUrl = a 1280x720 frame grab from the video. Google's video rules need markup to describe a video that is visible on the page; markup for a missing video risks a structured data manual action that hits the whole domain once the gate opens.
- **issue:** Social cards promise a video: title says Demo/Watch, meta description says 'Watch how...' / 'See how...', but og:type is 'website' and there is no og:video. A link shared to Reddit, X or Discord opens to a static picture. | **evidence:** website/videos/auto-reject-cookie-banners.html:7, website/videos/auto-reject-cookie-banners.html:15, website/videos/auto-reject-cookie-banners.html:21-31 | **fix:** Until recorded: change meta and og:description to start 'Script and screenshots: ...' (see aiTells). After recording: set og:type to video.other and add og:video:url, og:video:width 1280, og:video:height 720.
- **issue:** Page is noindex and held from the sitemap, which is correct for now. Do not lift the gate for /videos/* on ~24 Dec unless every VideoObject points at a real file. | **evidence:** website/videos/auto-reject-cookie-banners.html:16 robots noindex, follow; manifest inSitemap false; registry CL-P0-3 | **fix:** Add a release check to the gate checklist: for each /videos/* URL, curl the contentUrl and require Content-Type video/* (or a 200 YouTube embed). Fail the gate otherwise.

## What to delete

- website/videos/auto-reject-cookie-banners.html:52 VideoObject node: describes a non-existent video with a self-referencing contentUrl. Keep BreadcrumbList.
- website/videos/auto-reject-cookie-banners.html:157 'Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough.': false (nothing has been recorded) and contradicts the amber box 11 lines above.
- website/videos/auto-reject-cookie-banners.html:151 'View Flat Pricing' button: third CTA in a row of three; pricing is one click away in the nav. Cut to two buttons.
- website/videos/auto-reject-cookie-banners.html:146 second sentence 'I never publish AI-generated avatars or synthetic voiceovers.': repeated word-for-word on all 5 watch pages and on /videos:180; a defensive denial nobody asked about reads as an AI tell. Say it once on the hub.
- website/videos/auto-reject-cookie-banners.html:162 'and no leftover tracking cookies': unproven claim; cut until the recording shows the cookie jar.

## Registry conflicts

- **registryId:** CL-P2 | **proposedChange:** Remove VideoObject (line 52) until a real file exists; meta description to 'Script and screenshots' wording. | **why:** Schema and meta describe a video that is not on the page.
- **registryId:** CL-notes-SOT | **proposedChange:** Add trial/Pro line to the page; confirm whether cookie auto-reject and scroll unlock are Pro-gated from day 8. | **why:** Touches canonical pricing/trial facts.

## Actions

- **P0** Delete VideoObject and the 'recorded' note (website/videos/auto-reject-cookie-banners.html; pillar E; Error Prevention; effort Low; impact High): Remove VideoObject at line 52; replace line 156-157 with AT3 text.
- **P0** Cut the unproven cookie claim (website/videos/auto-reject-cookie-banners.html; pillar A; Cognitive Bias; effort Low; impact Med): Line 162 -> AT9 draft until the cookie list is on camera.
- **P1** Record the 3-CMP before/after clip (website/videos/auto-reject-cookie-banners.html; pillar A; Peak-End Rule; effort Med; impact High): Follow proofOfWork shot list; then re-add VideoObject with real values.
- **P1** State what works after the trial (website/videos/auto-reject-cookie-banners.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low; impact Med): Under line 152 add the trial/Pro line once the entitlement map is confirmed.

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **videos__auto-reject-cookie-banners-AT1**: "Video Walkthrough Preview" -> "What the video will show". _R1 approved: 'Video Walkthrough Preview' implied a video exists; now says what it will show._
- **videos__auto-reject-cookie-banners-AT2**: "Recording status: Benjamin Cook's real screen capture and voice recording for the Sweepr DeepBlock Reviews YouTube playlist is pending human upload. I never publish AI-generated avatars or synthetic voiceovers." -> "Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script below walks through each step so you can try it yourself.". _R1 caught a false 'screenshots below' claim (one preview image only); R2 promises only the script._
- **videos__auto-reject-cookie-banners-AT3**: "Verbatim Transcript / Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough." -> "Script / This is what I'll say on camera. I'll swap in the real transcript after I record.". _R1 cut '(not yet recorded)', which repeated the status note; R2 heading is 'Script'._
- **videos__auto-reject-cookie-banners-AT4**: "Start 7-Day Free Trial | Read Cookie Auto-Reject Guide | View Flat Pricing" -> "Start 7-Day Free Trial | Read Cookie Auto-Reject Guide". _R1 approved: cut the third CTA so the trial and the topic link are the only choices. Editor note removed from final; dropping 'View Flat Pricing' is structural (deleteList)._
- **videos__auto-reject-cookie-banners-AT5**: "This demo shows how Sweepr DeepBlock clicks Reject All on cookie pop-ups across 160 banner tools without locking page scroll." -> "Three news sites, three cookie tools: Didomi, OneTrust and Quantcast. I load each with Sweepr DeepBlock off, then on, and try to scroll.". _R1 caught a swappable intro; R2 names Didomi, OneTrust and Quantcast._
- **videos__auto-reject-cookie-banners-AT6**: "Hi, I am Benjamin Cook. Most basic blockers hide cookie banners with CSS, which often leaves the page locked so you cannot scroll." -> "I'm Ben. Here's the problem. A lot of blockers just hide the cookie pop-up. But the site has already locked scrolling, so you're stuck on a page you can't move.". _R1 approved: turned a written claim into a spoken problem statement a viewer recognises._
- **videos__auto-reject-cookie-banners-AT7**: "In Sweepr DeepBlock v1.4.1, I find the real Reject All button across 160 cookie pop-up tools and click it for you." -> "Now with Sweepr DeepBlock on. The pop-up flashes and goes. It found the Reject All button and pressed it. It knows the buttons for 160 cookie tools.". _R1 approved: moved from 'I find the button' to describing what the viewer sees on screen._
- **videos__auto-reject-cookie-banners-AT8**: "Right after closing the banner, the tool clears any hidden scroll lock on the page body." -> "Look at the page's body tag here. The site added a class called didomi-popup-open to stop scrolling. It's gone now, and I can scroll.". _R1 approved: replaced 'hidden scroll lock' with the actual class name shown on screen._
- **videos__auto-reject-cookie-banners-AT9**: "You can read the article straight away with no pop-up and no leftover tracking cookies." -> "Here's this site's cookie list after Reject All. You can check your own in DevTools, under Application, then Cookies.". _R1 split a production note out of the script; R2 makes no cookie claim and shows how to check._
- **videos__auto-reject-cookie-banners-AT10**: "See how Sweepr clicks Reject All on 160 cookie tools without lockups." -> "Sweepr DeepBlock presses Reject All on 160 cookie tools, then unlocks scrolling.". _R1 caught the lost 160 count; R2 restores it._
- **videos__auto-reject-cookie-banners-AT11**: "See how Sweepr DeepBlock v1.4.1 clicks Reject All across 160 cookie banner tools and unlocks page scroll right away." -> "Script: Sweepr DeepBlock v1.4.1 presses Reject All on 3 real cookie pop-ups, then removes the scroll lock the site added.". _R1 caught a false 'screenshots' claim; R2 promises only the script._
