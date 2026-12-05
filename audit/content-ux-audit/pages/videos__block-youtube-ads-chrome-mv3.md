# /videos/block-youtube-ads-chrome-mv3  (website/videos/block-youtube-ads-chrome-mv3.html)

**Grade: F**  Pillars: A F, B C, C D, D D, E F

The page states a transcript was 'recorded' (line 157) while the box above says nothing is uploaded (line 146), and its VideoObject (line 52) gives a fake upload date, a 72-second duration and a contentUrl that is the page itself. The 81-word 'verbatim' transcript would take about 32 seconds to say, not 72. That is contradictory, credibility-harming content.

**Summary:** A watch page with no video, a transcript for a recording that does not exist, and schema that claims one does. Honest amber note, but the rest of the page argues against it.

## AI tells and rewrites

- **videos__block-youtube-ads-chrome-mv3-AT1** `website/videos/block-youtube-ads-chrome-mv3.html:141` (section h2; Hedged/neutral; swap fail: False; status: final)
  - Before: Video Walkthrough Preview
  - Draft: What the video will show
  - Round 1: approved. Critic: Pass. Honest heading for a section that holds a preview image and the recording status.
  - Final: What the video will show
  - Iteration note: R1 approved: 'Video Walkthrough Preview' implied a video exists; now says what it will show.
- **videos__block-youtube-ads-chrome-mv3-AT2** `website/videos/block-youtube-ads-chrome-mv3.html:146` (recording status note; Filler; swap fail: False; status: revise)
  - Before: Recording status: Benjamin Cook's real screen capture and voice recording for the Sweepr DeepBlock Reviews YouTube playlist is pending human upload. I never publish AI-generated avatars or synthetic voiceovers.
  - Draft: Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script and screenshots below show each step so you can try it yourself.
  - Round 1: rejected. Critic: Crit 6: 'the script and screenshots below show each step' is false; the page has one store-asset preview image above (line 143), no step screenshots. Use 'Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script below walks through each step so you can try it yourself.'
  - Revised: Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script below walks through each step so you can try it yourself.
- **videos__block-youtube-ads-chrome-mv3-AT3** `website/videos/block-youtube-ads-chrome-mv3.html:156-157` (transcript heading + note; Filler; swap fail: False; status: revise)
  - Before: Verbatim Transcript / Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough.
  - Draft: Script (not yet recorded) / This is what I'll say on camera. I'll swap in the real transcript after I record.
  - Round 1: rejected. Critic: Crit 10: '(not yet recorded)' repeats the status note 10 lines above. Heading: 'Script'. Keep the note: 'This is what I'll say on camera. I'll swap in the real transcript after I record.'
  - Revised: Script / This is what I'll say on camera. I'll swap in the real transcript after I record.
- **videos__block-youtube-ads-chrome-mv3-AT4** `website/videos/block-youtube-ads-chrome-mv3.html:149-151` (CTA row; Feature-not-outcome; swap fail: False; status: final)
  - Before: Start 7-Day Free Trial | Read Chrome YouTube MV3 Guide | View Flat Pricing
  - Draft: Start 7-Day Free Trial | Read Chrome YouTube MV3 Guide (drop 'View Flat Pricing')
  - Round 1: approved. Critic: Pass. Two clear actions; dropping 'View Flat Pricing' cuts the third, off-topic CTA.
  - Final: Start 7-Day Free Trial | Read Chrome YouTube MV3 Guide (drop 'View Flat Pricing')
  - Iteration note: R1 approved: cut the third CTA so the trial and the topic link are the only choices.
- **videos__block-youtube-ads-chrome-mv3-AT5** `website/videos/block-youtube-ads-chrome-mv3.html:137` (intro p; Swap Test fail; swap fail: True; status: final)
  - Before: This walkthrough shows how I block YouTube pre-roll and mid-roll ads in Chrome v144 using one Manifest V3 extension.
  - Draft: I play the same YouTube video twice in Chrome: once with Sweepr DeepBlock off, once with it on. You see the ad, then you don't.
  - Round 1: approved. Critic: Pass. Concrete, falsifiable demo design in the first sentence.
  - Final: I play the same YouTube video twice in Chrome: once with Sweepr DeepBlock off, once with it on. You see the ad, then you don't.
  - Iteration note: R1 approved: replaced the swappable 'one Manifest V3 extension' with an off/on test.
- **videos__block-youtube-ads-chrome-mv3-AT6** `website/videos/block-youtube-ads-chrome-mv3.html:159` (transcript 00:00; Filler; swap fail: True; status: final)
  - Before: Hi, I am Benjamin Cook, the UK developer behind Sweepr DeepBlock. In this quick clip, I open Chrome with only Sweepr DeepBlock v1.4.1 enabled.
  - Draft: I'm Ben. I build Sweepr DeepBlock on my own, here in the UK. This is my extensions page. Only one blocker is on: Sweepr DeepBlock, version 1.4.1.
  - Round 1: approved. Critic: Pass. Spoken, states the only-one-blocker setup the test needs.
  - Final: I'm Ben. I build Sweepr DeepBlock on my own, here in the UK. This is my extensions page. Only one blocker is on: Sweepr DeepBlock, version 1.4.1.
  - Iteration note: R1 approved: shortened the intro and showed the extensions page as evidence of the setup.
- **videos__block-youtube-ads-chrome-mv3-AT7** `website/videos/block-youtube-ads-chrome-mv3.html:160` (transcript 00:12; Hedged/neutral; swap fail: True; status: revise)
  - Before: Running two blockers at once triggers YouTube warning pop-ups and uses up Chrome rule slots. Keep only one blocker active.
  - Draft: If you run two blockers, turn one off first. Two blockers fight over the same requests, and that is when YouTube tends to show its warning. (Keep this line only if the clip shows the warning happening.)
  - Round 1: rejected. Critic: Crit 6/10: 'that is when YouTube tends to show its warning' is an unverified causal claim, and the parenthetical is a production note. Script: 'If you have another blocker on, turn it off for this test, so you know which one is doing the work.' Move the note to actions.
  - Revised: If you have another blocker on, turn it off for this test, so you know which one is doing the work.
- **videos__block-youtube-ads-chrome-mv3-AT8** `website/videos/block-youtube-ads-chrome-mv3.html:161` (transcript 00:25; Feature-not-outcome; swap fail: False; status: revise)
  - Before: Sweepr DeepBlock loads 36,019 static rules plus 100 live rules to block ad scripts before the video player starts.
  - Draft: Watch the Network tab. These red lines are ad requests. Chrome stops them before they load, using the 36,019 rules built into the extension.
  - Round 1: rejected. Critic: Crit 6 (mechanism wrong): YouTube video ads are not stopped by the 36,019 network rules. content/deepstealth-main.js:898-909 strips adPlacements, playerAds and adSlots from the /youtubei/v1/player data, so the player never gets an ad to play. Script: 'Here's the data YouTube sends the player. Sweepr DeepBlock empties the ad slots in it, so there's no ad to play.'
  - Revised: Here's the data YouTube sends the player. Sweepr DeepBlock empties the ad slots in it, so there's no ad to play. This part is in Pro, and free during the 7-day trial.
- **videos__block-youtube-ads-chrome-mv3-AT9** `website/videos/block-youtube-ads-chrome-mv3.html:162` (transcript 00:45; Hype adjective; swap fail: True; status: final)
  - Before: When I open a fresh video, playback begins right away with zero pre-roll ads and clean sidebar space.
  - Draft: Same video, extension on. It starts at 0:00. No ad first. I'll skip to the halfway mark, where the ad break was. It plays straight through.
  - Round 1: approved. Critic: Pass. Shows rather than claims; covers pre-roll and mid-roll on camera.
  - Final: Same video, extension on. It starts at 0:00. No ad first. I'll skip to the halfway mark, where the ad break was. It plays straight through.
  - Iteration note: R1 approved: replaced 'zero pre-roll ads and clean sidebar' with what the viewer sees at 0:00 and at the ad break.
- **videos__block-youtube-ads-chrome-mv3-AT10** `website/videos/index.html:146` (hub card blurb for this video; Swap Test fail; swap fail: True; status: final)
  - Before: See how I block YouTube video ads in Chrome using one tool.
  - Draft: The same YouTube video, with and without Sweepr DeepBlock, in Chrome.
  - Round 1: approved. Critic: Pass. Describes the clip exactly; brand name in full.
  - Final: The same YouTube video, with and without Sweepr DeepBlock, in Chrome.
  - Iteration note: R1 approved: replaced 'one tool' with the actual off/on comparison.
- **videos__block-youtube-ads-chrome-mv3-AT11** `website/videos/block-youtube-ads-chrome-mv3.html:15` (meta description; Swap Test fail; swap fail: True; status: revise)
  - Before: Watch how Sweepr DeepBlock v1.4.1 blocks YouTube pre-roll and mid-roll ads in Chrome Manifest V3 without stacking extensions.
  - Draft: Script and screenshots: one YouTube video played with Sweepr DeepBlock v1.4.1 off, then on, in Chrome. See which ad requests get stopped.
  - Round 1: rejected. Critic: Crit 6: 'screenshots' is false and 'which ad requests get stopped' describes the wrong mechanism (see AT8). Use 'Script: one YouTube video played in Chrome with Sweepr DeepBlock v1.4.1 off, then on. See where the ads go.' Title/h1/meta change: log to registryConflicts for tribunal (held page, not a protected winner; no keyword lock).
  - Revised: Script: one YouTube video played in Chrome with Sweepr DeepBlock v1.4.1 off, then on. See where the ads go.

## Proof of work

- Record the video (target 60 to 75 s, 1080p, screen + voice). Shot list: 0:00 chrome://extensions with only Sweepr DeepBlock enabled and 'Version 1.4.1' readable. 0:06 chrome://version, zoom on the version line (replace the unverified 'Chrome v144' in the intro with whatever is on screen). 0:10 Sweepr DeepBlock toggled off, open a named YouTube video, record the pre-roll ('Ad 1 of 2' label visible) with system clock in shot. 0:25 Toggle on, hard reload, DevTools Network filtered to doubleclick|pagead|googleads, show rows failing with ERR_BLOCKED_BY_CLIENT. 0:40 Play from 0:00, no pre-roll. 0:50 Scrub to the mid-roll marker seen in the off run, no mid-roll. 1:00 Open the popup and show the blocked count. If an ad gets through on the day, keep it in and say so.
- Put a real frame grab from 0:40 (player at 0:00, no ad, Network panel open) in place of slide-2 at line 143, captioned with date, Chrome version and region (UK).
- Under the player add a 3-row table: run, ad shown (yes/no), blocked requests count, taken from the recording. No numbers until the recording exists.

## Content (UX writing) issues

- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:141-147 | **fix:** Put the status first: move the amber note above the image and rewrite as AT2, so the visitor learns in the first line that the clip is not recorded yet.
- **principle:** Write Conversationally | **status:** Fail | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:159-162: no contractions ('I am'), every line is a product claim, no reference to what is on screen; 81 words over a claimed 72 s = 1.1 words/s vs about 2.5 for normal speech | **fix:** Use the AT6 to AT9 drafts: contractions, 'watch the Network tab', 'same video, extension on'. Rewrite the transcript from the real recording, not before it.
- **principle:** Focus on User Outcomes, Not Features | **status:** Needs Work | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:161 '36,019 static rules plus 100 live rules' | **fix:** Lead with what the viewer sees (video starts at 0:00, no ad), then name the rule count as the reason (AT8).
- **principle:** Eliminate Redundancy | **status:** Needs Work | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:146 and website/videos/index.html:180 repeat the no-AI-avatar denial | **fix:** Delete it here; keep one line on the hub.
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:146 switches from 'Benjamin Cook's real screen capture' (third person) to 'I never publish' in the same paragraph | **fix:** First person throughout: AT2.

## UX law issues

- **law:** Mental Model | **status:** Fail | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:141-143 heading 'Video Walkthrough Preview' over slide-2, which has a drawn play button (store-assets/slide-2-video-streaming.webp) | **fix:** Users will tap the fake play button and nothing happens. Until recorded, rename the H2 (AT1) and add a visible caption 'Static image. Video coming.' After recording, replace the image with a real <video controls>.
- **law:** Peak-End Rule | **status:** Fail | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:140-153 peak (the video) is missing; page ends on a transcript that contradicts the status box | **fix:** Record the clip; end the page with the 3-row result table from proofOfWork, then the trial CTA.
- **law:** Information Scent | **status:** Fail | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:7 title '(Demo)', website/videos/block-youtube-ads-chrome-mv3.html:15 'Watch how' | **fix:** Change to 'Script and screenshots' wording until recorded (registry conflict CL-P2).
- **law:** Choice Overload | **status:** Needs Work | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:149-151 three adjacent buttons + nav 'Add to Browser' + sticky 'Install Now' on mobile | **fix:** Two buttons: trial + guide. Delete 'View Flat Pricing'.
- **law:** Visibility of System Status | **status:** Needs Work | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:145-147 status box sits below the 1280x800 image, so on mobile it is below the first screen (render mobile docHeightPx 2368) | **fix:** Move the status box directly under the H1.

## Responsive

- **viewport:** mobile | **issue:** The 1280x800 promo image is served to a 390px screen with no srcset (imgOversized 1). Fine for now, but when the real player arrives its 16:9 frame will not match this 16:10 poster, so the box will jump. | **evidence:** render/videos__block-youtube-ads-chrome-mv3.json mobile imgOversized 1; website/videos/block-youtube-ads-chrome-mv3.html:143 width=1280 height=800 | **fix:** Wrap the future player in .video-frame{aspect-ratio:16/9;width:100%;border-radius:1rem;overflow:hidden} with video,iframe{width:100%;height:100%;display:block}; set poster/thumbnail to 1280x720 and add srcset 640w/1280w with sizes="(min-width:896px) 832px, 100vw". Use <video controls playsinline preload="none" poster=...> so mobile Safari does not go fullscreen on load.
- **viewport:** mobile | **issue:** 3 tap targets under 44px (none under 24px). The likely culprits are the text-xs breadcrumb links Home and Videos. | **evidence:** render/videos__block-youtube-ads-chrome-mv3.json mobile tapUnder44 3, tapUnder24 0; website/videos/block-youtube-ads-chrome-mv3.html:130 breadcrumb a.text-emerald-700 inside text-xs nav | **fix:** nav[aria-label=Breadcrumb] a{display:inline-flex;align-items:center;min-height:44px;padding-inline:4px}
- **viewport:** desktop | **issue:** 4 text lines run past 90 characters (max 91ch). Main <p> elements carry max-w-prose, so the long lines are in the full-width rows (breadcrumb/footer link rows). | **evidence:** render/videos__block-youtube-ads-chrome-mv3.json desktop longLinesOver90ch 4, maxLineCh 91 | **fix:** footer .max-w-5xl .flex-wrap{max-width:72ch;margin-inline:auto}

## Privacy and pricing

- **issue:** The 'preview capture' is a Chrome Web Store promo slide, not a capture. Where it is slide-2, the baked-in text says 'Zero Data Collected' while this page loads GA4 through the first-party /metrics proxy, and it contains an em-dash ('sweeprdeepblock.com — pin the green shield'). | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:143 alt '... preview capture'; website/store-assets/slide-2-video-streaming.webp (visual check); registry CRM-ga4-firstparty (nav.js:50-60) | **fix:** Stop calling store slides 'preview capture'. Swap to a real frame grab once recorded. Remove 'Zero Data Collected' from the slide source in store-creatives/ and replace with 'Filtering runs on your device'.
- **issue:** When the video is added, a standard YouTube iframe would set YouTube cookies on page load. That is the exact thing this product blocks. | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html has no player yet; render/videos__block-youtube-ads-chrome-mv3.json thirdPartyHosts [] today | **fix:** Self-host the MP4 (preload=none), or use a click-to-load facade: a <button> with the poster that swaps in https://www.youtube-nocookie.com/embed/<id>?autoplay=1 only after the click. Add one line under it: 'Plays from YouTube. Nothing loads from YouTube until you press play.' Keep thirdPartyHosts at [] on first load.

## Lifecycle

- **stage:** Discovery | **issue:** A visitor arrives expecting a video (title 'Demo', meta 'Watch how'), finds a picture and an amber 'pending' box. Peak moment fails at the first screen. | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:7, website/videos/block-youtube-ads-chrome-mv3.html:141-147 | **fix:** Either record before the gate opens, or reframe the page as 'Script and screenshots' (see aiTells) so the promise matches what is there.
- **stage:** Signup/Checkout | **issue:** 'Start 7-Day Free Trial' sends mobile visitors to /download?install=1 although most mobile browsers cannot install extensions. The page gives no desktop fallback. | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:149 href=/download?install=1; render/videos__block-youtube-ads-chrome-mv3.json mobile aboveFoldCtas ['EN','Login','Install Now'] | **fix:** Keep the href (CRM-install-param). Add a line under the button group at <768px: 'On a phone? Firefox for Android works. For Chrome, open this page on your computer.' Detail belongs to the /download page audit.

## Technical SEO

- **issue:** VideoObject JSON-LD describes a video that does not exist. contentUrl and embedUrl both point at this HTML page, not a media file or player; uploadDate claims a publish date and duration claims a running time for a clip that has not been recorded. | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:52 "contentUrl":"https://sweeprdeepblock.com/videos/block-youtube-ads-chrome-mv3","embedUrl":"https://sweeprdeepblock.com/videos/block-youtube-ads-chrome-mv3","uploadDate":"2026-12-03T09:00:00Z","duration":"PT1M12S"; 0 <video>/<iframe> elements in website/videos/block-youtube-ads-chrome-mv3.html | **fix:** Delete the VideoObject node now and keep only BreadcrumbList. Re-add it only when the file exists, with contentUrl = the real MP4 (e.g. https://sweeprdeepblock.com/media/videos/block-youtube-ads-chrome-mv3.mp4) or embedUrl = https://www.youtube-nocookie.com/embed/<real id>, uploadDate = real upload time, duration = ffprobe value, thumbnailUrl = a 1280x720 frame grab from the video. Google's video rules need markup to describe a video that is visible on the page; markup for a missing video risks a structured data manual action that hits the whole domain once the gate opens.
- **issue:** Social cards promise a video: title says Demo/Watch, meta description says 'Watch how...' / 'See how...', but og:type is 'website' and there is no og:video. A link shared to Reddit, X or Discord opens to a static picture. | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:7, website/videos/block-youtube-ads-chrome-mv3.html:15, website/videos/block-youtube-ads-chrome-mv3.html:21-31 | **fix:** Until recorded: change meta and og:description to start 'Script and screenshots: ...' (see aiTells). After recording: set og:type to video.other and add og:video:url, og:video:width 1280, og:video:height 720.
- **issue:** Page is noindex and held from the sitemap, which is correct for now. Do not lift the gate for /videos/* on ~24 Dec unless every VideoObject points at a real file. | **evidence:** website/videos/block-youtube-ads-chrome-mv3.html:16 robots noindex, follow; manifest inSitemap false; registry CL-P0-3 | **fix:** Add a release check to the gate checklist: for each /videos/* URL, curl the contentUrl and require Content-Type video/* (or a 200 YouTube embed). Fail the gate otherwise.

## What to delete

- website/videos/block-youtube-ads-chrome-mv3.html:52 VideoObject node: describes a non-existent video with a self-referencing contentUrl. Keep BreadcrumbList.
- website/videos/block-youtube-ads-chrome-mv3.html:157 'Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough.': false (nothing has been recorded) and contradicts the amber box 11 lines above.
- website/videos/block-youtube-ads-chrome-mv3.html:151 'View Flat Pricing' button: third CTA in a row of three; pricing is one click away in the nav. Cut to two buttons.
- website/videos/block-youtube-ads-chrome-mv3.html:146 second sentence 'I never publish AI-generated avatars or synthetic voiceovers.': repeated word-for-word on all 5 watch pages and on /videos:180; a defensive denial nobody asked about reads as an AI tell. Say it once on the hub.

## Registry conflicts

- **registryId:** CL-P2 | **proposedChange:** Remove VideoObject from line 52 until a real media file exists; later re-add with real contentUrl/embedUrl/uploadDate/duration. | **why:** Current schema describes a non-existent video; CL-P2 staged these pages including their schema.
- **registryId:** CL-P2 | **proposedChange:** Title '(Demo)' and meta 'Watch how...' changed to 'Script and screenshots' wording until recorded. | **why:** Information scent: the page does not contain a demo.
- **registryId:** CL-P0-3 | **proposedChange:** Add a gate check that /videos/* contentUrl returns video/* before these URLs enter the sitemap. | **why:** Stops fake VideoObjects being submitted on gate day.

## Actions

- **P0** Delete the VideoObject and the 'recorded' transcript note (website/videos/block-youtube-ads-chrome-mv3.html; pillar E; Error Prevention; effort Low; impact High): Line 52: remove the VideoObject object from @graph. Line 157: replace with 'This is what I'll say on camera. I'll swap in the real transcript after I record.' Line 156: 'Verbatim Transcript' -> 'Script (not yet recorded)'.
- **P0** Move and rewrite the recording status box (website/videos/block-youtube-ads-chrome-mv3.html; pillar B; Front-Load Information; effort Low; impact Med): Move lines 145-147 to directly after the header (line 138); use AT2 text; rename H2 at 141 to 'What the video will show'.
- **P1** Record the YouTube off/on clip from the shot list (website/videos/block-youtube-ads-chrome-mv3.html; pillar A; Peak-End Rule; effort Med; impact High): Follow proofOfWork shot list; self-host MP4 or youtube-nocookie facade; then re-add VideoObject with real values and rewrite the transcript from the recording.
- **P1** Responsive 16:9 player frame (website/videos/block-youtube-ads-chrome-mv3.html, website/style.css; pillar E; Fitts's Law; effort Low; impact Med): .video-frame{aspect-ratio:16/9;width:100%}; <video controls playsinline preload=none poster=1280x720.webp>.
- **P2** Breadcrumb tap height (website/videos/block-youtube-ads-chrome-mv3.html; pillar E; Fitts's Law; effort Low; impact Low): nav[aria-label=Breadcrumb] a{display:inline-flex;min-height:44px;align-items:center}

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **videos__block-youtube-ads-chrome-mv3-AT1**: "Video Walkthrough Preview" -> "What the video will show". _R1 approved: 'Video Walkthrough Preview' implied a video exists; now says what it will show._
- **videos__block-youtube-ads-chrome-mv3-AT2**: "Recording status: Benjamin Cook's real screen capture and voice recording for the Sweepr DeepBlock Reviews YouTube playlist is pending human upload. I never publish AI-generated avatars or synthetic voiceovers." -> "Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script below walks through each step so you can try it yourself.". _R1 caught a false 'screenshots below' claim (one preview image only); R2 promises only the script._
- **videos__block-youtube-ads-chrome-mv3-AT3**: "Verbatim Transcript / Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough." -> "Script / This is what I'll say on camera. I'll swap in the real transcript after I record.". _R1 cut '(not yet recorded)', which repeated the status note; R2 heading is 'Script'._
- **videos__block-youtube-ads-chrome-mv3-AT4**: "Start 7-Day Free Trial | Read Chrome YouTube MV3 Guide | View Flat Pricing" -> "Start 7-Day Free Trial | Read Chrome YouTube MV3 Guide". _R1 approved: cut the third CTA so the trial and the topic link are the only choices. Editor note removed from final; dropping 'View Flat Pricing' is structural (deleteList)._
- **videos__block-youtube-ads-chrome-mv3-AT5**: "This walkthrough shows how I block YouTube pre-roll and mid-roll ads in Chrome v144 using one Manifest V3 extension." -> "I play the same YouTube video twice in Chrome: once with Sweepr DeepBlock off, once with it on. You see the ad, then you don't.". _R1 approved: replaced the swappable 'one Manifest V3 extension' with an off/on test._
- **videos__block-youtube-ads-chrome-mv3-AT6**: "Hi, I am Benjamin Cook, the UK developer behind Sweepr DeepBlock. In this quick clip, I open Chrome with only Sweepr DeepBlock v1.4.1 enabled." -> "I'm Ben. I build Sweepr DeepBlock on my own, here in the UK. This is my extensions page. Only one blocker is on: Sweepr DeepBlock, version 1.4.1.". _R1 approved: shortened the intro and showed the extensions page as evidence of the setup._
- **videos__block-youtube-ads-chrome-mv3-AT7**: "Running two blockers at once triggers YouTube warning pop-ups and uses up Chrome rule slots. Keep only one blocker active." -> "If you have another blocker on, turn it off for this test, so you know which one is doing the work.". _R1 removed an unverified 'blockers fight' claim and a production note; R2 gives a neutral setup instruction._
- **videos__block-youtube-ads-chrome-mv3-AT8**: "Sweepr DeepBlock loads 36,019 static rules plus 100 live rules to block ad scripts before the video player starts." -> "Here's the data YouTube sends the player. Sweepr DeepBlock empties the ad slots in it, so there's no ad to play. This part is in Pro, and free during the 7-day trial.". _R1 caught the wrong mechanism (network rules); R2 describes the adPlacements stripping and correctly notes it is Pro-gated (deepblock-content.js:1592)._
- **videos__block-youtube-ads-chrome-mv3-AT9**: "When I open a fresh video, playback begins right away with zero pre-roll ads and clean sidebar space." -> "Same video, extension on. It starts at 0:00. No ad first. I'll skip to the halfway mark, where the ad break was. It plays straight through.". _R1 approved: replaced 'zero pre-roll ads and clean sidebar' with what the viewer sees at 0:00 and at the ad break._
- **videos__block-youtube-ads-chrome-mv3-AT10**: "See how I block YouTube video ads in Chrome using one tool." -> "The same YouTube video, with and without Sweepr DeepBlock, in Chrome.". _R1 approved: replaced 'one tool' with the actual off/on comparison._
- **videos__block-youtube-ads-chrome-mv3-AT11**: "Watch how Sweepr DeepBlock v1.4.1 blocks YouTube pre-roll and mid-roll ads in Chrome Manifest V3 without stacking extensions." -> "Script: one YouTube video played in Chrome with Sweepr DeepBlock v1.4.1 off, then on. See where the ads go.". _R1 caught false 'screenshots' and the wrong mechanism; R2 fixes both._
