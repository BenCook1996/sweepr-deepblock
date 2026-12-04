import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  CANONICAL_ORIGIN,
  ROOT,
  WEBSITE_DIR,
  collectJsonLdFields,
  collectJsonLdTypes,
  extractAllMetaTags,
  extractJsonLdBlocks,
  extractVisibleText,
  findBrowserBinary,
  getFreePort,
  normalizeUrlPath,
  parseHtmlAttrs,
  removeDirSafe
} from '../../e2e-helpers.mjs';

import {
  assertCleanCdpAudit,
  auditImagesInPage,
  createSharedBrowserManager,
  decodeHtmlEntities,
  extractAnchors,
  extractHeaderFooterHtml,
  extractImgSources,
  extractMainHtml,
  fetchJson,
  fetchWithRetry,
  launchHeadlessBrowserWithRetry,
  listRepoFilesRecursive,
  normalizePathname,
  stripHtmlComments,
  stripNonRenderedHtml
} from '../../e2e-p0/p0-helpers.mjs';

import {
  SECRET_SCRUB_KEYS,
  buildScrubbedEnv,
  extractCanonical,
  extractJsonLd,
  extractLinks,
  followRedirects,
  httpRequest,
  startIsolatedServer,
  stopIsolatedServer
} from '../../e2e-seo/lib/harness.mjs';

export {
  CANONICAL_ORIGIN,
  ROOT,
  SECRET_SCRUB_KEYS,
  WEBSITE_DIR,
  assertCleanCdpAudit,
  auditImagesInPage,
  buildScrubbedEnv,
  collectJsonLdFields,
  collectJsonLdTypes,
  decodeHtmlEntities,
  extractAllMetaTags,
  extractAnchors,
  extractCanonical,
  extractHeaderFooterHtml,
  extractImgSources,
  extractJsonLd,
  extractJsonLdBlocks,
  extractLinks,
  extractMainHtml,
  extractVisibleText,
  fetchJson,
  fetchWithRetry,
  findBrowserBinary,
  followRedirects,
  getFreePort,
  httpRequest,
  launchHeadlessBrowserWithRetry,
  listRepoFilesRecursive,
  normalizePathname,
  normalizeUrlPath,
  parseHtmlAttrs,
  removeDirSafe,
  startIsolatedServer,
  stopIsolatedServer,
  stripHtmlComments,
  stripNonRenderedHtml
};

// ============================================================================
// Constants, Regexes & Canonical Facts
// ============================================================================

export const UNIFIED_SVO_120 =
  'Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs.';

export const INDEXNOW_KEY = '9a4e7b2c5d8f1a3e6b9c0d4f7a2e5b8c';

export const AD_PIXEL_LEAK_RE =
  /\b(?:fbq|rdt|uetq|oaiq)\b|\boai\b(?!-searchbot)|ads\.openai\.com|bzrcdn\.openai\.com|connect\.facebook\.net|bat\.bing\.com|bat\.bing\.net|redditstatic\.com|alb\.reddit\.com|utm_source=deepblock|sweepr-vpn/i;

export const PIXEL_NETWORK_DOMAIN_RE =
  /(?:^|\.|\/)(?:facebook\.com|connect\.facebook\.net|bat\.bing\.com|bat\.bing\.net|redditstatic\.com|alb\.reddit\.com|ads\.openai\.com|bzrcdn\.openai\.com|clarity\.ms)(?:[/:?#]|$)/i;

export const BANNED_AI_SLOP_RE =
  /\b(?:revolutionary|cutting-edge|seamless|robust|supercharge|game-changing|world-class|unparalleled)\b/i;

export const CORPORATE_VOICE_RE =
  /\b(?:our\s+engineers|our\s+engineering\s+team|our\s+support\s*(?:&|and)\s*billing\s+team|our\s+billing\s+support\s+team|SWEEPR\s+Technologies|SWEEPR\s+Release\s+Engineering)\b/i;

export const ADULT_SEED_DOMAINS = [
  'videosection.com',
  'nuvid.com',
  'drtuber.com',
  'txxx.me',
  'txxx.com',
  'pornoxo.com',
  'sxyprn.com',
  'eporner.com'
];

export const AI_TRAINING_BOTS = [
  'CCBot',
  'GPTBot',
  'ClaudeBot',
  'Anthropic-AI',
  'Google-Extended',
  'Applebot-Extended',
  'Cohere-AI',
  'Meta-ExternalAgent',
  'Meta-ExternalFetch',
  'DeepSeek-AI',
  'MistralAI',
  'Bytespider',
  'Amazonbot'
];

export const AI_SEARCH_BOTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Claude-SearchBot',
  'Claude-User',
  'Brave-Web-Crawler',
  'Kagi-Crawler'
];

export const DEFAULT_FOOTER_HUB_LINKS = [
  '/vs/total-adblock',
  '/vs/ublock-origin-lite',
  '/vs/adguard-extension',
  '/vs/adblock-plus',
  '/setup/thorium-chromium-browser',
  '/setup/google-chrome-manifest-v3',
  '/setup/mozilla-firefox-desktop-android',
  '/setup/brave-macos-apple-silicon',
  '/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026',
  '/guides/how-to-automatically-reject-cookie-banners-uk',
  '/tools/test-lab',
  '/tools/browser-ram-calculator',
  '/benchmarks',
  '/ai-info'
];

// ============================================================================
// Route Allowlists & Consolidation Maps (P0-3 & P1-5 & P1-6)
// ============================================================================

export const GONE_410_PATHS = new Set([
  '/llms.txt',
  '/llms-full.txt',
  '/sweepr-vpn-concepts',
  '/sweepr-vpn-mobile-redesign',
  '/extension-ux-prototype',
  '/store-creatives',
  '/welcome-concepts',
  '/mockups',
  '/popup-mockups',
  '/redesign-prototype',
  '/logos',
  '/icon-animations-mockup',
  '/memorisely-ui-audit',
  '/ergonomic-mockup-1',
  '/ergonomic-mockup-2',
  '/ergonomic-mockup-3',
  '/ergonomic-mockup-4',
  '/ergonomic-mockup-5'
]);

export const EXPLICIT_CONSOLIDATION_REDIRECTS = new Map([
  ['/test-lab', '/tools/test-lab'],
  ['/campaigns/renewal-shock-switcher', '/vs/total-adblock'],
  ['/de/usercentrics-cookie-banner-blockieren', '/de'],
  ['/fr/bloquer-bandeau-cookie-didomi', '/fr'],
  ['/glossary/anti-adblock-bait-detection', '/tools/test-lab'],
  ['/glossary/url-tracking-parameters-utm-fbclid-gclid', '/guides/strip-utm-fbclid-gclid-tracking-links'],
  ['/stories/switching-from-total-adblock-renewal-shock', '/vs/total-adblock'],
  ['/stories/youtube-mv3-zero-warning-playback', '/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock'],
  ['/tools/is-my-adblocker-working', '/tools/test-lab']
]);

export const PILLAR_CONSOLIDATION_TARGETS = new Map([
  ['/guides/how-to-auto-reject-axeptio-and-cookiebot-banners', '/guides/how-to-automatically-reject-cookie-banners-uk'],
  ['/guides/how-to-auto-reject-civic-uk-cookie-banners', '/guides/how-to-automatically-reject-cookie-banners-uk'],
  ['/guides/how-to-auto-reject-consentmanager-cookie-walls', '/guides/how-to-automatically-reject-cookie-banners-uk'],
  ['/guides/how-to-auto-reject-inmobi-and-ogury-mobile-banners', '/guides/how-to-automatically-reject-cookie-banners-uk'],
  ['/guides/how-to-auto-reject-usercentrics-cookie-banners', '/guides/how-to-automatically-reject-cookie-banners-uk'],
  ['/guides/how-to-auto-reject-webmd-healthline-cookie-walls', '/guides/how-to-automatically-reject-cookie-banners-uk'],
  ['/guides/how-to-block-ai-search-summaries-brave-google', '/guides/how-to-block-sponsored-ads-on-google-search-2026'],
  ['/guides/how-to-block-anime-streaming-popunders-2026', '/guides/how-to-stop-malvertising-popunders-and-redirects'],
  ['/guides/how-to-block-deceptive-click-allow-notification-traps', '/guides/how-to-stop-fake-robot-captcha-verification-popups'],
  ['/guides/how-to-block-fake-software-update-malvertising', '/guides/how-to-stop-malvertising-popunders-and-redirects'],
  ['/guides/how-to-block-sponsored-ai-citations-in-search-answers', '/guides/how-to-block-sponsored-ads-on-google-search-2026'],
  ['/guides/how-to-block-sponsored-ai-overviews-google', '/guides/how-to-block-sponsored-ads-on-google-search-2026'],
  ['/guides/how-to-block-sponsored-shopping-carousels-google', '/guides/how-to-block-sponsored-ads-on-google-search-2026'],
  ['/guides/how-to-fix-high-battery-drain-on-macbook-chrome-mv3', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/guides/how-to-fix-high-chrome-tab-sleeping-crashes', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/guides/how-to-fix-high-fan-noise-from-browser-ad-auctions', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/guides/how-to-fix-high-gpu-memory-drain-from-web-ads', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/guides/how-to-fix-high-ram-usage-on-arc-browser', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/guides/how-to-fix-high-ram-usage-on-brave-browser', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/guides/how-to-fix-high-ram-usage-on-edge-windows-11', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/guides/how-to-fix-high-ram-usage-on-firefox-esr', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/guides/how-to-fix-high-ram-usage-on-snapdragon-x-copilot-pcs', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/guides/how-to-fix-high-ram-usage-on-steam-deck-desktop', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/guides/how-to-fix-twitch-purple-screen-adblock-2026', '/guides/how-to-block-twitch-midroll-commercials-without-black-screen'],
  ['/guides/how-to-fix-video-stuttering-caused-by-anti-adblock-scripts', '/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock'],
  ['/guides/how-to-prevent-laptop-battery-drain-from-heavy-ad-trackers', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/guides/how-to-stop-browser-tab-crashing-oom-mac-windows', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/guides/how-to-stop-crypto-drainer-scam-ads-2026', '/guides/how-to-stop-malvertising-popunders-and-redirects'],
  ['/guides/how-to-stop-silent-web-push-notification-spam', '/guides/how-to-stop-fake-robot-captcha-verification-popups'],
  ['/guides/how-to-stop-streaming-site-click-jacking-redirects', '/guides/how-to-stop-malvertising-popunders-and-redirects'],
  ['/guides/how-to-test-if-manifest-v3-adblocker-is-working', '/tools/test-lab'],
  ['/setup/cachyos-arch-chromium', '/setup/chromium-linux-ubuntu'],
  ['/setup/chromeos-chromebook-mv3', '/setup/google-chrome-manifest-v3'],
  ['/setup/edge-macos-apple-silicon', '/setup/microsoft-edge-windows-11'],
  ['/setup/firefox-android-mobile', '/setup/mozilla-firefox-desktop-android'],
  ['/setup/raspberry-pi-chromium', '/setup/chromium-linux-ubuntu'],
  ['/solutions/chesscom-blitz-gaming-block-video-ads', '/solutions/online-chess-gaming-block-video-ads'],
  ['/solutions/coursera-edx-learning-reduce-browser-ram-usage', '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs'],
  ['/solutions/crypto-exchange-news-sites-auto-reject-cookie-popups', '/guides/how-to-automatically-reject-cookie-banners-uk'],
  ['/solutions/facebook-marketplace-shops-filter-ai-slop-and-scams', '/guides/how-to-stop-facebook-meta-pixel-tracking'],
  ['/solutions/flight-tracker-radars-auto-reject-cookie-popups', '/guides/how-to-automatically-reject-cookie-banners-uk'],
  ['/solutions/free-file-host-downloads-auto-reject-cookie-popups', '/guides/how-to-automatically-reject-cookie-banners-uk'],
  ['/solutions/google-search-results-filter-ai-slop-and-scams', '/guides/how-to-block-sponsored-ads-on-google-search-2026'],
  ['/solutions/medium-tech-blogs-auto-reject-cookie-popups', '/guides/how-to-automatically-reject-cookie-banners-uk'],
  ['/solutions/rapidgator-file-downloads-block-video-ads', '/guides/how-to-stop-malvertising-popunders-and-redirects'],
  ['/solutions/recipe-food-blogs-auto-reject-cookie-popups', '/guides/how-to-automatically-reject-cookie-banners-uk'],
  ['/solutions/reddit-promoted-posts-block-video-ads', '/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed'],
  ['/solutions/sports-live-score-sites-stop-malvertising-popunders', '/guides/how-to-stop-malvertising-popunders-and-redirects'],
  ['/solutions/temu-aliexpress-shopping-filter-ai-slop-and-scams', '/guides/how-to-stop-temu-shein-scam-popups-and-tracking'],
  ['/solutions/twitch-live-streams-block-video-ads', '/guides/how-to-block-twitch-midroll-commercials-without-black-screen'],
  ['/solutions/ultimate-guitar-tabs-block-video-ads', '/solutions/lyrics-and-chords-tabs-block-video-ads'],
  ['/solutions/weather-radar-portals-auto-reject-cookie-popups', '/guides/how-to-automatically-reject-cookie-banners-uk'],
  ['/solutions/youtube-chrome-mv3-block-video-ads', '/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock'],
  ['/vs/avast-secure-browser-guard', '/vs/adguard-extension'],
  ['/vs/total-adblock-cancel-subscription', '/vs/total-adblock'],
  // Added in P0-3 (3-URL cannibalization & Fandom/SoundCloud consolidation)
  ['/solutions/fandom-game-wikis-block-video-ads', '/solutions/fandom-game-wikis-reduce-browser-ram-usage'],
  ['/solutions/fandom-game-wikis-stop-malvertising-popunders', '/solutions/fandom-game-wikis-reduce-browser-ram-usage'],
  ['/solutions/soundcloud-audio-player-stop-malvertising-popunders', '/solutions/soundcloud-audio-player-block-video-ads']
]);

export const CONSOLIDATE_301_MAP = new Map([
  ...EXPLICIT_CONSOLIDATION_REDIRECTS,
  ...PILLAR_CONSOLIDATION_TARGETS
]);

export const KEPT_HTML_ROUTES = new Set([
  '/',
  '/ai-info',
  '/benchmarks',
  '/checkout',
  '/de',
  '/deals',
  '/download',
  '/es',
  '/fr',
  '/glossary',
  '/guides',
  '/guides/how-to-automatically-reject-cookie-banners-uk',
  '/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed',
  '/guides/how-to-block-sponsored-ads-on-google-search-2026',
  '/guides/how-to-block-sponsored-ads-on-yahoo-finance',
  '/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter',
  '/guides/how-to-block-tab-freeze-crypto-miner-scripts',
  '/guides/how-to-block-twitch-midroll-commercials-without-black-screen',
  '/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026',
  '/guides/how-to-bypass-anti-adblock-inspect-element-blockers',
  '/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock',
  '/guides/how-to-fix-high-ram-usage-on-vivaldi-browser',
  '/guides/how-to-reduce-browser-ram-speed-up-slow-tabs',
  '/guides/how-to-stop-facebook-meta-pixel-tracking',
  '/guides/how-to-stop-fake-robot-captcha-verification-popups',
  '/guides/how-to-stop-malvertising-popunders-and-redirects',
  '/guides/how-to-stop-temu-shein-scam-popups-and-tracking',
  '/guides/strip-utm-fbclid-gclid-tracking-links',
  '/ios-app',
  '/login',
  '/order',
  '/pricing',
  '/privacy',
  '/reddit',
  '/refund',
  '/releases',
  '/setup',
  '/setup/arc-browser-windows-mac',
  '/setup/brave-browser-deepstealth',
  '/setup/brave-macos-apple-silicon',
  '/setup/chromium-linux-ubuntu',
  '/setup/floorp-browser-firefox-fork',
  '/setup/google-chrome-manifest-v3',
  '/setup/kiwi-browser-android',
  '/setup/librewolf-hardened-firefox',
  '/setup/microsoft-edge-windows-11',
  '/setup/mozilla-firefox-desktop-android',
  '/setup/opera-gx-gaming-browser',
  '/setup/orion-browser-macos-ios',
  '/setup/thorium-chromium-browser',
  '/setup/ungoogled-chromium-mv3',
  '/setup/vivaldi-power-user-browser',
  '/setup/waterfox-privacy-browser',
  '/setup/zen-browser-privacy-tabs',
  '/solutions',
  '/solutions/1337x-torrent-indexer-block-video-ads',
  '/solutions/anilist-myanimelist-tracker-block-video-ads',
  '/solutions/anime-streaming-portals-stop-malvertising-popunders',
  '/solutions/automotive-car-classifieds-block-video-ads',
  '/solutions/bilibili-anime-video-block-video-ads',
  '/solutions/bing-copilot-search-reduce-browser-ram-usage',
  '/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders',
  '/solutions/crunchyroll-anime-streams-block-video-ads',
  '/solutions/curseforge-gaming-mods-stop-malvertising-popunders',
  '/solutions/dailymotion-vimeo-embeds-block-video-ads',
  '/solutions/dex-token-screeners-block-video-ads',
  '/solutions/espn-sports-streaming-block-video-ads',
  '/solutions/f1-motorsport-news-block-video-ads',
  '/solutions/fandom-game-wikis-reduce-browser-ram-usage',
  '/solutions/fextralife-game-wikis-stop-malvertising-popunders',
  '/solutions/geeksforgeeks-dev-portals-block-video-ads',
  '/solutions/github-copilot-dev-portals-block-video-ads',
  '/solutions/imdb-movie-database-block-video-ads',
  '/solutions/investing-tradingview-charts-filter-ai-slop-and-scams',
  '/solutions/linkedin-feed-ads-block-video-ads',
  '/solutions/lyrics-and-chords-tabs-block-video-ads',
  '/solutions/manga-comic-readers-block-video-ads',
  '/solutions/mangadex-web-reader-block-video-ads',
  '/solutions/nexus-mods-community-stop-malvertising-popunders',
  '/solutions/online-chess-gaming-block-video-ads',
  '/solutions/quora-digest-answers-stop-malvertising-popunders',
  '/solutions/roblox-web-community-filter-ai-slop-and-scams',
  '/solutions/rumble-video-streams-block-video-ads',
  '/solutions/smart-tv-web-browsers-block-video-ads',
  '/solutions/soundcloud-audio-player-block-video-ads',
  '/solutions/student-study-hubs-block-video-ads',
  '/solutions/substack-newsletter-blogs-auto-reject-cookie-popups',
  '/solutions/tech-gadget-review-blogs-auto-reject-cookie-popups',
  '/solutions/threads-web-feed-stop-malvertising-popunders',
  '/solutions/tiktok-web-reels-reduce-browser-ram-usage',
  '/solutions/tradingview-charts-web-reduce-browser-ram-usage',
  '/solutions/tumblr-blog-feeds-block-video-ads',
  '/solutions/uk-news-websites-auto-reject-cookie-popups',
  '/solutions/webtoon-manhwa-readers-block-video-ads',
  '/solutions/x-twitter-feed-ads-block-video-ads',
  '/support',
  '/terms',
  '/tools',
  '/tools/browser-ram-calculator',
  '/tools/test-lab',
  '/uninstall',
  '/vs',
  '/vs/adblock-plus',
  '/vs/adguard-extension',
  '/vs/brave-shields',
  '/vs/ghostery-privacy-ad-blocker',
  '/vs/pie-adblock',
  '/vs/total-adblock',
  '/vs/ublock-origin-lite',
  '/vs/windscribe-robert-adblock',
  '/welcome'
]);

export const PROTECTED_WINNERS = [
  {
    route: '/solutions/1337x-torrent-indexer-block-video-ads',
    file: 'website/solutions/1337x-torrent-indexer-block-video-ads.html',
    expectedTitle: '1337x Ads Blocker (2026): Stop 1337x Popunders & Fake Downloads',
    mustBeInSitemap: true
  },
  {
    route: '/setup/thorium-chromium-browser',
    file: 'website/setup/thorium-chromium-browser.html',
    mustBeInSitemap: true
  },
  {
    route: '/setup/brave-macos-apple-silicon',
    file: 'website/setup/brave-macos-apple-silicon.html',
    mustBeInSitemap: true
  },
  {
    route: '/solutions/fandom-game-wikis-reduce-browser-ram-usage',
    file: 'website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html',
    mustBeInSitemap: true
  },
  {
    route: '/solutions/geeksforgeeks-dev-portals-block-video-ads',
    file: 'website/solutions/geeksforgeeks-dev-portals-block-video-ads.html',
    mustBeInSitemap: true
  },
  {
    route: '/solutions/investing-tradingview-charts-filter-ai-slop-and-scams',
    file: 'website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html',
    mustBeInSitemap: false
  }
];

export const NOINDEX_PRUNE_PATHS_SAMPLE = [
  '/campaigns/uk-ad-load-index',
  '/glossary/acceptable-ads-program',
  '/setup/ladybird-browser-privacy',
  '/setup/mullvad-browser-privacy',
  '/setup/safari-macos-ios-ipad',
  '/site',
  '/site/forbes-com',
  '/site/allrecipes-com',
  '/solutions/etsy-marketplace-shops-filter-ai-slop-and-scams',
  '/solutions/spotify-web-player-block-video-ads',
  '/stories',
  '/stories/40-tab-research-workflow-ram-tamer',
  '/tools/dns-leak-test',
  '/tools/browser-fingerprint-test',
  '/tools/is-this-shop-a-scam',
  '/vs/1blocker-safari',
  '/vs/nordvpn-threat-protection'
];

export function isExpectedGone410(routePath) {
  const p = String(routePath || '')
    .toLowerCase()
    .replace(/\.html$/i, '')
    .replace(/\/+$/, '') || '/';
  if (GONE_410_PATHS.has(p)) return true;
  if (p === '/site' || p.startsWith('/site/')) return true;
  if (p === '/stories' || p.startsWith('/stories/')) return !EXPLICIT_CONSOLIDATION_REDIRECTS.has(p);
  if (p === '/campaigns' || p.startsWith('/campaigns/')) return !EXPLICIT_CONSOLIDATION_REDIRECTS.has(p);
  if (p.startsWith('/glossary/')) return !EXPLICIT_CONSOLIDATION_REDIRECTS.has(p);
  if (/^\/(solutions|guides|setup|vs|tools|de|fr|es)\/[a-z0-9-]+$/i.test(p)) {
    if (KEPT_HTML_ROUTES.has(p) || EXPLICIT_CONSOLIDATION_REDIRECTS.has(p) || PILLAR_CONSOLIDATION_TARGETS.has(p)) {
      return false;
    }
    return true;
  }
  return false;
}

// ============================================================================
// Mode Filtering & Environment Resolvers
// ============================================================================

export function parseActiveModes() {
  const raw = String(process.env.E2E_SEO_MASTER_MODES || 'all')
    .trim()
    .toLowerCase();
  const parts = raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length === 0 || parts.includes('all')) {
    return new Set(['all', 'disk', 'http', 'cdp', '4173']);
  }
  return new Set(parts);
}

export function shouldRunMode(requiredModes) {
  const active = parseActiveModes();
  if (active.has('all')) return true;
  const list = Array.isArray(requiredModes) ? requiredModes : [requiredModes];
  return list.some((m) => active.has(m));
}

export function modeSkipReason(requiredModes) {
  return shouldRunMode(requiredModes) ? false : `Skipped by --mode=${process.env.E2E_SEO_MASTER_MODES}`;
}

export function isPruneGateCleared() {
  return process.env.PRUNE_GATE_CLEARED === '1' || process.env.PRUNE_GATE_CLEARED === 'true';
}

export function isLiveProdCheck() {
  return process.env.LIVE_PROD_CHECK === '1' || process.env.LIVE_PROD_CHECK === 'true';
}

export function resolveMasterAuditDashboardUrl() {
  return (process.env.AUDIT_DASHBOARD_URL || 'http://localhost:4173/sweeprdeepblock-master-seo-audit.html').trim();
}

export async function fetchAuditDashboardHtml(url = resolveMasterAuditDashboardUrl()) {
  const res = await fetchWithRetry(url, { signal: AbortSignal.timeout(8000) }, 2);
  const body = await res.text();
  return {
    url,
    status: res.status,
    contentType: res.headers.get('content-type') || '',
    cacheControl: res.headers.get('cache-control') || '',
    body
  };
}

export async function resolveHttpTarget(opts = {}) {
  const envBase = (process.env.E2E_BASE_URL || '').trim();
  if (envBase) {
    const cleanBase = envBase.replace(/\/+$/, '');
    const parsed = new URL(cleanBase);
    const isLoopback = ['127.0.0.1', 'localhost', '[::1]'].includes(parsed.hostname.toLowerCase());
    return {
      baseUrl: cleanBase,
      origin: parsed.origin,
      isExternal: !isLoopback,
      isProductionHost: /^(?:www\.)?sweeprdeepblock\.com$/i.test(parsed.hostname),
      tempDataDir: null,
      stop: async () => {}
    };
  }

  const fixedPort = Number(process.env.E2E_LOCAL_PORT || opts.port || 0) || undefined;
  const srv = await startIsolatedServer({ port: fixedPort, timeoutMs: opts.timeoutMs || 45000 });
  return {
    baseUrl: srv.baseUrl,
    origin: srv.baseUrl,
    isExternal: false,
    isProductionHost: false,
    tempDataDir: srv.tempDataDir,
    getLogs: srv.getLogs,
    stop: async () => {
      await stopIsolatedServer(srv);
    }
  };
}

// ============================================================================
// Master Headless Browser Manager (360x800 & 1440x900 + Tab Recycling + LongTask/Network)
// ============================================================================

const TRANSPARENT_PNG_1X1_B64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const NOOP_JS_B64 = Buffer.from('/* e2e external noop */\n', 'utf8').toString('base64');

const LONGTASK_OBSERVER_INIT_SCRIPT = `(() => {
  if (window.__sweeprLongTaskObsInstalled) return;
  window.__sweeprLongTaskObsInstalled = true;
  window.__sweeprLongTasks = [];
  try {
    if (typeof PerformanceObserver === 'function') {
      const obs = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          window.__sweeprLongTasks.push({
            name: entry.name || 'self',
            startTime: entry.startTime || 0,
            duration: entry.duration || 0
          });
        }
      });
      window.__sweeprLongTaskObs = obs;
      try {
        obs.observe({ type: 'longtask', buffered: true });
      } catch {
        obs.observe({ entryTypes: ['longtask'] });
      }
    }
  } catch {}
})();`;

export async function collectLongTasks(page) {
  const data = await page.evaluate(`(async () => {
    try {
      if (window.__sweeprLongTaskObs && typeof window.__sweeprLongTaskObs.takeRecords === 'function') {
        for (const entry of window.__sweeprLongTaskObs.takeRecords()) {
          window.__sweeprLongTasks.push({
            name: entry.name || 'self',
            startTime: entry.startTime || 0,
            duration: entry.duration || 0
          });
        }
      }
    } catch {}
    const pre = Array.isArray(window.__sweeprLongTasks) ? window.__sweeprLongTasks.slice() : [];
    const buf = [];
    try {
      if (typeof PerformanceObserver === 'function') {
        const obs = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            buf.push({
              name: entry.name || 'self',
              startTime: entry.startTime || 0,
              duration: entry.duration || 0
            });
          }
        });
        obs.observe({ type: 'longtask', buffered: true });
        await new Promise((r) => setTimeout(r, 50));
        for (const entry of obs.takeRecords()) {
          buf.push({
            name: entry.name || 'self',
            startTime: entry.startTime || 0,
            duration: entry.duration || 0
          });
        }
        obs.disconnect();
      }
    } catch {}
    const seen = new Set();
    const entries = [];
    for (const e of [...pre, ...buf]) {
      const key = Math.round((e.startTime || 0) * 100) + ':' + Math.round((e.duration || 0) * 100);
      if (seen.has(key)) continue;
      seen.add(key);
      entries.push(e);
    }
    const totalLongTaskMs = Number(entries.reduce((s, e) => s + (e.duration || 0), 0).toFixed(2));
    const maxLongTaskMs = Number(entries.reduce((m, e) => Math.max(m, e.duration || 0), 0).toFixed(2));
    return {
      observerInstalled: Boolean(window.__sweeprLongTaskObsInstalled),
      entries,
      count: entries.length,
      totalLongTaskMs,
      maxLongTaskMs
    };
  })()`);
  return data || { observerInstalled: false, entries: [], count: 0, totalLongTaskMs: 0, maxLongTaskMs: 0 };
}

export function extractLongTasksFromTraceEvents(traceEvents) {
  const events = Array.isArray(traceEvents) ? traceEvents : [];
  const rendererThreads = new Set();
  for (const e of events) {
    if (e && e.ph === 'M' && e.name === 'thread_name' && e.args?.name === 'CrRendererMain') {
      rendererThreads.add(`${e.pid}:${e.tid}`);
    }
  }
  const onRendererMain = (e) =>
    rendererThreads.size === 0 || rendererThreads.has(`${e.pid}:${e.tid}`);

  const longX = events.filter(
    (e) => e && e.ph === 'X' && Number(e.dur || 0) >= 50000 && onRendererMain(e)
  );

  // Prefer top-level RunTask / ThreadControllerImpl::RunTask slices when present
  const runTasks = longX.filter(
    (e) => e.name === 'RunTask' || e.name === 'ThreadControllerImpl::RunTask'
  );
  const candidates = (runTasks.length > 0 ? runTasks : longX).slice();

  // Keep only top-level (non-nested) slices per (pid, tid) so nested EvaluateScript inside
  // ParseHTML or RunTask is never double-counted.
  const byThread = new Map();
  for (const e of candidates) {
    const key = `${e.pid ?? 0}:${e.tid ?? 0}`;
    if (!byThread.has(key)) byThread.set(key, []);
    byThread.get(key).push(e);
  }

  const topLevel = [];
  for (const list of byThread.values()) {
    list.sort((a, b) => (a.ts || 0) - (b.ts || 0) || (b.dur || 0) - (a.dur || 0));
    let prevEnd = -1;
    for (const e of list) {
      const start = Number(e.ts || 0);
      const dur = Number(e.dur || 0);
      const end = start + dur;
      if (end <= prevEnd) continue;
      const effectiveStart = Math.max(start, prevEnd);
      const effectiveDur = end - effectiveStart;
      prevEnd = end;
      if (effectiveDur >= 50000) {
        topLevel.push({
          name: e.name || 'RunTask',
          startTimeMs: Number((effectiveStart / 1000).toFixed(2)),
          duration: Number((effectiveDur / 1000).toFixed(2))
        });
      }
    }
  }

  const totalLongTaskMs = Number(topLevel.reduce((s, x) => s + x.duration, 0).toFixed(2));
  const maxLongTaskMs = Number(topLevel.reduce((m, x) => Math.max(m, x.duration), 0).toFixed(2));
  return {
    entries: topLevel,
    count: topLevel.length,
    totalLongTaskMs,
    maxLongTaskMs
  };
}

async function attachMasterCdpSession(wsUrl, targetId, targetOrigin = '') {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    let settled = false;
    const finish = (fn, val) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn(val);
    };
    const timer = setTimeout(() => finish(reject, new Error('Scoped CDP WebSocket open timeout')), 10000);
    ws.addEventListener('open', () => finish(resolve));
    ws.addEventListener('error', (err) => finish(reject, new Error(`Scoped CDP WebSocket error: ${err?.message || err?.type}`)));
  });

  let nextId = 1;
  const pending = new Map();
  let closed = false;
  let networkRequests = [];
  let traceEvents = [];
  let tracingActive = false;
  let tracingCompleteResolve = null;
  let tracingCompletePromise = null;

  const send = (method, params = {}, sessionId = undefined, timeoutMs = 10000) => {
    if (closed || ws.readyState !== WebSocket.OPEN) {
      return Promise.reject(new Error(`Scoped CDP closed before ${method}`));
    }
    return new Promise((resolve, reject) => {
      const id = nextId++;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`Scoped CDP timeout (${timeoutMs}ms): ${method}`));
      }, timeoutMs);
      pending.set(id, { resolve, reject, timer });
      const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
      ws.send(JSON.stringify(payload));
    });
  };

  let auxSessionId = null;
  ws.addEventListener('message', (ev) => {
    let msg;
    try {
      msg = JSON.parse(typeof ev.data === 'string' ? ev.data : ev.data.toString());
    } catch {
      return;
    }
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject, timer } = pending.get(msg.id);
      clearTimeout(timer);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(`Scoped CDP error ${msg.error.code}: ${msg.error.message}`));
      else resolve(msg.result);
    } else if (msg.method === 'Tracing.dataCollected') {
      if (Array.isArray(msg.params?.value)) {
        traceEvents.push(...msg.params.value);
      }
    } else if (msg.method === 'Tracing.tracingComplete') {
      if (tracingCompleteResolve) {
        const resolve = tracingCompleteResolve;
        tracingCompleteResolve = null;
        resolve();
      }
    } else if (msg.method === 'Network.requestWillBeSent' && msg.sessionId === auxSessionId) {
      const reqUrl = msg.params?.request?.url || '';
      if (reqUrl) networkRequests.push(reqUrl);
    } else if (msg.method === 'Fetch.requestPaused' && msg.sessionId === auxSessionId) {
      const pr = msg.params || {};
      const reqUrl = pr.request?.url || '';
      const rt = pr.resourceType || '';
      let allowThrough = false;
      try {
        const u = new URL(reqUrl);
        allowThrough =
          u.hostname === '127.0.0.1' ||
          u.hostname === 'localhost' ||
          u.hostname === '[::1]' ||
          (targetOrigin && u.origin === targetOrigin);
      } catch {
        allowThrough = false;
      }

      if (allowThrough) {
        send('Fetch.continueRequest', { requestId: pr.requestId }, auxSessionId).catch(() => {});
        return;
      }

      const isImage =
        rt === 'Image' ||
        /\.(?:png|jpe?g|webp|gif|svg|ico)(?:$|\?)/i.test(reqUrl) ||
        /postyourstartup\.com\/api\/badge/i.test(reqUrl);
      const isCss = rt === 'Stylesheet' || /fonts\.googleapis\.com/i.test(reqUrl);
      const isFont = rt === 'Font' || /fonts\.gstatic\.com/i.test(reqUrl);

      send(
        'Fetch.fulfillRequest',
        {
          requestId: pr.requestId,
          responseCode: 200,
          responseHeaders: [
            {
              name: 'Content-Type',
              value: isImage
                ? 'image/png'
                : isCss
                ? 'text/css; charset=utf-8'
                : isFont
                ? 'font/woff2'
                : 'application/javascript; charset=utf-8'
            }
          ],
          body: isImage ? TRANSPARENT_PNG_1X1_B64 : isCss || isFont ? '' : NOOP_JS_B64
        },
        auxSessionId
      ).catch(() => {});
    }
  });

  ws.addEventListener('close', () => {
    closed = true;
    tracingActive = false;
    if (tracingCompleteResolve) {
      const resolve = tracingCompleteResolve;
      tracingCompleteResolve = null;
      resolve();
    }
    for (const { reject, timer } of pending.values()) {
      clearTimeout(timer);
      reject(new Error('Scoped CDP closed'));
    }
    pending.clear();
  });

  try {
    const attached = await send('Target.attachToTarget', { targetId, flatten: true });
    auxSessionId = attached.sessionId;
    await send('Page.enable', {}, auxSessionId);
    await send(
      'Page.addScriptToEvaluateOnNewDocument',
      { source: LONGTASK_OBSERVER_INIT_SCRIPT },
      auxSessionId
    );
    await send('Network.enable', {}, auxSessionId);
    await send(
      'Fetch.enable',
      { patterns: [{ urlPattern: 'https://*', requestStage: 'Request' }] },
      auxSessionId
    );
  } catch (err) {
    closed = true;
    try { ws.close(); } catch {}
    throw err;
  }

  const endTracing = async () => {
    if (!tracingActive) {
      return { tracingCaptured: false, entries: [], count: 0, totalLongTaskMs: 0, maxLongTaskMs: 0 };
    }
    tracingActive = false;
    const waitComplete = tracingCompletePromise || Promise.resolve();
    try {
      if (!closed && ws.readyState === WebSocket.OPEN) {
        await send('Tracing.end', {}, undefined, 10000).catch(() => {});
        await Promise.race([waitComplete, new Promise((r) => setTimeout(r, 10000))]);
      }
    } finally {
      tracingCompleteResolve = null;
      tracingCompletePromise = null;
    }
    const parsed = extractLongTasksFromTraceEvents(traceEvents);
    return {
      tracingCaptured: traceEvents.length > 0,
      ...parsed
    };
  };

  const startTracing = async () => {
    if (closed || ws.readyState !== WebSocket.OPEN) {
      throw new Error('Scoped CDP closed before Tracing.start');
    }
    traceEvents = [];
    tracingCompletePromise = new Promise((resolve) => {
      tracingCompleteResolve = resolve;
    });
    try {
      await send('Tracing.start', { categories: 'devtools.timeline' }, undefined, 10000);
    } catch (err) {
      if (/already started/i.test(String(err?.message || err))) {
        await send('Tracing.end', {}, undefined, 5000).catch(() => {});
        await Promise.race([tracingCompletePromise, new Promise((r) => setTimeout(r, 2000))]);
        traceEvents = [];
        tracingCompletePromise = new Promise((resolve) => {
          tracingCompleteResolve = resolve;
        });
        await send('Tracing.start', { categories: 'devtools.timeline' }, undefined, 10000);
      } else {
        tracingCompleteResolve = null;
        tracingCompletePromise = null;
        throw err;
      }
    }
    tracingActive = true;
    return true;
  };

  return {
    clearNetworkRequests() {
      networkRequests = [];
    },
    getNetworkRequests() {
      return [...networkRequests];
    },
    startTracing,
    endTracing,
    async close() {
      if (tracingActive) {
        await endTracing().catch(() => {});
      }
      if (!closed && auxSessionId) {
        await send('Fetch.disable', {}, auxSessionId, 2000).catch(() => {});
        await send('Target.detachFromTarget', { sessionId: auxSessionId }, undefined, 2000).catch(() => {});
      }
      closed = true;
      for (const { timer } of pending.values()) clearTimeout(timer);
      pending.clear();
      try { ws.close(); } catch {}
    }
  };
}

export function createMasterBrowserManager({ timeoutMs = 60000, retries = 1, targetBaseUrl = '' } = {}) {
  const TAB_RECYCLE_INTERVAL = 15;
  let navCount = 0;

  let targetOrigin = '';
  if (targetBaseUrl) {
    try {
      const u = new URL(targetBaseUrl);
      targetOrigin = u.origin;
    } catch {
      // ignore
    }
  }

  let browser = null;
  let page = null;
  let cdpAux = null;
  let lastViewport = null;

  async function ensureRawPage() {
    if (!browser) {
      browser = await launchHeadlessBrowserWithRetry({ timeoutMs, retries });
    }
    if (!page) {
      try {
        page = await browser.newPage();
        cdpAux = await attachMasterCdpSession(browser.wsUrl, page.targetId, targetOrigin);
      } catch (err) {
        await cdpAux?.close().catch(() => {});
        cdpAux = null;
        await page?.close().catch(() => {});
        page = null;
        await browser.close().catch(() => {});
        browser = await launchHeadlessBrowserWithRetry({ timeoutMs, retries });
        page = await browser.newPage();
        cdpAux = await attachMasterCdpSession(browser.wsUrl, page.targetId, targetOrigin);
      }
      if (lastViewport) {
        await page.setViewport(lastViewport);
      }
    }
    return page;
  }

  const pageProxy = {
    get targetId() {
      return page?.targetId;
    },
    get sessionId() {
      return page?.sessionId;
    },
    async setViewport(vp) {
      lastViewport = vp;
      const p = await ensureRawPage();
      return p.setViewport(vp);
    },
    async navigateAndAudit(...args) {
      const p = await ensureRawPage();
      return p.navigateAndAudit(...args);
    },
    async evaluate(...args) {
      const p = await ensureRawPage();
      return p.evaluate(...args);
    },
    async close() {
      return resetPage();
    }
  };

  async function ensurePage() {
    await ensureRawPage();
    return pageProxy;
  }

  async function resetPage() {
    navCount = 0;
    if (cdpAux) {
      await cdpAux.close().catch(() => {});
      cdpAux = null;
    }
    if (page) {
      await page.close().catch(() => {});
      page = null;
    }
  }

  async function close() {
    await resetPage();
    if (browser) {
      await browser.close().catch(() => {});
      browser = null;
    }
  }

  async function navigateAndAuditSafe(url, originPrefix, waitLoadMsOrOpts = 45000, maybeOpts = {}) {
    let waitLoadMs = 45000;
    let opts = maybeOpts && typeof maybeOpts === 'object' ? maybeOpts : {};
    if (typeof waitLoadMsOrOpts === 'object' && waitLoadMsOrOpts !== null) {
      opts = waitLoadMsOrOpts;
      waitLoadMs = Number(opts.waitLoadMs) || 45000;
    } else if (typeof waitLoadMsOrOpts === 'number') {
      waitLoadMs = waitLoadMsOrOpts;
    }
    const traceLongTasks = Boolean(opts.traceLongTasks);

    navCount += 1;
    if (navCount > TAB_RECYCLE_INTERVAL) {
      await resetPage();
      navCount = 1;
    }
    let lastErr;
    for (let attempt = 0; attempt <= 1; attempt += 1) {
      const p = await ensureRawPage();
      let tracingStarted = false;
      let tracingEnded = false;
      try {
        cdpAux?.clearNetworkRequests();
        if (traceLongTasks && cdpAux) {
          tracingStarted = await cdpAux.startTracing();
        }
        const effectiveOrigin = originPrefix || targetOrigin || new URL(url).origin;
        const audit = await p.navigateAndAudit(url, effectiveOrigin, waitLoadMs);
        const lt = await collectLongTasks(p);
        const traceLt = tracingStarted && cdpAux ? await cdpAux.endTracing() : null;
        tracingEnded = true;
        audit.networkRequests = cdpAux ? cdpAux.getNetworkRequests() : [];
        audit.longTaskObserverInstalled = lt.observerInstalled;
        audit.tracingCaptured = Boolean(traceLt?.tracingCaptured);
        audit.traceLongTasks = traceLt ? traceLt.entries : [];
        audit.longTasks = lt.entries;
        audit.maxLongTaskMs = Number(Math.max(lt.maxLongTaskMs, traceLt?.maxLongTaskMs || 0).toFixed(2));
        audit.totalLongTaskMs = Number(Math.max(lt.totalLongTaskMs, traceLt?.totalLongTaskMs || 0).toFixed(2));
        return { page: pageProxy, audit };
      } catch (err) {
        if (tracingStarted && !tracingEnded && cdpAux) {
          await cdpAux.endTracing().catch(() => {});
        }
        lastErr = err;
        if (
          attempt === 0 &&
          /Page\.loadEventFired timed out|CDP (?:connection already|WebSocket) closed|Renderer target crashed/i.test(
            String(err?.message || err)
          )
        ) {
          await resetPage();
          if (
            /CDP (?:connection already|WebSocket) closed|Renderer target crashed/i.test(String(err?.message || err)) &&
            browser
          ) {
            await browser.close().catch(() => {});
            browser = null;
          }
          continue;
        }
        throw err;
      }
    }
    throw lastErr;
  }

  return {
    ensurePage,
    resetPage,
    close,
    navigateAndAuditSafe,
    getNetworkRequests() {
      return cdpAux ? cdpAux.getNetworkRequests() : [];
    },
    async collectLongTasks(p) {
      return collectLongTasks(p || page);
    },
    async setDesktopViewport(p) {
      const vp = { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false };
      lastViewport = vp;
      await (p || pageProxy).setViewport(vp);
    },
    async setMobileViewport(p) {
      const vp = { width: 360, height: 800, deviceScaleFactor: 3, mobile: true };
      lastViewport = vp;
      await (p || pageProxy).setViewport(vp);
    }
  };
}

// ============================================================================
// Deterministic Analyzers: FKGL, Headings, Contrast, Robots, Speculation, Footer
// ============================================================================

export function countSyllables(word) {
  const letters = String(word || '')
    .toLowerCase()
    .replace(/[^a-z]/g, '');
  if (!letters) return 1;
  if (letters.length <= 3) return 1;
  let w = letters.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  if (!w) return 1;
  const groups = w.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

const VOID_HTML_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'
]);

function stripBalancedHtmlElements(html, shouldStripOpenTag) {
  const out = String(html || '');
  const tagRe = /<(\/?)([a-zA-Z0-9-]+)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
  const parts = [];
  let lastIndex = 0;
  let stripTag = null;
  let stripDepth = 0;
  let stripStart = -1;

  for (const m of out.matchAll(tagRe)) {
    const isClose = m[1] === '/';
    const tag = m[2].toLowerCase();
    const attrs = m[3] || '';
    const start = m.index;
    const end = start + m[0].length;
    const isSelfClosing = VOID_HTML_TAGS.has(tag) || /\/\s*$/.test(attrs);

    if (stripDepth === 0) {
      if (!isClose && shouldStripOpenTag(tag, attrs)) {
        parts.push(out.slice(lastIndex, start));
        if (isSelfClosing) {
          parts.push(' ');
          lastIndex = end;
        } else {
          stripTag = tag;
          stripDepth = 1;
          stripStart = start;
        }
      }
    } else if (tag === stripTag) {
      if (!isClose && !isSelfClosing) {
        stripDepth += 1;
      } else if (isClose) {
        stripDepth -= 1;
        if (stripDepth === 0) {
          parts.push(' ');
          lastIndex = end;
          stripTag = null;
          stripStart = -1;
        }
      }
    }
  }

  if (stripDepth > 0 && stripStart >= 0) {
    parts.push(out.slice(stripStart));
  } else {
    parts.push(out.slice(lastIndex));
  }
  return parts.join('');
}

function stripBalancedByPredicate(html, tagNames) {
  // Strip raw-text tags first (cannot legally nest and may contain '<' in JS/CSS),
  // then strip nestable non-content elements (<svg>, <code>, <pre>, <table>, <nav>) with balanced depth tracking.
  const rawSet = new Set(['script', 'style', 'noscript']);
  const requested = tagNames.map((t) => String(t).toLowerCase());
  let out = String(html || '');
  for (const tag of requested) {
    if (!rawSet.has(tag)) continue;
    const re = new RegExp(`<${tag}\\b(?:[^>"']|"[^"]*"|'[^']*')*>[\\s\\S]*?<\\/${tag}>`, 'gi');
    out = out.replace(re, ' ');
  }
  const nestedTags = new Set(requested.filter((t) => !rawSet.has(t)));
  if (nestedTags.size > 0) {
    out = stripBalancedHtmlElements(out, (tag) => nestedTags.has(tag));
  }
  return out;
}

function stripHiddenBlocks(html) {
  // Remove elements explicitly marked aria-hidden="true" or class="...sr-only..." with balanced tag depth tracking
  return stripBalancedHtmlElements(
    html,
    (_tag, attrs) => /\baria-hidden\s*=\s*["']true["']|\bclass\s*=\s*["'][^"']*\bsr-only\b[^"']*["']/i.test(attrs)
  );
}

export function extractMainProseText(html) {
  const mainHtml = extractMainHtml(html);
  if (mainHtml === null) return null;

  let cleaned = stripHtmlComments(mainHtml);
  cleaned = stripBalancedByPredicate(cleaned, ['script', 'style', 'noscript', 'svg', 'code', 'pre', 'table', 'nav']);
  cleaned = stripHiddenBlocks(cleaned);

  // Extract <p>, <li>, <dd> blocks in document order.
  // If an <li> contains inner <p>, extract the inner <p> rather than double-counting.
  const blocks = [];
  const blockRe = /<(p|li|dd)\b((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)<\/\1>/gi;
  for (const m of cleaned.matchAll(blockRe)) {
    const tag = m[1].toLowerCase();
    const attrs = m[2] || '';
    if (/aria-hidden=["']true["']|\bsr-only\b/i.test(attrs)) continue;
    let inner = m[3];
    if (tag === 'li' && /<p\b/i.test(inner)) {
      // Inner <p> will be matched separately if we strip outer <li>? Actually matchAll is non-overlapping,
      // so if <li> wraps <p>, process each inner <p> or strip inner <p> tags into sentences.
      inner = inner.replace(/<\/p>/gi, '. ');
    }
    const stripped = decodeHtmlEntities(inner.replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
    if (!stripped) continue;
    blocks.push(/[.!?]$/.test(stripped) ? stripped : `${stripped}.`);
  }
  return blocks.join(' ');
}

export function computeFkglFromHtml(html) {
  const prose = extractMainProseText(html);
  if (prose === null) {
    return { ok: false, error: 'missing_main', fkgl: Infinity, words: 0, sentences: 0, syllables: 0, text: '' };
  }
  return computeFkglFromText(prose);
}

export function computeFkglFromText(text) {
  let protectedText = String(text || '').trim();
  if (!protectedText) {
    return { ok: false, error: 'empty_prose', fkgl: Infinity, words: 0, sentences: 0, syllables: 0, text: '' };
  }

  // Protect abbreviations, emails, domains, and version/decimal numbers before sentence splitting
  protectedText = protectedText
    .replace(/\b[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}\b/gi, (m) => m.replace(/\./g, '__DOT__'))
    .replace(
      /\b[a-z0-9-]+\.(?:com|org|net|co\.uk|txt|xml|json|csv|html|exe|apk|zip|js|mjs)\b/gi,
      (m) => m.replace(/\./g, '__DOT__')
    )
    .replace(/\b(?:e\.g|i\.e|vs|etc|U\.S|U\.K)\.(?=\s|$|[),;:])/gi, (m) => m.replace(/\./g, '__DOT__'))
    .replace(/\bv?\d+(?:\.\d+)+\+?\b/gi, (m) => m.replace(/\./g, '__DOT__'));

  const rawSentences = protectedText
    .split(/[.!?]+(?:\s+|$)/)
    .map((s) => s.replace(/__DOT__/g, '.').trim())
    .filter((s) => /[A-Za-z0-9]/.test(s));

  const sentences = Math.max(1, rawSentences.length);
  const wordsArr = [];
  for (const sent of rawSentences) {
    const matches = sent.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
    if (matches) wordsArr.push(...matches);
  }

  if (wordsArr.length === 0) {
    return { ok: false, error: 'no_words', fkgl: Infinity, words: 0, sentences: 0, syllables: 0, text: '' };
  }

  let syllables = 0;
  for (const w of wordsArr) {
    syllables += countSyllables(w);
  }

  const words = wordsArr.length;
  const fkgl = 0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59;
  return {
    ok: true,
    fkgl: Number(fkgl.toFixed(2)),
    words,
    sentences,
    syllables,
    text: String(text || '')
  };
}

export function analyzeHeadings(html) {
  const clean = stripNonRenderedHtml(html);
  const headings = [];
  for (const m of clean.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)) {
    const level = Number(m[1]);
    const text = decodeHtmlEntities(m[2].replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
    headings.push({ level, text });
  }

  const h1Count = headings.filter((h) => h.level === 1).length;
  const maxLevel = headings.reduce((acc, h) => Math.max(acc, h.level), 0);
  const skips = [];
  let prevLevel = 0;
  let seenH2 = false;
  for (let i = 0; i < headings.length; i += 1) {
    const h = headings[i];
    if (h.level === 2) seenH2 = true;
    if (h.level === 3 && !seenH2) {
      skips.push({ index: i, from: prevLevel || 1, to: 3, text: h.text, reason: 'h3_before_h2' });
    } else if (prevLevel > 0 && h.level > prevLevel + 1) {
      skips.push({ index: i, from: prevLevel, to: h.level, text: h.text, reason: 'level_jump' });
    }
    prevLevel = h.level;
  }

  return { headings, h1Count, maxLevel, skips };
}

export function parseCssColor(colorStr) {
  const s = String(colorStr || '').trim().toLowerCase();
  if (!s || s === 'transparent' || s === 'none') return null;
  if (s.startsWith('#')) {
    const hex = s.slice(1);
    if (hex.length === 3) {
      return {
        r: parseInt(hex[0] + hex[0], 16),
        g: parseInt(hex[1] + hex[1], 16),
        b: parseInt(hex[2] + hex[2], 16)
      };
    }
    if (hex.length === 6) {
      return {
        r: parseInt(hex.slice(0, 2), 16),
        g: parseInt(hex.slice(2, 4), 16),
        b: parseInt(hex.slice(4, 6), 16)
      };
    }
    if (hex.length === 8) {
      const a = parseInt(hex.slice(6, 8), 16) / 255;
      if (a <= 0) return null;
      return {
        r: parseInt(hex.slice(0, 2), 16),
        g: parseInt(hex.slice(2, 4), 16),
        b: parseInt(hex.slice(4, 6), 16)
      };
    }
  }
  const m = s.match(
    /^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i
  );
  if (m) {
    if (m[4] !== undefined) {
      const alpha = m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
      if (!Number.isFinite(alpha) || alpha <= 0) return null;
    }
    return {
      r: Math.round(Number(m[1])),
      g: Math.round(Number(m[2])),
      b: Math.round(Number(m[3]))
    };
  }
  return null;
}

function relativeLuminance(rgb) {
  const toLinear = (c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * toLinear(rgb.r) + 0.7152 * toLinear(rgb.g) + 0.0722 * toLinear(rgb.b);
}

export function wcagContrastRatio(fgColor, bgColor) {
  const fg = typeof fgColor === 'string' ? parseCssColor(fgColor) : fgColor;
  const bg = typeof bgColor === 'string' ? parseCssColor(bgColor) : bgColor;
  if (!fg || !bg) return 0;
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function parseRobotsTxt(text) {
  const groups = new Map();
  const sitemaps = [];
  let currentAgents = [];
  let sawRuleInBlock = false;

  const lines = String(text || '').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line) continue;
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const field = line.slice(0, colonIdx).trim().toLowerCase();
    const value = line.slice(colonIdx + 1).trim();

    if (field === 'sitemap') {
      if (value) sitemaps.push(value);
      continue;
    }

    if (field === 'user-agent') {
      if (sawRuleInBlock) {
        currentAgents = [];
        sawRuleInBlock = false;
      }
      const agent = value.toLowerCase();
      currentAgents.push(agent);
      if (!groups.has(agent)) groups.set(agent, []);
    } else if (field === 'allow' || field === 'disallow') {
      sawRuleInBlock = true;
      for (const agent of currentAgents) {
        groups.get(agent).push({ type: field, pattern: value });
      }
    }
  }
  return { groups, sitemaps };
}

function robotsRuleMatches(pattern, urlPath) {
  if (pattern === '') return false;
  let regexStr = '^';
  for (let i = 0; i < pattern.length; i += 1) {
    const ch = pattern[i];
    if (ch === '*') {
      regexStr += '.*';
    } else if (ch === '$' && i === pattern.length - 1) {
      regexStr += '$';
    } else {
      regexStr += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
  }
  return new RegExp(regexStr).test(urlPath);
}

export function isRobotsAllowed(parsedRobots, userAgent, urlPath) {
  const ua = String(userAgent || '*').toLowerCase();
  let rules = null;
  // Exact group match first, then substring product token match, then '*'
  if (parsedRobots.groups.has(ua)) {
    rules = parsedRobots.groups.get(ua);
  } else {
    let bestKey = null;
    for (const key of parsedRobots.groups.keys()) {
      if (key === '*') continue;
      if (ua.includes(key) && (!bestKey || key.length > bestKey.length)) {
        bestKey = key;
      }
    }
    rules = bestKey ? parsedRobots.groups.get(bestKey) : parsedRobots.groups.get('*') || [];
  }

  let bestRule = null;
  for (const rule of rules) {
    if (!rule.pattern && rule.type === 'disallow') continue;
    if (robotsRuleMatches(rule.pattern, urlPath)) {
      if (
        !bestRule ||
        rule.pattern.length > bestRule.pattern.length ||
        (rule.pattern.length === bestRule.pattern.length && rule.type === 'allow')
      ) {
        bestRule = rule;
      }
    }
  }
  if (!bestRule) return true;
  return bestRule.type === 'allow';
}

function validateSingleSpeculationRule(rule, { requireNoVarySearch = true } = {}) {
  if (!rule || typeof rule !== 'object') {
    return { ok: false, error: 'Invalid speculation rule object' };
  }
  if (rule?.eagerness !== 'moderate') {
    return { ok: false, error: `Expected eagerness "moderate", got "${rule?.eagerness}"` };
  }

  if (requireNoVarySearch) {
    const nvs = String(rule?.expects_no_vary_search || '');
    for (const param of ['utm_source', 'utm_medium', 'utm_campaign', 'ref']) {
      if (!nvs.includes(param)) {
        return { ok: false, error: `expects_no_vary_search missing "${param}"` };
      }
    }
  }

  const andClauses = rule?.where?.and;
  if (!Array.isArray(andClauses)) {
    return { ok: false, error: 'Missing where.and array' };
  }

  const notHrefs = andClauses
    .map((c) => c?.not?.href_matches)
    .filter(Boolean)
    .flatMap((v) => (Array.isArray(v) ? v : [v]))
    .map((v) => String(v));
  const notSelectors = andClauses
    .map((c) => c?.not?.selector_matches)
    .filter(Boolean)
    .flatMap((v) => (Array.isArray(v) ? v : [v]))
    .map((v) => String(v));

  for (const reqHref of ['/order*', '/checkout*', '/login*', '/api/*']) {
    if (!notHrefs.includes(reqHref)) {
      return { ok: false, error: `Missing exclusion for ${reqHref}` };
    }
  }
  const hasInstallExcl = notHrefs.some((h) => h.includes('install=1'));
  if (!hasInstallExcl) {
    return { ok: false, error: 'Missing exclusion for *?install=1*' };
  }
  const hasRelExcl =
    notSelectors.some((s) => s.includes('nofollow')) &&
    notSelectors.some((s) => s.includes('download'));
  if (!hasRelExcl) {
    return { ok: false, error: 'Missing selector_matches exclusion for [rel~=nofollow], [download]' };
  }
  return { ok: true };
}

export function validateSpeculationRules(html) {
  const scripts = [];
  for (const m of String(html || '').matchAll(
    /<script\b([^>]*)type=["']speculationrules["']([^>]*)>([\s\S]*?)<\/script>/gi
  )) {
    scripts.push(m[3].trim());
  }
  if (scripts.length === 0) {
    return { ok: false, error: 'Missing <script type="speculationrules">' };
  }

  const parsedBlocks = [];
  let primaryRule = null;
  let primaryParsed = null;

  for (let i = 0; i < scripts.length; i += 1) {
    let parsed;
    try {
      parsed = JSON.parse(scripts[i]);
    } catch (err) {
      return { ok: false, error: `Invalid speculationrules JSON in block #${i + 1}: ${err.message}` };
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: `Block #${i + 1} is not a JSON object` };
    }
    parsedBlocks.push(parsed);

    const ruleKeys = Object.keys(parsed).filter((k) => Array.isArray(parsed[k]));
    if (ruleKeys.length === 0) {
      return { ok: false, error: `Block #${i + 1} has no rule arrays` };
    }

    // Reject unguarded prerender/prefetch rule arrays in any block
    for (const key of ruleKeys) {
      if (key !== 'prerender_until_script' && key !== 'prerender' && key !== 'prefetch') {
        return { ok: false, error: `Unsupported speculationrules key "${key}" in block #${i + 1}` };
      }
      const list = parsed[key];
      if (list.length === 0) {
        return { ok: false, error: `Empty ${key} array in block #${i + 1}` };
      }
      for (const rule of list) {
        const res = validateSingleSpeculationRule(rule, { requireNoVarySearch: key === 'prerender_until_script' });
        if (!res.ok) {
          return { ok: false, error: `Block #${i + 1} (${key}): ${res.error}` };
        }
        if (key === 'prerender_until_script' && !primaryRule) {
          primaryRule = rule;
          primaryParsed = parsed;
        }
      }
    }
  }

  if (!primaryRule) {
    return { ok: false, error: 'Missing prerender_until_script array' };
  }

  return { ok: true, rule: primaryRule, parsed: primaryParsed, blocks: parsedBlocks };
}

export function auditFooterHub(html, opts = {}) {
  const { allowInsideMain = false } = opts;
  const clean = stripNonRenderedHtml(html);
  // Strip <main> with balanced depth tracking so <blockquote><footer> inside <main> cannot shadow the site footer
  const searchScope = allowInsideMain ? clean : stripBalancedHtmlElements(clean, (tag) => tag === 'main');
  const footerMatches = [...searchScope.matchAll(/<footer\b(?:[^>"']|"[^"]*"|'[^']*')*>([\s\S]*?)<\/footer>/gi)];
  if (footerMatches.length === 0) {
    return { ok: false, error: 'Missing site <footer> element outside <main>', linkCount: 0, hasDetails: false, badLinks: [] };
  }
  const footerHtml = footerMatches[footerMatches.length - 1][1];
  const hasDetails = /<details\b/i.test(footerHtml);
  const anchors = extractAnchors(footerHtml);
  const linkCount = anchors.length;
  const badLinks = [];
  for (const a of anchors) {
    const hrefLower = (a.href || '').toLowerCase();
    if (
      hrefLower.includes('sweeprcleaner.com') ||
      hrefLower.includes('sweeprvpn.com') ||
      hrefLower.includes('postyourstartup.com') ||
      (a.isSameOrigin && (isExpectedGone410(a.path) || CONSOLIDATE_301_MAP.has(a.path)))
    ) {
      badLinks.push(a.href);
    }
  }
  const ok = !hasDetails && linkCount >= 12 && linkCount <= 18 && badLinks.length === 0;
  return {
    ok,
    linkCount,
    hasDetails,
    badLinks,
    anchors
  };
}

export function countHtmlComments(html) {
  const matches = String(html || '').match(/<!--[\s\S]*?-->/g);
  return matches ? matches.length : 0;
}

export function countEmDashes(htmlOrText) {
  const text = decodeHtmlEntities(
    stripNonRenderedHtml(htmlOrText).replace(/<[^>]+>/g, ' ')
  );
  const matches = text.match(/\u2014/g);
  return matches ? matches.length : 0;
}

export function extractTitle(html) {
  const m = String(html || '').match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return m ? decodeHtmlEntities(m[1]).replace(/\s+/g, ' ').trim() : '';
}

export function extractRobotsMeta(html) {
  const metas = extractAllMetaTags(html);
  const r = metas.find((m) => (m.name || '').toLowerCase() === 'robots');
  return r ? r.content || '' : '';
}

export function extractOgImage(html) {
  const metas = extractAllMetaTags(html);
  const og = metas.find((m) => (m.property || '').toLowerCase() === 'og:image');
  return og ? og.content || '' : '';
}

function stripJsCommentsAndStrings(src) {
  const s = String(src || '');
  let out = '';
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    const next = s[i + 1];
    if (ch === '/' && next === '/') {
      i += 2;
      while (i < s.length && s[i] !== '\n') i += 1;
      out += ' ';
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < s.length && !(s[i] === '*' && s[i + 1] === '/')) i += 1;
      i += 2;
      out += ' ';
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      const quote = ch;
      i += 1;
      while (i < s.length) {
        if (s[i] === '\\') {
          i += 2;
          continue;
        }
        if (quote === '`' && s[i] === '$' && s[i + 1] === '{') {
          i += 2;
          let depth = 1;
          while (i < s.length && depth > 0) {
            if (s[i] === '\\') {
              i += 2;
              continue;
            }
            if (s[i] === '{') depth += 1;
            else if (s[i] === '}') depth -= 1;
            i += 1;
          }
          continue;
        }
        if (s[i] === quote) {
          i += 1;
          break;
        }
        i += 1;
      }
      out += ' "" ';
      continue;
    }
    out += ch;
    i += 1;
  }
  return out;
}

export function isDaily50ScriptFrozen(scriptSrc) {
  // Strip comments and single/double/template string literals so prose or string literals like
  // "Daily 50", "frozen scrollbars", or "process.exit(0)" never false-pass.
  const codeOnly = stripJsCommentsAndStrings(scriptSrc);
  if (
    /\b(?:const|let|var)\s+(?:DAILY_50_|SEO_DAILY_)?(?:FROZEN|DISABLED)\s*=\s*true\b|\bbatch_size\s*[:=]\s*0\b/i.test(
      codeOnly
    )
  ) {
    return true;
  }
  const exitMatch = /\bprocess\s*\.\s*exit\s*\(\s*0\s*\)/.exec(codeOnly);
  if (!exitMatch) return false;
  // Accept process.exit(0) only as an early guard before fetch / writeFileSync / generate calls
  const beforeExit = codeOnly.slice(0, exitMatch.index);
  if (/\b(?:fetch|writeFileSync|generate\w*)\s*\(/i.test(beforeExit)) {
    return false;
  }
  return true;
}

export function isDaily50PackageSafe(packageJsonText) {
  let pkg;
  try {
    pkg = typeof packageJsonText === 'string' ? JSON.parse(packageJsonText) : packageJsonText;
  } catch {
    return false;
  }
  const scripts = pkg?.scripts || {};
  const daily50 = scripts['seo:daily-50'];
  if (daily50 !== undefined) {
    const val = String(daily50).trim();
    const disabledOk =
      /\bexit\s+0\b/i.test(val) ||
      /^\s*echo\b/i.test(val) ||
      (/\bdaily-50-seo-pages\.mjs\s+0\b/i.test(val) && !/\bdaily-50-seo-pages\.mjs\s+[1-9]/i.test(val));
    if (!disabledOk) return false;
  }
  const daily = scripts['seo:daily'];
  if (daily !== undefined && /\bdaily-50-seo-pages\.mjs\s+[1-9]/i.test(String(daily))) {
    return false;
  }
  return true;
}

export function extractSitemapUrls(xml) {
  const urls = [];
  for (const m of String(xml || '').matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)) {
    const loc = decodeHtmlEntities(m[1].trim());
    try {
      const u = new URL(loc);
      urls.push({ loc, path: normalizePathname(u.pathname || '/') });
    } catch {
      urls.push({ loc, path: '' });
    }
  }
  return urls;
}

export function validatePruneGateSitemap(sitemapPaths, cleared = isPruneGateCleared()) {
  const pathSet = new Set(sitemapPaths.map((p) => normalizePathname(p)));
  const alwaysForbidden = ['/de', '/fr', '/es', '/welcome', '/uninstall'];
  const gateControlled = ['/ai-info', '/deals', '/reddit', '/releases'];

  const errors = [];
  for (const p of alwaysForbidden) {
    if (pathSet.has(p)) errors.push(`Always-excluded route present in sitemap.xml: ${p}`);
  }
  for (const p of gateControlled) {
    if (!cleared && pathSet.has(p)) {
      errors.push(`Pre-gate violation: ${p} present in sitemap.xml before PRUNE_GATE_CLEARED=1`);
    }
    if (cleared && !pathSet.has(p)) {
      errors.push(`Post-gate missing: ${p} absent from sitemap.xml after PRUNE_GATE_CLEARED=1`);
    }
  }
  if (!cleared) {
    for (const p of pathSet) {
      if (p === '/faq' || p.startsWith('/faq/')) {
        errors.push(`Pre-gate violation: staged FAQ route ${p} present in sitemap.xml`);
      }
    }
  }
  return { ok: errors.length === 0, errors };
}

export function readRepoText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

export function repoFileExists(relPath) {
  return fs.existsSync(path.join(ROOT, relPath));
}

export function listRemainingWebsiteHtmlFiles() {
  return listRepoFilesRecursive('website', '.html');
}
