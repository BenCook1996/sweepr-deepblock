# /videos/test-lab-8-of-8-walkthrough  (website/videos/test-lab-8-of-8-walkthrough.html)

**Grade: F**  Pillars: A F, B C, C D, D D, E F

Besides the fake VideoObject (line 52) and 'recorded' transcript (line 157), the transcript names checks the Test Lab does not run ('pop-up scroll locks', line 161; 'tracker beacons', line 15) against the real list at tools/test-lab.html:428-610. A demo of a verification tool that misdescribes the tool is self-defeating.

**Summary:** The best proof asset on the site (a live test anyone can rerun) is misdescribed here, and the claimed 100/100 is asserted, not shown.

## AI tells and rewrites

- **videos__test-lab-8-of-8-walkthrough-AT1** `website/videos/test-lab-8-of-8-walkthrough.html:141` (section h2; Hedged/neutral; swap fail: False; status: final)
  - Before: Video Walkthrough Preview
  - Draft: What the video will show
  - Round 1: approved. Critic: Pass. Honest heading for a section that holds a preview image and the recording status.
  - Final: What the video will show
  - Iteration note: R1 approved: 'Video Walkthrough Preview' implied a video exists; now says what it will show.
- **videos__test-lab-8-of-8-walkthrough-AT2** `website/videos/test-lab-8-of-8-walkthrough.html:146` (recording status note; Filler; swap fail: False; status: revise)
  - Before: Recording status: Benjamin Cook's real screen capture and voice recording for the Sweepr DeepBlock Reviews YouTube playlist is pending human upload. I never publish AI-generated avatars or synthetic voiceovers.
  - Draft: Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script and screenshots below show each step so you can try it yourself.
  - Round 1: rejected. Critic: Crit 6: 'the script and screenshots below show each step' is false; the page has one store-asset preview image above (line 143), no step screenshots. Use 'Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script below walks through each step so you can try it yourself.'
  - Revised: Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script below walks through each step so you can try it yourself.
- **videos__test-lab-8-of-8-walkthrough-AT3** `website/videos/test-lab-8-of-8-walkthrough.html:156-157` (transcript heading + note; Filler; swap fail: False; status: revise)
  - Before: Verbatim Transcript / Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough.
  - Draft: Script (not yet recorded) / This is what I'll say on camera. I'll swap in the real transcript after I record.
  - Round 1: rejected. Critic: Crit 10: '(not yet recorded)' repeats the status note 10 lines above. Heading: 'Script'. Keep the note: 'This is what I'll say on camera. I'll swap in the real transcript after I record.'
  - Revised: Script / This is what I'll say on camera. I'll swap in the real transcript after I record.
- **videos__test-lab-8-of-8-walkthrough-AT4** `website/videos/test-lab-8-of-8-walkthrough.html:149-151` (CTA row; Feature-not-outcome; swap fail: False; status: revise)
  - Before: Start 7-Day Free Trial | Run 8/8 Live Test Lab | View Flat Pricing
  - Draft: Start 7-Day Free Trial | Run 8/8 Live Test Lab (drop 'View Flat Pricing')
  - Round 1: rejected. Critic: Crit 9/consistency: keep 'Start 7-Day Free Trial', but '8/8 Live' is jargon and the hub (videos-AT7) now says 'Run the Test Lab'. Use 'Start 7-Day Free Trial | Run the Test Lab' and drop 'View Flat Pricing'.
  - Revised: Start 7-Day Free Trial | Run the Test Lab (drop 'View Flat Pricing')
- **videos__test-lab-8-of-8-walkthrough-AT5** `website/videos/test-lab-8-of-8-walkthrough.html:137` (intro p; Hype adjective; swap fail: False; status: final)
  - Before: Watch me run all 8 live checks in the Free Adblock Test Lab so you can verify your own browser in under 30 seconds.
  - Draft: I run the 8 checks in my Test Lab twice: blocker off, then Sweepr DeepBlock on. Then you can run it on your own browser.
  - Round 1: approved. Critic: Pass. Off/on design, invites the reader to run it; no 'under 30 seconds' claim.
  - Final: I run the 8 checks in my Test Lab twice: blocker off, then Sweepr DeepBlock on. Then you can run it on your own browser.
  - Iteration note: R1 approved: cut the untested 'under 30 seconds' and added the blocker-off baseline.
- **videos__test-lab-8-of-8-walkthrough-AT6** `website/videos/test-lab-8-of-8-walkthrough.html:159` (transcript 00:00; AI cliche; swap fail: False; status: final)
  - Before: Hi, I am Benjamin Cook. Do not take any ad blocker claim on faith. Open /tools/test-lab to test your active browser live.
  - Draft: I'm Ben. Don't trust any blocker's claims, mine included. Open the Test Lab and check for yourself. Here it is.
  - Round 1: approved. Critic: Pass. Clear stance ('mine included'), spoken.
  - Final: I'm Ben. Don't trust any blocker's claims, mine included. Open the Test Lab and check for yourself. Here it is.
  - Iteration note: R1 approved: kept the 'don't trust claims' stance and made it apply to the maker too.
- **videos__test-lab-8-of-8-walkthrough-AT7** `website/videos/test-lab-8-of-8-walkthrough.html:160` (transcript 00:15; Filler; swap fail: False; status: revise)
  - Before: Checks 1 through 4 test ad scripts, banner slots, anti-adblock detection, and empty bait box cleanup.
  - Draft: Checks one to four: can an ad script load, does a Google ad slot fill, does an anti-adblock script catch me, and can a fake ad box sniff me out.
  - Round 1: rejected. Critic: Crit 6: check 4 is wrong. test-lab.html:260-262 says check 4 makes sure empty bait ad frames collapse, not 'can a fake ad box sniff me out'. Use 'Checks one to four: does an ad script load, does a Google ad slot fill, can an anti-adblock trap spot me, and do empty ad boxes collapse.'
  - Revised: Checks one to four: does an ad script load, does a Google ad slot fill, can an anti-adblock trap spot me, and do empty ad boxes collapse.
- **videos__test-lab-8-of-8-walkthrough-AT8** `website/videos/test-lab-8-of-8-walkthrough.html:161` (transcript 00:32; Feature-not-outcome; swap fail: False; status: revise)
  - Before: Checks 5 through 8 test hidden tracker requests, video ad loaders, YouTube playback shields, and pop-up scroll locks.
  - Draft: Checks five to eight: a hidden anti-adblock request, a video pre-roll ad, a YouTube ad break, and an anti-adblock wall.
  - Round 1: rejected. Critic: Crit 6: check 5 is wrong. test-lab.html:267-269 says check 5 sends fetch and XHR requests to tracker URLs, not 'a hidden anti-adblock request'. Use 'Checks five to eight: hidden tracker requests, a video pre-roll ad, a YouTube ad break, and an anti-adblock pop-up that locks the page.'
  - Revised: Checks five to eight: hidden tracker requests, a video pre-roll ad, a YouTube ad break, and an anti-adblock pop-up that locks the page.
- **videos__test-lab-8-of-8-walkthrough-AT9** `website/videos/test-lab-8-of-8-walkthrough.html:162` (transcript 00:46; Hype adjective; swap fail: False; status: revise)
  - Before: With Sweepr DeepBlock v1.4.1 enabled, all 8 checks pass for a 100 out of 100 score.
  - Draft: Blocker off, I score (read the real score). Sweepr DeepBlock 1.4.1 on, I score (read the real score). Your score will depend on your browser.
  - Round 1: rejected. Critic: Crit 10: '(read the real score)' twice is a visible placeholder. Write it so the screen carries the number: 'Here's my score with no blocker. Here it is with Sweepr DeepBlock 1.4.1 on. Run it in your own browser, because your score depends on it.'
  - Revised: Here's my score with no blocker. Here it is with Sweepr DeepBlock 1.4.1 on. Run it in your own browser, because your score depends on it.
- **videos__test-lab-8-of-8-walkthrough-AT10** `website/videos/test-lab-8-of-8-walkthrough.html:15` (meta description; Feature-not-outcome; swap fail: False; status: revise)
  - Before: Watch a live 0 to 100 adblock test run in Chrome checking video ads, tracker beacons, bait boxes, and anti-adblock walls.
  - Draft: Script and screenshots: the 8 Test Lab checks run in Chrome with no blocker, then with Sweepr DeepBlock v1.4.1. Video ads, bait boxes and anti-adblock walls.
  - Round 1: rejected. Critic: Crit 6: 'screenshots' is false (one preview image). Use 'Script: the 8 Test Lab checks run in Chrome with no blocker, then with Sweepr DeepBlock v1.4.1. Video ads, bait boxes and anti-adblock walls.' Title/h1/meta change: log to registryConflicts for tribunal (held page, not a protected winner; no keyword lock).
  - Revised: Script: the 8 Test Lab checks run in Chrome with no blocker, then with Sweepr DeepBlock v1.4.1. Video ads, bait boxes and anti-adblock walls.
- **videos__test-lab-8-of-8-walkthrough-AT11** `website/videos/index.html:167` (hub card blurb; Hype adjective; swap fail: False; status: final)
  - Before: Watch me run all 8 live checks in under 30 seconds.
  - Draft: All 8 Test Lab checks, blocker off and on.
  - Round 1: approved. Critic: Pass. Short and accurate for a card blurb.
  - Final: All 8 Test Lab checks, blocker off and on.
  - Iteration note: R1 approved: cut the unproven 'under 30 seconds'.

## Proof of work

- Record (target 60 s). Shot list: 0:00 /tools/test-lab in Chrome with all blockers off, chrome://version visible for 2 s. 0:08 Run; hold on each of the 8 result rows long enough to read the name (TEST 1 to TEST 8 as in tools/test-lab.html). 0:25 Final score on screen. 0:30 Enable Sweepr DeepBlock v1.4.1, reload, run again with a visible on-screen stopwatch (to back or drop 'under 30 seconds'). 0:50 Final score. Keep any failing check in shot and say why.
- Embed a two-column results table under the player (off vs on, per check) copied from the recording, with date and Chrome version.
- Replace the devtools-network screenshot thumbnail (fine, it is real) with a frame of the final score screen so the thumbnail matches the title.

## Content (UX writing) issues

- **principle:** Write Conversationally | **status:** Fail | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:159-162; 72 words for a claimed 58 s (1.24 words/s) | **fix:** AT6 to AT9; rewrite from recording.
- **principle:** Use Plain, Everyday Language | **status:** Needs Work | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:161 'YouTube playback shields', website/videos/test-lab-8-of-8-walkthrough.html:160 'empty bait box cleanup' | **fix:** AT7/AT8 plain descriptions.
- **principle:** Front-Load Information | **status:** Needs Work | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:145-147 | **fix:** Status box under H1.

## UX law issues

- **law:** Cognitive Bias | **status:** Fail | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:162 '100 out of 100' with no screen; website/videos/test-lab-8-of-8-walkthrough.html:137 'under 30 seconds' untimed | **fix:** Show both scores and a stopwatch, or cut the claims.
- **law:** Mental Model | **status:** Fail | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:141-143 | **fix:** AT1 + caption.
- **law:** Paradox of the Active User | **status:** Needs Work | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:150 Test Lab link is the second of three buttons | **fix:** Make 'Run the Test Lab' the primary (btn-go) button on this page and the trial button secondary; this visitor came to test. Keep both hrefs.

## Responsive

- **viewport:** mobile | **issue:** The 1280x800 promo image is served to a 390px screen with no srcset (imgOversized 1). Fine for now, but when the real player arrives its 16:9 frame will not match this 16:10 poster, so the box will jump. | **evidence:** render/videos__test-lab-8-of-8-walkthrough.json mobile imgOversized 1; website/videos/test-lab-8-of-8-walkthrough.html:143 width=1280 height=800 | **fix:** Wrap the future player in .video-frame{aspect-ratio:16/9;width:100%;border-radius:1rem;overflow:hidden} with video,iframe{width:100%;height:100%;display:block}; set poster/thumbnail to 1280x720 and add srcset 640w/1280w with sizes="(min-width:896px) 832px, 100vw". Use <video controls playsinline preload="none" poster=...> so mobile Safari does not go fullscreen on load.
- **viewport:** mobile | **issue:** 3 tap targets under 44px (none under 24px). The likely culprits are the text-xs breadcrumb links Home and Videos. | **evidence:** render/videos__test-lab-8-of-8-walkthrough.json mobile tapUnder44 3, tapUnder24 0; website/videos/test-lab-8-of-8-walkthrough.html:130 breadcrumb a.text-emerald-700 inside text-xs nav | **fix:** nav[aria-label=Breadcrumb] a{display:inline-flex;align-items:center;min-height:44px;padding-inline:4px}
- **viewport:** desktop | **issue:** 4 text lines run past 90 characters (max 91ch). Main <p> elements carry max-w-prose, so the long lines are in the full-width rows (breadcrumb/footer link rows). | **evidence:** render/videos__test-lab-8-of-8-walkthrough.json desktop longLinesOver90ch 3, maxLineCh 91 | **fix:** footer .max-w-5xl .flex-wrap{max-width:72ch;margin-inline:auto}

## Privacy and pricing

- **issue:** The 'preview capture' is a Chrome Web Store promo slide, not a capture. Where it is slide-2, the baked-in text says 'Zero Data Collected' while this page loads GA4 through the first-party /metrics proxy, and it contains an em-dash ('sweeprdeepblock.com — pin the green shield'). | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:143 alt '... preview capture'; website/store-assets/slide-2-video-streaming.webp (visual check); registry CRM-ga4-firstparty (nav.js:50-60) | **fix:** Stop calling store slides 'preview capture'. Swap to a real frame grab once recorded. Remove 'Zero Data Collected' from the slide source in store-creatives/ and replace with 'Filtering runs on your device'.
- **issue:** When the video is added, a standard YouTube iframe would set YouTube cookies on page load. That is the exact thing this product blocks. | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html has no player yet; render/videos__test-lab-8-of-8-walkthrough.json thirdPartyHosts [] today | **fix:** Self-host the MP4 (preload=none), or use a click-to-load facade: a <button> with the poster that swaps in https://www.youtube-nocookie.com/embed/<id>?autoplay=1 only after the click. Add one line under it: 'Plays from YouTube. Nothing loads from YouTube until you press play.' Keep thirdPartyHosts at [] on first load.

## Lifecycle

- **stage:** Discovery | **issue:** A visitor arrives expecting a video (title 'Demo', meta 'Watch how'), finds a picture and an amber 'pending' box. Peak moment fails at the first screen. | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:7, website/videos/test-lab-8-of-8-walkthrough.html:141-147 | **fix:** Either record before the gate opens, or reframe the page as 'Script and screenshots' (see aiTells) so the promise matches what is there.
- **stage:** Signup/Checkout | **issue:** 'Start 7-Day Free Trial' sends mobile visitors to /download?install=1 although most mobile browsers cannot install extensions. The page gives no desktop fallback. | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:149 href=/download?install=1; render/videos__test-lab-8-of-8-walkthrough.json mobile aboveFoldCtas ['EN','Login','Install Now'] | **fix:** Keep the href (CRM-install-param). Add a line under the button group at <768px: 'On a phone? Firefox for Android works. For Chrome, open this page on your computer.' Detail belongs to the /download page audit.

## Technical SEO

- **issue:** VideoObject JSON-LD describes a video that does not exist. contentUrl and embedUrl both point at this HTML page, not a media file or player; uploadDate claims a publish date and duration claims a running time for a clip that has not been recorded. | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:52 "contentUrl":"https://sweeprdeepblock.com/videos/test-lab-8-of-8-walkthrough","embedUrl":"https://sweeprdeepblock.com/videos/test-lab-8-of-8-walkthrough","uploadDate":"2026-12-03T09:00:00Z","duration":"PT58S"; 0 <video>/<iframe> elements in website/videos/test-lab-8-of-8-walkthrough.html | **fix:** Delete the VideoObject node now and keep only BreadcrumbList. Re-add it only when the file exists, with contentUrl = the real MP4 (e.g. https://sweeprdeepblock.com/media/videos/test-lab-8-of-8-walkthrough.mp4) or embedUrl = https://www.youtube-nocookie.com/embed/<real id>, uploadDate = real upload time, duration = ffprobe value, thumbnailUrl = a 1280x720 frame grab from the video. Google's video rules need markup to describe a video that is visible on the page; markup for a missing video risks a structured data manual action that hits the whole domain once the gate opens.
- **issue:** Social cards promise a video: title says Demo/Watch, meta description says 'Watch how...' / 'See how...', but og:type is 'website' and there is no og:video. A link shared to Reddit, X or Discord opens to a static picture. | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:7, website/videos/test-lab-8-of-8-walkthrough.html:15, website/videos/test-lab-8-of-8-walkthrough.html:21-31 | **fix:** Until recorded: change meta and og:description to start 'Script and screenshots: ...' (see aiTells). After recording: set og:type to video.other and add og:video:url, og:video:width 1280, og:video:height 720.
- **issue:** Page is noindex and held from the sitemap, which is correct for now. Do not lift the gate for /videos/* on ~24 Dec unless every VideoObject points at a real file. | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:16 robots noindex, follow; manifest inSitemap false; registry CL-P0-3 | **fix:** Add a release check to the gate checklist: for each /videos/* URL, curl the contentUrl and require Content-Type video/* (or a 200 YouTube embed). Fail the gate otherwise.
- **issue:** Transcript and meta describe checks the Test Lab does not run. The script says checks 5 to 8 cover 'hidden tracker requests ... pop-up scroll locks' and the meta says 'tracker beacons'. The real tests are: 1 script onerror network block, 2 AdSense/GPT slot, 3 BlockAdBlock/FuckAdBlock trap, 4 honeypot bait geometry, 5 fetch/XHR anti-adblock probe, 6 Google IMA video pre-roll, 7 YouTube ad-pod shield, 8 anti-adblock wall neutraliser. No scroll-lock or tracker-beacon test exists. | **evidence:** website/videos/test-lab-8-of-8-walkthrough.html:160-161, website/videos/test-lab-8-of-8-walkthrough.html:15; website/tools/test-lab.html:428, :546, :610 (TEST 1, 5, 8 comments) | **fix:** Rewrite lines 160-161 to AT7/AT8 (real test names in plain words) and meta to AT10.

## What to delete

- website/videos/test-lab-8-of-8-walkthrough.html:52 VideoObject node: describes a non-existent video with a self-referencing contentUrl. Keep BreadcrumbList.
- website/videos/test-lab-8-of-8-walkthrough.html:157 'Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough.': false (nothing has been recorded) and contradicts the amber box 11 lines above.
- website/videos/test-lab-8-of-8-walkthrough.html:151 'View Flat Pricing' button: third CTA in a row of three; pricing is one click away in the nav. Cut to two buttons.
- website/videos/test-lab-8-of-8-walkthrough.html:146 second sentence 'I never publish AI-generated avatars or synthetic voiceovers.': repeated word-for-word on all 5 watch pages and on /videos:180; a defensive denial nobody asked about reads as an AI tell. Say it once on the hub.

## Registry conflicts

- **registryId:** CL-P2 | **proposedChange:** Remove VideoObject; meta to AT10. | **why:** Schema describes a missing video; meta lists tests that do not exist.
- **registryId:** CL-2026-12-04 | **proposedChange:** Swap button styles so 'Run 8/8 Live Test Lab' is btn-go and 'Start 7-Day Free Trial' is secondary on this page only. Hrefs unchanged. | **why:** 'Start 7-Day Free Trial' CTA was introduced in that session; changing its prominence touches it.

## Actions

- **P0** Fix the test names in transcript and meta (website/videos/test-lab-8-of-8-walkthrough.html; pillar A; Information Scent; effort Low; impact High): Lines 160-161 -> AT7/AT8; line 15/25/30 -> AT10.
- **P0** Delete VideoObject and 'recorded' note (website/videos/test-lab-8-of-8-walkthrough.html; pillar E; Error Prevention; effort Low; impact High): Line 52; lines 156-157 -> AT3.
- **P1** Record off/on Test Lab runs (website/videos/test-lab-8-of-8-walkthrough.html; pillar A; Peak-End Rule; effort Low; impact High): Follow proofOfWork; this is the cheapest of the five to film (no third-party accounts).

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **videos__test-lab-8-of-8-walkthrough-AT1**: "Video Walkthrough Preview" -> "What the video will show". _R1 approved: 'Video Walkthrough Preview' implied a video exists; now says what it will show._
- **videos__test-lab-8-of-8-walkthrough-AT2**: "Recording status: Benjamin Cook's real screen capture and voice recording for the Sweepr DeepBlock Reviews YouTube playlist is pending human upload. I never publish AI-generated avatars or synthetic voiceovers." -> "Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script below walks through each step so you can try it yourself.". _R1 caught a false 'screenshots below' claim (one preview image only); R2 promises only the script._
- **videos__test-lab-8-of-8-walkthrough-AT3**: "Verbatim Transcript / Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough." -> "Script / This is what I'll say on camera. I'll swap in the real transcript after I record.". _R1 cut '(not yet recorded)', which repeated the status note; R2 heading is 'Script'._
- **videos__test-lab-8-of-8-walkthrough-AT4**: "Start 7-Day Free Trial | Run 8/8 Live Test Lab | View Flat Pricing" -> "Start 7-Day Free Trial | Run the Test Lab". _R1 caught '8/8 Live' jargon; R2 matches the hub label. Removing 'View Flat Pricing' is structural (deleteList)._
- **videos__test-lab-8-of-8-walkthrough-AT5**: "Watch me run all 8 live checks in the Free Adblock Test Lab so you can verify your own browser in under 30 seconds." -> "I run the 8 checks in my Test Lab twice: blocker off, then Sweepr DeepBlock on. Then you can run it on your own browser.". _R1 approved: cut the untested 'under 30 seconds' and added the blocker-off baseline._
- **videos__test-lab-8-of-8-walkthrough-AT6**: "Hi, I am Benjamin Cook. Do not take any ad blocker claim on faith. Open /tools/test-lab to test your active browser live." -> "I'm Ben. Don't trust any blocker's claims, mine included. Open the Test Lab and check for yourself. Here it is.". _R1 approved: kept the 'don't trust claims' stance and made it apply to the maker too._
- **videos__test-lab-8-of-8-walkthrough-AT7**: "Checks 1 through 4 test ad scripts, banner slots, anti-adblock detection, and empty bait box cleanup." -> "Checks one to four: does an ad script load, does a Google ad slot fill, can an anti-adblock trap spot me, and do empty ad boxes collapse.". _R1 caught check 4 described wrongly; R2 matches test-lab.html._
- **videos__test-lab-8-of-8-walkthrough-AT8**: "Checks 5 through 8 test hidden tracker requests, video ad loaders, YouTube playback shields, and pop-up scroll locks." -> "Checks five to eight: hidden tracker requests, a video pre-roll ad, a YouTube ad break, and an anti-adblock pop-up that locks the page.". _R1 caught check 5 described wrongly; R2 matches test-lab.html._
- **videos__test-lab-8-of-8-walkthrough-AT9**: "With Sweepr DeepBlock v1.4.1 enabled, all 8 checks pass for a 100 out of 100 score." -> "Here's my score with no blocker. Here it is with Sweepr DeepBlock 1.4.1 on. Run it in your own browser, because your score depends on it.". _R1 removed visible score placeholders; R2 lets the screen carry the numbers._
- **videos__test-lab-8-of-8-walkthrough-AT10**: "Watch a live 0 to 100 adblock test run in Chrome checking video ads, tracker beacons, bait boxes, and anti-adblock walls." -> "Script: the 8 Test Lab checks run in Chrome with no blocker, then with Sweepr DeepBlock v1.4.1. Video ads, bait boxes and anti-adblock walls.". _R1 caught a false 'screenshots' claim; R2 promises only the script._
- **videos__test-lab-8-of-8-walkthrough-AT11**: "Watch me run all 8 live checks in under 30 seconds." -> "All 8 Test Lab checks, blocker off and on.". _R1 approved: cut the unproven 'under 30 seconds'._
