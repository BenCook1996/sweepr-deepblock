# /releases audit

- URL: `/releases`
- File: `website/releases.html`
- Grade: **D**
- Pillars: A D | B C | C C | D C | E D

**Grade rationale:** A changelog with no release dates (171, 180, 190) proves nothing about shipping pace. The latest entry names adult-video networks ('Aylo and MGP stiefmutter', 174) on a public brand page. The same counts (36,019 / 160 / 100) are repeated across 1.4.0 and 1.4.1 (175, 183-184), and website launches are listed as extension releases (192-193).

**Summary:** This page should be the strongest proof of a living product. Right now it is three undated cards. Add dates, version-to-version diffs and store links, and remove the adult-site names.

## AI tells and Swap Test failures
### releases-AT1 (Filler)
- Location: `website/releases.html:7` (<title>)
- Before: "Sweepr DeepBlock Changelog & Release Notes [Just Updated]"
- Draft (round 1): "Sweepr DeepBlock Changelog: What Changed in Each Version"
- Status: draft

### releases-AT2 (Swap Test fail, Swap Test fail)
- Location: `website/releases.html:167` (lede)
- Before: "Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs."
- Draft (round 1): "What changed in each version of Sweepr DeepBlock, newest first. To see your version, open your browser's extensions page and find Sweepr DeepBlock."
- Status: draft

### releases-AT3 (Filler)
- Location: `website/releases.html:171` (latest h2)
- Before: "v1.4.1 (Latest Stable Release)"
- Draft (round 1): "v1.4.1, released [date from the store dashboard] (latest)"
- Status: draft

### releases-AT4 (Filler)
- Location: `website/releases.html:172` (1.4.1 intro)
- Before: "Built and maintained by Benjamin Cook. Works on Chrome, Edge, Firefox, Brave, Opera, Windows, and Android. Safari is in App Store review."
- Draft (round 1): "Live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is still in App Store review."
- Status: draft

### releases-AT5 (Filler)
- Location: `website/releases.html:174` (1.4.1 bullet)
- Before: "Fixed Aylo and MGP stiefmutter video ads so streams play cleanly with no ad overlays."
- Draft (round 1): "Fixed video ads on two adult video networks that got past the old rules (see content/deepstealth-main.js)."
- Status: draft

### releases-AT6 (Filler)
- Location: `website/releases.html:175` (1.4.1 bullet)
- Before: "Updated live OTA filter rules (delta v1.1.44640) plus 36,019 static MV3 rules and 160 cookie Reject All tools."
- Draft (round 1): "Pushed over-the-air rule update v1.1.44640. Built-in rules unchanged at 36,019."
- Status: draft

### releases-AT7 (Feature-not-outcome)
- Location: `website/releases.html:176` (1.4.1 bullet)
- Before: "Synced v1.4.1 across all browser store ZIPs, Windows setup EXE, and Android APK builds."
- Draft (round 1): "Same version (1.4.1) in every store, the Windows installer and the Android app."
- Status: draft

### releases-AT8 (Feature-not-outcome)
- Location: `website/releases.html:183-186` (1.4.0 bullets)
- Before: "Expanded to 36,019 static Manifest V3 rules and 100 live OTA rules. / Added 160 cookie banner Reject All handlers ... / Included Total Tab & RAM Tamer across 5 browser devices."
- Draft (round 1): "Built-in rules went from [old count] to 36,019. / Cookie pop-ups: now clicks Reject All on 160 named consent tools and turns scrolling back on. / New: Tab & RAM Tamer puts tabs to sleep after 10 idle minutes."
- Status: draft

### releases-AT9 (Filler)
- Location: `website/releases.html:192-193` (1.3.0 bullets)
- Before: "Launched free 7-day no-card Pro trial on fresh extension installs. / Published live 8/8 Adblock Test Lab and Chrome Task Manager benchmarks."
- Draft (round 1): "New installs get a 7-day Pro trial with no card. (Move the Test Lab and benchmarks line to a 'Website' note: they are not extension changes.)"
- Status: draft

## Proof of work to add
- A real release date on every version, taken from the Chrome Web Store and AMO developer dashboards.
- A 'Rules' line per version with the before and after counts from extension/rules/*.json, so the 36,019 figure has a history.
- Links to each store's listing and AMO's public version history (addons.mozilla.org/.../versions/), which third parties can check.
- An Atom feed at /releases.xml generated from the same data, and a 'What's new' link from the extension popup to /releases#v1-4-1.

## Content and UX writing issues
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/releases.html:171, 180, 190 have no dates | **fix:** Put the date in each h2 (AT3).
- **principle:** Eliminate Redundancy | **status:** Fail | **evidence:** website/releases.html:175 repeats the 36,019/160 counts from 183-184; 172 repeats the browser list from 181 | **fix:** State only what changed in each version (AT6, AT8).
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Fail | **evidence:** website/releases.html:174 names adult-video networks on a public brand page | **fix:** Use the AT5 draft.
- **principle:** Use Plain, Everyday Language | **status:** Needs Work | **evidence:** website/releases.html:175 'delta v1.1.44640', 'OTA'; 176 'store ZIPs' | **fix:** Use the AT6 and AT7 drafts.

## UX law issues
- **law:** Information Scent | **status:** Needs Work | **evidence:** website/releases.html:190 'v1.3.0 & Earlier' merges an unknown number of releases | **fix:** Give each version its own entry, or say 'Before 1.4.0 I did not keep public notes'.
- **law:** Visibility of System Status | **status:** Fail | **evidence:** There is no way to tell how recent the latest release is, or whether the product is maintained | **fix:** Dates (AT3), plus 'Next: Safari, waiting on App Store review' as a status line under the h1.
- **law:** Law of Uniform Connectedness | **status:** Needs Work | **evidence:** Version cards are separate glass boxes (170, 179, 189) with no timeline link | **fix:** Use one <ol> with a 2px left border (border-l-2 border-gray-200) and a dot per version. Drop the cards.

## Responsive
- **viewport:** desktop | **issue:** A line over 90 characters, and links 20px tall | **evidence:** render/releases.json desktop longLinesOver90ch=1, tapSamples '8/8 Adblock Test Lab 164x20', 'Chrome Task Manager benchmarks 275x20' | **fix:** main ul { max-width:68ch } main li a { display:inline-block; padding-block:12px }

## Privacy and pricing
- **issue:** The trial is listed as a 'release' with no date, so readers cannot tell when trial terms changed | **evidence:** website/releases.html:192 | **fix:** Date it, and link /pricing.

## SaaS lifecycle
- **stage:** Retention/Renewal | **issue:** A changelog is the main renewal proof ('it is still being worked on') and nothing links to it | **evidence:** grep: 0 files link href="/releases"; extension popup.html has no 'What's new' link | **fix:** After the gate, add a footer link and an extension popup link to /releases.

## Technical SEO
- **issue:** No dates in the HTML or schema | **evidence:** website/releases.html:32 WebPage has no datePublished/dateModified | **fix:** Add <time datetime> in each h2, and dateModified in the schema.
- **issue:** Clickbait title on a page that has no dates at all | **evidence:** website/releases.html:7 | **fix:** Use the AT1 draft.

## What to delete / cut
- releases.html:174 adult-network names ('Aylo', 'MGP stiefmutter'): a brand-safety risk on a public page.
- releases.html:193 Test Lab/benchmarks bullet: a website change, not an extension release.
- releases.html:165 'Maintained by Benjamin Cook' badge: it repeats 172. Keep one byline.

## Registry conflicts (to tribunal)
- **registryId:** CL-P1-5 | **proposedChange:** Change the title and add dates and schema dateModified on held /releases | **why:** Built and held under CL-P1-5.

## Actions
- **P0** Remove the adult-network names from the public changelog (Pillar A, Keep Voice Consistent, Adapt Tone to Context, effort Low, impact High). Files: website/releases.html. Fix: Replace releases.html:174 with the AT5 draft.
- **P0** Add real release dates to every version (Pillar E, Visibility of System Status, effort Low, impact High). Files: website/releases.html. Fix: Take the dates from the store dashboards and add <time> in 171, 180 and 190.
- **P1** Write diffs, not totals: before and after rule counts per version (Pillar A, Eliminate Redundancy, effort Med, impact Med). Files: website/releases.html. Fix: Apply AT6 and AT8, using git or ruleset history.
- **P2** Timeline layout plus an Atom feed (Pillar C, Law of Uniform Connectedness, effort Med, impact Low). Files: website/releases.html, server.js. Fix: Use an <ol> timeline, and serve /releases.xml from the same data.

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **releases-AT1**: "Sweepr DeepBlock Changelog & Release Notes [Just Updated]" -> "Sweepr DeepBlock Changelog: v1.4.1 and Earlier". _R1 made the title specific; R2 adds v1.4.1 in place of '[Just Updated]'._
- **releases-AT2**: "Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs." -> "What changed in each version of Sweepr DeepBlock, newest first. The latest is v1.4.1. To check yours, open chrome://extensions (or your browser's extensions page).". _R1 caught a swappable lede; R2 adds the current version and where to check yours._
- **releases-AT3**: "v1.4.1 (Latest Stable Release)" -> "v1.4.1 (latest)". _R1 removed a date placeholder; R2 ships 'v1.4.1 (latest)' with the date logged as proof of work._
- **releases-AT4**: "Built and maintained by Benjamin Cook. Works on Chrome, Edge, Firefox, Brave, Opera, Windows, and Android. Safari is in App Store review." -> "Live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is still in App Store review.". _R1 approved: removed the byline duplicate and the browser/OS mix-up, kept Safari's review status._
- **releases-AT5**: "Fixed Aylo and MGP stiefmutter video ads so streams play cleanly with no ad overlays." -> "Fixed video ads on two adult video networks that got past the old rules.". _R1 removed an internal file path from reader copy; R2 is the clean bullet._
- **releases-AT6**: "Updated live OTA filter rules (delta v1.1.44640) plus 36,019 static MV3 rules and 160 cookie Reject All tools." -> "Pushed over-the-air rule update v1.1.44640. Built-in rules unchanged at 36,019.". _R1 approved: separated what changed (OTA v1.1.44640) from what did not (36,019 built-in rules)._
- **releases-AT7**: "Synced v1.4.1 across all browser store ZIPs, Windows setup EXE, and Android APK builds." -> "Every live store, the Windows installer and the Android app now run 1.4.1.". _R1 caught 'every store' wrongly including Safari; R2 says 'every live store'._
- **releases-AT8**: "Expanded to 36,019 static Manifest V3 rules and 100 live OTA rules. / Added 160 cookie banner Reject All handlers ... / Included Total Tab & RAM Tamer across 5 browser devices." -> "Built-in rules: 36,019 in 5 sets, plus up to 100 over-the-air rules. / Cookie pop-ups: clicks Reject All on 160 named consent tools and turns scrolling back on. / Tab & RAM Tamer puts tabs to sleep after 10 idle minutes.". _R1 removed a placeholder and an invented 'New' claim; R2 states only verified 1.4.0 facts._
- **releases-AT9**: "Launched free 7-day no-card Pro trial on fresh extension installs. / Published live 8/8 Adblock Test Lab and Chrome Task Manager benchmarks." -> "New installs get a 7-day Pro trial with no card.". _R1 split an editor instruction out of the bullet; R2 is copy only._
