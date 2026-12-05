# privacy (/privacy)

**File:** `website/privacy.html`  
**Grade:** F  
**Pillars:** A: D, B: C, C: C, D: D, E: F

**Rationale:** The policy makes specific claims that the code contradicts: 'Cookieless Site Analytics' while gtag.js is served through /metrics/js and the server reads the _ga cookie; 'None contain URLs, hostnames, IPs, or personal IDs' while every extension ping carries a persistent ext_db_ device ID and the server forwards the IP to the CRM; no mention that the visitor IP is passed to Google as _uip. A 'GDPR, UK DPA 2018 & CCPA Compliant' badge tops a page that has no lawful basis, no ICO complaint right and no international transfer section. For a privacy product this harms credibility.

**Summary:** Readable (FKGL 6.74) and unusually specific about events and permissions, but several statements are false against the code. It must be rewritten to match what actually leaves the browser before the extension's store listing is reviewed again.

## AI tells and copy rewrites (draft round)

### privacy-AT1: hero badge (Hype adjective)
- Location: `website/privacy.html:171`
- Before: "GDPR, UK DPA 2018 & CCPA Compliant"
- Draft: "Data controller: Benjamin Cook, UK sole trader"
- Status: draft (final pending Editorial Critic)

### privacy-AT2: summary card h2 (Hype adjective)
- Location: `website/privacy.html:181`
- Before: "100% Local On-Device Blocking Guarantee"
- Draft: "What stays in your browser"
- Status: draft (final pending Editorial Critic)

### privacy-AT3: summary card body (Hedged/neutral)
- Location: `website/privacy.html:183`
- Before: "The extension never uploads, reads, stores, or sells your web history, searches, forms, or passwords."
- Draft: "Blocking happens inside your browser. The extension does not send the pages you visit, your searches, what you type in forms, or your passwords to me or anyone else."
- Status: draft (final pending Editorial Critic)

### privacy-AT4: Cookieless Site Analytics bullet (Hedged/neutral)
- Location: `website/privacy.html:196`
- Before: "Cookieless Site Analytics: This site uses session-only IDs (sessionStorage) and zero ad cookies. It counts page visits and plan clicks."
- Draft: "Site analytics (Google Analytics 4): I count page visits and button clicks. Google Analytics sets first-party _ga cookies. My server sends your IP address to Google with each hit so it can guess your country. Google does not get your name or email."
- Status: draft (final pending Editorial Critic)

### privacy-AT5: 1A telemetry intro (Hedged/neutral)
- Location: `website/privacy.html:203`
- Before: "The extension sends 6 anonymous lifecycle pings to /api/telemetry to verify install health. None contain URLs, hostnames, IPs, or personal IDs:"
- Draft: "The extension sends 6 kinds of status ping to /api/telemetry. Each carries a random install ID (ext_db_ plus 16 characters), your browser, OS, language, and a country guess from your time zone. My server passes your IP address to my support system with the ping. No ping includes a page address or anything you typed."
- Status: draft (final pending Editorial Critic)

### privacy-AT6: extension_installed bullet (Hedged/neutral)
- Location: `website/privacy.html:205`
- Before: "extension_installed: sent once at install with browser family and version."
- Draft: "extension_installed: sent once at install and after each update, with the version and whether site access was granted."
- Status: draft (final pending Editorial Critic)

### privacy-AT7: heartbeat bullet (Hedged/neutral)
- Location: `website/privacy.html:210`
- Before: "heartbeat: weekly version check with zero user data."
- Draft: "heartbeat: sent once a week, with whether you are on Free or Pro and whether site access is granted."
- Status: draft (final pending Editorial Critic)

### privacy-AT8: identity permission bullet (Hedged/neutral)
- Location: `website/privacy.html:253`
- Before: "identity & identity.email: Unlocks paid Chrome customer keys automatically. Free users' emails are never saved."
- Draft: "identity and identity.email: When you install, the extension asks Chrome for a Google sign-in token and sends it to my licence server to check whether your Google email already has a paid plan."
- Status: draft (final pending Editorial Critic)

### privacy-AT9: AI disclosure: support tools (Hedged/neutral)
- Location: `website/privacy.html:229`
- Before: "Support Tools: I may use helper tools internally to sort bug notes faster."
- Draft: "I read every support message myself."
- Status: draft (final pending Editorial Critic)

### privacy-AT10: GA4 provider bullet (Hedged/neutral)
- Location: `website/privacy.html:238`
- Before: "First-party transport counts page visits. It sets no cross-site ad cookies."
- Draft: "Requests go to my own domain first (/metrics), then on to Google with your IP address. I do this so analytics still loads when a browser blocks Google domains."
- Status: draft (final pending Editorial Critic)

### privacy-AT11: zero pixels bullet (Hedged/neutral)
- Location: `website/privacy.html:240`
- Before: "First-party UX checks never share data with ad networks."
- Draft: "I group some visits into segments inside Google Analytics, such as 'viewed the order page but did not buy'. I do not link Google Analytics to Google Ads or any ad network."
- Status: draft (final pending Editorial Critic)

### privacy-AT12: Country.is & GeoJS bullet (Filler)
- Location: `website/privacy.html:242`
- Before: "Country.is & GeoJS: Check country currency (GBP, USD, EUR) without saving IP logs."
- Draft: "(delete, unless a live script calls these services)"
- Status: draft (final pending Editorial Critic)

### privacy-AT13: retention (Hedged/neutral)
- Location: `website/privacy.html:263`
- Before: "All license API traffic uses TLS 1.3 encryption and Ed25519 signed keys. I keep billing records only while your plan stays active or as UK tax law requires."
- Draft: "I keep billing records for at least 5 years after the 31 January tax-return deadline for that year, as HMRC requires. I delete support messages after a set period, stated here."
- Status: draft (final pending Editorial Critic)

## Proof of work to add

- Add a 'What leaves your browser' table at the top (columns: What, When, Sent to, Kept for) generated from ALLOWED_TELEMETRY_EVENTS (extension/background.js:585-592) and the payload at :679-690, with a real example JSON ping (device ID redacted).
- Link to the exact manifest.json v1.4.1 permissions list (extension/manifest.json:16-32) and a one-line reason for each, like 1Password's permissions page.
- Publish the GA4 data-retention setting and a screenshot of 'Google Ads links: none' from the GA4 admin, once true.

## Content / UX writing issues

- **Provide Helpful Microcopy at Friction Points** (Fail): No lawful basis, no geographic contact address, no right to complain to the ICO, no section on transfers to US processors (Google, Stripe, Railway, Cloudflare), no retention periods for support or analytics (privacy.html:262-275). Fix: Add sections: 'Why I am allowed to use your data' (contract for purchases, legitimate interest for security, consent for analytics), 'Where your data goes' (US processors under UK IDTA / adequacy), 'How long I keep it' (numbers), and 'Complain to the ICO' with ico.org.uk/make-a-complaint.
- **Front-Load Information** (Needs Work): The first block (privacy.html:180-185) is a marketing guarantee, not a summary of what is collected. Fix: Replace it with the 'What leaves your browser' table.
- **Use Plain, Everyday Language** (Needs Work): 'OTA', 'declarativeNetRequest', 'Ed25519', 'CMP', 'first-party transport' unexplained (privacy.html:238, 249-256, 263). Fix: Give each a plain gloss on first use, e.g. 'over-the-air (OTA) rule updates, downloaded every 12 hours'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Compliance badge and 'Zero ...' headings (privacy.html:171, 181, 198, 236, 240) read as sales copy on a legal page. Fix: Neutral headings: 'Analytics', 'Extension pings', 'Service providers'.

## UX law issues

- **Cognitive Bias** (Fail): Authority framing ('Compliant' badge, '100% Guarantee') sits above claims that server.js:8318 (_uip), :8376 (_ga cookie read) and background.js:540/686 (device_id) contradict. Fix: Remove the badge and guarantee wording; state facts only.
- **Mental Model** (Needs Work): Users of privacy tools expect a split between website, extension and purchases (Proton, 1Password pattern); section 1 mixes all three (privacy.html:189-199). Fix: Split into three h2 sections: 'On this website', 'In the extension', 'When you buy'.
- **Chunking** (Needs Work): Section 4 lists five unrelated providers in one list (privacy.html:237-243). Fix: Turn it into a table: Provider, What it gets, Why, Where.

## Responsive

- **desktop**: 14 lines exceed 90 characters (max 91ch) (evidence: render/privacy.json desktop longLinesOver90ch 14). Fix: Add 'max-w-[72ch]' to section p and li inside main (privacy.html:187 onwards).
- **mobile**: Sales sticky bar on the privacy page (evidence: privacy.html:311; render/privacy.json mobile aboveFoldCtas 'Install Now'). Fix: Remove the sticky bar on /privacy.

## Privacy and pricing

- Visitor IP is forwarded to Google Analytics as _uip and X-Forwarded-For, undisclosed (evidence: server.js:8316-8325 (/metrics/g/collect) and server.js:8379-8390 (/api/analytics/event sets _uip: clientIp)). Fix: Either stop setting _uip (Google then sees only your server's IP) or disclose it with AT4/AT10 copy. Prefer removal.
- 'Cookieless' claim is false: gtag.js is proxied from googletagmanager.com and sets _ga cookies; the server reads them (evidence: server.js:8277-8290 (/metrics/js fetches gtag/js); server.js:8376 gaCookieMatch on req.headers.cookie; privacy.html:196). Fix: Rewrite with AT4, and add a consent step (below).
- GA4 loads before any consent on every page, which UK PECR requires for analytics cookies, on a site that sells cookie-banner rejection (evidence: privacy.html:55-75; nav.js:50-60 comment 'works even in Brave ... strict tracker-blocking browsers'). Fix: Set gtag('consent','default',{analytics_storage:'denied'}) before config and offer a one-line, equal-weight Accept / Reject bar, or replace GA4 with cookieless server-side counts (no IP, no _ga).
- Extension telemetry claims 'no IPs or personal IDs' but sends a persistent device_id, locale and country_hint, and the server forwards the IP to the CRM (evidence: extension/background.js:533-543, 652-657, 679-690; server.js (/api/telemetry) extraHeaders x-sweepr-forwarded-ip). Fix: Use AT5 copy, or drop x-sweepr-forwarded-ip and rotate device_id monthly to match the current text.
- Install-time Google identity check sends an OAuth token to sweeprdeepblock.com and a railway.app fallback without a user click (evidence: extension/background.js:6-9, 2172 (interactive:false), 1360 (getProfileUserInfo), 1458-1470 (POST google_access_token)). Fix: Make the check run only after the user presses 'Verify with Chrome Google account', name Railway as a processor, and update the Chrome Web Store privacy-practices form (PII: email; Authentication info: token).
- Event named retargeting_audience_hit with segments like 'Order_Page_Abandoners' contradicts 'Zero Third-Party Advertising Pixels' framing (evidence: website/nav.js:483-499; privacy.html:240). Fix: Rename to audience_segment_hit (tribunal CRM-event-retargeting_audience_hit) and disclose segments with AT11; confirm no Google Ads link.
- Country.is and GeoJS are listed but no code calls them (evidence: grep 'country.is|geojs' across website/*.js, server.js, extension/*.js returns 0 hits; privacy.html:242). Fix: Delete the line, or name the file that calls them.

## SaaS lifecycle

- **Discovery**: Privacy-literate evaluators (the core audience) check this page before installing; mismatches found by any reviewer with DevTools end the evaluation (evidence: nav.js:51 comment; Network tab shows /metrics/g/collect). Fix: Fix the copy and code mismatches before any launch push.
- **Signup/Checkout**: Chrome Web Store reviewers compare this policy with the extension's data use; undisclosed device ID, IP forwarding and Google token use risk a takedown (evidence: extension/manifest.json:24-25 identity, identity.email). Fix: Align the policy and the CWS privacy-practices disclosures in the same release.

## Technical / SEO

- Meta description claims 'zero browsing logs uploaded, and full GDPR, UK DPA 2018, and CCPA compliance' (evidence: privacy.html meta description (registry SEO-privacy)). Fix: Change to 'What Sweepr DeepBlock and sweeprdeepblock.com collect, why, who gets it and how long I keep it. By Benjamin Cook, UK sole trader.' (tribunal).

## What to delete / cut

- Compliance badge (privacy.html:171): an unbacked legal claim.
- 'TLS 1.3 ... Ed25519' sentence (privacy.html:263): security marketing inside the retention section.
- Country.is & GeoJS bullet (privacy.html:242): no code uses them.
- 'Support Tools: I may use helper tools' (privacy.html:229): vague; replace with a definite statement or delete.

## Registry conflicts (to tribunal)

- `SEO-privacy`: Rewrite meta description to drop 'full GDPR ... CCPA compliance' and 'zero browsing logs uploaded'. Why: The claims are unbacked or contradicted by code
- `CRM-ga4-firstparty`: Add consent default 'denied' and stop forwarding _uip in the /metrics proxy. Why: PECR consent and honest disclosure; keeps the measurement ID and first-party path
- `CRM-analytics-endpoint`: Stop setting _uip and full dl URL query strings in /api/analytics/event. Why: Removes undisclosed IP sharing; event names stay
- `CRM-ext-telemetry`: Either disclose device_id/IP forwarding or drop x-sweepr-forwarded-ip. Why: Policy must match payload
- `CRM-event-retargeting_audience_hit`: Rename event to audience_segment_hit. Why: Name contradicts 'zero advertising' positioning

## Actions

- **P0** Rewrite the privacy policy to match the code [website/privacy.html] Pillar E, Provide Helpful Microcopy at Friction Points, effort Med, impact High. Apply AT1-AT13; add lawful basis, transfers, retention numbers, ICO complaint, controller address.
- **P0** Stop forwarding visitor IPs to Google [server.js] Pillar E, Cognitive Bias, effort Low, impact High. Remove qs.set('_uip',...) and X-Forwarded-For at server.js:8318-8324 and _uip at ~:8387.
- **P0** Gate GA4 behind consent on all pages [website/nav.js, website/*.html] Pillar E, Fogg Behavior Model, effort Med, impact High. Consent default denied; equal-weight Accept/Reject bar; persist choice in localStorage.
- **P1** Make Chrome identity verification user-initiated only [extension/background.js] Pillar E, Error Prevention, effort Low, impact High. Remove the interactive:false calls at background.js:2172 and :2240; keep the button flow.
- **P1** Rename retargeting_audience_hit (tribunal) [website/nav.js] Pillar E, Cognitive Bias, effort Low, impact Med. Rename event; map old name in GA4 for continuity.
- **P2** Add 'What leaves your browser' table [website/privacy.html] Pillar A, Chunking, effort Med, impact Med. Generate from ALLOWED_TELEMETRY_EVENTS; add example payload.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### privacy-AT1 (hero badge, `website/privacy.html:171`)
- **Before:** GDPR, UK DPA 2018 & CCPA Compliant
- **Final:** [DELETE] The badge's compliance claim is unbacked, and the hero line at privacy.html:177 already names Benjamin Cook, UK sole trader. Remove the badge and put nothing in its place.
- **Iteration note:** R1 caught a duplicate of the hero line; R2 approved removing the unbacked compliance badge.

### privacy-AT2 (summary card h2, `website/privacy.html:181`)
- **Before:** 100% Local On-Device Blocking Guarantee
- **Final:** What stays in your browser
- **Iteration note:** R1 approved: removed the unbacked guarantee from the heading.

### privacy-AT3 (summary card body, `website/privacy.html:183`)
- **Before:** The extension never uploads, reads, stores, or sells your web history, searches, forms, or passwords.
- **Final:** Blocking happens inside your browser. The extension never sends me the pages you visit, your searches, form text or passwords. One thing goes to Google, not me: from the trial onwards, and after you buy Pro, it copies your last 2 saved tab sessions (up to 15 titles and links each) to your Chrome Sync account. Turn this off in the popup under Sync Saved Tab Sessions.
- **Iteration note:** R1 caught a false 'sent to no one' claim (Chrome Sync); R2 caught 'trial-only' when sync stays on after purchase; R3 approved.

### privacy-AT4 (Cookieless Site Analytics bullet, `website/privacy.html:196`)
- **Before:** Cookieless Site Analytics: This site uses session-only IDs (sessionStorage) and zero ad cookies. It counts page visits and plan clicks.
- **Final:** Site analytics (Google Analytics 4): I count page visits and button clicks. Google Analytics sets first-party _ga cookies. My server sends your IP address to Google with each hit so it can guess your country. Google does not get your name or email.
- **Iteration note:** R1 approved: replaced the false 'Cookieless' claim with what GA4, _ga and the _uip IP forward actually do.

### privacy-AT5 (1A telemetry intro, `website/privacy.html:203`)
- **Before:** The extension sends 6 anonymous lifecycle pings to /api/telemetry to verify install health. None contain URLs, hostnames, IPs, or personal IDs:
- **Final:** The extension sends 6 kinds of status ping to /api/telemetry. Each carries a random install ID that stays the same until you uninstall, plus your browser, OS, language and a country guess from your time zone. My server passes your IP address to my customer records system with each ping. No ping includes a page address or anything you typed.
- **Iteration note:** R1 caught a hidden persistent ID and wrong IP recipient; R2 approved.

### privacy-AT6 (extension_installed bullet, `website/privacy.html:205`)
- **Before:** extension_installed: sent once at install with browser family and version.
- **Final:** extension_installed: sent once, with the version, whether it was a new install or an update, and whether site access was granted.
- **Iteration note:** R1 caught the false 'after each update' (once-only key); R2 approved.

### privacy-AT7 (heartbeat bullet, `website/privacy.html:210`)
- **Before:** heartbeat: weekly version check with zero user data.
- **Final:** heartbeat: sent once a week, with whether you are on Free or Pro and whether site access is granted.
- **Iteration note:** R1 approved: replaced the false 'zero user data' with the two fields the heartbeat actually sends.

### privacy-AT8 (identity permission bullet, `website/privacy.html:253`)
- **Before:** identity & identity.email: Unlocks paid Chrome customer keys automatically. Free users' emails are never saved.
- **Final:** identity and identity.email: When you install, and each time the browser starts without Pro, the extension asks Chrome for a Google sign-in token. It sends the token and your install ID to my licence server, which checks whether your Google email has a paid plan. This only happens if you are signed into Chrome.
- **Iteration note:** R1 added the browser-start check and install ID; R2 approved.

### privacy-AT9 (AI disclosure: support tools, `website/privacy.html:229`)
- **Before:** Support Tools: I may use helper tools internally to sort bug notes faster.
- **Final:** Support messages are stored in my customer records system, hosted on Railway. I answer every message myself.
- **Iteration note:** R1 blocked an unverified denial of support tooling; R2 approved a literally true storage and reply statement.

### privacy-AT10 (GA4 provider bullet, `website/privacy.html:238`)
- **Before:** First-party transport counts page visits. It sets no cross-site ad cookies.
- **Final:** Requests go to my own domain first (/metrics), then on to Google with your IP address. I do this so analytics still loads when a browser blocks Google domains.
- **Iteration note:** R1 approved: replaced 'First-party transport ... no cross-site ad cookies' with an honest account of the /metrics proxy and IP forward.

### privacy-AT11 (zero pixels bullet, `website/privacy.html:240`)
- **Before:** First-party UX checks never share data with ad networks.
- **Final:** I tag some visits by stage, such as reaching the order page without buying, to see where people stop. These tags are stored in Google Analytics with the rest of my site stats.
- **Iteration note:** R1 blocked an unverifiable 'no Ads link' claim; R2 approved a literally true description.

### privacy-AT12 (Country.is & GeoJS bullet, `website/privacy.html:242`)
- **Before:** Country.is & GeoJS: Check country currency (GBP, USD, EUR) without saving IP logs.
- **Final:** (delete)
- **Iteration note:** R1 approved deletion after confirming no caller exists; flagged the stale CSP entries.

### privacy-AT13 (retention, `website/privacy.html:263`)
- **Before:** All license API traffic uses TLS 1.3 encryption and Ed25519 signed keys. I keep billing records only while your plan stays active or as UK tax law requires.
- **Final:** I keep billing records for at least 5 years after the 31 January tax-return deadline for that year, as HMRC requires. Licence keys are signed with Ed25519, so the extension can check they came from me.
- **Iteration note:** R1 removed a placeholder; R2 approved with the Ed25519 fact restored.
