# SWEEPR Deepblock — Manifest V3 Ad Blocker, Cookie Auto-Reject & Tab RAM Tamer

**Official Website:** [https://sweeprdeepblock.com](https://sweeprdeepblock.com)  
**Browser Download & Setup:** [https://sweeprdeepblock.com/download](https://sweeprdeepblock.com/download)  
**Live Ad & Tracker Leak Test Lab:** [https://sweeprdeepblock.com/test-lab](https://sweeprdeepblock.com/test-lab)  
**Privacy Policy:** [https://sweeprdeepblock.com/privacy](https://sweeprdeepblock.com/privacy)

[![Version](https://img.shields.io/badge/version-v1.4.1-10b981?style=flat-square)](https://sweeprdeepblock.com/download)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3%20(36%2C019%20Static%20%2B%20100%20OTA%20Rules)-0f172a?style=flat-square)](https://sweeprdeepblock.com)
[![Local-First Privacy](https://img.shields.io/badge/Privacy-100%25%20Local%20On--Device-059669?style=flat-square)](https://sweeprdeepblock.com/privacy)

---

## Official Browser Extension Listings

- **Google Chrome Web Store:** [SWEEPR DeepBlock: Ad Blocker & Cookie Blocker](https://chromewebstore.google.com/detail/sweepr-deepblock-ad-cooki/bkdfhdgmglfancgpkcbdceinfdlccmpc) (`bkdfhdgmglfancgpkcbdceinfdlccmpc`)
- **Microsoft Edge Add-ons:** [SWEEPR DeepBlock for Edge](https://microsoftedge.microsoft.com/addons/detail/pbidlabhfmaoghmofkaegcgjgmaajhop) (`pbidlabhfmaoghmofkaegcgjgmaajhop`)
- **Mozilla Firefox & Firefox for Android (AMO):** [SWEEPR DeepBlock for Firefox](https://addons.mozilla.org/en-US/firefox/addon/sweepr-deepblock/) (`extension@sweeprdeepblock.com`)
- **Apple Safari (macOS 13+ & iOS 16+):** Native Web Extension wrapper (`safari/SWEEPR DeepBlock.xcodeproj`, bundle ID `com.sweeprdeepblock.safari`), distributed via [https://sweeprdeepblock.com/download](https://sweeprdeepblock.com/download)
- **Opera Add-ons:** [SWEEPR DeepBlock for Opera](https://addons.opera.com/en/extensions/details/sweepr-deepblock/)
- **Direct Packages & Release Assets:** See [GitHub Releases](https://github.com/BenCook1996/sweepr-deepblock/releases) or [https://sweeprdeepblock.com/download](https://sweeprdeepblock.com/download)

---

## Core Protection Architecture (v1.4.1)

1. **Manifest V3 `declarativeNetRequest` Engine (36,019 Static + 100 OTA Dynamic Rules):**
   - Ships with **36,019 static DNR rules** across all **5 enabled rulesets** (`20,000` in `ads_and_trackers`, `12,000` in `easyprivacy_trackers`, `4,000` in `regional_eu_filters`, `1` in `tracker_param_stripping` stripping **229** URL query parameters, and `18` in `cryptominers_and_heavy_scripts`) plus **100 over-the-air dynamic rules** (`dynamic_delta.json`).
   - Stops pre-roll/mid-roll video ads, display ad networks, cryptominers, popunder tabs, and URL click-tracking parameters (`utm_*`, `fbclid`, `gclid`, `msclkid`, and related query parameters) directly inside the browser engine.
2. **Automated Cookie Consent Pop-Up Auto-Rejector:**
   - Shadow-DOM aware responder targeting **160 named CMP frameworks** + **5 generic container matchers** (`[id*="cookie-banner" i]`, `[class*="cookie-consent" i]`, `[id*="cookie-consent" i]`, `[class*="cookie-banner" i]`, `[role="dialog"][aria-label*="cookie" i]`), **10 localized `aria-label` selectors**, and **9-locale** reject-button text matchers (`en`, `de`, `fr`, `es`, `it`, `nl`, `pl`, `pt_BR`, `ja`) with `overflow` scroll-lock restoration.
3. **DeepStealth Anti-Adblock Shield & Interactive Element Zapper:**
   - **DeepStealth (`deepstealth-main.js` + `deepblock-content.js`)**: Neutralizes anti-adblock bait probes and detection walls while spoofing bait element geometry cleanly.
   - **Element Zapper**: Right-click or popup-triggered interactive element hider that persists per-site CSS selectors locally in `chrome.storage.local`.
4. **Total Tab & RAM Tamer (`chrome.tabs.discard`):**
   - Automatically snoozes idle background tabs after 10 minutes (skipping active, pinned, audible, and user-pinned sites) and saves restorable local/browser-sync tab session snapshots; `chrome.tabs.discard` is automatically guarded where unsupported (e.g., Safari).
5. **No-Card 7-Day Full Pro Trial & Expiry Gating:**
   - Installs with **all 5 static DNR rulesets enabled** and starts an automatic **no-card 7-day full Pro trial** (`POST /api/trial/start`).
   - Upon trial expiry on day 7 (or license revocation), static/OTA DNR rulesets, DeepStealth, Cookie Auto-Reject, Element Zapper, and Tab & RAM Tamer gate into passive **Free Preview / Trial Expired** mode until activated with a verified Pro license (`SWEEPR-DB-XXXX-XXXX-XXXX`, QR pairing token, or Google profile auto-activation across up to **5 devices**).

---

## Local-First Privacy & Publisher Details

SWEEPR Deepblock executes URL filtering, cosmetic hiding, cookie-banner rejection, and tab hibernation **100% locally on your device**. The extension never uploads, logs, or sells your browsing history, search queries, or form inputs. Read the full policy at [https://sweeprdeepblock.com/privacy](https://sweeprdeepblock.com/privacy).

- **Publisher:** Benjamin Cook (UK sole trader, trading as SWEEPR Deepblock)
- **Support & Inquiries:** [https://sweeprdeepblock.com/support](https://sweeprdeepblock.com/support)
