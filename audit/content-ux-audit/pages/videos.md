# /videos  (website/videos/index.html)

**Grade: D**  Pillars: A D, B C, C C, D D, E D

The hub body is mostly honest ('will upload ... soon', line 180), but its meta promises 'Watch 5 real-browser walkthroughs' (line 15) and its single VideoObject (line 52) claims one 72-second video uploaded on 3 Dec whose contentUrl is another HTML page. Five store slides and screenshots stand in for players, and 'Reviews' labels self-made demos. Trust-eroding rather than broken, so D.

**Summary:** A tidy two-column hub of five cards that link to pages with no video. Clean layout (0 overflow, 0 contrast fails), but the metadata and 'Reviews' framing promise more than exists.

## AI tells and rewrites

- **videos-AT1** `website/videos/index.html:134` (header badge; Hedged/neutral; swap fail: False; status: final)
  - Before: Sweepr DeepBlock Reviews & Demos · By Benjamin Cook
  - Draft: Demos by Benjamin Cook (the maker)
  - Round 1: approved. Critic: Pass. Badge-length; drops 'Reviews', which implied third-party reviews.
  - Final: Demos by Benjamin Cook (the maker)
  - Iteration note: R1 approved: removed 'Reviews' (no reviews exist) and kept the maker byline.
- **videos-AT2** `website/videos/index.html:137` (intro p; Filler; swap fail: False; status: final)
  - Before: I record short browser demos in Chrome and Firefox. I use my own voice and zero AI tools. Pick a clip below to read the full script and test each step.
  - Draft: I'm filming five short demos in my own Chrome, with my own voice. None are up yet. Each page has the script and the steps, so you can try them now.
  - Round 1: approved. Critic: Pass. Honest status ('None are up yet') front-loaded with what you can do now.
  - Final: I'm filming five short demos in my own Chrome, with my own voice. None are up yet. Each page has the script and the steps, so you can try them now.
  - Iteration note: R1 approved: stopped implying the videos exist and told the reader what they can use today.
- **videos-AT3** `website/videos/index.html:180` (policy paragraph; Filler; swap fail: False; status: final)
  - Before: Every watch page has a full word-for-word transcript. Benjamin Cook will upload real screen and voice clips to the Sweepr DeepBlock Reviews playlist soon. Zero AI avatars or fake voices are ever used.
  - Draft: Each page has the script I'll read. After I record, I'll replace it with the real transcript. No AI voices or avatars.
  - Round 1: approved. Critic: Pass. Short, true, explains what happens after recording.
  - Final: Each page has the script I'll read. After I record, I'll replace it with the real transcript. No AI voices or avatars.
  - Iteration note: R1 approved: replaced the third-person 'will upload ... soon' with a concrete swap plan.
- **videos-AT4** `website/videos/index.html:179` (section h2; Filler; swap fail: False; status: final)
  - Before: Playlist & Transcript Policy
  - Draft: How these videos are made
  - Round 1: approved. Critic: Pass. Plain heading that says what the section answers.
  - Final: How these videos are made
  - Iteration note: R1 approved: 'Policy' jargon became a plain question-shaped heading.
- **videos-AT5** `website/videos/index.html:136` (h1; Swap Test fail; swap fail: True; status: final)
  - Before: Sweepr DeepBlock Video Walkthroughs
  - Draft: Sweepr DeepBlock Demos (Coming Soon)
  - Round 1: approved. Critic: Pass. Honest about status. Change '(Coming Soon)' once the first video is live. Title/h1/meta change: log to registryConflicts for tribunal (held page, not a protected winner; no keyword lock).
  - Final: Sweepr DeepBlock Demos (Coming Soon)
  - Iteration note: R1 approved: the h1 no longer promises walkthroughs that do not exist.
- **videos-AT6** `website/videos/index.html:15` (meta description; Hype adjective; swap fail: False; status: revise)
  - Before: Watch 5 real-browser walkthroughs by Benjamin Cook covering YouTube MV3 blocking, cookie pop-ups, Total Adblock cancel steps, Test Lab, and RAM Tamer.
  - Draft: Scripts and screenshots for 5 demos I'm recording: YouTube ads in Chrome, cookie pop-ups, cancelling Total Adblock, the Test Lab, and Tab & RAM Tamer.
  - Round 1: rejected. Critic: Crit 6: 'screenshots' is false; each watch page has one store-asset preview slide (e.g. slide-2-video-streaming), not step screenshots. Use 'Scripts for 5 demos I'm recording: YouTube ads in Chrome, cookie pop-ups, cancelling Total Adblock, the Test Lab, and Tab & RAM Tamer.' Title/h1/meta change: log to registryConflicts for tribunal (held page, not a protected winner; no keyword lock).
  - Revised: Scripts for 5 demos I'm recording: YouTube ads in Chrome, cookie pop-ups, cancelling Total Adblock, the Test Lab, and Tab & RAM Tamer.
- **videos-AT7** `website/videos/index.html:182-184` (CTA row; Feature-not-outcome; swap fail: False; status: final)
  - Before: Run 8/8 Live Test Lab | View Benchmarks | Compare Plans
  - Draft: Run the Test Lab | See the benchmarks (drop 'Compare Plans')
  - Round 1: approved. Critic: Pass. Action labels; dropping 'Compare Plans' cuts an off-topic third CTA.
  - Final: Run the Test Lab | See the benchmarks (drop 'Compare Plans')
  - Iteration note: R1 approved: cut the third CTA and the '8/8 Live' jargon.

## Proof of work

- Record the Test Lab clip first (cheapest: no third-party accounts, about 1 hour of work) and make it the first card; label the other four 'Script ready, filming soon' with a recorded/pending badge per card.
- Once any video exists, show its real duration on the card (from ffprobe) and a real frame-grab thumbnail at 16:9.
- Add one sentence with the recording setup (OS, Chrome version, mic) so viewers can reproduce it; this is the kind of detail a competitor's AI page will not have.

## Content (UX writing) issues

- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/videos/index.html:137 says 'I record short browser demos' as if they exist; the only status line is website/videos/index.html:180 'Benjamin Cook will upload real screen and voice clips ... soon', in the last section. | **fix:** Put status in the intro (AT2).
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** website/videos/index.html:137 first person 'I record' vs website/videos/index.html:180 third person 'Benjamin Cook will upload' | **fix:** First person throughout (AT3).
- **principle:** Eliminate Redundancy | **status:** Needs Work | **evidence:** website/videos/index.html:137 'zero AI tools' and website/videos/index.html:180 'Zero AI avatars or fake voices' say the same thing twice on one screen | **fix:** Once, in AT3.
- **principle:** Use Plain, Everyday Language | **status:** Needs Work | **evidence:** website/videos/index.html:153 'without lockups'; bare 'Sweepr' (brand rule) | **fix:** Hub card text per the watch-page AT10/AT11 drafts.

## UX law issues

- **law:** Information Scent | **status:** Fail | **evidence:** website/videos/index.html:15 'Watch 5 real-browser walkthroughs'; cards link to pages with no player | **fix:** AT6 meta; per-card 'Recorded'/'Script only' badge.
- **law:** Cognitive Bias | **status:** Fail | **evidence:** website/videos/index.html:134 'Reviews & Demos', website/videos/index.html:180 'Sweepr DeepBlock Reviews playlist' | **fix:** Self-made content is not a review. Rename to 'Demos' everywhere including the planned YouTube playlist.
- **law:** Mental Model | **status:** Needs Work | **evidence:** website/videos/index.html:143, :150, :157 store slides with drawn play buttons used as video thumbnails | **fix:** Until recorded, no play-button imagery; use the real screenshots (devtools, task manager) or a plain card.
- **law:** Serial Position Effect | **status:** Needs Work | **evidence:** website/videos/index.html:141-175 order YouTube, cookie, cancel, Test Lab, RAM | **fix:** Put the first recorded video first; put the Test Lab (most reproducible) first or last.
- **law:** Choice Overload | **status:** Needs Work | **evidence:** website/videos/index.html:182-184 three CTAs after five card links | **fix:** Two CTAs (AT7).

## Responsive

- **viewport:** tablet | **issue:** 5 images oversized: 1280x800 WebP sent to cards about 340px wide (imgBytes 387,556 at tablet and mobile). | **evidence:** render/videos.json tablet/mobile imgOversized 5, imgBytes 387556 | **fix:** Add srcset with 640w variants and sizes="(min-width:768px) 50vw, 100vw" to each <img> at lines 143-171. Expected saving roughly half the image bytes.
- **viewport:** desktop | **issue:** Five cards in a 2-column grid leave an orphan card on the last row (screenshot videos.desktop.full.jpg). | **evidence:** website/videos/index.html:140 grid-cols-1 md:grid-cols-2; screenshot | **fix:** Make the first (recorded) card span both columns: first card class md:col-span-2, giving 1 + 2 + 2.
- **viewport:** mobile | **issue:** 2 tap targets under 44px (breadcrumb 'Home', text-xs). | **evidence:** render/videos.json mobile tapUnder44 2; website/videos/index.html:130 | **fix:** nav[aria-label=Breadcrumb] a{display:inline-flex;min-height:44px;align-items:center}
- **viewport:** desktop | **issue:** Card images use alt text identical to the card H2, so screen readers announce each title twice inside one link. | **evidence:** website/videos/index.html:143 alt='Block YouTube Ads in Chrome Manifest V3' + website/videos/index.html:145 same h2 | **fix:** alt="" on the five card images.

## Privacy and pricing

- **issue:** Slide-2 and slide-3 thumbnails carry the claim 'Zero Data Collected' (seen on slide-2) while the site sends GA4 through /metrics. | **evidence:** website/videos/index.html:143; store-assets/slide-2-video-streaming.webp; registry CRM-ga4-firstparty | **fix:** Swap thumbnails for real screenshots; fix the slide copy to 'Filtering runs on your device'.
- **issue:** Planned playlist is on YouTube; embedding it on the hub would load YouTube trackers on a privacy product page. | **evidence:** website/videos/index.html:180 | **fix:** Self-host or use a click-to-load youtube-nocookie facade (see watch pages).

## Lifecycle

- **stage:** Discovery | **issue:** Hub is the entry for 'demo' intent but offers no demo; visitors bounce to five more pages without video. | **evidence:** website/videos/index.html:141-175 | **fix:** Record at least one clip before the gate opens; badge the rest 'Script only'.
- **stage:** Adoption | **issue:** The demos double as help content for new installs (Test Lab, RAM Tamer) but nothing links here from /welcome. | **evidence:** website/welcome.html (no /videos link; grep) | **fix:** After recording, link the Test Lab and RAM Tamer clips from /welcome as 'Check it works' and 'See tab sleep'.

## Technical SEO

- **issue:** Hub VideoObject is wrong in type and content: one VideoObject for a list of five, contentUrl/embedUrl = /videos/block-youtube-ads-chrome-mv3 (an HTML page), uploadDate 2026-12-03, duration PT1M12S for videos that do not exist. | **evidence:** website/videos/index.html:52 | **fix:** Remove now. After recording: CollectionPage with an ItemList whose itemListElement are the five watch-page URLs. The VideoObjects belong on the watch pages, not the hub.
- **issue:** og:image is a store slide shared with a watch page, so social previews of the hub and the YouTube page look identical. | **evidence:** website/videos/index.html:26 and website/videos/block-youtube-ads-chrome-mv3.html:26 | **fix:** Unique 1200x630 hub og:image (grid of real frame grabs) once recorded.
- **issue:** noindex and held from the sitemap: correct under the gate. | **evidence:** website/videos/index.html:16; registry CL-P0-3 | **fix:** Keep held until at least one real video exists; do not add to sitemap on 24 Dec otherwise.

## What to delete

- website/videos/index.html:52 VideoObject node: one fake video standing in for five, contentUrl is an HTML page.
- website/videos/index.html:134 'Reviews &' in the badge: self-made demos are not reviews.
- website/videos/index.html:137 sentence 'I use my own voice and zero AI tools.': duplicates line 180 and over-claims for a site built with AI help.
- website/videos/index.html:184 'Compare Plans' button: third CTA; pricing is in the nav.

## Registry conflicts

- **registryId:** CL-P2 | **proposedChange:** Remove hub VideoObject; replace later with CollectionPage + ItemList. Meta description and H1 to 'Demos (Coming Soon)' wording until recorded. | **why:** Schema and meta claim videos that do not exist.
- **registryId:** CL-P0-3 | **proposedChange:** Gate rule: /videos stays out of the sitemap until at least one watch page has a real media file. | **why:** Prevents shipping fake VideoObjects on gate day.

## Actions

- **P0** Remove hub VideoObject (website/videos/index.html; pillar E; Error Prevention; effort Low; impact High): Line 52: keep BreadcrumbList only.
- **P0** Tell the truth in the first line (website/videos/index.html; pillar B; Front-Load Information; effort Low; impact Med): Line 137 -> AT2; line 15/25/30 -> AT6; line 134 -> AT1; line 180 -> AT3.
- **P1** Record the Test Lab clip first and feature it (website/videos/index.html, website/videos/test-lab-8-of-8-walkthrough.html; pillar A; Pareto Principle; effort Low; impact High): Move card at 162-168 to the top with md:col-span-2 and a real thumbnail and duration.
- **P2** Responsive images and alt (website/videos/index.html; pillar E; Doherty Threshold; effort Low; impact Low): srcset 640w/1280w, sizes, alt="" on card images.

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **videos-AT1**: "Sweepr DeepBlock Reviews & Demos · By Benjamin Cook" -> "Demos by Benjamin Cook (the maker)". _R1 approved: removed 'Reviews' (no reviews exist) and kept the maker byline._
- **videos-AT2**: "I record short browser demos in Chrome and Firefox. I use my own voice and zero AI tools. Pick a clip below to read the full script and test each step." -> "I'm filming five short demos in my own Chrome, with my own voice. None are up yet. Each page has the script and the steps, so you can try them now.". _R1 approved: stopped implying the videos exist and told the reader what they can use today._
- **videos-AT3**: "Every watch page has a full word-for-word transcript. Benjamin Cook will upload real screen and voice clips to the Sweepr DeepBlock Reviews playlist soon. Zero AI avatars or fake voices are ever used." -> "Each page has the script I'll read. After I record, I'll replace it with the real transcript. No AI voices or avatars.". _R1 approved: replaced the third-person 'will upload ... soon' with a concrete swap plan._
- **videos-AT4**: "Playlist & Transcript Policy" -> "How these videos are made". _R1 approved: 'Policy' jargon became a plain question-shaped heading._
- **videos-AT5**: "Sweepr DeepBlock Video Walkthroughs" -> "Sweepr DeepBlock Demos (Coming Soon)". _R1 approved: the h1 no longer promises walkthroughs that do not exist._
- **videos-AT6**: "Watch 5 real-browser walkthroughs by Benjamin Cook covering YouTube MV3 blocking, cookie pop-ups, Total Adblock cancel steps, Test Lab, and RAM Tamer." -> "Scripts for 5 demos I'm recording: YouTube ads in Chrome, cookie pop-ups, cancelling Total Adblock, the Test Lab, and Tab & RAM Tamer.". _R1 caught a false 'screenshots' claim; R2 promises only scripts._
- **videos-AT7**: "Run 8/8 Live Test Lab | View Benchmarks | Compare Plans" -> "Run the Test Lab | See the benchmarks". _R1 approved: cut the third CTA and the '8/8 Live' jargon. Editor note removed from final; dropping 'Compare Plans' is structural (deleteList)._

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected contentIssues[0] -> evidence: "website/videos/index.html:137 says 'I record short browser demos' as if they exist; the only status line is website/videos/index.html:180 'Benjamin Cook will upload real screen and voice clips ... soon', in the last section."
- Corrected contentIssues[2] -> fix: "Delete 'Zero AI avatars or fake voices are ever used.' at website/videos/index.html:180; keep the single statement in the intro (aiTells videos-AT3 final)."
