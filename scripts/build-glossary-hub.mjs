#!/usr/bin/env node
/**
 * SWEEPR Deepblock — Privacy & Ad-Tech Glossary Hub (`/glossary` + 20 Entries `/glossary/*`)
 *
 * Holographic Pearl Light Shell + M1 Decision Compliant:
 *  - `/glossary` (`KEEP_REWRITE`, indexable): self-contained technical glossary covering shipped
 *    v1.4.0 MV3 DNR, TCF v2.2 CMP, URL parameter stripping, Header Bidding, Shadow DOM,
 *    Cryptojacking, Tab Discarding, and SSAI concepts — zero links to pruned/301 routes.
 *  - 2 `/glossary/{slug}` (`CONSOLIDATE_301`): `noindex, follow` + target canonical.
 *  - 18 `/glossary/{slug}` (`NOINDEX_PRUNE`): `noindex, nofollow` + self-canonical.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SITE_ORIGIN,
  PRODUCT_FACTS,
  escapeHtml,
  buildJsonLd,
  renderShellPage,
  renderBreadcrumbs,
  renderGlassCard,
  renderCtaBanner,
  renderRelatedGrid,
  getM1Decision
} from './lib/holographic-shell.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const GLOSSARY_DIR = path.join(ROOT_DIR, 'website', 'glossary');

fs.mkdirSync(GLOSSARY_DIR, { recursive: true });

const VERSION = PRODUCT_FACTS.version;
const STATIC_RULES = PRODUCT_FACTS.staticDnrRules;

const GLOSSARY_TERMS = [
  {
    slug: 'manifest-v3-declarative-net-request',
    includeInHub: true,
    term: 'Manifest V3 declarativeNetRequest (DNR)',
    shortTitle: 'What is Manifest V3 declarativeNetRequest? | SWEEPR Glossary',
    description: `Learn how Chrome and Edge Manifest V3 declarativeNetRequest (DNR) rules block ads and trackers at the browser network stack with zero browsing history access.`,
    category: 'Browser Architecture',
    ctaHref: '/benchmarks',
    ctaLabel: `Explore v${VERSION} MV3 Benchmarks`,
    definition: "declarativeNetRequest is the Chrome API that lets an extension hand the browser a list of block rules. The browser applies them itself, so the extension does not have to check each request.",
    mechanism: "Sweepr DeepBlock ships 36,019 of these rules in 5 rulesets, plus 100 rules I can update between releases. A script on each page handles what rules can't reach, like anti-adblock walls."
  },
  {
    slug: 'cname-cloaking-trackers',
    includeInHub: true,
    term: 'CNAME Cloaking Trackers',
    shortTitle: 'What is CNAME Cloaking in Ad Tracking? | SWEEPR Glossary',
    description: 'Understand how CNAME cloaking disguises third-party tracking servers as first-party subdomains via DNS records, and how MV3 DNR filter lists address known endpoints.',
    category: 'Network Tracking',
    ctaHref: '/tools/test-lab',
    ctaLabel: 'Run the Adblock Test',
    definition: "CNAME cloaking is when a site gives a tracker a web address on its own domain, like metrics.example.com. Your browser then treats the tracker as part of the site.",
    mechanism: "Chrome extensions can't look up where a web address really points. So Sweepr DeepBlock only blocks disguised trackers already listed in its rules. Firefox extensions can do this lookup; Sweepr DeepBlock does not."
  },
  {
    slug: 'canvas-fingerprinting',
    includeInHub: true,
    term: 'HTML5 Canvas Fingerprinting',
    shortTitle: 'What is HTML5 Canvas Fingerprinting? | SWEEPR Glossary',
    description: 'Discover how invisible HTML5 canvas scripts identify GPU and font rasterization characteristics without cookies, and how blocking third-party tracker scripts limits exposure.',
    category: 'Browser Fingerprinting',
    ctaHref: '/tools/test-lab',
    ctaLabel: 'Run the Adblock Test',
    definition: "Canvas fingerprinting makes your browser draw hidden text and shapes, then turns the picture into a code. That code can help a site recognise your device.",
    mechanism: "Your graphics card draws text a little differently from other machines, so the result can follow you, even in Incognito. Sweepr DeepBlock's 12,000 EasyPrivacy rules block known third-party tracking scripts, including some that run this check. It does not change what your canvas returns, so a site's own script can still read it."
  },
  {
    slug: 'dns-over-https-doh',
    includeInHub: false,
    term: 'DNS-over-HTTPS (DoH)',
    shortTitle: 'What is DNS-over-HTTPS (DoH) Encrypted DNS? | SWEEPR Glossary',
    description: 'Learn how DNS-over-HTTPS (DoH) encrypts domain lookups over port 443 inside your browser settings to reduce ISP plaintext DNS snooping.',
    category: 'Network Privacy',
    ctaHref: '/benchmarks',
    ctaLabel: 'Inspect Extension Architecture',
    definition: 'DNS-over-HTTPS (DoH, RFC 8484) is a transport protocol that encrypts Domain Name System (DNS) resolution queries inside standard HTTPS TLS traffic on port 443 rather than sending plaintext UDP packets on port 53.',
    mechanism: `Enabling Secure DNS in Chrome, Edge, or Firefox encrypts domain lookups at the browser resolver level. SWEEPR Deepblock v${VERSION} complements browser-level Secure DNS by blocking ad, tracker, and cryptominer requests in the declarativeNetRequest engine without operating a separate DNS proxy.`
  },
  {
    slug: 'tcf-v2-cookie-consent-cmp',
    includeInHub: true,
    term: 'TCF v2.2 Cookie Consent CMP',
    shortTitle: 'What is a TCF v2.2 Cookie Consent CMP? | SWEEPR Glossary',
    description: 'Learn how IAB TCF v2.2 Consent Management Platforms (OneTrust, Sourcepoint, Quantcast, Didomi) work and how SWEEPR Deepblock rejects non-essential cookies cleanly.',
    category: 'Cookie Privacy',
    ctaHref: '/guides/how-to-automatically-reject-cookie-banners-uk',
    ctaLabel: 'Cookie Auto-Reject Guide',
    definition: "A CMP is the cookie pop-up a site uses to ask if it may share your data with ad firms. TCF v2.2 is the ad industry's rulebook that many of these pop-ups follow.",
    mechanism: "Sweepr DeepBlock clicks the real Reject button on 160 named cookie pop-up tools, such as OneTrust, Quantcast and Didomi. Then it turns page scrolling back on. Just hiding the pop-up can leave the page stuck or the tracking on."
  },
  {
    slug: 'webrtc-ip-leak',
    includeInHub: false,
    term: 'WebRTC STUN/TURN IP Exposure',
    shortTitle: 'What is WebRTC IP Exposure in Browsers? | SWEEPR Glossary',
    description: 'Understand how WebRTC RTCPeerConnection ICE candidate discovery works in browsers and how blocking third-party tracker scripts reduces unwanted enumeration.',
    category: 'Network Privacy',
    ctaHref: '/tools/test-lab',
    ctaLabel: 'Run the Adblock Test',
    definition: 'WebRTC IP exposure occurs when a webpage invokes the browser RTCPeerConnection API to query STUN/TURN servers and discover local or public network candidates outside standard HTTP request paths.',
    mechanism: `Ad-tech and behavioral scripts sometimes probe WebRTC APIs to correlate devices across sessions. SWEEPR Deepblock v${VERSION} blocks known third-party tracking scripts at the declarativeNetRequest boundary before they load.`
  },
  {
    slug: 'malvertising-popunders',
    includeInHub: true,
    term: 'Malvertising & Popunder Redirects',
    shortTitle: 'What is Malvertising & Popunder Adware? | SWEEPR Glossary',
    description: 'Learn how malicious ad-exchange payloads and popunder scripts hijack browser tabs to push fake alerts and deceptive redirects, and how DNR rules block them.',
    category: 'Threat Protection',
    ctaHref: '/guides/how-to-stop-malvertising-popunders-and-redirects',
    ctaLabel: 'Stop Malvertising & Popunders',
    definition: "Malvertising is harmful code sent through normal ad networks. It can open hidden pop-under windows or send you to another site without asking.",
    mechanism: "Sweepr DeepBlock blocks known pop-under and bad-ad domains. It also closes new tabs that open to known ad addresses behind your back."
  },
  {
    slug: 'youtube-server-side-ad-injection',
    includeInHub: true,
    term: 'Server-Side Ad Injection (SSAI)',
    shortTitle: 'What is Server-Side Video Ad Injection? | SWEEPR Glossary',
    description: 'Learn how video streaming platforms splice ads into media manifests and how Manifest V3 rules plus lightweight player state handling clean up playback.',
    category: 'Video Ad Blocking',
    ctaHref: '/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026',
    ctaLabel: 'YouTube MV3 Ad-Block Guide',
    definition: "Server-side ad injection stitches the ad into the video stream itself. So blocking the ad server's address can't remove it.",
    mechanism: "When YouTube sends its ads as a separate list, Sweepr DeepBlock deletes that list before the player starts. When ads are stitched into the video itself, as on Twitch, it can't. The Twitch guide lists what works there."
  },
  {
    slug: 'acceptable-ads-program',
    includeInHub: true,
    term: 'Acceptable Ads Whitelist Program',
    shortTitle: 'What is the Acceptable Ads Whitelist Program? | SWEEPR Glossary',
    description: 'Why do some adblockers still show sponsored banners and search ads? Learn how the Acceptable Ads program works and why SWEEPR Deepblock refuses paid whitelists.',
    category: 'Industry Ethics',
    ctaHref: '/vs/adblock-plus',
    ctaLabel: 'Sweepr DeepBlock vs AdBlock Plus',
    definition: "Acceptable Ads is a scheme where big ad firms pay some ad blockers to let their ads through by default.",
    mechanism: "I take no money from ad networks. You pay for Sweepr DeepBlock, so no ad gets through because someone paid."
  },
  {
    slug: 'audio-context-fingerprinting',
    includeInHub: true,
    term: 'AudioContext Fingerprinting',
    shortTitle: 'What is Web Audio API Fingerprinting? | SWEEPR Glossary',
    description: 'Understand how trackers use OfflineAudioContext oscillator waveforms to fingerprint audio stacks without playing sound, and how script blocking mitigates it.',
    category: 'Browser Fingerprinting',
    ctaHref: '/vs/ublock-origin-lite',
    ctaLabel: 'Compare MV3 Content Blockers',
    definition: "AudioContext fingerprinting makes your browser process a silent sound, then turns the result into a code. Small maths differences mean the code can help tell your device apart.",
    mechanism: "Your device does the maths a little differently from other devices, so the result can help identify you. Sweepr DeepBlock's 12,000 EasyPrivacy rules block known third-party scripts that do this. It does not disguise the result."
  },
  {
    slug: 'webgl-hardware-fingerprinting',
    includeInHub: true,
    term: 'WebGL GPU Hardware Fingerprinting',
    shortTitle: 'What is WebGL GPU Hardware Fingerprinting? | SWEEPR Glossary',
    description: 'See how tracking scripts query WEBGL_debug_renderer_info to read GPU model strings, and how blocking third-party tracker scripts prevents unauthorized collection.',
    category: 'Browser Fingerprinting',
    ctaHref: '/benchmarks',
    ctaLabel: `Review v${VERSION} Benchmarks`,
    definition: "WebGL fingerprinting asks your browser for the make and model of your graphics card. Sites can use that to help tell your device apart.",
    mechanism: "Your graphics card reports its name, and with your screen size that can help pick out your browser. Sweepr DeepBlock's 12,000 EasyPrivacy rules block known third-party scripts that collect this. It does not hide what your graphics card reports."
  },
  {
    slug: 'url-tracking-parameters-utm-fbclid-gclid',
    includeInHub: true,
    term: 'URL Tracking Parameters (fbclid, gclid, msclkid)',
    shortTitle: 'What are fbclid, gclid & utm Tracking Links? | SWEEPR Glossary',
    description: 'Learn how click-ID query parameters (fbclid, gclid, msclkid, ttclid, utm_*) track you across websites and how MV3 queryTransform strips them automatically.',
    category: 'Network Tracking',
    ctaHref: '/guides/strip-utm-fbclid-gclid-tracking-links',
    ctaLabel: 'Strip URL Tracking Links Guide',
    definition: "Tracking parameters are tags added to the end of a link, like fbclid, gclid or utm_source. They tell ad firms which ad or post you clicked.",
    mechanism: "Sweepr DeepBlock removes 229 of these tags from web addresses before the request leaves your browser. The page still loads as normal."
  },
  {
    slug: 'browser-tab-discarding-hibernation',
    includeInHub: true,
    term: 'Browser Tab Discarding & RAM Hibernation',
    shortTitle: 'What is Browser Tab Discarding & Hibernation? | SWEEPR Glossary',
    description: 'Discover how background ad-auction timers bloat Chrome and Edge memory usage and how native chrome.tabs.discard hibernation reclaims idle tab memory.',
    category: 'Browser Performance',
    ctaHref: '/tools/browser-ram-calculator',
    ctaLabel: 'Open Browser RAM Calculator',
    definition: "Tab discarding unloads a tab you are not using to free up memory. The tab stays in your tab bar and reloads when you click it.",
    mechanism: "Total Tab & RAM Tamer puts a tab to sleep after 10 idle minutes. It skips the tab you are on, pinned tabs, tabs playing sound and sites you tell it to leave awake. Press Alt+Shift+Z (Control+Shift+Z on a Mac) to sleep idle tabs now."
  },
  {
    slug: 'first-party-tracker-proxies',
    includeInHub: true,
    term: 'First-Party Tracker Proxies',
    shortTitle: 'What are First-Party Server-Side Tracker Proxies? | SWEEPR Glossary',
    description: 'Learn how websites proxy analytics and ad pixels through first-party paths and how modern content blockers distinguish essential assets from tracking beacons.',
    category: 'Network Tracking',
    ctaHref: '/guides/how-to-stop-facebook-meta-pixel-tracking',
    ctaLabel: 'Block Meta Pixel & Trackers',
    definition: "A first-party tracker proxy sends tracking data through an address on the site's own domain. Blockers that only check the domain name then miss it.",
    mechanism: "Sweepr DeepBlock blocks known tracking paths on a site's own domain, as well as known tracker domains. It can only catch paths already listed in its rules."
  },
  {
    slug: 'shadow-dom-ad-injection',
    includeInHub: true,
    term: 'Shadow DOM Ad Injection',
    shortTitle: 'What is Shadow DOM Ad Injection? | SWEEPR Glossary',
    description: 'Understand how ad networks and CMPs encapsulate widgets inside Shadow DOM trees to evade standard CSS selectors, and how MV3 network + deep traversal handles them.',
    category: 'Browser Architecture',
    ctaHref: '/guides/how-to-automatically-reject-cookie-banners-uk',
    ctaLabel: 'Shadow-DOM CMP Rejection Guide',
    definition: "Shadow DOM lets a page put an ad or cookie pop-up inside a sealed box. Normal page styles can't reach inside to hide it.",
    mechanism: "Sweepr DeepBlock blocks the scripts that load many of these widgets before they appear. For Usercentrics and Didomi cookie pop-ups, it looks inside the sealed box to find the Reject button."
  },
  {
    slug: 'anti-adblock-bait-detection',
    includeInHub: true,
    term: 'Anti-Adblock Bait Detection Scripts',
    shortTitle: 'How Do Anti-Adblock Bait Scripts Work? | SWEEPR Glossary',
    description: 'Learn how Admiral, BlockAdBlock, and Funding Choices use invisible .adsbox bait elements and dummy script fetches to detect adblockers—and how surrogate shims help.',
    category: 'Anti-Adblock Stealth',
    ctaHref: '/tools/test-lab',
    ctaLabel: 'Run the Adblock Test',
    definition: "Bait scripts check whether you use an ad blocker. They add a fake ad or load a fake ad script, then check if it was hidden or blocked.",
    mechanism: "Sweepr DeepBlock swaps 4 common ad scripts for harmless stand-ins stored in the extension, so the page thinks its ads loaded. It also clears Admiral and Google Funding Choices walls."
  },
  {
    slug: 'ai-slop-search-spam',
    includeInHub: false,
    term: 'Programmatic Search Spam & Ad Farms',
    shortTitle: 'What is Programmatic Search Spam? | SWEEPR Glossary',
    description: 'Learn how low-quality scraper farms monetize search queries with dense programmatic ad networks, and how blocking ad-tech endpoints cleans up browsing.',
    category: 'Search Hygiene',
    ctaHref: '/guides/how-to-block-sponsored-ads-on-google-search-2026',
    ctaLabel: 'Block Sponsored Search Ads',
    definition: 'Programmatic search spam refers to automated content farms and scraper domains built to capture long-tail search queries and load heavy display and native ad networks.',
    mechanism: `SWEEPR Deepblock v${VERSION} blocks sponsored search ad slots and strips downstream ad-network requests, popunders, and ${PRODUCT_FACTS.trackerParamsStripped} URL tracking parameters across aggregator pages.`
  },
  {
    slug: 'fake-shopify-dropshipping-scam-indicators',
    includeInHub: false,
    term: 'Deceptive E-Commerce & Malvertising Traps',
    shortTitle: 'How Malvertising Feeds Deceptive Storefronts | SWEEPR Glossary',
    description: 'Understand how social ad click trackers and deceptive popunders route shoppers to low-trust clearance storefronts, and how to strip trackers and block ad networks.',
    category: 'Threat Protection',
    ctaHref: '/guides/how-to-stop-temu-shein-scam-popups-and-tracking',
    ctaLabel: 'Stop Shopping Ad Popups & Trackers',
    definition: 'Deceptive e-commerce campaigns frequently use aggressive social-media ad targeting, click-ID tracking links, and popunder redirects to funnel users to high-urgency clearance storefronts.',
    mechanism: `SWEEPR Deepblock v${VERSION} blocks known malvertising popunder networks and strips ${PRODUCT_FACTS.trackerParamsStripped} cross-site click-ID parameters (fbclid, gclid, ttclid, utm_*). Users should independently verify merchant registration and reviews before entering payment details.`
  },
  {
    slug: 'header-bidding-openrtb-latency',
    includeInHub: true,
    term: 'Header Bidding & OpenRTB Latency',
    shortTitle: 'What is Header Bidding (Prebid / OpenRTB) Latency? | SWEEPR Glossary',
    description: 'Understand how Prebid.js and OpenRTB real-time ad auctions fire dozens of simultaneous network requests on page load and how DNR blocking prevents them.',
    category: 'Browser Performance',
    ctaHref: '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs',
    ctaLabel: 'Reduce Browser RAM & Tab Lag',
    definition: "Header bidding is an ad auction that runs while a page loads. The page asks many ad firms at once to bid for your visit.",
    mechanism: "Each auction uses your processor and network while it runs. Sweepr DeepBlock blocks known auction servers, so those requests never start."
  },
  {
    slug: 'cryptojacking-webassembly-miners',
    includeInHub: true,
    term: 'Browser Cryptojacking & WebAssembly Miners',
    shortTitle: 'What is Browser Cryptojacking? | SWEEPR Glossary',
    description: 'Learn how unauthorized WebAssembly and WebWorker scripts hijack CPU cycles in background tabs, and how SWEEPR Deepblock blocks 18 miner rulesets.',
    category: 'Threat Protection',
    ctaHref: '/guides/how-to-block-tab-freeze-crypto-miner-scripts',
    ctaLabel: 'Block Crypto Miner Scripts Guide',
    definition: "Cryptojacking is when a web page uses your processor to mine cryptocurrency without asking. It keeps going for as long as the tab stays open.",
    mechanism: "Sweepr DeepBlock has 18 rules that block known mining scripts. Total Tab & RAM Tamer also puts idle tabs to sleep after 10 minutes, which stops any script running in them."
  }
];

function renderGlossaryStubPage(item) {
  const selfPath = `/glossary/${item.slug}`;
  const decision = getM1Decision(selfPath);
  const isConsolidate = decision?.action === 'CONSOLIDATE_301' && decision.redirectTarget;
  const robots = isConsolidate ? 'noindex, follow' : 'noindex, nofollow';
  const canonicalUrl = isConsolidate ? `${SITE_ORIGIN}${decision.redirectTarget}` : `${SITE_ORIGIN}${selfPath}`;

  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Privacy & Ad-Tech Glossary', item: '/glossary' },
    { name: item.term, item: selfPath }
  ];

  const jsonLd = buildJsonLd({
    canonicalUrl,
    breadcrumbs,
    includeSoftwareApp: true,
    extraGraph: [
      {
        '@type': 'DefinedTerm',
        name: item.term,
        description: item.definition,
        inDefinedTermSet: `${SITE_ORIGIN}/glossary`,
        url: canonicalUrl
      }
    ]
  });

  const contentHtml = `
    ${renderBreadcrumbs(breadcrumbs)}
    <header class="space-y-3">
      <span class="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">${escapeHtml(item.category)}</span>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">${escapeHtml(item.term)}</h1>
    </header>

    ${renderGlassCard({
      title: 'Technical Definition',
      badge: `v${VERSION}`,
      bodyHtml: `<div class="space-y-4 text-gray-700 leading-relaxed">
        <p class="text-base">${escapeHtml(item.definition)}</p>
        <div class="pt-3 border-t border-gray-200">
          <h3 class="text-sm font-extrabold uppercase tracking-wider text-emerald-800 mb-2">How ${PRODUCT_FACTS.name} v${VERSION} Addresses It</h3>
          <p class="text-sm sm:text-base text-gray-700">${escapeHtml(item.mechanism)}</p>
        </div>
      </div>`
    })}

    ${renderCtaBanner({
      badge: `${PRODUCT_FACTS.name} v${VERSION}`,
      heading: `Explore ${item.term} in Practice`,
      subtext: 'Inspect our complete self-contained Privacy & Ad-Tech Glossary or jump directly to the related interactive diagnostic or guide.',
      primaryLabel: item.ctaLabel,
      primaryHref: item.ctaHref,
      secondaryLabel: 'Browse Full Glossary',
      secondaryHref: '/glossary'
    })}

    ${renderRelatedGrid({
      heading: 'Core Guides & Tools',
      items: [
        { href: '/glossary', badge: 'Glossary Hub', label: 'Manifest V3 & Privacy Glossary' },
        { href: '/tools/test-lab', badge: 'Live Diagnostic', label: 'Browser Anti-Detection Test Lab' },
        { href: '/tools/browser-ram-calculator', badge: 'Calculator', label: 'Browser RAM & Tab Bloat Calculator' },
        { href: '/benchmarks', badge: 'Architecture', label: `SWEEPR Deepblock v${VERSION} Benchmarks` }
      ]
    })}
  `;

  return renderShellPage({
    title: item.shortTitle,
    description: item.description,
    canonicalUrl,
    currentPath: '/glossary',
    lang: 'en',
    htmlLang: 'en-GB',
    robots,
    ogType: 'article',
    maxWidth: 'max-w-4xl',
    jsonLd,
    contentHtml
  });
}

for (const item of GLOSSARY_TERMS) {
  fs.writeFileSync(path.join(GLOSSARY_DIR, `${item.slug}.html`), renderGlossaryStubPage(item), 'utf8');
}

// Build kept `/glossary` hub (`KEEP_REWRITE` — rich, self-contained, zero links to pruned/301 URLs)
const hubTerms = GLOSSARY_TERMS.filter((t) => t.includeInHub);
const hubCanonical = `${SITE_ORIGIN}/glossary`;
const hubBreadcrumbs = [
  { name: 'Home', item: '/' },
  { name: 'Manifest V3 & Privacy Glossary', item: '/glossary' }
];

const hubJsonLd = buildJsonLd({
  canonicalUrl: hubCanonical,
  breadcrumbs: hubBreadcrumbs,
  includeSoftwareApp: true,
  extraGraph: [
    {
      '@type': 'DefinedTermSet',
      name: `${PRODUCT_FACTS.name} Browser Privacy, Manifest V3 & Ad-Tech Glossary`,
      url: hubCanonical,
      description: `Engineering-grade definitions of ${hubTerms.length} core Manifest V3, DNR, GDPR CMP, URL parameter stripping, and browser memory concepts.`,
      hasDefinedTerm: hubTerms.map((t) => ({
        '@type': 'DefinedTerm',
        name: t.term,
        description: t.definition,
        url: `${hubCanonical}#${t.slug}`
      }))
    }
  ]
});

const hubContent = `
  ${renderBreadcrumbs(hubBreadcrumbs)}
  <header class="space-y-4">
    <h1 class="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">Browser Privacy, Manifest V3 &amp; Ad-Tech Glossary</h1>
    <p class="text-gray-600 max-w-3xl text-base leading-relaxed">
      16 terms from my guides, in plain English. Each one ends with what Sweepr DeepBlock v${escapeHtml(VERSION)} does about it, including where it falls short.
    </p>
  </header>

  <section class="glass-card bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">
    <h2 class="text-sm font-extrabold uppercase tracking-wider text-gray-900 mb-3">Quick Jump Index</h2>
    <div class="flex flex-wrap gap-2">
      ${hubTerms
        .map(
          (g) => `<a href="#${escapeHtml(g.slug)}" class="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-xs font-semibold text-gray-800 hover:text-emerald-800 no-underline transition-colors">${escapeHtml(g.term)}</a>`
        )
        .join('\n      ')}
    </div>
  </section>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
    ${hubTerms
      .map(
        (g) => `<article id="${escapeHtml(g.slug)}" class="glass-card bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-4 scroll-mt-24">
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">${escapeHtml(g.category)}</span>
        </div>
        <h2 class="text-xl font-extrabold text-gray-900 tracking-tight">${escapeHtml(g.term)}</h2>
        <p class="text-sm text-gray-700 leading-relaxed"><strong class="text-gray-900">Definition:</strong> ${escapeHtml(g.definition)}</p>
        <p class="text-sm text-gray-600 leading-relaxed"><strong class="text-gray-900">What Sweepr DeepBlock does (and doesn't):</strong> ${escapeHtml(g.mechanism)}</p>
      </div>
      <div class="pt-3 border-t border-gray-200">
        <a href="${escapeHtml(g.ctaHref)}" class="text-xs font-bold text-emerald-700 hover:underline no-underline">${escapeHtml(g.ctaLabel)} &rarr;</a>
      </div>
    </article>`
      )
      .join('\n    ')}
  </div>

  ${renderCtaBanner({
    badge: `Sweepr DeepBlock v${VERSION} · ${STATIC_RULES} rules`,
    heading: 'See what gets through your browser now',
    subtext: 'The Adblock Test checks your browser in a few seconds. If ads or trackers get through, try Sweepr DeepBlock free for 7 days, no card.',
    primaryLabel: 'Run the Adblock Test',
    primaryHref: '/tools/test-lab',
    secondaryLabel: 'Start 7-Day Free Trial',
    secondaryHref: '/download?install=1'
  })}

  ${renderRelatedGrid({
    heading: 'Next Steps & Diagnostics',
    items: [
      { href: '/tools/test-lab', badge: 'Live Diagnostic', label: 'Adblock Test' },
      { href: '/tools/browser-ram-calculator', badge: 'Calculator', label: 'Browser RAM & Tab Bloat Calculator' },
      { href: '/guides/strip-utm-fbclid-gclid-tracking-links', badge: 'Guide', label: 'Strip UTM, fbclid & gclid Trackers' },
      { href: '/guides/how-to-automatically-reject-cookie-banners-uk', badge: 'Guide', label: 'Auto-Reject Cookie Banners (UK & EU)' }
    ]
  })}
`;

const glossaryHubHtml = renderShellPage({
  title: 'Browser Privacy, Manifest V3 & Ad-Tech Glossary | SWEEPR',
  description: 'Technical glossary explaining Manifest V3 declarativeNetRequest, CNAME cloaking, canvas fingerprinting, TCF v2.2 CMPs, URL stripping, and tab hibernation.',
  canonicalUrl: hubCanonical,
  currentPath: '/glossary',
  lang: 'en',
  htmlLang: 'en-GB',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  ogType: 'website',
  maxWidth: 'max-w-6xl',
  jsonLd: hubJsonLd,
  contentHtml: hubContent
});

fs.writeFileSync(path.join(GLOSSARY_DIR, 'index.html'), glossaryHubHtml, 'utf8');

console.log(`Built /glossary hub (${hubTerms.length} curated definitions) + ${GLOSSARY_TERMS.length} glossary entry pages (Holographic Pearl).`);
