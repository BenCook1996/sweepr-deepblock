# /videos/total-adblock-cancel-comparison  (website/videos/total-adblock-cancel-comparison.html)

**Grade: F**  Pillars: A F, B C, C D, D D, E F

Fake VideoObject (line 52) and a 'recorded' transcript (line 157) for an unrecorded clip, plus an unsourced competitor price ('near £99', line 159) that disagrees with /vs/total-adblock:208 ('~$99/yr'). A comparative claim with no evidence about a named competitor is the riskiest copy in this batch.

**Summary:** Strong idea (show both cancel flows side by side), but nothing is shown, the competitor price is unsourced, and the thumbnail is an unrelated hero slide.

## AI tells and rewrites

- **videos__total-adblock-cancel-comparison-AT1** `website/videos/total-adblock-cancel-comparison.html:141` (section h2; Hedged/neutral; swap fail: False; status: final)
  - Before: Video Walkthrough Preview
  - Draft: What the video will show
  - Round 1: approved. Critic: Pass. Honest heading for a section that holds a preview image and the recording status.
  - Final: What the video will show
  - Iteration note: R1 approved: 'Video Walkthrough Preview' implied a video exists; now says what it will show.
- **videos__total-adblock-cancel-comparison-AT2** `website/videos/total-adblock-cancel-comparison.html:146` (recording status note; Filler; swap fail: False; status: revise)
  - Before: Recording status: Benjamin Cook's real screen capture and voice recording for the Sweepr DeepBlock Reviews YouTube playlist is pending human upload. I never publish AI-generated avatars or synthetic voiceovers.
  - Draft: Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script and screenshots below show each step so you can try it yourself.
  - Round 1: rejected. Critic: Crit 6: 'the script and screenshots below show each step' is false; the page has one store-asset preview image above (line 143), no step screenshots. Use 'Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script below walks through each step so you can try it yourself.'
  - Revised: Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script below walks through each step so you can try it yourself.
- **videos__total-adblock-cancel-comparison-AT3** `website/videos/total-adblock-cancel-comparison.html:156-157` (transcript heading + note; Filler; swap fail: False; status: revise)
  - Before: Verbatim Transcript / Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough.
  - Draft: Script (not yet recorded) / This is what I'll say on camera. I'll swap in the real transcript after I record.
  - Round 1: rejected. Critic: Crit 10: '(not yet recorded)' repeats the status note 10 lines above. Heading: 'Script'. Keep the note: 'This is what I'll say on camera. I'll swap in the real transcript after I record.'
  - Revised: Script / This is what I'll say on camera. I'll swap in the real transcript after I record.
- **videos__total-adblock-cancel-comparison-AT4** `website/videos/total-adblock-cancel-comparison.html:149-151` (CTA row; Feature-not-outcome; swap fail: False; status: final)
  - Before: Start 7-Day Free Trial | Compare vs Total Adblock | View Flat Pricing
  - Draft: Start 7-Day Free Trial | Compare vs Total Adblock (drop 'View Flat Pricing')
  - Round 1: approved. Critic: Pass. Two clear actions; dropping 'View Flat Pricing' cuts the third, off-topic CTA.
  - Final: Start 7-Day Free Trial | Compare vs Total Adblock (drop 'View Flat Pricing')
  - Iteration note: R1 approved: cut the third CTA so the trial and the topic link are the only choices.
- **videos__total-adblock-cancel-comparison-AT5** `website/videos/total-adblock-cancel-comparison.html:137` (intro p; Hedged/neutral; swap fail: False; status: final)
  - Before: In this comparison clip, I walk through Total Adblock cancel screens and show how 1-click cancellation works inside Sweepr DeepBlock.
  - Draft: I cancel a Total Adblock plan on screen and count the steps. Then I cancel Sweepr DeepBlock at /login so you can compare.
  - Round 1: approved. Critic: Pass. Falsifiable plan (count the steps) and names where DeepBlock's cancel lives.
  - Final: I cancel a Total Adblock plan on screen and count the steps. Then I cancel Sweepr DeepBlock at /login so you can compare.
  - Iteration note: R1 approved: replaced 'walk through cancel screens' with a step count the viewer can check.
- **videos__total-adblock-cancel-comparison-AT6** `website/videos/total-adblock-cancel-comparison.html:159` (transcript 00:00; Hedged/neutral; swap fail: False; status: revise)
  - Before: Hi, I am Benjamin Cook. Many people message me after seeing a low Year-1 ad blocker deal jump near £99 in Year 2.
  - Draft: I'm Ben. I get emails from people whose ad blocker cost a lot more in year two than year one. So here's how to cancel, and how my own cancel works.
  - Round 1: rejected. Critic: Crit 6: 'I get emails from people whose...' is a testimony-style claim with no evidence in the repo; keep it only if you can show such emails. Otherwise: 'I'm Ben. Some ad blockers cost much more in year two than in year one. Here's how to cancel Total Adblock, and how my own cancel works.'
  - Revised: I'm Ben. Some ad blockers cost much more in year two than in year one. Here's how to cancel Total Adblock, and how my own cancel works.
- **videos__total-adblock-cancel-comparison-AT7** `website/videos/total-adblock-cancel-comparison.html:160` (transcript 00:18; Filler; swap fail: False; status: revise)
  - Before: First, I show the four steps inside Total Adblock billing so you can decline retention screens and confirm cancellation.
  - Draft: This is my Total Adblock account. Step one, Billing. Step two, Cancel. Now an offer screen. I press No thanks. (Count and name every real step on camera.)
  - Round 1: rejected. Critic: Crit 6/10: the step names ('Billing', 'Cancel', an offer screen) are unverified claims about a competitor's flow, and the parenthetical is a production note. No source in the repo (vs/total-adblock.html only says 'multi-step retention funnel'). Until recorded, script: 'This is a Total Adblock account. I'll count each screen out loud until the plan is cancelled.' Move the note to actions.
  - Revised: This is a Total Adblock account. I'll count each screen out loud until the plan is cancelled.
- **videos__total-adblock-cancel-comparison-AT8** `website/videos/total-adblock-cancel-comparison.html:161` (transcript 00:40; Not-just-X; swap fail: False; status: revise)
  - Before: Next, I open my own portal at /login. You click Cancel once and renewal stops with no chat loop.
  - Draft: Now Sweepr DeepBlock. I log in at /login with my email code. There's the Cancel button. One click. That's the confirmation, and here's the email.
  - Round 1: rejected. Critic: Crit 6: the button on /login says '1-Click Cancel Auto-Renewal' (login.html:232) and there is no cancel confirmation email in server.js; the plan also stays active to the end of the term (login.html:360). Script: 'Now Sweepr DeepBlock. I log in at /login with the code from my email. I press 1-Click Cancel Auto-Renewal. Done: it won't renew, and Pro stays on until the end of the term I paid for.'
  - Revised: Now Sweepr DeepBlock. I log in at /login with the code from my email. I press 1-Click Cancel Auto-Renewal. Done: it won't renew, and Pro stays on until the end of the term I paid for.
- **videos__total-adblock-cancel-comparison-AT9** `website/videos/total-adblock-cancel-comparison.html:162` (transcript 00:58; Feature-not-outcome; swap fail: False; status: revise)
  - Before: Sweepr DeepBlock stays flat at £29.99 per year across 5 devices and includes a 14-day refund promise.
  - Draft: My yearly plan is £29.99 for 5 devices, and it renews at £29.99. If it's not for you, you get your money back within 14 days.
  - Round 1: rejected. Critic: Crit 6/consistency: 'you get your money back within 14 days' can read as a payout time. Match ai-info-AT12: 'If you ask within 14 days, you get a full refund.'
  - Revised: My yearly plan is £29.99 for 5 devices, and it renews at £29.99. If you ask within 14 days, you get a full refund.
- **videos__total-adblock-cancel-comparison-AT10** `website/videos/index.html:160` (hub card blurb; Filler; swap fail: False; status: final)
  - Before: Follow Total Adblock cancel steps and see 1-click cancel in /login.
  - Draft: Each Total Adblock cancel step on screen, then Sweepr DeepBlock's one-click cancel.
  - Round 1: approved. Critic: Pass. Describes the clip precisely; brand name in full.
  - Final: Each Total Adblock cancel step on screen, then Sweepr DeepBlock's one-click cancel.
  - Iteration note: R1 approved: replaced the instruction-style blurb with what the clip shows.
- **videos__total-adblock-cancel-comparison-AT11** `website/videos/total-adblock-cancel-comparison.html:136` (h1; Hedged/neutral; swap fail: False; status: revise)
  - Before: How to Cancel Total Adblock and Keep Pricing Flat
  - Draft: How to Cancel Total Adblock (and How I Handle Cancelling)
  - Round 1: rejected. Critic: Crit 4/10: '(and How I Handle Cancelling)' is vague and adds nothing a searcher wants. Keep the keyword and the contrast: 'How to Cancel Total Adblock (and Sweepr DeepBlock in 1 Click)' (60 chars). Title/h1/meta change: log to registryConflicts for tribunal (held page, not a protected winner; no keyword lock).
  - Revised: How to Cancel Total Adblock (and Sweepr DeepBlock in 1 Click)

## Proof of work

- Record both cancel flows in one take (target 80 s). Shot list: 0:00 Total Adblock account page with plan and renewal price visible (blur email). 0:10 to 0:45 each cancel step with an on-screen counter 'Step 1 of N'; show every retention offer. 0:45 final confirmation screen. 0:50 sweeprdeepblock.com/login, email code entry. 1:00 Cancel button, one click, confirmation state. 1:10 Cancellation email in inbox with timestamp.
- Add a dated evidence card: Total Adblock renewal price screenshot (date, currency) linked from both this page and /vs/total-adblock.
- Replace slide-1 (generic hero) at line 143 with a frame grab: left the Total Adblock retention offer screen, right the Sweepr DeepBlock cancel confirmation.

## Content (UX writing) issues

- **principle:** Write Conversationally | **status:** Fail | **evidence:** website/videos/total-adblock-cancel-comparison.html:159-162; 78 words for a claimed 82 s (0.95 words/s) | **fix:** Use AT6 to AT9; rewrite from the recording.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/videos/total-adblock-cancel-comparison.html:160 'four steps' never listed | **fix:** Add an <ol> of the real steps under the H1 so a reader can cancel without the video.
- **principle:** Use Plain, Everyday Language | **status:** Needs Work | **evidence:** website/videos/total-adblock-cancel-comparison.html:136 'Keep Pricing Flat' is unclear; website/videos/total-adblock-cancel-comparison.html:161 'no chat loop' is jargon | **fix:** AT11 for the H1; AT8 for the transcript line.
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** website/videos/total-adblock-cancel-comparison.html:15 meta 'an honest side-by-side look' | **fix:** Drop 'honest'. Saying you are honest reads as the opposite. Show the dated evidence instead.

## UX law issues

- **law:** Information Scent | **status:** Fail | **evidence:** website/videos/total-adblock-cancel-comparison.html:143 slide-1-hero-before-after (YouTube/cookie hero) as the thumbnail for a cancellation video | **fix:** Use the cancel-screen frame grab from proofOfWork.
- **law:** Cognitive Bias | **status:** Fail | **evidence:** website/videos/total-adblock-cancel-comparison.html:159 'near £99' vs website/vs/total-adblock.html:208 '~$99/yr' | **fix:** One sourced figure, same currency, dated, on both pages.
- **law:** Mental Model | **status:** Fail | **evidence:** website/videos/total-adblock-cancel-comparison.html:141 'Video Walkthrough Preview' with no video | **fix:** AT1 heading + caption.
- **law:** Choice Overload | **status:** Needs Work | **evidence:** website/videos/total-adblock-cancel-comparison.html:149-151 | **fix:** Delete 'View Flat Pricing'; pricing is in AT9 already.

## Responsive

- **viewport:** mobile | **issue:** The 1280x800 promo image is served to a 390px screen with no srcset (imgOversized 1). Fine for now, but when the real player arrives its 16:9 frame will not match this 16:10 poster, so the box will jump. | **evidence:** render/videos__total-adblock-cancel-comparison.json mobile imgOversized 1; website/videos/total-adblock-cancel-comparison.html:143 width=1280 height=800 | **fix:** Wrap the future player in .video-frame{aspect-ratio:16/9;width:100%;border-radius:1rem;overflow:hidden} with video,iframe{width:100%;height:100%;display:block}; set poster/thumbnail to 1280x720 and add srcset 640w/1280w with sizes="(min-width:896px) 832px, 100vw". Use <video controls playsinline preload="none" poster=...> so mobile Safari does not go fullscreen on load.
- **viewport:** mobile | **issue:** 3 tap targets under 44px (none under 24px). The likely culprits are the text-xs breadcrumb links Home and Videos. | **evidence:** render/videos__total-adblock-cancel-comparison.json mobile tapUnder44 3, tapUnder24 0; website/videos/total-adblock-cancel-comparison.html:130 breadcrumb a.text-emerald-700 inside text-xs nav | **fix:** nav[aria-label=Breadcrumb] a{display:inline-flex;align-items:center;min-height:44px;padding-inline:4px}
- **viewport:** desktop | **issue:** 4 text lines run past 90 characters (max 91ch). Main <p> elements carry max-w-prose, so the long lines are in the full-width rows (breadcrumb/footer link rows). | **evidence:** render/videos__total-adblock-cancel-comparison.json desktop longLinesOver90ch 3, maxLineCh 91 | **fix:** footer .max-w-5xl .flex-wrap{max-width:72ch;margin-inline:auto}

## Privacy and pricing

- **issue:** The 'preview capture' is a Chrome Web Store promo slide, not a capture. Where it is slide-2, the baked-in text says 'Zero Data Collected' while this page loads GA4 through the first-party /metrics proxy, and it contains an em-dash ('sweeprdeepblock.com — pin the green shield'). | **evidence:** website/videos/total-adblock-cancel-comparison.html:143 alt '... preview capture'; website/store-assets/slide-2-video-streaming.webp (visual check); registry CRM-ga4-firstparty (nav.js:50-60) | **fix:** Stop calling store slides 'preview capture'. Swap to a real frame grab once recorded. Remove 'Zero Data Collected' from the slide source in store-creatives/ and replace with 'Filtering runs on your device'.
- **issue:** When the video is added, a standard YouTube iframe would set YouTube cookies on page load. That is the exact thing this product blocks. | **evidence:** website/videos/total-adblock-cancel-comparison.html has no player yet; render/videos__total-adblock-cancel-comparison.json thirdPartyHosts [] today | **fix:** Self-host the MP4 (preload=none), or use a click-to-load facade: a <button> with the poster that swaps in https://www.youtube-nocookie.com/embed/<id>?autoplay=1 only after the click. Add one line under it: 'Plays from YouTube. Nothing loads from YouTube until you press play.' Keep thirdPartyHosts at [] on first load.
- **issue:** Competitor renewal price is unsourced and inconsistent across the site: this page says 'near £99 in Year 2', /vs/total-adblock says 'jumps near £99' in prose and '~$99/yr' in its table. A UK comparative ad claim must be verifiable (CAP Code 3.33 to 3.38). | **evidence:** website/videos/total-adblock-cancel-comparison.html:159; website/vs/total-adblock.html:179 and :208 | **fix:** Buy or use a real Total Adblock subscription, screenshot the renewal price shown in their account or renewal email (date visible, personal data blurred), store it in /benchmarks evidence, and quote that exact figure and currency on both pages. Until then: 'Many people message me after their ad blocker renewal cost far more than year one.'
- **issue:** The 'four steps' to cancel Total Adblock are claimed but never listed or shown. | **evidence:** website/videos/total-adblock-cancel-comparison.html:160, website/videos/total-adblock-cancel-comparison.html:15 meta 'the 4 steps' | **fix:** Count the steps on camera and list them as an <ol> on the page with a dated screenshot per step. If the count differs on the day, use the real count.

## Lifecycle

- **stage:** Discovery | **issue:** A visitor arrives expecting a video (title 'Demo', meta 'Watch how'), finds a picture and an amber 'pending' box. Peak moment fails at the first screen. | **evidence:** website/videos/total-adblock-cancel-comparison.html:7, website/videos/total-adblock-cancel-comparison.html:141-147 | **fix:** Either record before the gate opens, or reframe the page as 'Script and screenshots' (see aiTells) so the promise matches what is there.
- **stage:** Signup/Checkout | **issue:** 'Start 7-Day Free Trial' sends mobile visitors to /download?install=1 although most mobile browsers cannot install extensions. The page gives no desktop fallback. | **evidence:** website/videos/total-adblock-cancel-comparison.html:149 href=/download?install=1; render/videos__total-adblock-cancel-comparison.json mobile aboveFoldCtas ['EN','Login','Install Now'] | **fix:** Keep the href (CRM-install-param). Add a line under the button group at <768px: 'On a phone? Firefox for Android works. For Chrome, open this page on your computer.' Detail belongs to the /download page audit.
- **stage:** Retention/Renewal | **issue:** The page promises 1-click cancel at /login but does not link to it or show it. | **evidence:** website/videos/total-adblock-cancel-comparison.html:161 | **fix:** Add a text link 'Cancel or manage your plan' to /login (rel=nofollow, matching nav) under the transcript, and show the button in a screenshot.

## Technical SEO

- **issue:** VideoObject JSON-LD describes a video that does not exist. contentUrl and embedUrl both point at this HTML page, not a media file or player; uploadDate claims a publish date and duration claims a running time for a clip that has not been recorded. | **evidence:** website/videos/total-adblock-cancel-comparison.html:52 "contentUrl":"https://sweeprdeepblock.com/videos/total-adblock-cancel-comparison","embedUrl":"https://sweeprdeepblock.com/videos/total-adblock-cancel-comparison","uploadDate":"2026-12-03T09:00:00Z","duration":"PT1M22S"; 0 <video>/<iframe> elements in website/videos/total-adblock-cancel-comparison.html | **fix:** Delete the VideoObject node now and keep only BreadcrumbList. Re-add it only when the file exists, with contentUrl = the real MP4 (e.g. https://sweeprdeepblock.com/media/videos/total-adblock-cancel-comparison.mp4) or embedUrl = https://www.youtube-nocookie.com/embed/<real id>, uploadDate = real upload time, duration = ffprobe value, thumbnailUrl = a 1280x720 frame grab from the video. Google's video rules need markup to describe a video that is visible on the page; markup for a missing video risks a structured data manual action that hits the whole domain once the gate opens.
- **issue:** Social cards promise a video: title says Demo/Watch, meta description says 'Watch how...' / 'See how...', but og:type is 'website' and there is no og:video. A link shared to Reddit, X or Discord opens to a static picture. | **evidence:** website/videos/total-adblock-cancel-comparison.html:7, website/videos/total-adblock-cancel-comparison.html:15, website/videos/total-adblock-cancel-comparison.html:21-31 | **fix:** Until recorded: change meta and og:description to start 'Script and screenshots: ...' (see aiTells). After recording: set og:type to video.other and add og:video:url, og:video:width 1280, og:video:height 720.
- **issue:** Page is noindex and held from the sitemap, which is correct for now. Do not lift the gate for /videos/* on ~24 Dec unless every VideoObject points at a real file. | **evidence:** website/videos/total-adblock-cancel-comparison.html:16 robots noindex, follow; manifest inSitemap false; registry CL-P0-3 | **fix:** Add a release check to the gate checklist: for each /videos/* URL, curl the contentUrl and require Content-Type video/* (or a 200 YouTube embed). Fail the gate otherwise.

## What to delete

- website/videos/total-adblock-cancel-comparison.html:52 VideoObject node: describes a non-existent video with a self-referencing contentUrl. Keep BreadcrumbList.
- website/videos/total-adblock-cancel-comparison.html:157 'Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough.': false (nothing has been recorded) and contradicts the amber box 11 lines above.
- website/videos/total-adblock-cancel-comparison.html:151 'View Flat Pricing' button: third CTA in a row of three; pricing is one click away in the nav. Cut to two buttons.
- website/videos/total-adblock-cancel-comparison.html:146 second sentence 'I never publish AI-generated avatars or synthetic voiceovers.': repeated word-for-word on all 5 watch pages and on /videos:180; a defensive denial nobody asked about reads as an AI tell. Say it once on the hub.
- website/videos/total-adblock-cancel-comparison.html:15 and :25 and :30 the word 'honest' in meta/og/twitter descriptions: self-description that invites doubt.

## Registry conflicts

- **registryId:** CL-P2 | **proposedChange:** Remove VideoObject; H1 to AT11; meta to 'Script and screenshots' wording. | **why:** Page does not contain a video; H1 'Keep Pricing Flat' is unclear.
- **registryId:** SEO-vs__total-adblock | **proposedChange:** Align the Total Adblock year-2 price and currency across /vs/total-adblock:179, :208 and this page to one dated, sourced figure. | **why:** Cross-page contradiction (£ vs $) on a comparative claim. Also touches CL-P1-4 (rewritten /vs/total-adblock copy).

## Actions

- **P0** Remove or source the competitor price (website/videos/total-adblock-cancel-comparison.html, website/vs/total-adblock.html; pillar A; Cognitive Bias; effort Low; impact High): Line 159 -> AT6 draft (no figure) until a dated renewal screenshot exists; then use the same figure and currency on both pages.
- **P0** Delete VideoObject and 'recorded' note (website/videos/total-adblock-cancel-comparison.html; pillar E; Error Prevention; effort Low; impact High): Line 52 drop VideoObject; lines 156-157 -> AT3.
- **P1** Record both cancel flows (website/videos/total-adblock-cancel-comparison.html; pillar A; Peak-End Rule; effort Med; impact High): Follow proofOfWork; add the step list <ol> and a /login link.
- **P2** Replace thumbnail (website/videos/total-adblock-cancel-comparison.html, website/videos/index.html; pillar C; Information Scent; effort Low; impact Med): Swap slide-1-hero-before-after at line 143 (and index.html:157) for the cancel-screen frame grab.

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **videos__total-adblock-cancel-comparison-AT1**: "Video Walkthrough Preview" -> "What the video will show". _R1 approved: 'Video Walkthrough Preview' implied a video exists; now says what it will show._
- **videos__total-adblock-cancel-comparison-AT2**: "Recording status: Benjamin Cook's real screen capture and voice recording for the Sweepr DeepBlock Reviews YouTube playlist is pending human upload. I never publish AI-generated avatars or synthetic voiceovers." -> "Not recorded yet. I'm filming this in my own Chrome, with my own voice. Until then, the script below walks through each step so you can try it yourself.". _R1 caught a false 'screenshots below' claim (one preview image only); R2 promises only the script._
- **videos__total-adblock-cancel-comparison-AT3**: "Verbatim Transcript / Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough." -> "Script / This is what I'll say on camera. I'll swap in the real transcript after I record.". _R1 cut '(not yet recorded)', which repeated the status note; R2 heading is 'Script'._
- **videos__total-adblock-cancel-comparison-AT4**: "Start 7-Day Free Trial | Compare vs Total Adblock | View Flat Pricing" -> "Start 7-Day Free Trial | Compare vs Total Adblock". _R1 approved: cut the third CTA so the trial and the topic link are the only choices. Editor note removed from final; dropping 'View Flat Pricing' is structural (deleteList)._
- **videos__total-adblock-cancel-comparison-AT5**: "In this comparison clip, I walk through Total Adblock cancel screens and show how 1-click cancellation works inside Sweepr DeepBlock." -> "I cancel a Total Adblock plan on screen and count the steps. Then I cancel Sweepr DeepBlock at /login so you can compare.". _R1 approved: replaced 'walk through cancel screens' with a step count the viewer can check._
- **videos__total-adblock-cancel-comparison-AT6**: "Hi, I am Benjamin Cook. Many people message me after seeing a low Year-1 ad blocker deal jump near £99 in Year 2." -> "I'm Ben. Some ad blockers cost much more in year two than in year one. Here's how to cancel Total Adblock, and how my own cancel works.". _R1 removed an unevidenced 'people email me' claim; R2 states the general problem._
- **videos__total-adblock-cancel-comparison-AT7**: "First, I show the four steps inside Total Adblock billing so you can decline retention screens and confirm cancellation." -> "This is a Total Adblock account. I'll count each screen out loud until the plan is cancelled.". _R1 removed unverified competitor step names and a production note; R2 commits only to counting on camera._
- **videos__total-adblock-cancel-comparison-AT8**: "Next, I open my own portal at /login. You click Cancel once and renewal stops with no chat loop." -> "Now Sweepr DeepBlock. I log in at /login with the code from my email. I press 1-Click Cancel Auto-Renewal. Done: it won't renew, and Pro stays on until the end of the term I paid for.". _R1 caught the wrong button label, an unverified email and the missing term-end fact; R2 matches login.html._
- **videos__total-adblock-cancel-comparison-AT9**: "Sweepr DeepBlock stays flat at £29.99 per year across 5 devices and includes a 14-day refund promise." -> "My yearly plan is £29.99 for 5 devices, and it renews at £29.99. If you ask within 14 days, you get a full refund.". _R1 caught refund wording that read as payout time; R2 matches the site-wide 'ask within 14 days'._
- **videos__total-adblock-cancel-comparison-AT10**: "Follow Total Adblock cancel steps and see 1-click cancel in /login." -> "Each Total Adblock cancel step on screen, then Sweepr DeepBlock's one-click cancel.". _R1 approved: replaced the instruction-style blurb with what the clip shows._
- **videos__total-adblock-cancel-comparison-AT11**: "How to Cancel Total Adblock and Keep Pricing Flat" -> "How to Cancel Total Adblock (and Sweepr DeepBlock in 1 Click)". _R1 caught a vague parenthetical; R2 keeps the keyword and adds the 1-click contrast._
