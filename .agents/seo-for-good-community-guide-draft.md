# "SEO for Good" Community Privacy Browser Setup Guide & Embargoed Journalist Dataset Brief (`P3-4`)

**Author:** Benjamin Cook (UK Sole Trader, `support@sweeprdeepblock.com`)  
**Status:** Ready for `P3-4` Digital PR & Community Outreach (Post-`P0-3` Gate)

---

## Part 1: Free School, Library & Non-Profit Privacy Browser Setup Guide ("SEO for Good")

### Why I Wrote This Guide
Public computers in schools, community libraries, and small charities face constant banner clutter, misleading download buttons, and heavy tracking scripts. I wrote this plain-English checklist so IT volunteers and teachers can make shared browsers faster and safer in 10 minutes at zero cost.

### 5-Step Baseline Checklist (100% Free Options Included)
1. **Pick a clean Manifest V3 or Firefox ESR baseline:** Use Chrome, Microsoft Edge, Brave, or Mozilla Firefox ESR with automatic security updates turned on.
2. **Block network ads and malvertising at the browser layer:** On Chrome or Edge, install a lightweight Manifest V3 blocker such as open-source **uBlock Origin Lite** (free forever) or **Sweepr DeepBlock** (7-day trial, optional Pro key). On Firefox ESR, classic open-source **uBlock Origin** remains free and fully supported.
3. **Turn on automatic cookie banner rejection:** Enable built-in cookie annoyance lists or automated Reject All tools so students and patrons do not click Accept All on every research site just to clear pop-ups.
4. **Strip tracking tags from shared links:** Remove `utm_*`, `fbclid`, and `gclid` tags before sharing homework or grant links across school portals.
5. **Verify protection in 5 seconds with no sign-up:** Open `https://sweeprdeepblock.com/tools/test-lab` on each test machine to confirm all 8 checks (network ads, bait elements, scroll-lock recovery, beacons, and URL parameter stripping) pass cleanly.

### Safe Sharing & Attribution Note
Schools, universities, libraries, and registered charities may republish or adapt this checklist freely with attribution to `https://sweeprdeepblock.com/tools/test-lab`. This site runs zero Meta, Reddit, or Bing ad pixels and collects zero browsing history.

---

## Part 2: Embargoed Journalist & Privacy Researcher Dataset Brief (`/tools/test-lab` + `/benchmarks`)

### Pitch Summary for Tech & Privacy Reporters
- **Dataset URLs:**
  - Interactive 8/8 Live Test Lab: `https://sweeprdeepblock.com/tools/test-lab`
  - Human & AI Benchmark Hub: `https://sweeprdeepblock.com/benchmarks`
  - Raw CSV Download: `https://sweeprdeepblock.com/api/benchmarks.csv`
  - Raw JSON Download: `https://sweeprdeepblock.com/api/benchmarks.json`
- **Reproducible Findings (v1.4.0):**
  1. **Manifest V3 Rule Budgeting:** `36,019` static `declarativeNetRequest` rules fit cleanly across `5` rulesets (`20,000` EasyList ads/trackers, `12,000` EasyPrivacy, `4,000` Regional DE/FR/ES, `18` cryptominers, `1` `queryTransform` rule stripping `229` query parameters) plus `100` live OTA delta rules.
  2. **Cookie Pop-Up Scroll-Lock Problem:** Simply hiding a GDPR consent overlay with CSS often leaves `overflow: hidden` on `<html>`/`<body>`. Clicking genuine Reject All across `160` CMP frameworks + restoring scroll fixes broken page interaction.
  3. **Memory Footprint vs Tab Bloat:** Extension process footprint sits at `41,924K` in Chrome Task Manager (`Shift+Esc`), while automatic `tabs.discard` hibernation after `10` minutes cuts idle tab memory overhead.
  4. **Zero-Ad-Pixel Standard:** Unlike commercial adblockers that run Meta, Reddit, or Bing retargeting pixels on their marketing/checkout pages, `sweeprdeepblock.com` runs zero third-party ad pixels.
