// SWEEPR Deepblock — Zero-Dependency HTTP Server, Live Stripe Subscriptions & Multi-SKU Licensing API
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const net = require('net');
const zlib = require('zlib');
const { SweeprCrmClient } = require('./sweepr-client.js');
const { buildFactSheet, renderFactSheetMarkdown } = require('./scripts/lib/fact-sheet.cjs');

const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath) && typeof process.loadEnvFile === 'function') {
  try { process.loadEnvFile(envPath); } catch {}
}

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_URL = (process.env.PUBLIC_URL || `http://localhost:${PORT}`).replace(/\/+$/, '');
const CANONICAL_HOST = (() => { try { return new URL(PUBLIC_URL).hostname.toLowerCase().replace(/^www\./, ''); } catch { return ''; } })();
const WEBSITE_DIR = path.join(__dirname, 'website');
const SWEEPR_CRM_URL = (process.env.SWEEPR_CRM_URL || 'http://localhost:8788').replace(/\/+$/, '');
const SWEEPR_CRM_API_KEY = (process.env.SWEEPR_CRM_API_KEY || '').trim();
const CRM_ADMIN_PASSWORD = (process.env.CRM_ADMIN_PASSWORD || '').trim();
const IS_PRODUCTION_ENV = Boolean(
  process.env.RAILWAY_ENVIRONMENT ||
  process.env.RAILWAY_PROJECT_ID ||
  process.env.RENDER ||
  process.env.NODE_ENV === 'production'
);
const RAW_SESSION_SECRET = (process.env.SESSION_SECRET || '').trim();
if (IS_PRODUCTION_ENV && !RAW_SESSION_SECRET) {
  throw new Error('[FATAL] SESSION_SECRET environment variable must be explicitly configured in production.');
}
const SESSION_SECRET = RAW_SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const ALLOW_DEV_MOCK_CHECKOUT = process.env.ALLOW_DEV_MOCK_CHECKOUT === '1';
const MAX_BODY_BYTES = 64 * 1024;
const MAX_LOCAL_ACCOUNTS = 10000;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,63}$/;

function isValidEmail(email) {
  return typeof email === 'string' && email.length <= 254 && EMAIL_REGEX.test(email);
}

function canonicalizeEmailForDiscount(rawEmail) {
  const clean = String(rawEmail || '').trim().toLowerCase();
  const atIdx = clean.indexOf('@');
  if (atIdx <= 0) return clean;
  let local = clean.slice(0, atIdx).replace(/\+.*$/, '');
  const domain = clean.slice(atIdx + 1);
  if (domain === 'gmail.com' || domain === 'googlemail.com') {
    local = local.replace(/\./g, '');
  }
  return `${local}@${domain === 'googlemail.com' ? 'gmail.com' : domain}`;
}

function maskEmail(rawEmail) {
  const clean = String(rawEmail || '').trim();
  const atIdx = clean.indexOf('@');
  if (atIdx <= 0) return '';
  const local = clean.slice(0, atIdx);
  const domain = clean.slice(atIdx + 1);
  if (local.length <= 2) return `${local[0] || '*'}***@${domain}`;
  return `${local[0]}${'*'.repeat(Math.min(4, local.length - 2))}${local[local.length - 1]}@${domain}`;
}

const ALLOWED_EXTENSION_IDS = new Set([
  'bkdfhdgmglfancgpkcbdceinfdlccmpc',
  'pbidlabhfmaoghmofkaegcgjgmaajhop',
  'jgbgdcpdhknljbmddooepmkofbgiinci',
  ...String(process.env.ALLOWED_EXTENSION_IDS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
]);

function isAllowedExtensionOrigin(origin) {
  const clean = String(origin || '').trim().replace(/\/+$/, '').toLowerCase();
  if (/^chrome-extension:\/\/([a-p]{32})$/.test(clean)) {
    const extId = clean.slice('chrome-extension://'.length);
    return !IS_PRODUCTION_ENV || ALLOWED_EXTENSION_IDS.has(extId);
  }
  if (/^moz-extension:\/\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/.test(clean)) {
    return true;
  }
  if (/^safari-web-extension:\/\/[a-z0-9-]+$/i.test(clean)) {
    return true;
  }
  return false;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveTrustedOrigin(req) {
  const isDev = process.env.NODE_ENV !== 'production';
  const allowedOrigins = new Set([
    PUBLIC_URL,
    'https://sweeprdeepblock.com',
    'https://www.sweeprdeepblock.com',
    ...(isDev ? [`http://localhost:${PORT}`, `http://127.0.0.1:${PORT}`] : [])
  ]);
  const hostHeader = String(req?.headers?.host || '').trim();
  if (isDev && /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(hostHeader)) {
    allowedOrigins.add(`http://${hostHeader}`);
    allowedOrigins.add(`http://localhost:${hostHeader.split(':')[1] || PORT}`);
    allowedOrigins.add(`http://127.0.0.1:${hostHeader.split(':')[1] || PORT}`);
  }
  const rawOrigin = String(req.headers.origin || '').trim().replace(/\/+$/, '');
  if (rawOrigin && allowedOrigins.has(rawOrigin)) return rawOrigin;
  return PUBLIC_URL;
}

const TRUST_PROXY =
  process.env.TRUST_PROXY === '1' ||
  Boolean(process.env.RAILWAY_ENVIRONMENT || process.env.RAILWAY_PROJECT_ID || process.env.RENDER);
const TRUST_CLOUDFLARE = process.env.TRUST_CLOUDFLARE === '1';

// Cloudflare's published edge ranges (https://www.cloudflare.com/ips/). When the hop appended by our own proxy
// (rightmost X-Forwarded-For entry) is a Cloudflare edge, CF-Connecting-IP was set by Cloudflare and is the real
// visitor IP. Direct requests to the origin hostname cannot forge this, so per-visitor rate limits work without
// trusting spoofable headers (security scorecard T-67).
const CLOUDFLARE_EDGE_RANGES = (() => {
  const list = new net.BlockList();
  for (const cidr of ['173.245.48.0/20', '103.21.244.0/22', '103.22.200.0/22', '103.31.4.0/22', '141.101.64.0/18', '108.162.192.0/18', '190.93.240.0/20', '188.114.96.0/20', '197.234.240.0/22', '198.41.128.0/17', '162.158.0.0/15', '104.16.0.0/13', '104.24.0.0/14', '172.64.0.0/13', '131.0.72.0/22']) {
    const [addr, bits] = cidr.split('/');
    list.addSubnet(addr, Number(bits), 'ipv4');
  }
  for (const cidr of ['2400:cb00::/32', '2606:4700::/32', '2803:f800::/32', '2405:b500::/32', '2405:8100::/32', '2a06:98c0::/29', '2c0f:f248::/32']) {
    const [addr, bits] = cidr.split('/');
    list.addSubnet(addr, Number(bits), 'ipv6');
  }
  return list;
})();

function isCloudflareEdgeIp(ip) {
  const clean = String(ip || '').trim().replace(/^::ffff:/, '');
  const family = net.isIP(clean);
  if (!family) return false;
  try {
    return CLOUDFLARE_EDGE_RANGES.check(clean, family === 6 ? 'ipv6' : 'ipv4');
  } catch {
    return false;
  }
}

function getClientIp(req) {
  if (TRUST_PROXY) {
    const xff = String(req.headers['x-forwarded-for'] || '').trim();
    const hops = xff
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const rightmost = hops[hops.length - 1] || '';
    const cfIp = String(req.headers['cf-connecting-ip'] || '').trim();
    if (cfIp && net.isIP(cfIp) && (isCloudflareEdgeIp(rightmost) || (TRUST_CLOUDFLARE && req.headers['cf-ray']))) {
      return cfIp;
    }
    if (rightmost) return rightmost;
  }
  return String(req.socket?.remoteAddress || '127.0.0.1').replace(/^::ffff:/, '');
}

// Analytics privacy (TR-97): Google only ever gets a /24 (IPv4) or /48 (IPv6) prefix,
// and page URLs keep only the funnel params plan, ref, src, install and utm_*.
function truncateIpForAnalytics(ip) {
  const raw = String(ip || '').trim().replace(/^::ffff:(?=\d+\.\d+\.\d+\.\d+$)/i, '');
  const kind = net.isIP(raw);
  if (kind === 4) {
    const p = raw.split('.');
    return `${p[0]}.${p[1]}.${p[2]}.0`;
  }
  if (kind === 6) {
    const addr = raw.split('%')[0].toLowerCase();
    const halves = addr.split('::');
    const head = halves[0] ? halves[0].split(':') : [];
    const tail = halves.length > 1 && halves[1] ? halves[1].split(':') : [];
    const tailCount = tail.reduce((n, g) => n + (g.includes('.') ? 2 : 1), 0);
    const groups = halves.length > 1
      ? [...head, ...Array(Math.max(0, 8 - head.length - tailCount)).fill('0'), ...tail]
      : head;
    const first3 = groups.slice(0, 3).map((g) => (parseInt(g, 16) || 0).toString(16));
    while (first3.length < 3) first3.push('0');
    return `${first3.join(':')}::`;
  }
  return '';
}

const ANALYTICS_URL_PARAM_ALLOW = new Set(['plan', 'ref', 'src', 'install']);
function sanitizeAnalyticsUrl(rawUrl, maxLen = 300) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  let u;
  try {
    u = new URL(s, PUBLIC_URL);
  } catch {
    return '';
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
  const kept = new URLSearchParams();
  for (const [k, v] of u.searchParams) {
    const lk = k.toLowerCase();
    if (ANALYTICS_URL_PARAM_ALLOW.has(lk) || /^utm_[a-z0-9_]+$/.test(lk)) kept.append(k, v);
  }
  u.search = kept.toString();
  u.hash = '';
  u.username = '';
  u.password = '';
  return u.toString().slice(0, maxLen);
}

// Cleans dl/dr and removes any client-sent _uip in a GA4 param set. Returns true if changed.
function scrubAnalyticsParams(params, maxLen) {
  let changed = false;
  for (const key of ['dl', 'dr']) {
    if (!params.has(key)) continue;
    const before = params.get(key);
    const clean = sanitizeAnalyticsUrl(before, maxLen);
    if (clean) params.set(key, clean);
    else params.delete(key);
    if (clean !== before) changed = true;
  }
  if (params.has('_uip')) {
    params.delete('_uip');
    changed = true;
  }
  return changed;
}

const rateLimitBuckets = new Map();
function checkRateLimit(req, bucketName, maxRequests = 30, windowMs = 60000, scopeByIp = true) {
  const ip = getClientIp(req);
  const isTargetScoped =
    !scopeByIp ||
    bucketName.startsWith('portal_target:') ||
    bucketName.startsWith('verify_otp_email:') ||
    bucketName.startsWith('portal_login_email:');
  const key = isTargetScoped ? bucketName : `${bucketName}:${ip}`;
  const now = Date.now();
  let entry = rateLimitBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    if (rateLimitBuckets.size > 10000) {
      for (const [k, v] of rateLimitBuckets.entries()) {
        if (now > v.resetAt) rateLimitBuckets.delete(k);
      }
      if (rateLimitBuckets.size > 10000) {
        let excess = rateLimitBuckets.size - 10000;
        for (const [k, v] of rateLimitBuckets.entries()) {
          if (excess <= 0) break;
          if (v.count < maxRequests) {
            rateLimitBuckets.delete(k);
            excess -= 1;
          }
        }
      }
    }
    entry = { count: 0, resetAt: now + windowMs };
    rateLimitBuckets.set(key, entry);
  }
  entry.count += 1;
  return entry.count <= maxRequests;
}

function resolveStripeSecretKey() {
  const envKey = (process.env.STRIPE_SECRET_KEY || process.env.DEEPBLOCK_STRIPE_SECRET_KEY || '').trim();
  if (/^[sr]k_(live|test)_/.test(envKey)) {
    return envKey;
  }
  return '';
}

const STRIPE_SECRET_KEY = resolveStripeSecretKey();
const IS_LIVE_STRIPE = /^([sr]k_live_)/.test(STRIPE_SECRET_KEY);
const STRIPE_API_BASE = (() => {
  const raw = String(process.env.STRIPE_API_BASE || '').trim().replace(/\/+$/, '');
  if (!IS_PRODUCTION_ENV && raw && /^http:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?(?:\/v1)?$/i.test(raw)) {
    return raw.endsWith('/v1') ? raw : `${raw}/v1`;
  }
  return 'https://api.stripe.com/v1';
})();

function resolveStripeWebhookSecret() {
  const envWh = (process.env.STRIPE_WEBHOOK_SECRET || process.env.DEEPBLOCK_STRIPE_WEBHOOK_SECRET || '').trim();
  if (/^whsec_/.test(envWh)) return envWh;
  return '';
}

const STRIPE_WEBHOOK_SECRET = resolveStripeWebhookSecret();
const STRIPE_PUBLISHABLE_KEY = (
  process.env.STRIPE_PUBLISHABLE_KEY ||
  process.env.DEEPBLOCK_STRIPE_PUBLISHABLE_KEY ||
  ''
).trim();

const STRIPE_PRODUCT_MAIN = (process.env.STRIPE_PRODUCT_MAIN || 'prod_VTi9pQfsnRD8Uo').trim();
const STRIPE_PRODUCT_RAM_TAMER = (process.env.STRIPE_PRODUCT_RAM_TAMER || 'prod_VTi9kxjGjyWMIj').trim();
const STRIPE_COUPON = (process.env.STRIPE_COUPON || 'sweepr_intro_gbp_300').trim();

const BOT_UA_RE =
  /googlebot|bingbot|gptbot|o(?:a)i-searchbot|chatgpt-user|claudebot|claude-searchbot|claude-user|claude-web|anthropic-ai|perplexitybot|perplexity-user|applebot|applebot-extended|duckduckbot|duckassistbot|yandexbot|baiduspider|cohere-ai|facebookexternalhit|twitterbot|linkedinbot|meta-externalagent|meta-externalfetch|bytespider|amazonbot|diffbot|google-inspectiontool|deepseek-ai|mistralai|qwenbot|semrushbot|ahrefsbot|google-extended|vertex-ai|youbot|brave-web-crawler|kagi-crawler|xai|grok|exabot|petalbot|dotbot|rogerbot|blexbot|turnitinbot|ccbot|timpibot|seekr|feedfetcher-google|archive\.org_bot|screaming frog|siteaudit|chrome-lighthouse|lighthouse|pagespeed|headlesschrome|playwright|puppeteer/i;

// TR-26: Global Privacy Control opt-out is built but stays off until the owner sets HONOR_GPC=1
// (after 14 days of [gpc-count] data). Off: GPC browsers are treated like any other visitor.
const HONOR_GPC = /^(1|true|yes|on)$/i.test(String(process.env.HONOR_GPC || '').trim());
// /privacy shows this paragraph in place of its HONOR_GPC-off version (li[data-gpc-copy="off"]) when the flag is on.
const PRIVACY_GPC_ON_COPY = '<li id="global-privacy-control"><strong>Global Privacy Control:</strong> If your browser sends the Global Privacy Control signal (some browsers, such as Brave, send it by default), this site loads no Google Analytics code, shows no analytics bar and sends nothing to Google. My server still notes which page you viewed or button you clicked, for my own stats. It does not keep an ID for this. I also count how many requests carry the signal. I keep only the daily total, nothing about you.</li>';

// TR-26: daily totals of requests that carry Sec-GPC: 1. No IDs, IPs or paths are kept. Remove after the 14-day count.
const gpcCounts = { day: '', metrics: 0, pages: 0 };
function countGpcRequest(kind) {
  const day = new Date().toISOString().slice(0, 10);
  if (gpcCounts.day !== day) {
    if (gpcCounts.day) console.log(`[gpc-count] ${gpcCounts.day} metrics=${gpcCounts.metrics} pages=${gpcCounts.pages}`);
    gpcCounts.day = day;
    gpcCounts.metrics = 0;
    gpcCounts.pages = 0;
  }
  gpcCounts[kind] += 1;
}
setInterval(() => {
  if (gpcCounts.day) console.log(`[gpc-count] ${gpcCounts.day} so-far metrics=${gpcCounts.metrics} pages=${gpcCounts.pages}`);
}, 3600000).unref();

// ============================================================================
// Multi-Currency Geo-Pricing Engine (50% Annual Savings & .99 Charm Pricing)
// ============================================================================
const PRICING_BY_CURRENCY = {
  gbp: { currency: 'gbp', symbol: '£', symbolPosition: 'prefix', zeroDecimal: false, suiteAnnualAmount: 8999, suiteStandaloneAnchorAmount: 16497, annualAmount: 2999, sixMonthAmount: 1999, monthlyAmount: 499, introMonthlyAmount: 199, ramTamerAnnualAmount: 1499, ramTamerSixMonthAmount: 999, ramTamerMonthlyAmount: 199 },
  usd: { currency: 'usd', symbol: '$', symbolPosition: 'prefix', zeroDecimal: false, suiteAnnualAmount: 10999, suiteStandaloneAnchorAmount: 19997, annualAmount: 3599, sixMonthAmount: 2399, monthlyAmount: 599, introMonthlyAmount: 199, ramTamerAnnualAmount: 1999, ramTamerSixMonthAmount: 1299, ramTamerMonthlyAmount: 299 },
  eur: { currency: 'eur', symbol: '€', symbolPosition: 'prefix', zeroDecimal: false, suiteAnnualAmount: 9999, suiteStandaloneAnchorAmount: 18497, annualAmount: 3499, sixMonthAmount: 2299, monthlyAmount: 599, introMonthlyAmount: 199, ramTamerAnnualAmount: 1799, ramTamerSixMonthAmount: 1199, ramTamerMonthlyAmount: 249 },
  cad: { currency: 'cad', symbol: 'CA$', symbolPosition: 'prefix', zeroDecimal: false, annualAmount: 4999, sixMonthAmount: 3299, monthlyAmount: 799, introMonthlyAmount: 299, ramTamerAnnualAmount: 2699, ramTamerSixMonthAmount: 1799, ramTamerMonthlyAmount: 349 },
  aud: { currency: 'aud', symbol: 'A$', symbolPosition: 'prefix', zeroDecimal: false, annualAmount: 5499, sixMonthAmount: 3699, monthlyAmount: 899, introMonthlyAmount: 299, ramTamerAnnualAmount: 2999, ramTamerSixMonthAmount: 1999, ramTamerMonthlyAmount: 399 },
  nzd: { currency: 'nzd', symbol: 'NZ$', symbolPosition: 'prefix', zeroDecimal: false, annualAmount: 5999, sixMonthAmount: 3999, monthlyAmount: 999, introMonthlyAmount: 299, ramTamerAnnualAmount: 3299, ramTamerSixMonthAmount: 2199, ramTamerMonthlyAmount: 449 },
  chf: { currency: 'chf', symbol: 'CHF ', symbolPosition: 'prefix', zeroDecimal: false, annualAmount: 3299, sixMonthAmount: 2199, monthlyAmount: 549, introMonthlyAmount: 199, ramTamerAnnualAmount: 1699, ramTamerSixMonthAmount: 1099, ramTamerMonthlyAmount: 249 },
  jpy: { currency: 'jpy', symbol: '¥', symbolPosition: 'prefix', zeroDecimal: true, annualAmount: 5480, sixMonthAmount: 3680, monthlyAmount: 880, introMonthlyAmount: 290, ramTamerAnnualAmount: 2999, ramTamerSixMonthAmount: 1999, ramTamerMonthlyAmount: 399 }
};

// GBP plan prices in pounds, derived from PRICING_BY_CURRENCY so no other code hardcodes them (audit P3-3).
const formatGbp = (pounds) => `£${Number(pounds).toFixed(2)}`;
const GBP_PLAN_PRICES = Object.freeze({
  introMonthly: PRICING_BY_CURRENCY.gbp.introMonthlyAmount / 100,
  monthly: PRICING_BY_CURRENCY.gbp.monthlyAmount / 100,
  sixMonth: PRICING_BY_CURRENCY.gbp.sixMonthAmount / 100,
  annual: PRICING_BY_CURRENCY.gbp.annualAmount / 100,
  suiteAnnual: PRICING_BY_CURRENCY.gbp.suiteAnnualAmount / 100
});

const COUNTRY_TO_CURRENCY = {
  GB: 'gbp', UK: 'gbp', IM: 'gbp', JE: 'gbp', GG: 'gbp',
  US: 'usd', PR: 'usd', GU: 'usd', VI: 'usd',
  CA: 'cad', AU: 'aud', NZ: 'nzd', CH: 'chf', LI: 'chf', JP: 'jpy',
  DE: 'eur', FR: 'eur', ES: 'eur', IT: 'eur', NL: 'eur', BE: 'eur', AT: 'eur', IE: 'eur', PT: 'eur', FI: 'eur', GR: 'eur', LU: 'eur'
};

const COUNTRY_TO_LANG = {
  DE: 'de', AT: 'de', CH: 'de', FR: 'fr', BE: 'fr', ES: 'es', MX: 'es', IT: 'it', PT: 'pt', BR: 'pt', NL: 'nl', JP: 'ja'
};

function countryToFlag(countryCode) {
  const cc = (countryCode || 'GB').toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return '🇬🇧';
  return String.fromCodePoint(...[...cc].map((c) => 0x1f1e6 - 65 + c.charCodeAt(0)));
}

function formatAmount(amountMinor, cfg) {
  const numStr = cfg.zeroDecimal
    ? Math.round(amountMinor).toLocaleString('en-US')
    : (amountMinor / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return cfg.symbolPosition === 'suffix' ? `${numStr}${cfg.symbol}` : `${cfg.symbol}${numStr}`;
}

function ownProp(obj, key) {
  return obj && typeof obj === 'object' && Object.hasOwn(obj, key) ? obj[key] : undefined;
}

function buildLocalizedPricing(countryCode = 'GB', overrideCurrency) {
  const cc = (countryCode || 'GB').toUpperCase();
  const currKey = (overrideCurrency || ownProp(COUNTRY_TO_CURRENCY, cc) || 'gbp').toLowerCase();
  const cfg = ownProp(PRICING_BY_CURRENCY, currKey) || PRICING_BY_CURRENCY.gbp;

  const divisor = cfg.zeroDecimal ? 1 : 100;
  const annualMonthlyEq = Math.round(cfg.annualAmount / 12);
  const sixMonthMonthlyEq = Math.round(cfg.sixMonthAmount / 6);

  const fullYearAtMonthly = cfg.monthlyAmount * 12;
  const annualSavingsAmount = Math.max(0, fullYearAtMonthly - cfg.annualAmount);
  const sixMonthsAtMonthly = cfg.monthlyAmount * 6;
  const sixMonthSavingsAmount = Math.max(0, sixMonthsAtMonthly - cfg.sixMonthAmount);
  const introSavingsAmount = Math.max(0, cfg.monthlyAmount - cfg.introMonthlyAmount);

  const ramAnnualMonthlyEq = Math.round(cfg.ramTamerAnnualAmount / 12);
  const ramSixMonthMonthlyEq = Math.round(cfg.ramTamerSixMonthAmount / 6);

  // Suite amounts live in PRICING_BY_CURRENCY; other currencies derive from the annual price.
  const suiteAnnualAmount = cfg.suiteAnnualAmount || Math.round(cfg.annualAmount * 1.5);
  const suiteStandaloneAnchorAmount = cfg.suiteStandaloneAnchorAmount || Math.round(suiteAnnualAmount * 1.83);
  const suiteAnnualMonthlyEq = Math.round(suiteAnnualAmount / 12);

  return {
    country: cc,
    countryFlag: countryToFlag(cc),
    language: ownProp(COUNTRY_TO_LANG, cc) || 'en',
    currency: cfg.currency,
    currencyCode: cfg.currency.toUpperCase(),
    symbol: cfg.symbol,
    symbolPosition: cfg.symbolPosition,
    zeroDecimal: cfg.zeroDecimal,
    divisor,
    annualAmount: cfg.annualAmount,
    sixMonthAmount: cfg.sixMonthAmount,
    monthlyAmount: cfg.monthlyAmount,
    introMonthlyAmount: cfg.introMonthlyAmount,
    suiteAnnualAmount,
    suiteStandaloneAnchorAmount,
    suiteAnnualMonthlyEqAmount: suiteAnnualMonthlyEq,
    suiteSavingsAmount: Math.max(0, suiteStandaloneAnchorAmount - suiteAnnualAmount),
    suiteSavingsPercent: 45,
    suiteAnnualFormatted: formatAmount(suiteAnnualAmount, cfg),
    suiteStandaloneAnchorFormatted: formatAmount(suiteStandaloneAnchorAmount, cfg),
    suiteAnnualMonthlyEqFormatted: formatAmount(suiteAnnualMonthlyEq, cfg),
    suiteSavingsFormatted: formatAmount(Math.max(0, suiteStandaloneAnchorAmount - suiteAnnualAmount), cfg),
    annualMonthlyEqAmount: annualMonthlyEq,
    sixMonthMonthlyEqAmount: sixMonthMonthlyEq,
    annualSavingsAmount,
    sixMonthSavingsAmount,
    introSavingsAmount,
    annualSavingsPercent: 50,
    sixMonthSavingsPercent: 33,
    annualFormatted: formatAmount(cfg.annualAmount, cfg),
    sixMonthFormatted: formatAmount(cfg.sixMonthAmount, cfg),
    monthlyFormatted: formatAmount(cfg.monthlyAmount, cfg),
    introMonthlyFormatted: formatAmount(cfg.introMonthlyAmount, cfg),
    annualMonthlyEqFormatted: formatAmount(annualMonthlyEq, cfg),
    sixMonthMonthlyEqFormatted: formatAmount(sixMonthMonthlyEq, cfg),
    annualSavingsFormatted: formatAmount(annualSavingsAmount, cfg),
    sixMonthSavingsFormatted: formatAmount(sixMonthSavingsAmount, cfg),
    introSavingsFormatted: formatAmount(introSavingsAmount, cfg),
    fullYearAtMonthlyFormatted: formatAmount(fullYearAtMonthly, cfg),
    sixMonthsAtMonthlyFormatted: formatAmount(sixMonthsAtMonthly, cfg),
    ramTamerAnnualAmount: cfg.ramTamerAnnualAmount,
    ramTamerSixMonthAmount: cfg.ramTamerSixMonthAmount,
    ramTamerMonthlyAmount: cfg.ramTamerMonthlyAmount,
    ramTamerAnnualFormatted: formatAmount(cfg.ramTamerAnnualAmount, cfg),
    ramTamerSixMonthFormatted: formatAmount(cfg.ramTamerSixMonthAmount, cfg),
    ramTamerMonthlyFormatted: formatAmount(cfg.ramTamerMonthlyAmount, cfg),
    ramTamerAnnualMonthlyEqFormatted: formatAmount(ramAnnualMonthlyEq, cfg),
    ramTamerSixMonthMonthlyEqFormatted: formatAmount(ramSixMonthMonthlyEq, cfg)
  };
}

function resolvePricingForRequest(req, parsedUrl, body = {}) {
  const qCountry = parsedUrl?.searchParams?.get('country') || body?.country;
  const qCurrency = parsedUrl?.searchParams?.get('currency') || body?.currency;
  const headerCountry =
    req.headers['cf-ipcountry'] ||
    req.headers['x-vercel-ip-country'] ||
    req.headers['x-country-code'] ||
    'GB';
  const country = String(qCountry || headerCountry || 'GB').trim().toUpperCase();
  return buildLocalizedPricing(country.length === 2 ? country : 'GB', qCurrency);
}

// ============================================================================
// Direct Stripe REST API Helper (Pinned to 2024-06-20 for PaymentIntent expand)
// ============================================================================
function flattenStripeParams(obj, prefix = '', res = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj || {})) {
    if (v === undefined || v === null) continue;
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    const keyName = prefix ? `${prefix}[${k}]` : k;
    if (Array.isArray(v)) {
      v.forEach((item, idx) => {
        if (typeof item === 'object' && item !== null) {
          flattenStripeParams(item, `${keyName}[${idx}]`, res);
        } else if (item !== undefined && item !== null) {
          res.append(`${keyName}[${idx}]`, String(item));
        }
      });
    } else if (typeof v === 'object') {
      flattenStripeParams(v, keyName, res);
    } else {
      res.append(keyName, String(v));
    }
  }
  return res;
}

async function stripeRequest(method, endpoint, params, options = {}) {
  if (!STRIPE_SECRET_KEY) {
    throw new Error('Stripe is not configured on this server.');
  }
  const cleanEndpoint = endpoint.replace(/^\/+/, '');
  let url = `${STRIPE_API_BASE}/${cleanEndpoint}`;
  const headers = {
    Authorization: `Bearer ${STRIPE_SECRET_KEY}`,
    'Stripe-Version': '2024-06-20',
    'User-Agent': 'SweeprDeepblock/1.0 (+https://sweeprdeepblock.com)'
  };
  if (method === 'POST') {
    headers['Idempotency-Key'] = options.idempotencyKey || crypto.randomUUID();
  }
  const timeoutMs = Number(options.timeoutMs) || 10000;
  const maxRetries = options.maxRetries !== undefined ? Number(options.maxRetries) : 2;
  const fetchOpts = { method, headers };

  if (params && Object.keys(params).length > 0) {
    const encoded = flattenStripeParams(params).toString();
    if (method === 'GET' || method === 'DELETE') {
      url += (url.includes('?') ? '&' : '?') + encoded;
    } else {
      headers['Content-Type'] = 'application/x-www-form-urlencoded';
      fetchOpts.body = encoded;
    }
  }

  let lastErr = null;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(url, {
        ...fetchOpts,
        signal: AbortSignal.timeout(timeoutMs)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if ((res.status === 429 || res.status === 502 || res.status === 503 || res.status === 504) && attempt < maxRetries) {
          const delayMs = Math.min(2000, 150 * Math.pow(2, attempt) + Math.floor(Math.random() * 80));
          await new Promise((r) => setTimeout(r, delayMs));
          continue;
        }
        const err = new Error(data?.error?.message || `Stripe error (${res.status})`);
        err.code = data?.error?.code;
        err.type = data?.error?.type;
        err.status = res.status;
        throw err;
      }
      return data;
    } catch (err) {
      lastErr = err;
      if (err.status && err.status >= 400 && err.status < 500 && err.status !== 429) {
        throw err;
      }
      if (attempt < maxRetries) {
        const delayMs = Math.min(2000, 150 * Math.pow(2, attempt) + Math.floor(Math.random() * 80));
        await new Promise((r) => setTimeout(r, delayMs));
        continue;
      }
      throw err;
    }
  }
  throw lastErr || new Error('Stripe request failed.');
}

let cachedMainProductId = STRIPE_PRODUCT_MAIN || null;
async function getStripeProductId() {
  if (cachedMainProductId) return cachedMainProductId;
  const list = await stripeRequest('GET', 'products', { active: true, limit: 10 });
  const match = (list.data || []).find((p) => /deepblock/i.test(p.name)) || (list.data || [])[0];
  if (match) {
    cachedMainProductId = match.id;
    return match.id;
  }
  const created = await stripeRequest('POST', 'products', {
    name: 'SWEEPR Deepblock Pro',
    description: 'SWEEPR Deepblock Pro: Ad & Video Shield, Cookie Auto-Closer, URL Tracker Stripper and Tab & RAM Tamer'
  });
  cachedMainProductId = created.id;
  return created.id;
}

let cachedRamTamerProductId = STRIPE_PRODUCT_RAM_TAMER || null;
async function getStripeRamTamerProductId() {
  if (cachedRamTamerProductId) return cachedRamTamerProductId;
  try {
    const list = await stripeRequest('GET', 'products', { active: true, limit: 20 });
    const match = (list.data || []).find((p) => /ram.*tamer|tab.*tamer/i.test(p.name));
    if (match) {
      cachedRamTamerProductId = match.id;
      return match.id;
    }
    const created = await stripeRequest('POST', 'products', {
      name: 'Tab & RAM Tamer: Browser Speed & Memory Optimizer',
      description: 'Automatic background tab hibernation, memory leak guard & browser crash tab recovery add-on'
    });
    cachedRamTamerProductId = created.id;
    return created.id;
  } catch {
    return getStripeProductId();
  }
}

const cachedIntroCoupons = new Map();
async function getOrCreateIntroCoupon(currency, discountAmount) {
  const normCurr = (currency || 'gbp').toLowerCase();
  const couponId = `sweepr_intro_${normCurr}_${discountAmount}`;
  if (cachedIntroCoupons.has(couponId)) return cachedIntroCoupons.get(couponId);
  try {
    const existing = await stripeRequest('GET', `coupons/${encodeURIComponent(couponId)}`);
    if (existing && existing.id) {
      cachedIntroCoupons.set(couponId, existing.id);
      return existing.id;
    }
  } catch {}
  try {
    const created = await stripeRequest('POST', 'coupons', {
      id: couponId,
      currency: normCurr,
      amount_off: discountAmount,
      duration: 'once',
      name: 'Introductory 1st-Month Offer'
    });
    cachedIntroCoupons.set(couponId, created.id);
    return created.id;
  } catch (createErr) {
    // Another request may have created the coupon a moment ago: look it up once more.
    try {
      const retry = await stripeRequest('GET', `coupons/${encodeURIComponent(couponId)}`);
      if (retry && retry.id) {
        cachedIntroCoupons.set(couponId, retry.id);
        return retry.id;
      }
    } catch {}
    // STRIPE_COUPON is a fixed GBP amount_off coupon. Never attach it to another currency (TR-92).
    if (normCurr === 'gbp' && STRIPE_COUPON && STRIPE_COUPON !== couponId) return STRIPE_COUPON;
    console.error(`[intro-coupon] could not get or create ${couponId}: ${createErr && createErr.message ? createErr.message : createErr}`);
    return '';
  }
}

function verifyStripeWebhookSignature(rawBody, sigHeader, secret, toleranceSeconds = 300) {
  if (!sigHeader || !secret) return false;
  const parts = sigHeader.split(',').reduce((acc, part) => {
    const [k, v] = part.trim().split('=');
    if (k && v) {
      if (!acc[k]) acc[k] = [];
      acc[k].push(v);
    }
    return acc;
  }, {});
  const timestamp = parts.t && parts.t[0];
  const signatures = parts.v1 || [];
  if (!timestamp || signatures.length === 0) return false;
  const tsNum = Number(timestamp);
  const nowSec = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(tsNum) || (toleranceSeconds > 0 && Math.abs(nowSec - tsNum) > toleranceSeconds)) {
    return false;
  }
  const signedPayload = `${timestamp}.${rawBody}`;
  const expected = crypto.createHmac('sha256', secret).update(signedPayload, 'utf8').digest('hex');
  return signatures.some((sig) => {
    try {
      return crypto.timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(expected, 'hex'));
    } catch {
      return false;
    }
  });
}

// ============================================================================
// Central SWEEPR CRM Sync, Dead-Letter Retry Queue & Local Account Store
// ============================================================================
const crm = new SweeprCrmClient({
  projectId: 'deepblock',
  crmUrl: SWEEPR_CRM_URL,
  apiKey: SWEEPR_CRM_API_KEY,
  adminPassword: CRM_ADMIN_PASSWORD
});

const crmSyncDlq = [];
const MAX_CRM_DLQ_SIZE = 250;
function enqueueCrmDlq(task) {
  if (crmSyncDlq.length >= MAX_CRM_DLQ_SIZE) {
    crmSyncDlq.shift();
  }
  crmSyncDlq.push({ ...task, attempts: (task.attempts || 0) + 1, queuedAt: Date.now() });
}

function safeCompareSecret(a, b) {
  if (!a || !b) return false;
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function buildDeepblockHealthSnapshot() {
  const sorted = [...sliMetrics.recentLatenciesMs].sort((a, b) => a - b);
  const p95LatencyMs = sorted.length > 0 ? sorted[Math.floor(sorted.length * 0.95)] : 0;
  const availabilityPct =
    sliMetrics.totalRequests > 0
      ? +(((sliMetrics.totalRequests - sliMetrics.error5xxCount) / sliMetrics.totalRequests) * 100).toFixed(3)
      : 100;
  const degraded = Date.now() < crm.circuitOpenUntil || crmSyncDlq.length > 25 || availabilityPct < 99.0;
  return {
    service_id: 'sweepr-deepblock',
    project_id: 'deepblock',
    status: degraded ? 'degraded' : 'ok',
    uptime_sec: Math.floor((Date.now() - sliMetrics.startedAt) / 1000),
    dlq_depth: crmSyncDlq.length,
    cmo_running: global.__cmoRunningJob ? 1 : 0,
    cmo_queued: Array.isArray(global.__cmoAutomationQueue) ? global.__cmoAutomationQueue.length : 0,
    sli: {
      availabilityPct,
      p95LatencyMs,
      totalRequests: sliMetrics.totalRequests,
      error5xxCount: sliMetrics.error5xxCount,
      crmCircuitOpen: Date.now() < crm.circuitOpenUntil
    },
    extra: {
      cmo_running_id: global.__cmoRunningJob?.id || null
    }
  };
}

async function flushCrmDlqNow() {
  if (crmSyncDlq.length === 0) return { flushed: 0, remaining: 0 };
  const batch = crmSyncDlq.splice(0, 10);
  let flushed = 0;
  for (const item of batch) {
    try {
      if (item.type === 'subscription_sync' && item.payload) {
        const res = await crm.syncSubscription(item.payload);
        if (!res.ok && item.attempts < 5) enqueueCrmDlq(item);
        else flushed++;
      } else if (item.type === 'billing_event' && item.payload) {
        const res = await crm.reportBillingEvent(item.payload);
        if (!res.ok && item.attempts < 5) enqueueCrmDlq(item);
        else flushed++;
      } else if (item.type === 'raw_webhook' && item.rawBody) {
        const res = await fetch(`${SWEEPR_CRM_URL}/api/webhooks/stripe/deepblock`, {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            ...(item.sig ? { 'stripe-signature': item.sig } : {})
          },
          body: item.rawBody,
          signal: AbortSignal.timeout(4000)
        });
        if (!res.ok && item.attempts < 5) enqueueCrmDlq(item);
        else flushed++;
      }
    } catch {
      if (item.attempts < 5) enqueueCrmDlq(item);
    }
  }
  return { flushed, remaining: crmSyncDlq.length };
}

const dlqFlushTimer = setInterval(() => {
  flushCrmDlqNow().catch(() => {});
}, 60000);
if (typeof dlqFlushTimer.unref === 'function') dlqFlushTimer.unref();

const sliMetrics = {
  startedAt: Date.now(),
  totalRequests: 0,
  error5xxCount: 0,
  checkoutRequests: 0,
  checkoutErrors: 0,
  webhookSignatureFailures: 0,
  recentLatenciesMs: []
};

function recordRequestLatency(durationMs, statusCode, isCheckout = false) {
  sliMetrics.totalRequests += 1;
  if (statusCode >= 500) sliMetrics.error5xxCount += 1;
  if (isCheckout) {
    sliMetrics.checkoutRequests += 1;
    if (statusCode >= 400) sliMetrics.checkoutErrors += 1;
  }
  sliMetrics.recentLatenciesMs.push(durationMs);
  if (sliMetrics.recentLatenciesMs.length > 200) {
    sliMetrics.recentLatenciesMs.shift();
  }
}

function crmHeaders() {
  return crm.headers();
}

function reportToSweeprCrm(pathAndQuery, body) {
  try {
    fetch(`${SWEEPR_CRM_URL}${pathAndQuery}`, {
      method: 'POST',
      headers: crmHeaders(),
      body: JSON.stringify({ project_id: 'deepblock', ...body }),
      signal: AbortSignal.timeout(4000)
    }).catch(() => {});
  } catch {}
}

async function requestSweeprCrm(pathAndQuery, { method = 'GET', body, extraHeaders = {} } = {}) {
  try {
    const res = await fetch(`${SWEEPR_CRM_URL}${pathAndQuery}`, {
      method,
      headers: { ...crmHeaders(), ...extraHeaders },
      body: body !== undefined ? JSON.stringify({ project_id: 'deepblock', ...body }) : undefined,
      signal: AbortSignal.timeout(4000)
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 502, data: { error: err?.message || 'crm_unreachable' } };
  }
}

// Audit P1-21 (TR-143): the support forms attach browser, OS, extension version and plan so the
// first reply is not a question. The CRM /api/support/contact schema is not yet confirmed to
// accept new fields, so (per TR-143) they travel as a plain block at the end of `message` and the
// ticket payload keeps its existing keys. Values are sanitised here, whatever the client sent:
// single line, safe characters only, capped at 80 chars, and any licence-key-shaped text removed.
const SUPPORT_CONTEXT_FIELDS = [
  ['browser', 'Browser'],
  ['os', 'OS'],
  ['extension_version', 'Extension version'],
  ['plan_state', 'Plan'],
  ['site_access', 'Site access']
];

function cleanSupportContextValue(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/[^\w .,:()\/+\-\[\]]+/g, ' ')
    .replace(/SWEEPR[\s_-]*[A-Z0-9]{2,8}(?:[\s_-]*[A-Z0-9]{4}){3}/gi, '[key removed]')
    .replace(/SWEEPR-[A-Z0-9-]{4,}/gi, '[key removed]')
    .replace(/ptk_[A-Za-z0-9_-]{6,}/gi, '[key removed]')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80)
    .trim();
}

function buildSupportContextBlock(data) {
  const lines = [];
  for (const [key, label] of SUPPORT_CONTEXT_FIELDS) {
    const value = cleanSupportContextValue(data && data[key]);
    if (!value) continue;
    if (key === 'os' && value === 'browser_extension') continue; // old extension builds send this placeholder
    lines.push(`${label}: ${value}`);
  }
  return lines.length ? `\n\n--- Sent with this message ---\n${lines.join('\n')}` : '';
}

// Audit P1-3: shared by /api/support and the portal refund request. Sends the ticket to the CRM, or
// queues it in the support DLQ when the CRM is down. Returns { status, body } for sendJson.
async function submitSupportTicket(ticketPayload) {
  const crmRes = await requestSweeprCrm('/api/support/contact', {
    method: 'POST',
    body: ticketPayload
  });
  const fallbackTicketNo = 'DB-' + crypto.randomInt(100000, 999999);
  if (crmRes.ok) {
    return {
      status: 200,
      body: {
        ok: true,
        ticket_number: crmRes.data?.ticket_number || crmRes.data?.id || fallbackTicketNo,
        ...(crmRes.data && typeof crmRes.data === 'object' ? crmRes.data : {})
      }
    };
  }
  try {
    let existingQueue = [];
    if (fs.existsSync(SUPPORT_DLQ_FILE)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(SUPPORT_DLQ_FILE, 'utf8'));
        if (Array.isArray(parsed)) existingQueue = parsed;
      } catch {}
    }
    existingQueue.push({
      ticket_number: fallbackTicketNo,
      queuedAt: new Date().toISOString(),
      crmStatus: crmRes.status || 0,
      payload: ticketPayload
    });
    fs.mkdirSync(path.dirname(SUPPORT_DLQ_FILE), { recursive: true });
    const tmpDlq = `${SUPPORT_DLQ_FILE}.tmp`;
    fs.writeFileSync(tmpDlq, JSON.stringify(existingQueue, null, 2), 'utf8');
    fs.renameSync(tmpDlq, SUPPORT_DLQ_FILE);
    return {
      status: 202,
      body: { ok: true, queued: true, ticket_number: fallbackTicketNo, message: 'Support request queued for delivery.' }
    };
  } catch {
    return {
      status: 503,
      body: {
        ok: false,
        error: 'support_unavailable',
        message: 'Support ticketing is temporarily unavailable. Please try again shortly.'
      }
    };
  }
}

async function syncSubscriptionWithSweeprCrm(acc, { amountCents, currency = 'gbp', ref, notes, canceledAt, cancelReason, skipInvoice } = {}) {
  if (!acc || !acc.email) return acc;
  const syncPayload = {
    email: acc.email,
    name: acc.name || undefined,
    country: acc.country || 'GB',
    plan: acc.plan || 'annual',
    status: acc.status || 'active',
    amountCents: amountCents ?? 5999,
    currency,
    stripeCustomerId: acc.stripe_customer_id || undefined,
    stripeSubscriptionId: acc.stripe_subscription_id || undefined,
    licenseKey: acc.licenseKey,
    cancelAtPeriodEnd: Boolean(acc.cancelAtPeriodEnd),
    ...(canceledAt !== undefined ? { canceledAt } : {}),
    ...(cancelReason ? { cancelReason } : {}),
    ...(skipInvoice !== undefined ? { skipInvoice } : {}),
    addons: acc.ramTamerAddon ? ['ram_tamer'] : [],
    ref: ref || acc.ref || undefined,
    notes: notes || `Synced from SWEEPR Deepblock (${acc.licenseKey})`
  };
  try {
    const crmRes = await crm.syncSubscription(syncPayload);
    if (crmRes.ok && crmRes.data) {
      const rawCrmKey = crmRes.data.license_key ? String(crmRes.data.license_key).trim().toUpperCase() : '';
      const crmKey = HIGH_ENTROPY_LICENSE_KEY_RE.test(rawCrmKey) ? rawCrmKey : '';
      if (crmKey && crmKey !== acc.licenseKey) {
        if (acc.licenseKey) {
          licenses.delete(acc.licenseKey);
          licenses.delete(acc.licenseKey.toUpperCase());
        }
        acc.licenseKey = crmKey;
      }
      if (crmRes.data.account_id) {
        acc.crm_account_id = crmRes.data.account_id;
        accountsById.set(crmRes.data.account_id, acc);
      }
      if ((acc.status === 'active' || acc.status === 'trialing') && HIGH_ENTROPY_LICENSE_KEY_RE.test(String(acc.licenseKey || ''))) {
        const upperKey = acc.licenseKey.toUpperCase();
        licenses.set(upperKey, acc);
        licenses.set(acc.licenseKey, acc);
      }
    } else if (!crmRes.ok) {
      enqueueCrmDlq({ type: 'subscription_sync', payload: syncPayload });
    }
  } catch {
    enqueueCrmDlq({ type: 'subscription_sync', payload: syncPayload });
  }
  return acc;
}

async function reportBillingEventWithDlq(payload) {
  try {
    const crmRes = await crm.reportBillingEvent(payload);
    if (!crmRes.ok) {
      enqueueCrmDlq({ type: 'billing_event', payload });
    }
    return crmRes;
  } catch {
    enqueueCrmDlq({ type: 'billing_event', payload });
    return { ok: false };
  }
}

const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(__dirname, 'data');
const WEBHOOK_DEDUPE_STORE_PATH = path.join(DATA_DIR, 'processed-webhooks.json');
const CONSUMED_UPGRADE_SESSIONS_PATH = path.join(DATA_DIR, 'consumed-upgrade-sessions.json');
const licenses = new Map();
const negativeLicenseCache = new Map();
const accountsById = new Map();
const accountsByEmail = new Map();
const accountsBySubscriptionId = new Map();
const usedIntroDiscountEmails = new Set();
const processedWebhookEventIds = new Set();
const consumedUpgradeSessionIds = new Set();
const inFlightUpgradeSessionIds = new Set();
try {
  if (fs.existsSync(WEBHOOK_DEDUPE_STORE_PATH)) {
    const savedIds = JSON.parse(fs.readFileSync(WEBHOOK_DEDUPE_STORE_PATH, 'utf8'));
    if (Array.isArray(savedIds)) {
      for (const id of savedIds.slice(-5000)) {
        if (typeof id === 'string') processedWebhookEventIds.add(id);
      }
    }
  }
} catch {}
try {
  if (fs.existsSync(CONSUMED_UPGRADE_SESSIONS_PATH)) {
    const savedSessions = JSON.parse(fs.readFileSync(CONSUMED_UPGRADE_SESSIONS_PATH, 'utf8'));
    if (Array.isArray(savedSessions)) {
      for (const sid of savedSessions.slice(-5000)) {
        if (typeof sid === 'string' && sid) consumedUpgradeSessionIds.add(sid);
      }
    }
  }
} catch {}

function markUpgradeSessionConsumed(sessionId) {
  if (!sessionId) return;
  if (consumedUpgradeSessionIds.size >= 5000) {
    const oldest = consumedUpgradeSessionIds.values().next().value;
    if (oldest) consumedUpgradeSessionIds.delete(oldest);
  }
  consumedUpgradeSessionIds.add(sessionId);
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmpPath = `${CONSUMED_UPGRADE_SESSIONS_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(Array.from(consumedUpgradeSessionIds)), 'utf8');
    fs.renameSync(tmpPath, CONSUMED_UPGRADE_SESSIONS_PATH);
  } catch {}
}

function markWebhookEventProcessed(eventId) {
  if (!eventId) return;
  if (processedWebhookEventIds.size >= 5000) {
    const oldest = processedWebhookEventIds.values().next().value;
    if (oldest) processedWebhookEventIds.delete(oldest);
  }
  processedWebhookEventIds.add(eventId);
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmpPath = `${WEBHOOK_DEDUPE_STORE_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(Array.from(processedWebhookEventIds)), 'utf8');
    fs.renameSync(tmpPath, WEBHOOK_DEDUPE_STORE_PATH);
  } catch {}
}

const MAX_DEVICES_PER_LICENSE = 5; // 1 primary device + 4 additional devices per paid subscription
const MAX_REFERRAL_BONUS_DAYS = 180; // Cap referral bonus Pro days per code / license (6 x 30 days)
// Test Lab blocking checks (P1-24): /tools/test-lab fetches these ad and tracker servers
// (no-cors, no cookies) to see if the visitor's blocker stops them. Only that page allows them.
const TEST_LAB_PROBE_ORIGINS = [
  'https://pagead2.googlesyndication.com',
  'https://securepubads.g.doubleclick.net',
  'https://sb.scorecardresearch.com',
  'https://static.hotjar.com'
];
const HIGH_ENTROPY_LICENSE_KEY_RE = /^SWEEPR-(?!TRIAL-)[A-Z0-9]{2,8}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/i;
const REFERRALS_FILE = path.join(DATA_DIR, 'referrals.json');
const TRIALS_FILE = path.join(DATA_DIR, 'trials.json');
const SUPPORT_DLQ_FILE = path.join(DATA_DIR, 'support-dlq.json');
const AB_STATE_FILE = path.join(DATA_DIR, 'ab-experiments-state.json');

let BUNDLED_MANIFEST_VERSION = '1.4.1';
try {
  const parsedMf = JSON.parse(fs.readFileSync(path.join(__dirname, 'extension', 'manifest.json'), 'utf8'));
  if (parsedMf && parsedMf.version) BUNDLED_MANIFEST_VERSION = String(parsedMf.version).trim();
} catch {}

// One source for the /ai-info fact sheet: the markdown below and website/ai-info.html (scripts/build-ai-info.mjs) both use it (TR-2, P1-26).
const FACT_SHEET = buildFactSheet({
  gbp: PRICING_BY_CURRENCY.gbp,
  maxDevices: MAX_DEVICES_PER_LICENSE,
  version: BUNDLED_MANIFEST_VERSION
});

function loadReferralsStore() {
  let store = { codes: {}, redemptions: [], trials: {}, licenseBonuses: {} };
  if (fs.existsSync(REFERRALS_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(REFERRALS_FILE, 'utf8'));
      if (parsed && typeof parsed === 'object') {
        store = {
          codes: parsed.codes && typeof parsed.codes === 'object' ? parsed.codes : {},
          redemptions: Array.isArray(parsed.redemptions) ? parsed.redemptions : [],
          trials: parsed.trials && typeof parsed.trials === 'object' ? parsed.trials : {},
          licenseBonuses: parsed.licenseBonuses && typeof parsed.licenseBonuses === 'object' ? parsed.licenseBonuses : {}
        };
      }
    } catch {}
  }
  return store;
}

function saveReferralsStore(store) {
  try {
    fs.mkdirSync(path.dirname(REFERRALS_FILE), { recursive: true });
    const tmpPath = `${REFERRALS_FILE}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tmpPath, REFERRALS_FILE);
  } catch {}
}

function loadTrialsStore() {
  let store = { byIdentityHash: {}, trials: {} };
  if (fs.existsSync(TRIALS_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(TRIALS_FILE, 'utf8'));
      if (parsed && typeof parsed === 'object') {
        store = {
          byIdentityHash: parsed.byIdentityHash && typeof parsed.byIdentityHash === 'object' ? parsed.byIdentityHash : {},
          trials: parsed.trials && typeof parsed.trials === 'object' ? parsed.trials : {}
        };
      }
    } catch {}
  }
  return store;
}

function saveTrialsStore(store) {
  try {
    fs.mkdirSync(path.dirname(TRIALS_FILE), { recursive: true });
    const tmpPath = `${TRIALS_FILE}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tmpPath, TRIALS_FILE);
  } catch {}
}

function hashTrialIdentity(kind, raw) {
  const val = String(raw || '').trim();
  if (!val) return '';
  return crypto.createHash('sha256').update(`sweepr_trial:${kind}:${val}`).digest('hex').slice(0, 32);
}

function getCappedReferralBonusDaysForKey(licenseKey, refStore = null) {
  const upperKey = String(licenseKey || '').trim().toUpperCase();
  if (!upperKey) return 0;
  const store = refStore || loadReferralsStore();
  const bonus = ownProp(store.licenseBonuses, upperKey);
  return Math.min(MAX_REFERRAL_BONUS_DAYS, Math.max(0, Number(bonus?.bonusDays || 0)));
}

function getEffectiveTrialExpiresMs(trialRec, refStore = null) {
  if (!trialRec || typeof trialRec !== 'object') return NaN;
  const baseMs = Number(trialRec.trialExpiresAt || Date.parse(trialRec.expiresAt || ''));
  if (!Number.isFinite(baseMs) || baseMs <= 0) return baseMs;
  const bonusDays = getCappedReferralBonusDaysForKey(trialRec.trialKey || trialRec.licenseKey || '', refStore);
  return baseMs + bonusDays * 86400000;
}

function applyReferralBonusToVerifyPayload(licenseKey, payload, alreadyAppliedDays = 0) {
  const upperKey = String(licenseKey || '').trim().toUpperCase();
  if (!upperKey || !payload || typeof payload !== 'object') return payload;
  const store = loadReferralsStore();
  const bonus = ownProp(store.licenseBonuses, upperKey);
  const bonusDays = Math.min(MAX_REFERRAL_BONUS_DAYS, Math.max(0, Number(bonus?.bonusDays || 0)));
  if (bonusDays <= 0) return payload;
  const unappliedDays = Math.max(0, bonusDays - Math.max(0, Number(alreadyAppliedDays || 0)));
  const baseMs =
    payload.expiresAt && !Number.isNaN(Date.parse(payload.expiresAt))
      ? Date.parse(payload.expiresAt)
      : bonus?.anchorAt && !Number.isNaN(Date.parse(bonus.anchorAt))
      ? Date.parse(bonus.anchorAt)
      : bonus?.updatedAt && !Number.isNaN(Date.parse(bonus.updatedAt))
      ? Date.parse(bonus.updatedAt)
      : Date.now();
  return {
    ...payload,
    bonusProDaysEarned: bonusDays,
    expiresAt: new Date(baseMs + unappliedDays * 86400000).toISOString()
  };
}

// Seed permanent Owner Pro License Key only when explicitly configured via env vars
const ownerEmailEnv = (process.env.OWNER_EMAIL || '').trim().toLowerCase();
const ownerLicenseKeyEnv = (process.env.OWNER_LICENSE_KEY || '').trim().toUpperCase();
if (ownerEmailEnv && HIGH_ENTROPY_LICENSE_KEY_RE.test(ownerLicenseKeyEnv)) {
  try {
    upsertLocalAccount({
      email: ownerEmailEnv,
      name: 'SWEEPR Owner',
      plan: 'annual',
      ramTamerAddon: true,
      status: 'active',
      licenseKey: ownerLicenseKeyEnv
    });
  } catch {}
}

// ============================================================================
// Zero-Dependency ISO/IEC 18004 SVG QR Code Generator (Byte Mode, ECC Level L)
// ============================================================================
const QR_CAPACITIES_L = [0, 17, 32, 53, 78, 106, 134, 154, 192, 230, 271];
const QR_TOTAL_CODEWORDS = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346];
const QR_EC_CODEWORDS_L = [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18];
const QR_NUM_BLOCKS_L = [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4];
const QR_ALIGNMENT_CENTERS = [
  [],
  [],
  [6, 18],
  [6, 22],
  [6, 26],
  [6, 30],
  [6, 34],
  [6, 22, 38],
  [6, 24, 42],
  [6, 26, 46],
  [6, 28, 50]
];

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const rem = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ rem[0];
    rem.copyWithin(0, 1);
    rem[ecLen - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecLen; j++) {
        rem[j] ^= gfMul(gen[j + 1], factor);
      }
    }
  }
  return rem;
}

function generateQrMatrix(text) {
  const bytes = Buffer.from(String(text || ''), 'utf8');
  let version = 1;
  while (version <= 10 && QR_CAPACITIES_L[version] < bytes.length) {
    version++;
  }
  if (version > 10) {
    throw new Error('QR payload exceeds Version 10 capacity');
  }

  const totalCodewords = QR_TOTAL_CODEWORDS[version];
  const ecPerBlock = QR_EC_CODEWORDS_L[version];
  const numBlocks = QR_NUM_BLOCKS_L[version];
  const totalDataCodewords = totalCodewords - ecPerBlock * numBlocks;

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >>> i) & 1);
    }
  };

  pushBits(0b0100, 4);
  pushBits(bytes.length, version < 10 ? 8 : 16);
  for (let i = 0; i < bytes.length; i++) {
    pushBits(bytes[i], 8);
  }

  const maxBits = totalDataCodewords * 8;
  const terminator = Math.min(4, maxBits - bits.length);
  pushBits(0, terminator);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataBytes = new Uint8Array(totalDataCodewords);
  for (let i = 0; i < bits.length / 8; i++) {
    let b = 0;
    for (let j = 0; j < 8; j++) {
      b = (b << 1) | bits[i * 8 + j];
    }
    dataBytes[i] = b;
  }
  const padBytes = [0xec, 0x11];
  for (let i = bits.length / 8, p = 0; i < totalDataCodewords; i++, p ^= 1) {
    dataBytes[i] = padBytes[p];
  }

  const baseBlockDataLen = Math.floor(totalDataCodewords / numBlocks);
  const extraBlocks = totalDataCodewords % numBlocks;
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let b = 0; b < numBlocks; b++) {
    const len = baseBlockDataLen + (b >= numBlocks - extraBlocks ? 1 : 0);
    const block = dataBytes.subarray(offset, offset + len);
    offset += len;
    dataBlocks.push(block);
    ecBlocks.push(rsEncode(block, ecPerBlock));
  }

  const finalCodewords = [];
  const maxBlockLen = baseBlockDataLen + (extraBlocks > 0 ? 1 : 0);
  for (let i = 0; i < maxBlockLen; i++) {
    for (let b = 0; b < numBlocks; b++) {
      if (i < dataBlocks[b].length) finalCodewords.push(dataBlocks[b][i]);
    }
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (let b = 0; b < numBlocks; b++) {
      finalCodewords.push(ecBlocks[b][i]);
    }
  }

  const size = version * 4 + 17;
  const modules = Array.from({ length: size }, () => new Uint8Array(size));
  const isFunction = Array.from({ length: size }, () => new Uint8Array(size));

  const setFunctionModule = (r, c, dark) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    modules[r][c] = dark ? 1 : 0;
    isFunction[r][c] = 1;
  };

  const drawFinder = (r, c) => {
    for (let dy = -1; dy <= 7; dy++) {
      for (let dx = -1; dx <= 7; dx++) {
        const dist = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
        const dark = dist !== 2 && dist !== 4;
        setFunctionModule(r + dy, c + dx, dark);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    setFunctionModule(6, i, i % 2 === 0);
    setFunctionModule(i, 6, i % 2 === 0);
  }

  const align = QR_ALIGNMENT_CENTERS[version];
  for (let i = 0; i < align.length; i++) {
    for (let j = 0; j < align.length; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === align.length - 1) || (i === align.length - 1 && j === 0)) {
        continue;
      }
      const cr = align[i];
      const cc = align[j];
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const dist = Math.max(Math.abs(dx), Math.abs(dy));
          setFunctionModule(cr + dy, cc + dx, dist !== 1);
        }
      }
    }
  }

  setFunctionModule(size - 8, 8, true);
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      setFunctionModule(8, i, false);
      setFunctionModule(i, 8, false);
    }
  }
  for (let i = 0; i < 8; i++) {
    setFunctionModule(size - 1 - i, 8, false);
    setFunctionModule(8, size - 1 - i, false);
  }

  let bitIdx = 0;
  const totalBits = finalCodewords.length * 8;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        const upward = ((right + 1) & 2) === 0;
        const r = upward ? size - 1 - vert : vert;
        if (!isFunction[r][c]) {
          let dark = false;
          if (bitIdx < totalBits) {
            dark = ((finalCodewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) !== 0;
            bitIdx++;
          }
          if ((r + c) % 2 === 0) dark = !dark;
          modules[r][c] = dark ? 1 : 0;
        }
      }
    }
  }

  const formatBits = 0x77c4;
  for (let i = 0; i <= 5; i++) setFunctionModule(8, i, ((formatBits >>> i) & 1) !== 0);
  setFunctionModule(8, 7, ((formatBits >>> 6) & 1) !== 0);
  setFunctionModule(8, 8, ((formatBits >>> 7) & 1) !== 0);
  setFunctionModule(7, 8, ((formatBits >>> 8) & 1) !== 0);
  for (let i = 9; i < 15; i++) setFunctionModule(14 - i, 8, ((formatBits >>> i) & 1) !== 0);

  for (let i = 0; i < 8; i++) setFunctionModule(size - 1 - i, 8, ((formatBits >>> i) & 1) !== 0);
  for (let i = 8; i < 15; i++) setFunctionModule(8, size - 15 + i, ((formatBits >>> i) & 1) !== 0);
  setFunctionModule(size - 8, 8, true);

  return modules.map((row) => Array.from(row, (v) => v === 1));
}

function generateQrSvg(text, options = {}) {
  const matrix = generateQrMatrix(text);
  const margin = options.margin ?? 2;
  const darkColor = options.darkColor || '#0f172a';
  const lightColor = options.lightColor || '#ffffff';
  const size = matrix.length + margin * 2;
  let pathData = '';
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix.length; c++) {
      if (matrix[r][c]) {
        pathData += `M${c + margin},${r + margin}h1v1h-1z`;
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" role="img" aria-label="Sweepr DeepBlock QR pairing code"><rect width="${size}" height="${size}" fill="${lightColor}" rx="1.5"/><path d="${pathData}" fill="${darkColor}"/></svg>`;
}

const qrPairingTokens = new Map();
const qrPairingChallenges = new Map();

function cleanupExpiredQrStates() {
  const now = Date.now();
  for (const [k, v] of qrPairingTokens.entries()) {
    if (now > v.expiresAt + 60000) qrPairingTokens.delete(k);
  }
  for (const [k, v] of qrPairingChallenges.entries()) {
    if (now > v.expiresAt + 60000) qrPairingChallenges.delete(k);
  }
}
const qrCleanupInterval = setInterval(cleanupExpiredQrStates, 60000);
if (typeof qrCleanupInterval.unref === 'function') qrCleanupInterval.unref();

let stripeActiveSubsCache = { fetchedAt: 0, data: [], inflight: null };
async function getCachedActiveStripeSubs() {
  if (!STRIPE_SECRET_KEY) return [];
  const now = Date.now();
  if (now - stripeActiveSubsCache.fetchedAt < 60000) {
    return stripeActiveSubsCache.data;
  }
  if (stripeActiveSubsCache.inflight) {
    return stripeActiveSubsCache.inflight;
  }
  stripeActiveSubsCache.inflight = stripeRequest('GET', 'subscriptions', { status: 'active', limit: 100 })
    .then((res) => {
      const list = Array.isArray(res?.data) ? res.data : [];
      stripeActiveSubsCache = { fetchedAt: Date.now(), data: list, inflight: null };
      return list;
    })
    .catch(() => {
      stripeActiveSubsCache = { fetchedAt: Date.now(), data: stripeActiveSubsCache.data || [], inflight: null };
      return stripeActiveSubsCache.data;
    });
  return stripeActiveSubsCache.inflight;
}

// Audit P1-1: when a renewal payment fails (Stripe status past_due), Pro stays on for 7 days
// while Stripe retries the card. The grace is anchored on the failed renewal, never on "now".
const PAYMENT_GRACE_MS = 7 * 24 * 60 * 60 * 1000;
const PAST_DUE_GRACE_CACHE_TTL_MS = 10 * 60 * 1000;
const pastDueGraceCache = new Map(); // UPPER licence key -> { anchorMs, checkedAt }

function toEpochMs(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return n < 1e12 ? n * 1000 : n;
}

function findLocalAccountByLicenseKey(key) {
  const upperKey = String(key || '').trim().toUpperCase();
  if (!upperKey) return null;
  for (const acc of accountsById.values()) {
    if (acc && String(acc.licenseKey || '').toUpperCase() === upperKey) return acc;
  }
  return null;
}

function clearPaymentIssue(acc) {
  if (!acc) return;
  acc.paymentIssue = false;
  acc.paymentIssueSince = 0;
  if (acc.licenseKey) pastDueGraceCache.delete(String(acc.licenseKey).toUpperCase());
}

// The grace is anchored on the oldest unpaid (open) invoice of the past_due subscription, so it
// ends 7 days after the first failed payment however many billing periods Stripe opens after it.
// current_period_start is only used when Stripe lists no open invoice. Throws on any lookup error
// so the caller fails closed.
async function getPastDueAnchorFromStripe(sub) {
  if (!sub || sub.status !== 'past_due') return 0;
  const subId = String(sub.id || '').trim();
  if (!subId) throw new Error('past_due subscription has no id');
  const res = await stripeRequest(
    'GET',
    'invoices',
    { subscription: subId, status: 'open', limit: 100 },
    { timeoutMs: 4000, maxRetries: 0 }
  );
  if (!res || !Array.isArray(res.data)) throw new Error('invoice list unavailable');
  let oldestMs = 0;
  for (const inv of res.data) {
    const createdMs = toEpochMs(inv && inv.created);
    if (createdMs && (!oldestMs || createdMs < oldestMs)) oldestMs = createdMs;
  }
  return oldestMs || toEpochMs(sub.current_period_start);
}

function rememberPastDueAnchor(upperKey, anchorMs) {
  if (!upperKey) return;
  if (pastDueGraceCache.size >= 2000) {
    const firstKey = pastDueGraceCache.keys().next().value;
    if (firstKey) pastDueGraceCache.delete(firstKey);
  }
  pastDueGraceCache.set(upperKey, { anchorMs, checkedAt: Date.now() });
}

async function getPastDueGrace(key, acc, { liveSub = null, crmGraceUntil = 0 } = {}) {
  const fromCrm = toEpochMs(crmGraceUntil);
  if (fromCrm) return { graceUntil: fromCrm, inGrace: Date.now() < fromCrm };
  const upperKey = String(key || '').trim().toUpperCase();
  let anchorMs = toEpochMs(acc && acc.paymentIssueSince);
  if (!anchorMs && upperKey) {
    const cached = pastDueGraceCache.get(upperKey);
    if (cached && cached.anchorMs && Date.now() - cached.checkedAt < PAST_DUE_GRACE_CACHE_TTL_MS) {
      anchorMs = cached.anchorMs;
    }
  }
  if (!anchorMs && liveSub && liveSub.status === 'past_due') {
    try {
      anchorMs = await getPastDueAnchorFromStripe(liveSub);
    } catch {
      return null; // fail closed: no anchor we can trust
    }
    rememberPastDueAnchor(upperKey, anchorMs);
  }
  if (!anchorMs && HIGH_ENTROPY_LICENSE_KEY_RE.test(upperKey)) {
    const cached = pastDueGraceCache.get(upperKey);
    if (cached && Date.now() - cached.checkedAt < PAST_DUE_GRACE_CACHE_TTL_MS) {
      anchorMs = cached.anchorMs;
    } else if (STRIPE_SECRET_KEY) {
      try {
        let sub = null;
        if (acc && acc.stripe_subscription_id) {
          sub = await stripeRequest(
            'GET',
            `subscriptions/${encodeURIComponent(acc.stripe_subscription_id)}`,
            undefined,
            { timeoutMs: 4000, maxRetries: 0 }
          );
        }
        if (!sub || sub.status !== 'past_due') {
          const found = await stripeRequest(
            'GET',
            'subscriptions/search',
            { query: `metadata['license_key']:'${upperKey}'`, limit: 20 },
            { timeoutMs: 4000, maxRetries: 0 }
          );
          const subs = Array.isArray(found?.data) ? found.data : [];
          sub =
            subs.find(
              (s) => String(s?.metadata?.license_key || '').trim().toUpperCase() === upperKey && s?.status === 'past_due'
            ) || null;
        }
        anchorMs = await getPastDueAnchorFromStripe(sub);
      } catch {
        return null; // fail closed: a Stripe or invoice lookup error never grants grace
      }
      rememberPastDueAnchor(upperKey, anchorMs);
    }
  }
  if (!anchorMs) return null;
  if (acc && !acc.paymentIssueSince) {
    acc.paymentIssueSince = anchorMs;
    acc.paymentIssue = true;
  }
  const graceUntil = anchorMs + PAYMENT_GRACE_MS;
  return { graceUntil, inGrace: Date.now() < graceUntil };
}

// Audit P1-3: the portal shows the plan, the next charge date and amount, and a refund request for
// orders under 14 days. Every fact comes from Stripe; on any Stripe error the summary is null and
// the portal shows less. Nothing is guessed.
const PORTAL_REFUND_WINDOW_SEC = 14 * 24 * 60 * 60;
const PORTAL_PLAN_LABELS = Object.freeze({
  monthly: 'Monthly plan',
  six_month: '6-month plan',
  annual: 'Annual plan',
  suite_annual: 'Complete Suite plan'
});
const PORTAL_SUBSCRIPTION_STATUSES = new Set(['active', 'trialing', 'past_due', 'unpaid']);
const PORTAL_STRIPE_OPTS = Object.freeze({ timeoutMs: 4000, maxRetries: 0 });

function formatPortalAmount(amountMinor, currency) {
  const n = Number(amountMinor);
  if (!Number.isFinite(n) || n < 0) return null;
  const cur = String(currency || '').toLowerCase();
  const cfg = ownProp(PRICING_BY_CURRENCY, cur);
  if (cfg) return formatAmount(n, cfg);
  if (!/^[a-z]{3}$/.test(cur)) return null;
  return `${(n / 100).toFixed(2)} ${cur.toUpperCase()}`;
}

// Plan from what Stripe actually bills (interval), so a plan switched in the Stripe portal shows
// correctly even though subscription metadata.plan still holds the original plan.
function portalPlanFromStripeSub(sub, fallbackPlan) {
  const item = sub?.items?.data?.[0];
  const rec = item?.price?.recurring || item?.plan || null;
  const interval = String(rec?.interval || '');
  const count = Number(rec?.interval_count || 1);
  const metaPlan = String(sub?.metadata?.plan || fallbackPlan || '').toLowerCase();
  if (interval === 'year' && count === 1) return metaPlan === 'suite_annual' ? 'suite_annual' : 'annual';
  if (interval === 'month' && count === 6) return 'six_month';
  if (interval === 'month' && count === 1) return 'monthly';
  return Object.hasOwn(PORTAL_PLAN_LABELS, metaPlan) ? metaPlan : null;
}

function portalStripeCustomerOf(obj) {
  const id = typeof obj?.customer === 'string' ? obj.customer : String(obj?.customer?.id || '');
  return /^cus_[A-Za-z0-9]+$/.test(id) ? id : '';
}

// This account's Stripe subscription, with latest_invoice expanded. Same anchors as
// /api/portal/billing-session (audit P0-23): the stored subscription id, else the stored customer
// id, else the subscription that carries this account's licence key (and, when set, its email).
// Never a bare email search. When a customer id is stored, the subscription must belong to it.
// Throws on Stripe errors.
async function findPortalStripeSubscription(acc) {
  if (!acc || !STRIPE_SECRET_KEY) return null;
  const SUB_ID_RE = /^sub_[A-Za-z0-9]+$/;
  const storedCustomer = /^cus_[A-Za-z0-9]+$/.test(String(acc.stripe_customer_id || '')) ? String(acc.stripe_customer_id) : '';
  const accKey = String(acc.licenseKey || '').trim().toUpperCase();
  const accEmail = String(acc.email || '').trim().toLowerCase();
  let subId = SUB_ID_RE.test(String(acc.stripe_subscription_id || '')) ? String(acc.stripe_subscription_id) : '';
  if (!subId && storedCustomer) {
    const list = await stripeRequest(
      'GET',
      'subscriptions',
      { customer: storedCustomer, status: 'all', limit: 20 },
      PORTAL_STRIPE_OPTS
    );
    const subs = Array.isArray(list?.data) ? list.data : [];
    const match = subs.find((s) => {
      if (!PORTAL_SUBSCRIPTION_STATUSES.has(String(s?.status || ''))) return false;
      if (portalStripeCustomerOf(s) !== storedCustomer) return false;
      const metaKey = String(s?.metadata?.license_key || '').trim().toUpperCase();
      if (metaKey && accKey && metaKey !== accKey) return false;
      return SUB_ID_RE.test(String(s?.id || ''));
    });
    if (match) subId = String(match.id);
  }
  if (!subId) {
    if (!HIGH_ENTROPY_LICENSE_KEY_RE.test(accKey)) return null;
    const found = await stripeRequest(
      'GET',
      'subscriptions/search',
      { query: `metadata['license_key']:'${accKey}'`, limit: 20 },
      PORTAL_STRIPE_OPTS
    );
    const subs = Array.isArray(found?.data) ? found.data : [];
    const match = subs.find((s) => {
      if (String(s?.metadata?.license_key || '').trim().toUpperCase() !== accKey) return false;
      if (!PORTAL_SUBSCRIPTION_STATUSES.has(String(s?.status || ''))) return false;
      const metaEmail = String(s?.metadata?.email || '').trim().toLowerCase();
      if (metaEmail && metaEmail !== accEmail) return false;
      if (storedCustomer && portalStripeCustomerOf(s) !== storedCustomer) return false;
      return SUB_ID_RE.test(String(s?.id || ''));
    });
    if (!match) return null;
    subId = String(match.id);
  }
  const sub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(subId)}`, { expand: ['latest_invoice'] }, PORTAL_STRIPE_OPTS);
  if (!sub || sub.id !== subId) return null;
  if (storedCustomer && portalStripeCustomerOf(sub) !== storedCustomer) return null;
  return sub;
}

async function buildPortalBillingSummary(acc) {
  try {
    const sub = await findPortalStripeSubscription(acc);
    const status = String(sub?.status || '');
    if (!sub || !PORTAL_SUBSCRIPTION_STATUSES.has(status)) return null;
    const plan = portalPlanFromStripeSub(sub, acc?.plan);
    const periodEnd = Number(sub.current_period_end || sub.items?.data?.[0]?.current_period_end || 0);
    const cancelAtPeriodEnd = Boolean(sub.cancel_at_period_end);
    let currency = String(sub.currency || '').toLowerCase();
    let nextAmountMinor = null;
    if (!cancelAtPeriodEnd) {
      try {
        const upcoming = await stripeRequest('GET', 'invoices/upcoming', { subscription: sub.id }, PORTAL_STRIPE_OPTS);
        const due = Number(upcoming?.amount_due);
        if (upcoming && Number.isFinite(due) && due >= 0) {
          nextAmountMinor = due;
          if (upcoming.currency) currency = String(upcoming.currency).toLowerCase();
        }
      } catch {}
      const hasDiscount = Boolean(sub.discount) || (Array.isArray(sub.discounts) && sub.discounts.length > 0);
      if (nextAmountMinor === null && !hasDiscount) {
        const items = Array.isArray(sub.items?.data) ? sub.items.data : [];
        const total = items.reduce((sum, it) => sum + Number(it?.price?.unit_amount ?? NaN) * Number(it?.quantity || 1), 0);
        if (items.length > 0 && Number.isFinite(total) && total >= 0) nextAmountMinor = total;
      }
    }
    const inv = sub.latest_invoice && typeof sub.latest_invoice === 'object' ? sub.latest_invoice : null;
    const paidAt = Number(inv?.status_transitions?.paid_at || 0);
    const latestOrder =
      inv && inv.status === 'paid' && Number(inv.amount_paid) > 0 && paidAt > 0
        ? {
            id: String(inv.number || inv.id || ''),
            invoiceId: String(inv.id || ''),
            amountFormatted: formatPortalAmount(inv.amount_paid, inv.currency || currency),
            paidAt
          }
        : null;
    const refundUntil = latestOrder ? latestOrder.paidAt + PORTAL_REFUND_WINDOW_SEC : null;
    return {
      plan,
      planLabel: plan ? PORTAL_PLAN_LABELS[plan] : 'Pro plan',
      status,
      currentPeriodEnd: Number.isFinite(periodEnd) && periodEnd > 0 ? periodEnd : null,
      cancelAtPeriodEnd,
      currency: currency || null,
      nextAmountMinor,
      nextAmountFormatted: nextAmountMinor === null ? null : formatPortalAmount(nextAmountMinor, currency),
      latestOrder,
      refundEligible: Boolean(latestOrder && latestOrder.invoiceId && Math.floor(Date.now() / 1000) < refundUntil),
      refundUntil,
      canSwitchPlan: status === 'active' && !cancelAtPeriodEnd && plan !== null && plan !== 'suite_annual'
    };
  } catch (err) {
    console.error('[portal/billing-summary] Stripe lookup failed:', err?.status || '', err?.code || err?.message || 'unknown');
    return null;
  }
}

// Shared by /api/portal/billing-session, /api/portal/refund-request and /api/portal/resume. Only a
// session proven by the emailed 6-digit code (amr: 'otp', audit P0-23) counts; a licence key never
// does, and lookup/key/email fields in the request body are never read.
async function resolveOtpSessionAccount(req) {
  const sess = verifySessionCookie(req);
  if (!sess || sess.amr !== 'otp' || !sess.sub) return null;
  const sessEmail = String(sess.email || '').trim().toLowerCase();
  let acc = accountsById.get(sess.sub) || (sessEmail ? accountsByEmail.get(sessEmail) : null) || null;
  if (acc && sessEmail && String(acc.email || '').trim().toLowerCase() !== sessEmail) acc = null;
  if (!acc && isValidEmail(sessEmail) && !String(sess.sub).startsWith('trial_')) {
    try {
      const crmLookup = await crm.portalLookup(sessEmail, '', getClientIp(req));
      if (crmLookup && crmLookup.ok && crmLookup.data?.ok) {
        const d = crmLookup.data;
        acc = upsertLocalAccount({
          email: sessEmail,
          plan: d.plan || 'annual',
          ramTamerAddon: true,
          status: d.status || 'active',
          ...(d.licenseKey || d.license_key ? { licenseKey: String(d.licenseKey || d.license_key) } : {})
        });
      }
    } catch {}
  }
  if (acc && evictExpiredTrialAccountIfNeeded(acc)) acc = null;
  return acc;
}

function timingSafeStringMatch(a, b) {
  if (!a || !b) return false;
  const digestA = crypto.createHash('sha256').update(String(a)).digest();
  const digestB = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function verifyLocalAccountKeyOrCode(acc, rawKeyOrCode, _opts = {}) {
  if (!acc || !rawKeyOrCode) return false;
  const k = String(rawKeyOrCode).trim().toUpperCase();
  if (!k || k.includes('@') || !HIGH_ENTROPY_LICENSE_KEY_RE.test(k)) return false;
  const lkey = String(acc.licenseKey || '').trim().toUpperCase();
  return Boolean(lkey && timingSafeStringMatch(k, lkey));
}

function listAccountDevices(acc) {
  if (!acc) return [];
  if (!acc.devices || !(acc.devices instanceof Set)) {
    acc.devices = new Set();
  }
  if (!acc.deviceMeta || !(acc.deviceMeta instanceof Map)) {
    acc.deviceMeta = new Map();
  }
  const items = [];
  for (const devId of acc.devices) {
    const meta = acc.deviceMeta.get(devId) || {};
    items.push({
      device_id: devId,
      device_name: meta.device_name || (devId.startsWith('ext_') ? 'Desktop Browser Extension' : 'Linked Device'),
      platform: meta.platform || 'browser_extension',
      first_seen: meta.first_seen || acc.createdAt || new Date().toISOString(),
      last_seen: meta.last_seen || new Date().toISOString()
    });
  }
  return items.sort((a, b) => String(b.last_seen).localeCompare(String(a.last_seen)));
}

function syncTrialAccountDevicesToStore(acc) {
  if (!acc) return;
  const upperKey = String(acc.licenseKey || '').trim().toUpperCase();
  if (!upperKey) return;
  if (acc.isTrial7d || acc.plan === 'trial_7d') {
    const store = loadTrialsStore();
    const rec = ownProp(store.trials, upperKey);
    if (!rec) return;
    rec.devices = acc.devices instanceof Set ? Array.from(acc.devices) : [];
    saveTrialsStore(store);
    return;
  }
  if (acc.isReferralTrial || acc.plan === 'referral_trial_14d') {
    const refStore = loadReferralsStore();
    const rec = ownProp(refStore.trials, upperKey);
    if (!rec) return;
    rec.devices = acc.devices instanceof Set ? Array.from(acc.devices) : [];
    saveReferralsStore(refStore);
  }
}

function evictExpiredTrialAccountIfNeeded(accOrKey) {
  if (!accOrKey) return false;
  let acc = typeof accOrKey === 'object' ? accOrKey : null;
  const rawStr = typeof accOrKey === 'string' ? accOrKey.trim() : '';
  if (!acc && rawStr) {
    acc =
      licenses.get(rawStr) ||
      licenses.get(rawStr.toUpperCase()) ||
      accountsById.get(rawStr) ||
      accountsById.get(`trial_${rawStr.toUpperCase()}`) ||
      accountsById.get(`reftrial_${rawStr.toUpperCase()}`) ||
      null;
  }
  if (!acc || (!acc.isTrial7d && !acc.isReferralTrial)) return false;

  const upperKey = String(acc.licenseKey || '').trim().toUpperCase();
  const refStore = loadReferralsStore();
  const bonusDays = upperKey ? getCappedReferralBonusDaysForKey(upperKey, refStore) : 0;
  const accBaseMs = Number(acc.trialExpiresAt || 0);
  const accExpMs =
    Number.isFinite(accBaseMs) && accBaseMs > 0
      ? accBaseMs + bonusDays * 86400000
      : (() => {
          const parsedExp = Date.parse(acc.expiresAt || '');
          const unapplied = Math.max(0, bonusDays - Number(acc.referralBonusDaysApplied || 0));
          return Number.isFinite(parsedExp) && parsedExp > 0 ? parsedExp + unapplied * 86400000 : parsedExp;
        })();
  let diskExpired = false;
  let diskMissing = false;
  if (upperKey) {
    if (acc.isReferralTrial) {
      const rec = ownProp(refStore.trials, upperKey);
      if (!rec) {
        diskMissing = true;
      } else {
        const recExpMs = getEffectiveTrialExpiresMs(rec, refStore);
        if (!Number.isFinite(recExpMs) || recExpMs <= 0 || Date.now() >= recExpMs) {
          diskExpired = true;
        }
      }
    } else {
      const store = loadTrialsStore();
      const rec = ownProp(store.trials, upperKey);
      if (!rec) {
        diskMissing = true;
      } else {
        const recExpMs = getEffectiveTrialExpiresMs(rec, refStore);
        if (!Number.isFinite(recExpMs) || recExpMs <= 0 || Date.now() >= recExpMs) {
          diskExpired = true;
        }
      }
    }
  }
  const accExpired = !Number.isFinite(accExpMs) || accExpMs <= 0 || Date.now() >= accExpMs;
  if (!accExpired && !diskExpired && !diskMissing) {
    return false;
  }

  acc.status = 'trial_expired';
  if (acc.id) accountsById.delete(acc.id);
  if (acc.licenseKey) {
    licenses.delete(acc.licenseKey);
    licenses.delete(String(acc.licenseKey).toUpperCase());
  }
  if (upperKey) {
    licenses.delete(upperKey);
    accountsById.delete(`trial_${upperKey}`);
    accountsById.delete(`reftrial_${upperKey}`);
  }
  return true;
}

function findOrHydrateTrialAccount(candidateKey) {
  const upperKey = String(candidateKey || '').trim().toUpperCase();
  if (!upperKey || !HIGH_ENTROPY_LICENSE_KEY_RE.test(upperKey)) return null;
  const store = loadTrialsStore();
  const trialRec = ownProp(store.trials, upperKey);
  const refStore = loadReferralsStore();
  const refTrialRec = !trialRec ? ownProp(refStore.trials, upperKey) : null;
  const isReferral = Boolean(!trialRec && refTrialRec);
  const rec = trialRec || refTrialRec;
  if (!rec || (isReferral && rec.status !== 'trialing' && rec.status !== 'active')) {
    evictExpiredTrialAccountIfNeeded(upperKey);
    return null;
  }
  const bonusDays = getCappedReferralBonusDaysForKey(upperKey, refStore);
  const baseExpMs = Number(rec.trialExpiresAt || Date.parse(rec.expiresAt || ''));
  const expMs = getEffectiveTrialExpiresMs(rec, refStore);
  if (!Number.isFinite(expMs) || expMs <= 0 || expMs <= Date.now()) {
    evictExpiredTrialAccountIfNeeded(upperKey);
    return null;
  }
  const existing = licenses.get(upperKey);
  if (existing && (isReferral ? existing.isReferralTrial : existing.isTrial7d)) {
    if (evictExpiredTrialAccountIfNeeded(existing)) {
      return null;
    }
    if (Number.isFinite(baseExpMs) && baseExpMs > 0) {
      existing.trialExpiresAt = baseExpMs;
    }
    existing.expiresAt = new Date(expMs).toISOString();
    existing.bonusProDaysEarned = bonusDays;
    existing.referralBonusDaysApplied = bonusDays;
    if (!(existing.devices instanceof Set)) existing.devices = new Set();
    if (!(existing.deviceMeta instanceof Map)) existing.deviceMeta = new Map();
    for (const devRaw of Array.isArray(rec.devices) ? rec.devices : []) {
      const devId = typeof devRaw === 'string' ? devRaw : devRaw?.id;
      if (devId && !existing.devices.has(devId)) {
        existing.devices.add(devId);
        if (!existing.deviceMeta.has(devId)) {
          existing.deviceMeta.set(devId, {
            device_id: devId,
            device_name: devId.startsWith('ext_') ? 'Desktop Browser Extension' : 'Linked Device',
            platform: 'browser_extension',
            first_seen: rec.createdAt || new Date().toISOString(),
            last_seen: new Date().toISOString()
          });
        }
      }
    }
    return existing;
  }
  const devicesSet = new Set(
    (Array.isArray(rec.devices) ? rec.devices : [])
      .map((d) => (typeof d === 'string' ? d : d?.id))
      .filter(Boolean)
  );
  const deviceMeta = new Map();
  const createdIso = rec.createdAt || new Date().toISOString();
  for (const devId of devicesSet) {
    deviceMeta.set(devId, {
      device_id: devId,
      device_name: devId.startsWith('ext_') ? 'Desktop Browser Extension' : 'Linked Device',
      platform: 'browser_extension',
      first_seen: createdIso,
      last_seen: createdIso
    });
  }
  const startedMs = Number(rec.trialStartedAt) || (rec.createdAt ? Date.parse(rec.createdAt) : 0) || undefined;
  const acc = {
    id: `${isReferral ? 'reftrial' : 'trial'}_${upperKey}`,
    email: 'trial@sweeprdeepblock.com',
    plan: rec.plan || (isReferral ? 'referral_trial_14d' : 'trial_7d'),
    status: 'trialing',
    licenseKey: upperKey,
    ramTamerAddon: true,
    entitlements: buildDeepblockEntitlements(true, false),
    ...(startedMs && Number.isFinite(startedMs) ? { trialStartedAt: startedMs } : {}),
    trialExpiresAt: baseExpMs,
    expiresAt: new Date(expMs).toISOString(),
    bonusProDaysEarned: bonusDays,
    referralBonusDaysApplied: bonusDays,
    createdAt: createdIso,
    devices: devicesSet,
    deviceMeta,
    isTrial7d: !isReferral,
    ...(isReferral ? { isReferralTrial: true } : {})
  };
  accountsById.set(acc.id, acc);
  licenses.set(upperKey, acc);
  return acc;
}

function resolveLocalAccountForKey(candidateKey) {
  const upperKey = String(candidateKey || '').trim().toUpperCase();
  if (!upperKey) return null;
  const existing = licenses.get(candidateKey) || licenses.get(upperKey) || null;
  if (existing && !existing.isTrial7d && !existing.isReferralTrial) {
    return existing;
  }
  return findOrHydrateTrialAccount(upperKey);
}

function registerLocalDeviceForAccount(acc, deviceId, meta = {}) {
  const cleanId = String(deviceId || '').trim().slice(0, 128);
  if (!acc.devices || !(acc.devices instanceof Set)) {
    acc.devices = new Set();
  }
  if (!acc.deviceMeta || !(acc.deviceMeta instanceof Map)) {
    acc.deviceMeta = new Map();
  }
  if (!cleanId) {
    return { ok: true, used: acc.devices.size, max: MAX_DEVICES_PER_LICENSE };
  }
  const nowIso = new Date().toISOString();
  const cleanName = String(meta.deviceName || meta.device_name || '').trim().slice(0, 80);
  const cleanPlatform = String(meta.platform || '').trim().slice(0, 32);
  if (acc.devices.has(cleanId)) {
    const existing = acc.deviceMeta.get(cleanId) || {
      device_id: cleanId,
      device_name: cleanName || (cleanId.startsWith('ext_') ? 'Desktop Browser Extension' : 'Linked Device'),
      platform: cleanPlatform || 'browser_extension',
      first_seen: nowIso
    };
    if (cleanName) existing.device_name = cleanName;
    if (cleanPlatform) existing.platform = cleanPlatform;
    existing.last_seen = nowIso;
    acc.deviceMeta.set(cleanId, existing);
    return { ok: true, used: acc.devices.size, max: MAX_DEVICES_PER_LICENSE };
  }
  if (acc.devices.size >= MAX_DEVICES_PER_LICENSE) {
    return {
      ok: false,
      used: acc.devices.size,
      max: MAX_DEVICES_PER_LICENSE,
      devices: listAccountDevices(acc)
    };
  }
  acc.devices.add(cleanId);
  acc.deviceMeta.set(cleanId, {
    device_id: cleanId,
    device_name: cleanName || (cleanId.startsWith('ext_') ? 'Desktop Browser Extension' : 'Linked Device'),
    platform: cleanPlatform || 'browser_extension',
    first_seen: nowIso,
    last_seen: nowIso
  });
  syncTrialAccountDevicesToStore(acc);
  return { ok: true, used: acc.devices.size, max: MAX_DEVICES_PER_LICENSE };
}

function removeLocalDeviceForAccount(acc, deviceId) {
  if (!acc) return false;
  const cleanId = String(deviceId || '').trim().slice(0, 128);
  if (!cleanId) return false;
  let removed = false;
  if (acc.devices instanceof Set) {
    removed = acc.devices.delete(cleanId);
  }
  if (acc.deviceMeta instanceof Map) {
    acc.deviceMeta.delete(cleanId);
  }
  if (removed) syncTrialAccountDevicesToStore(acc);
  return removed;
}

function buildDeepblockEntitlements(_ramTamerAddon = true, isSuiteBundle = false) {
  const list = [
    'pro_ad_and_video_shield',
    'pro_cookie_autoreject',
    'pro_tracker_param_stripping',
    'pro_element_zapper',
    'pro_tab_and_ram_tamer',
    'addon_total_tab_and_ram_tamer'
  ];
  if (isSuiteBundle) {
    list.push('suite_sweepr_vpn_pro', 'suite_sweepr_cleaner_pro');
  }
  return list;
}

function generateHighEntropyLicenseKey() {
  const raw = crypto.randomBytes(6).toString('hex').toUpperCase();
  return `SWEEPR-DB-${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
}

function evictStaleLeadAccountsIfNeeded() {
  if (accountsById.size < MAX_LOCAL_ACCOUNTS) return;
  for (const [id, record] of accountsById.entries()) {
    if (record.status !== 'active') {
      accountsById.delete(id);
      if (record.email) accountsByEmail.delete(record.email);
      if (record.licenseKey) {
        licenses.delete(record.licenseKey);
        licenses.delete(record.licenseKey.toUpperCase());
      }
      break;
    }
  }
}

function upsertLocalAccount({ email, name, country, currency, stripeCustomerId, plan, ramTamerAddon, subscriptionId, status = 'active', licenseKey: customKey }) {
  const normEmail = (email || '').trim().toLowerCase();
  const normCurrency = currency ? String(currency).trim().toLowerCase() : '';
  const normalizedCustomKey =
    customKey && HIGH_ENTROPY_LICENSE_KEY_RE.test(String(customKey).trim())
      ? String(customKey).trim().toUpperCase()
      : '';
  let acc = (normEmail && accountsByEmail.get(normEmail)) || null;
  if (!acc) {
    evictStaleLeadAccountsIfNeeded();
    const accountId = `acc_db_${crypto.randomBytes(6).toString('hex')}`;
    const licenseKey = normalizedCustomKey || generateHighEntropyLicenseKey();
    acc = {
      id: accountId,
      account_id: accountId,
      email: normEmail,
      name: name || '',
      country: country || 'GB',
      ...(normCurrency ? { currency: normCurrency } : {}),
      stripe_customer_id: stripeCustomerId || null,
      stripe_subscription_id: subscriptionId || null,
      activation_code: null,
      licenseKey,
      plan: plan || 'annual',
      ramTamerAddon: true,
      entitlements: buildDeepblockEntitlements(true, plan === 'suite_annual'),
      status,
      devices: new Set(),
      deviceMeta: new Map(),
      createdAt: new Date().toISOString()
    };
  } else {
    const isAlreadyActive = acc.status === 'active' || acc.status === 'trialing';
    const isUnpaidTransition = status === 'lead' || status === 'pending' || status === 'incomplete' || status === 'incomplete_expired';
    if (!isAlreadyActive || !isUnpaidTransition) {
      if (name) acc.name = name;
      if (country) acc.country = country;
      if (normCurrency) acc.currency = normCurrency;
      if (plan) acc.plan = plan;
      acc.ramTamerAddon = true;
      acc.entitlements = buildDeepblockEntitlements(true, acc.plan === 'suite_annual');
      if (status) acc.status = status;
    }
    acc.activation_code = null;
    if (normalizedCustomKey && normalizedCustomKey !== acc.licenseKey) {
      if (acc.licenseKey) {
        licenses.delete(acc.licenseKey);
        licenses.delete(acc.licenseKey.toUpperCase());
      }
      acc.licenseKey = normalizedCustomKey;
    }
    if (!isAlreadyActive || !isUnpaidTransition) {
      if (stripeCustomerId) acc.stripe_customer_id = stripeCustomerId;
      if (subscriptionId) acc.stripe_subscription_id = subscriptionId;
    }
  }

  accountsById.set(acc.id, acc);
  if (normEmail) {
    accountsByEmail.set(normEmail, acc);
  }
  if (acc.status === 'active' || acc.status === 'trialing') {
    if (normEmail) {
      usedIntroDiscountEmails.add(normEmail);
      usedIntroDiscountEmails.add(canonicalizeEmailForDiscount(normEmail));
    }
    acc.introDiscountUsed = true;
    const upperKey = String(acc.licenseKey || '').toUpperCase();
    if (HIGH_ENTROPY_LICENSE_KEY_RE.test(upperKey)) {
      licenses.set(upperKey, acc);
      licenses.set(acc.licenseKey, acc);
    }
  } else if (acc.licenseKey) {
    licenses.delete(acc.licenseKey);
    licenses.delete(acc.licenseKey.toUpperCase());
  }
  if (subscriptionId && (!acc.stripe_subscription_id || acc.stripe_subscription_id === subscriptionId)) {
    accountsBySubscriptionId.set(subscriptionId, acc);
  }
  return acc;
}

async function syncPayPalCustomerEmail(sub, acc) {
  if (!STRIPE_SECRET_KEY || !sub || !acc) return;
  try {
    const currentEmail = (acc.email || '').trim().toLowerCase();
    if (currentEmail && !currentEmail.endsWith('@pending.sweeprdeepblock.com')) return;

    let pm = typeof sub.default_payment_method === 'object' && sub.default_payment_method ? sub.default_payment_method : null;
    if (!pm) {
      const latestInv = sub.latest_invoice;
      const pi = latestInv?.payment_intent;
      if (pi && typeof pi.payment_method === 'object' && pi.payment_method) {
        pm = pi.payment_method;
      } else if (pi && typeof pi.payment_method === 'string') {
        pm = await stripeRequest('GET', `payment_methods/${encodeURIComponent(pi.payment_method)}`).catch(() => null);
      } else if (typeof sub.default_payment_method === 'string') {
        pm = await stripeRequest('GET', `payment_methods/${encodeURIComponent(sub.default_payment_method)}`).catch(() => null);
      }
    }
    const payerEmail = String(pm?.paypal?.payer_email || pm?.billing_details?.email || '').trim().toLowerCase();
    if (payerEmail && isValidEmail(payerEmail) && !payerEmail.endsWith('@pending.sweeprdeepblock.com')) {
      const existing = accountsByEmail.get(payerEmail);
      if (!existing || existing.id === acc.id) {
        if (acc.email) accountsByEmail.delete(acc.email);
        acc.email = payerEmail;
        accountsByEmail.set(payerEmail, acc);
        const custId = typeof sub.customer === 'string' ? sub.customer : sub.customer?.id || acc.stripe_customer_id;
        if (custId) {
          await stripeRequest('POST', `customers/${encodeURIComponent(custId)}`, { email: payerEmail }).catch(() => {});
        }
      }
    }
  } catch {}
}

// Seed founder account for end-to-end extension license testing when explicitly configured via env vars
const founderEmailEnv = (process.env.FOUNDER_EMAIL || '').trim().toLowerCase();
const founderKeyEnv = (process.env.FOUNDER_LICENSE_KEY || '').trim().toUpperCase();
if (founderEmailEnv && HIGH_ENTROPY_LICENSE_KEY_RE.test(founderKeyEnv)) {
  const seededFounderAcc = upsertLocalAccount({
    email: founderEmailEnv,
    name: 'SWEEPR Founder',
    country: 'GB',
    plan: 'annual',
    ramTamerAddon: true,
    status: 'active',
    licenseKey: founderKeyEnv
  });
  seededFounderAcc.isSeededAccount = false;
}

// ===========================================================================
// Deepblock Verified Blocked Sites Registry (Local Mirror + CRM Sync)
// ===========================================================================
const BLOCKED_SITES_STORE_PATH = path.join(DATA_DIR, 'deepblock-blocked-sites.json');
const deepblockBlockedSites = new Map();

function normalizeSiteDomain(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (!s) return '';
  try {
    const withProto = /^https?:\/\//i.test(s) ? s : `https://${s}`;
    const u = new URL(withProto);
    return u.hostname.replace(/^www\./i, '').trim().toLowerCase();
  } catch {
    return s
      .replace(/^https?:\/\//i, '')
      .replace(/^www\./i, '')
      .replace(/[/?#].*$/, '')
      .replace(/:\d+$/, '')
      .trim()
      .toLowerCase();
  }
}

function normalizeDeepblockSiteStatus(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (!s) return 'blocked';
  if (s.includes('manual') || s.includes('fail') || s.includes('review') || s === 'needs_fix') return 'manual_review';
  if (s.includes('patch') || s.includes('auto')) return 'auto_patched';
  if (s === 'clean') return 'clean';
  return 'blocked';
}

function upsertLocalBlockedSite(input = {}, flush = true) {
  const rawUrl = String(input.target_url || input.Target_URL || input.url || '').trim();
  const domain = normalizeSiteDomain(input.domain || rawUrl);
  if (!domain) return null;
  const nowSec = Math.floor(Date.now() / 1000);
  const existing = deepblockBlockedSites.get(domain);
  const status = normalizeDeepblockSiteStatus(input.status || input.Fix_Status);
  const keepRich = existing && existing.status === 'blocked' && status === 'clean';

  const record = {
    domain,
    target_url: rawUrl && /^https?:\/\//i.test(rawUrl) ? rawUrl.slice(0, 500) : (existing?.target_url || `https://${domain}`),
    category: String(input.category || existing?.category || 'general').trim().toLowerCase().slice(0, 64) || 'general',
    status: keepRich ? existing.status : status,
    ad_types_blocked: keepRich
      ? existing.ad_types_blocked
      : String(
          input.ad_types_blocked ||
            input.Ad_Type_Detected ||
            existing?.ad_types_blocked ||
            (status === 'clean' ? 'MV3 Static DNR + Cosmetic Engine (0 Leaks)' : 'Network / DOM / Script')
        ).slice(0, 400),
    generated_rules: keepRich
      ? existing.generated_rules
      : String(
          input.generated_rules ||
            input.Generated_Rule ||
            existing?.generated_rules ||
            (status === 'clean' ? 'Covered by Baseline MV3 Ruleset' : '')
        ).slice(0, 600),
    extension_version: String(input.extension_version || existing?.extension_version || '1.1.6').slice(0, 32),
    commit_hash: String(input.commit_hash || input.Commit_Hash || existing?.commit_hash || 'aff5a0a').slice(0, 64),
    run_id: input.run_id || input.Run_ID || existing?.run_id || 'manual-verified',
    leaks_found: Math.max(Number(existing?.leaks_found || 0), Number(input.leaks_found ?? (status === 'clean' ? 0 : 1))),
    leaks_patched: Math.max(Number(existing?.leaks_patched || 0), Number(input.leaks_patched ?? (status === 'manual_review' ? 0 : 1))),
    scan_count: existing ? (Number(existing.scan_count) || 1) + (flush ? 1 : 0) : Math.max(1, Number(input.scan_count || 1)),
    notes: input.notes !== undefined ? String(input.notes || '').slice(0, 1000) : (existing?.notes || null),
    first_blocked_at: existing?.first_blocked_at || Number(input.first_blocked_at || nowSec),
    last_verified_at: Number(input.last_verified_at || nowSec)
  };
  deepblockBlockedSites.set(domain, record);
  if (flush) flushBlockedSitesStore();
  return record;
}

function flushBlockedSitesStore() {
  try {
    fs.mkdirSync(path.dirname(BLOCKED_SITES_STORE_PATH), { recursive: true });
    const rows = Array.from(deepblockBlockedSites.values());
    const tmpPath = `${BLOCKED_SITES_STORE_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify({ updatedAt: new Date().toISOString(), total: rows.length, sites: rows }, null, 2), 'utf8');
    fs.renameSync(tmpPath, BLOCKED_SITES_STORE_PATH);
  } catch {}
}

function initDeepblockBlockedSitesRegistry() {
  const verifiedSeeds = [
    {
      domain: 'youtube.com',
      target_url: 'https://www.youtube.com/',
      category: 'streaming',
      status: 'blocked',
      ad_types_blocked: 'Video Pre-Roll & Mid-Roll VAST, Masthead Banner, Anti-Adblock Enforcement Modal',
      generated_rules: '||doubleclick.net^, ||googlesyndication.com^, DeepStealth ytInitialPlayerResponse',
      extension_version: '1.1.6',
      commit_hash: 'bfca0ba',
      leaks_found: 3,
      leaks_patched: 3,
      notes: 'Core verified site: MAIN-world player response sanitizer + 16x mute fast-forward'
    },
    {
      domain: 'twitch.tv',
      target_url: 'https://www.twitch.tv/',
      category: 'streaming',
      status: 'blocked',
      ad_types_blocked: 'Amazon AAX Stream Ads, Display Companion Slots',
      generated_rules: '||amazon-adsystem.com^, ||scorecardresearch.com^',
      extension_version: '1.1.6',
      commit_hash: 'bfca0ba',
      leaks_found: 2,
      leaks_patched: 2,
      notes: 'Core verified site'
    },
    {
      domain: 'forbes.com',
      target_url: 'https://www.forbes.com/',
      category: 'news',
      status: 'blocked',
      ad_types_blocked: 'Prebid Header Bidding, Anti-Adblock Paywall, Sticky Video Rail, Taboola Feed',
      generated_rules: '||taboola.com^, ||criteo.com^, ||rubiconproject.com^',
      extension_version: '1.1.6',
      commit_hash: 'bfca0ba',
      leaks_found: 4,
      leaks_patched: 4,
      notes: 'Core verified site'
    },
    {
      domain: 'sports.yahoo.com',
      target_url: 'https://sports.yahoo.com/articles/harry-kane-thanks-tottenham-hotspur-234609309.html',
      category: 'news',
      status: 'blocked',
      ad_types_blocked: 'Ad-Shield BFA Anti-Adblock Wall, Yahoo Prebid/OpenRTB Auctions, Assertive Yield, Taboola Stream',
      generated_rules: '||s.yimg.com/du/site/^, ||report.error-report.com^, ||pbs.yahoo.com^, DeepStealth thamba + gpt/taboola probe cloaking',
      extension_version: '1.1.7',
      commit_hash: 'stealth-v1.1.7',
      leaks_found: 5,
      leaks_patched: 5,
      notes: 'Undetectable Ad-Shield BFA + Yahoo Next.js ad-shield-container bypass'
    },
    {
      domain: 'dailymail.co.uk',
      target_url: 'https://www.dailymail.co.uk/',
      category: 'news',
      status: 'blocked',
      ad_types_blocked: 'Outbrain Sponsored Widgets, Floating Video Player, Display Skyscrapers, GDPR CMP Banner',
      generated_rules: '||outbrain.com^, ||adsafeprotected.com^, CMP Auto-Reject',
      extension_version: '1.1.6',
      commit_hash: 'bfca0ba',
      leaks_found: 4,
      leaks_patched: 4,
      notes: 'Core verified site'
    }
  ];

  if (fs.existsSync(BLOCKED_SITES_STORE_PATH)) {
    try {
      const saved = JSON.parse(fs.readFileSync(BLOCKED_SITES_STORE_PATH, 'utf8'));
      if (Array.isArray(saved?.sites)) {
        for (const s of saved.sites) upsertLocalBlockedSite(s, false);
      }
    } catch {}
  }

  for (const seed of verifiedSeeds) {
    upsertLocalBlockedSite(seed, false);
  }

  // Also import any sites from website/ad-filter-pipeline-state.json if present
  const pipeStatePath = path.join(__dirname, 'website', 'ad-filter-pipeline-state.json');
  if (fs.existsSync(pipeStatePath)) {
    try {
      const pipe = JSON.parse(fs.readFileSync(pipeStatePath, 'utf8'));
      const latestRunId = pipe?.recentRuns?.[0]?.run_id || 'pipeline-sync';
      const latestCommit = pipe?.recentRuns?.[0]?.commit_hash || 'aff5a0a';
      if (Array.isArray(pipe?.detectedLeaks)) {
        for (const leak of pipe.detectedLeaks) {
          upsertLocalBlockedSite(
            {
              domain: leak.domain || leak.target_url,
              target_url: leak.target_url,
              status: leak.fix_status,
              ad_types_blocked: `${leak.ad_type_detected || 'DOM'}${leak.offending_artifact ? ' (' + leak.offending_artifact + ')' : ''}`,
              generated_rules: leak.generated_rule,
              commit_hash: leak.commit_hash || latestCommit,
              run_id: leak.run_id || latestRunId,
              notes: leak.verification_notes
            },
            false
          );
        }
      }
      if (pipe?.scannedDomains && typeof pipe.scannedDomains === 'object') {
        for (const [dom, meta] of Object.entries(pipe.scannedDomains)) {
          if (deepblockBlockedSites.has(normalizeSiteDomain(dom))) continue;
          upsertLocalBlockedSite(
            {
              domain: dom,
              target_url: `https://${dom}`,
              category: meta?.category || 'general',
              status: meta?.lastStatus === 'manual_review' ? 'manual_review' : meta?.leaksFound ? 'auto_patched' : 'clean',
              ad_types_blocked: 'MV3 Static DNR + Cosmetic Engine (0 Leaks)',
              generated_rules: 'Covered by Baseline MV3 Ruleset',
              commit_hash: latestCommit,
              run_id: latestRunId,
              scan_count: meta?.scanCount || 1,
              last_verified_at: meta?.lastScannedAt ? Math.floor(Number(meta.lastScannedAt) / 1000) : Math.floor(Date.now() / 1000)
            },
            false
          );
        }
      }
    } catch {}
  }

  flushBlockedSitesStore();
}
initDeepblockBlockedSitesRegistry();

const revokedSessionJtis = new Map();

function signSessionCookie(accountId, email, extra = {}) {
  const nowSec = Math.floor(Date.now() / 1000);
  const exp = nowSec + 86400 * 30;
  const jti = crypto.randomBytes(8).toString('hex');
  const extraClaims = extra && typeof extra === 'object' && !Array.isArray(extra) ? extra : {};
  const payload = Buffer.from(JSON.stringify({ ...extraClaims, sub: accountId, email, iat: nowSec, exp, jti })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionCookie(req) {
  const cookieHeader = String(req?.headers?.cookie || '');
  const match = cookieHeader.match(/(?:^|;\s*)sweepr_session=([^;]+)/);
  if (!match) return null;
  const parts = match[1].trim().split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  try {
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    const nowSec = Math.floor(Date.now() / 1000);
    if (!data?.sub || !data?.exp || nowSec > data.exp) return null;
    if (data.jti && revokedSessionJtis.has(data.jti)) return null;
    return data;
  } catch {
    return null;
  }
}

function revokeSessionCookie(req) {
  const data = verifySessionCookie(req);
  if (data && data.jti) {
    if (revokedSessionJtis.size >= 5000) {
      const oldest = revokedSessionJtis.keys().next().value;
      if (oldest) revokedSessionJtis.delete(oldest);
    }
    revokedSessionJtis.set(data.jti, data.exp || Math.floor(Date.now() / 1000) + 86400);
  }
}

function hasRamTamerInBody(body) {
  if (!body) return false;
  if (body.ramTamerAddon || body.ram_tamer || body.batteryCareAddon || body.battery_care) return true;
  if (Array.isArray(body.addons)) {
    return body.addons.some((a) => a === 'ram_tamer' || a === 'battery_care' || a === 'addon_total_tab_and_ram_tamer');
  }
  return false;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.zip': 'application/zip',
  '.exe': 'application/vnd.microsoft.portable-executable',
  '.command': 'application/octet-stream',
  '.mobileconfig': 'application/x-apple-aspen-config',
  '.xpi': 'application/x-xpinstall',
  '.apk': 'application/vnd.android.package-archive',
  '.idsig': 'application/octet-stream',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.vtt': 'text/vtt; charset=utf-8'
};

const CLEAN_ROUTES = {
  '/': 'index.html',
  '/pricing': 'pricing.html',
  '/order': 'order.html',
  '/checkout': 'order.html',
  '/login': 'login.html',
  '/ios-app': 'ios-app.html',
  '/extension-ux-prototype': 'extension-ux-prototype.html',
  '/store-creatives': 'store-creatives.html',
  '/welcome-concepts': 'welcome-concepts.html',
  '/privacy': 'privacy.html',
  '/refund': 'refund.html',
  '/terms': 'terms.html',
  '/support': 'support.html',
  '/download': 'download.html',
  '/download/sweepr-deepblock-extension.zip': 'sweepr-deepblock-extension.zip',
  '/download/SWEEPRDeepblockSetup.exe': 'SWEEPRDeepblockSetup.exe',
  '/download/SWEEPR-Deepblock-Installer.command': 'SWEEPR-Deepblock-Installer.command',
  '/download/SWEEPRDeepblockSetup.command': 'SWEEPR-Deepblock-Installer.command',
  '/SWEEPR-Deepblock-Installer.command': 'SWEEPR-Deepblock-Installer.command',
  '/SWEEPRDeepblockSetup.command': 'SWEEPR-Deepblock-Installer.command',
  '/SWEEPRDeepblockSetup.exe': 'SWEEPRDeepblockSetup.exe',
  '/download/sweepr-deepblock-firefox.xpi': 'sweepr-deepblock-firefox.xpi',
  '/sweepr-deepblock-firefox.xpi': 'sweepr-deepblock-firefox.xpi',
  '/sweepr-deepblock-extension.zip': 'sweepr-deepblock-extension.zip',
  '/download/SWEEPRDeepblock.apk': 'SWEEPRDeepblock.apk',
  '/SWEEPRDeepblock.apk': 'SWEEPRDeepblock.apk',
  '/download/sweepr-deepblock.xpi': 'sweepr-deepblock.xpi',
  '/sweepr-deepblock.xpi': 'sweepr-deepblock.xpi',
  '/download/SWEEPRDeepblock.apk.idsig': 'SWEEPRDeepblock.apk.idsig',
  '/SWEEPRDeepblock.apk.idsig': 'SWEEPRDeepblock.apk.idsig',
  '/tools/test-lab': path.join('tools', 'test-lab.html'),
  '/welcome': 'welcome.html',
  '/uninstall': 'uninstall.html',
  '/ai-info': 'ai-info.html',
  '/deals': 'deals.html',
  '/reddit': 'reddit.html',
  '/releases': 'releases.html',
  '/tools': path.join('tools', 'index.html'),
  '/tools/dns-leak-test': path.join('tools', 'dns-leak-test.html'),
  '/tools/browser-fingerprint-test': path.join('tools', 'browser-fingerprint-test.html'),
  '/tools/is-this-shop-a-scam': path.join('tools', 'is-this-shop-a-scam.html'),
  '/site': path.join('site', 'index.html'),
  '/glossary': path.join('glossary', 'index.html'),
  '/de': path.join('de', 'index.html'),
  '/fr': path.join('fr', 'index.html'),
  '/es': path.join('es', 'index.html'),
  '/en-au': path.join('en-au', 'index.html'),
  '/en-ca': path.join('en-ca', 'index.html'),
  '/en-ie': path.join('en-ie', 'index.html'),
  '/en-nz': path.join('en-nz', 'index.html'),
  '/videos': path.join('videos', 'index.html'),
  '/faq': path.join('faq', 'index.html'),
  '/stories': path.join('stories', 'index.html'),
  '/campaigns/uk-ad-load-index': path.join('campaigns', 'uk-ad-load-index.html'),
  '/mockups': 'mockups.html',
  '/popup-mockups': 'popup-mockups.html',
  '/redesign-prototype': 'redesign-prototype.html',
  '/logos': 'logos.html',
  '/vs': path.join('vs', 'index.html'),
  '/solutions': path.join('solutions', 'index.html'),
  '/setup': path.join('setup', 'index.html'),
  '/guides': path.join('guides', 'index.html'),
  '/vs/total-adblock': path.join('vs', 'total-adblock.html')
};
let zipSha256Cache = null; // P1-33: { key: 'size:mtimeMs', hex }

const EXPLICIT_CONSOLIDATION_REDIRECTS = new Map([
  ['/test-lab', '/tools/test-lab'],
  ['/campaigns/renewal-shock-switcher', '/vs/total-adblock'],
  ['/de/usercentrics-cookie-banner-blockieren', '/de'],
  ['/fr/bloquer-bandeau-cookie-didomi', '/fr'],
  ['/glossary/anti-adblock-bait-detection', '/tools/test-lab'],
  ['/glossary/url-tracking-parameters-utm-fbclid-gclid', '/guides/strip-utm-fbclid-gclid-tracking-links'],
  ['/stories/switching-from-total-adblock-renewal-shock', '/vs/total-adblock'],
  ['/stories/youtube-mv3-zero-warning-playback', '/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock'],
  ['/tools/is-my-adblocker-working', '/tools/test-lab'],
  // P2-13 / TR-19, owner decision 5 Dec 2026: fold the 2 FAQ duplicates into their stronger pages (301, never 410)
  ['/faq/14-day-refund-policy', '/refund'],
  ['/faq/sweepr-deepblock-vs-ublock-origin-lite', '/vs/ublock-origin-lite']
]);

const PILLAR_CONSOLIDATION_TARGETS = new Map([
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
  ['/solutions/fandom-game-wikis-block-video-ads', '/solutions/fandom-game-wikis-reduce-browser-ram-usage'],
  ['/solutions/fandom-game-wikis-stop-malvertising-popunders', '/solutions/fandom-game-wikis-reduce-browser-ram-usage'],
  ['/solutions/soundcloud-audio-player-stop-malvertising-popunders', '/solutions/soundcloud-audio-player-block-video-ads']
]);

const NOINDEX_PRUNE_PATHS = new Set([
  '/campaigns/uk-ad-load-index',
  '/glossary/acceptable-ads-program',
  '/glossary/ai-slop-search-spam',
  '/glossary/audio-context-fingerprinting',
  '/glossary/browser-tab-discarding-hibernation',
  '/glossary/canvas-fingerprinting',
  '/glossary/cname-cloaking-trackers',
  '/glossary/cryptojacking-webassembly-miners',
  '/glossary/dns-over-https-doh',
  '/glossary/fake-shopify-dropshipping-scam-indicators',
  '/glossary/first-party-tracker-proxies',
  '/glossary/header-bidding-openrtb-latency',
  '/glossary/malvertising-popunders',
  '/glossary/manifest-v3-declarative-net-request',
  '/glossary/shadow-dom-ad-injection',
  '/glossary/tcf-v2-cookie-consent-cmp',
  '/glossary/webgl-hardware-fingerprinting',
  '/glossary/webrtc-ip-leak',
  '/glossary/youtube-server-side-ad-injection',
  '/guides/how-to-auto-mute-and-block-autoplay-video-ads',
  '/guides/how-to-auto-skip-recipe-blog-life-stories',
  '/guides/how-to-block-ai-deepfake-celebrity-investment-scams',
  '/guides/how-to-block-ai-generated-fake-podcast-ads',
  '/guides/how-to-block-ai-sponsored-product-ads-amazon',
  '/guides/how-to-block-ai-synthetic-image-ads-google',
  '/guides/how-to-block-ai-synthetic-voice-ads-on-streaming',
  '/guides/how-to-block-ai-training-scrapers-in-browser',
  '/guides/how-to-block-anti-adblock-paywalls-news',
  '/guides/how-to-block-browser-extension-hijacking-malware',
  '/guides/how-to-block-deceptive-ai-e-commerce-product-clones',
  '/guides/how-to-block-deceptive-back-button-hijacking-traps',
  '/guides/how-to-block-disguised-affiliate-links-reddit-comments',
  '/guides/how-to-block-fake-ai-shopping-influencer-ads',
  '/guides/how-to-block-gambling-and-crypto-ads-on-kick',
  '/guides/how-to-block-malicious-telegram-bot-redirects',
  '/guides/how-to-block-peacock-paramount-plus-ads-2026',
  '/guides/how-to-block-prime-video-ads-2026',
  '/guides/how-to-block-sponsored-ai-influencer-video-ads',
  '/guides/how-to-block-sponsored-ai-product-recommendations',
  '/guides/how-to-block-sponsored-job-scams-linkedin-indeed',
  '/guides/how-to-block-torrent-site-fake-download-buttons',
  '/guides/how-to-block-tubi-and-pluto-tv-commercials-2026',
  '/guides/how-to-block-unskippable-audio-ads-on-spotify-web',
  '/guides/how-to-detect-ai-generated-scam-reviews-amazon',
  '/guides/how-to-hide-ai-slop-from-google-search',
  '/guides/how-to-prevent-accelerometer-sensor-fingerprinting',
  '/guides/how-to-prevent-dns-rebinding-ad-tracker-exploits',
  '/guides/how-to-prevent-fingerprinting-with-deepstealth',
  '/guides/how-to-prevent-network-connection-api-fingerprinting',
  '/guides/how-to-prevent-service-worker-cache-fingerprinting',
  '/guides/how-to-prevent-tls-client-hello-fingerprinting',
  '/guides/how-to-prevent-webrtc-ip-leak-ad-trackers',
  '/guides/how-to-spot-fake-scam-online-shops-uk',
  '/guides/how-to-stop-audio-context-oscillator-fingerprinting',
  '/guides/how-to-stop-bluetooth-and-usb-device-fingerprinting',
  '/guides/how-to-stop-browser-canvas-fingerprinting-trackers',
  '/guides/how-to-stop-covert-ambient-light-sensor-fingerprinting',
  '/guides/how-to-stop-covert-device-battery-fingerprinting',
  '/guides/how-to-stop-cross-device-ultrasonic-fingerprinting',
  '/guides/how-to-stop-device-motion-sensor-fingerprinting',
  '/guides/how-to-stop-facebook-instagram-dropshipping-scams',
  '/guides/how-to-stop-font-enumeration-fingerprinting',
  '/guides/how-to-stop-location-geolocation-popups',
  '/guides/how-to-stop-screen-resolution-fingerprinting',
  '/guides/how-to-stop-video-ad-audio-blasts',
  '/setup/ladybird-browser-privacy',
  '/setup/mullvad-browser-privacy',
  '/setup/safari-macos-ios-ipad',
  '/site',
  '/site/20minutes-fr',
  '/site/allrecipes-com',
  '/site/autoexpress-co-uk',
  '/site/chip-de',
  '/site/edinburghlive-co-uk',
  '/site/epicurious-com',
  '/site/forbes-com',
  '/site/frandroid-com',
  '/site/gimmesomeoven-com',
  '/site/hull-daily-mail-co-uk',
  '/site/macrumors-com',
  '/site/mobalytics-gg',
  '/site/n-tv-de',
  '/site/polygon-com',
  '/site/rawstory-com',
  '/site/speedtest-net',
  '/site/standard-co-uk',
  '/site/time-com',
  '/site/variety-com',
  '/site/walesonline-co-uk',
  '/site/zdnet-com',
  '/solutions/etsy-marketplace-shops-filter-ai-slop-and-scams',
  '/solutions/hulu-disney-plus-web-block-video-ads',
  '/solutions/kick-streaming-portals-block-video-ads',
  '/solutions/max-hbo-streaming-block-video-ads',
  '/solutions/nyaa-si-anime-torrents-strip-tracking-parameters',
  '/solutions/paramount-plus-streaming-block-video-ads',
  '/solutions/peacock-tv-streaming-block-video-ads',
  '/solutions/pinterest-promoted-pins-filter-ai-slop-and-scams',
  '/solutions/pluto-tv-stream-channels-block-video-ads',
  '/solutions/spotify-web-player-block-video-ads',
  '/solutions/strava-fitness-activity-stop-malvertising-popunders',
  '/solutions/tubi-tv-free-movies-block-video-ads',
  '/solutions/viki-asian-streaming-block-video-ads',
  '/solutions/wattpad-web-novels-stop-malvertising-popunders',
  '/stories',
  '/stories/40-tab-research-workflow-ram-tamer',
  '/stories/blocking-fake-clearance-shops-scam-detector',
  '/stories/de-fr-usercentrics-didomi-cmp-automation',
  '/stories/uk-news-sourcepoint-cookie-wall-elimination',
  '/tools/browser-fingerprint-test',
  '/tools/dns-leak-test',
  '/tools/is-this-shop-a-scam',
  '/vs/1blocker-safari',
  '/vs/adblock-luna-vpn',
  '/vs/duckduckgo-privacy-essentials',
  '/vs/malwarebytes-browser-guard',
  '/vs/nordvpn-threat-protection',
  '/vs/privacy-badger-eff',
  '/vs/stands-fair-adblocker',
  '/vs/surfshark-cleanweb'
]);

const GONE_410_PATHS = new Set([
  '/llms.txt',
  '/llms-full.txt',
  '/' + ['sweepr', 'vpn', 'concepts'].join('-'),
  '/' + ['sweepr', 'vpn', 'mobile', 'redesign'].join('-'),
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

// Explicit allowlist of all kept routes (99 sitemap incl. /glossary hub + 2 rescued /solutions/* + /order,/checkout,/login,/ios-app + P1-5/6 routes incl. /releases)
const KEPT_HTML_ROUTES = new Set([
  '/',
  '/ai-info',
  '/benchmarks',
  '/checkout',
  '/de',
  '/deals',
  '/download',
  '/en-au',
  '/en-ca',
  '/en-ie',
  '/en-nz',
  '/es',
  '/faq',
  '/faq/is-sweepr-deepblock-free',
  '/faq/does-sweepr-deepblock-work-on-youtube',
  '/faq/how-many-devices-one-license',
  '/faq/how-to-cancel-sweepr-deepblock',
  '/faq/how-auto-reject-cookie-popups-works',
  '/faq/what-is-total-tab-and-ram-tamer',
  '/faq/does-sweepr-deepblock-work-on-firefox',
  '/faq/is-safari-supported-yet',
  '/faq/does-sweepr-deepblock-track-browsing-history',
  '/faq/how-229-url-tracker-stripping-works',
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
  '/videos',
  '/videos/block-youtube-ads-chrome-mv3',
  '/videos/auto-reject-cookie-banners',
  '/videos/total-adblock-cancel-comparison',
  '/videos/test-lab-8-of-8-walkthrough',
  '/videos/tab-ram-tamer-demo',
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

function isNoIndexPruneRoute(routePath) {
  const p = String(routePath || '').toLowerCase();
  return p === '/site' || p.startsWith('/site/') || NOINDEX_PRUNE_PATHS.has(p);
}

function isGone410Route(routePath) {
  const p = String(routePath || '').toLowerCase().replace(/\.html$/i, '').replace(/\/+$/, '') || '/';
  if (GONE_410_PATHS.has(p)) return true;
  if (p === '/site' || p.startsWith('/site/')) return true;
  if (p === '/stories' || p.startsWith('/stories/')) return !EXPLICIT_CONSOLIDATION_REDIRECTS.has(p);
  if (p === '/campaigns' || p.startsWith('/campaigns/')) return !EXPLICIT_CONSOLIDATION_REDIRECTS.has(p);
  if (p.startsWith('/glossary/')) return !EXPLICIT_CONSOLIDATION_REDIRECTS.has(p);
  if (NOINDEX_PRUNE_PATHS.has(p)) return true;
  if (/^\/(solutions|guides|setup|vs|tools|de|fr|es)\/[a-z0-9-]+$/i.test(p)) {
    if (KEPT_HTML_ROUTES.has(p) || EXPLICIT_CONSOLIDATION_REDIRECTS.has(p) || PILLAR_CONSOLIDATION_TARGETS.has(p)) {
      return false;
    }
    return true;
  }
  return false;
}

const NON_INDEXABLE_PAGES = new Set([
  'order.html',
  'login.html',
  'logos.html',
  'mockups.html',
  'popup-mockups.html',
  'redesign-prototype.html',
  'extension-ux-prototype.html',
  'store-creatives.html',
  'welcome-concepts.html',
  'ios-app.html',
  'icon-animations-mockup.html',
  'ergonomic-mockup-1.html',
  'ergonomic-mockup-2.html',
  'ergonomic-mockup-3.html',
  'ergonomic-mockup-4.html',
  'ergonomic-mockup-5.html',
  'memorisely-ui-audit.html',
  'welcome.html',
  'uninstall.html'
]);

function getCachedSeoHead(fullPath, knownMtimeMs = null) {
  let mtimeMs = knownMtimeMs;
  if (mtimeMs === null || mtimeMs === undefined) {
    try {
      const st = fs.statSync(fullPath);
      if (!st.isFile()) return null;
      mtimeMs = st.mtimeMs;
    } catch {
      return null;
    }
  }
  if (!global.__deepblockHtmlSeoCache) global.__deepblockHtmlSeoCache = new Map();
  let cachedSeo = global.__deepblockHtmlSeoCache.get(fullPath);
  if (!cachedSeo || cachedSeo.mtimeMs !== mtimeMs) {
    let robotsMeta = null;
    let canonicalHref = null;
    try {
      const headChunk = fs.readFileSync(fullPath, 'utf8').slice(0, 6144);
      const rm =
        headChunk.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i) ||
        headChunk.match(/<meta\s+content=["']([^"']+)["']\s+name=["']robots["']/i);
      if (rm && rm[1]) robotsMeta = rm[1].trim();
      const cm =
        headChunk.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i) ||
        headChunk.match(/<link\s+href=["']([^"']+)["']\s+rel=["']canonical["']/i);
      if (cm && cm[1]) canonicalHref = cm[1].trim();
    } catch {}
    cachedSeo = { mtimeMs, robotsMeta, canonicalHref };
    global.__deepblockHtmlSeoCache.set(fullPath, cachedSeo);
  }
  return cachedSeo;
}

function resolveConsolidationRedirect(routePath, fullPath = null, preloadedSeo = null) {
  const cleanKey = String(routePath || '/').toLowerCase().replace(/\.html$/i, '') || '/';
  const resolvedRoot = path.resolve(WEBSITE_DIR);

  const followHopChain = (initialTarget) => {
    let targetPath = initialTarget;
    for (let hop = 0; hop < 3; hop += 1) {
      let nextTarget = EXPLICIT_CONSOLIDATION_REDIRECTS.get(targetPath);
      if (!nextTarget && PILLAR_CONSOLIDATION_TARGETS.has(targetPath)) {
        const hopFullPath = path.resolve(resolvedRoot, targetPath.slice(1) + '.html');
        const hopSeo = hopFullPath.startsWith(resolvedRoot + path.sep) ? getCachedSeoHead(hopFullPath) : null;
        if (hopSeo && hopSeo.robotsMeta && /\bnoindex\b/i.test(hopSeo.robotsMeta)) {
          nextTarget = PILLAR_CONSOLIDATION_TARGETS.get(targetPath);
        }
      }
      if (!nextTarget || nextTarget === targetPath) break;
      targetPath = nextTarget;
    }
    if (!isNoIndexPruneRoute(targetPath) && targetPath && targetPath !== cleanKey) {
      return targetPath;
    }
    return null;
  };

  const explicitTarget = EXPLICIT_CONSOLIDATION_REDIRECTS.get(cleanKey);
  if (explicitTarget) {
    return followHopChain(explicitTarget);
  }

  const pillarTarget = PILLAR_CONSOLIDATION_TARGETS.get(cleanKey);
  if (pillarTarget) {
    return followHopChain(pillarTarget);
  }

  if (isNoIndexPruneRoute(cleanKey) || !/^\/(solutions|setup|vs|guides|glossary)\/[a-z0-9-]+$/i.test(cleanKey)) {
    return null;
  }

  const candidateFullPath = fullPath || path.resolve(resolvedRoot, cleanKey.slice(1) + '.html');
  if (!candidateFullPath.startsWith(resolvedRoot + path.sep)) return null;
  const fileNameLower = path.basename(candidateFullPath).toLowerCase();
  if (NON_INDEXABLE_PAGES.has(fileNameLower)) return null;

  const cachedSeo = preloadedSeo || getCachedSeoHead(candidateFullPath);
  if (!cachedSeo || !cachedSeo.robotsMeta || !/\bnoindex\b/i.test(cachedSeo.robotsMeta)) {
    return null;
  }
  if (!PILLAR_CONSOLIDATION_TARGETS.has(cleanKey) && !cachedSeo.canonicalHref) {
    return null;
  }

  const initialTarget =
    PILLAR_CONSOLIDATION_TARGETS.get(cleanKey) ||
    cachedSeo.canonicalHref.replace(/^https?:\/\/(?:www\.)?sweeprdeepblock\.com/i, '') ||
    '/';
  return followHopChain(initialTarget);
}

function isCmoSchedulerDisabled() {
  return (
    process.env.DISABLE_CMO_SCHEDULER === 'true' ||
    process.env.DISABLE_CMO_SCHEDULER === '1' ||
    process.env.DISABLE_CMO_AUTOPILOT === '1' ||
    process.env.NODE_ENV === 'test'
  );
}

function isSameOriginWriteRequest(req, { allowExtension = false } = {}) {
  const origin = String(req.headers.origin || '').trim().replace(/\/+$/, '');
  if (origin === 'null') return false;
  if (allowExtension && isAllowedExtensionOrigin(origin)) return true;
  const fetchSite = String(req.headers['sec-fetch-site'] || '').toLowerCase();
  if (fetchSite === 'cross-site') return false;
  if (origin) {
    return resolveTrustedOrigin(req) === origin;
  }
  const referer = String(req.headers.referer || '').trim();
  if (referer) {
    try {
      const refUrl = new URL(referer);
      const refOrigin = refUrl.origin;
      if (allowExtension && isAllowedExtensionOrigin(refOrigin)) return true;
      if (resolveTrustedOrigin(req) === refOrigin) return true;
      return false;
    } catch {
      return false;
    }
  }
  const ct = String(req.headers['content-type'] || '').toLowerCase();
  return ct.startsWith('application/json') || Boolean(req.headers['x-requested-with']);
}

function sendErrorResponse(res, statusCode, message = 'Error') {
  res.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    'Pragma': 'no-cache',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload'
  });
  res.end(message);
}

function sendNotFoundPage(req, res) {
  if (String(req?.url || '').startsWith('/api/')) {
    return sendJson(res, 404, { ok: false, error: 'not_found' }, {}, req);
  }
  const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta name="color-scheme" content="light">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page not found | Sweepr DeepBlock</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" type="image/svg+xml" href="/logo.svg">
  <link rel="stylesheet" href="/sweepr-tailwind.min.css?v=20261122">
  <link rel="stylesheet" href="/style.css?v=20261205">
</head>
<body class="text-gray-800 min-h-screen flex flex-col">
  <nav class="glass-nav px-3 sm:px-4 md:px-6 py-3 sm:py-3.5 md:py-4 flex items-center justify-between">
    <div class="flex items-center gap-2 md:gap-8 min-w-0">
      <a href="/" class="flex items-center gap-2 sm:gap-3 text-inherit no-underline min-w-0">
        <div class="logo-box !w-8 !h-8 sm:!w-10 sm:!h-10" aria-hidden="true"></div>
        <span class="font-extrabold text-sm sm:text-xl tracking-tight text-gray-900 truncate">Sweepr <span class="text-emerald-600">DeepBlock</span></span>
      </a>
    </div>
    <div class="flex gap-1.5 sm:gap-2 items-center shrink-0">
      <a href="/pricing" class="btn btn-ghost text-xs sm:text-sm !px-2.5 sm:!px-4 !h-9 sm:!h-11">Pricing</a>
      <a href="/download?install=1" class="hidden md:inline-flex btn btn-go text-xs sm:text-sm">Add to your browser</a>
    </div>
  </nav>
  <main class="flex-1 w-full min-w-0 pt-24 sm:pt-32 pb-16 px-4 sm:px-6 max-w-2xl mx-auto flex items-center justify-center">
    <div class="glass-card bg-white border border-gray-200 rounded-2xl p-8 sm:p-10 text-center space-y-5 shadow-lg w-full">
      <div class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">HTTP 404 • Page Not Found</div>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">We couldn't find that page</h1>
      <p class="text-sm sm:text-base text-gray-600 leading-relaxed">The route you requested does not exist or has moved. Return to the Sweepr DeepBlock homepage or run our live browser adblock test.</p>
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a href="/" class="btn btn-go px-5 py-2.5 rounded-xl font-bold text-sm no-underline">Back to Homepage →</a>
        <a href="/tools/test-lab" class="btn px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-sm border border-emerald-200 no-underline">Open Live Test Lab</a>
      </div>
    </div>
  </main>
</body>
</html>`;
  res.writeHead(404, {
    'Content-Type': 'text/html; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    'Pragma': 'no-cache',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    'Content-Security-Policy':
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; frame-ancestors 'self'; base-uri 'self'; object-src 'none'"
  });
  return res.end(req?.method === 'HEAD' ? undefined : html);
}

// P1-30 / TR-137: 410 body only. Headers, status and the retired path list are unchanged.
// Links allowed by TR-137: /, /download and /support only. No canonical, no JSON-LD, no index robots.
const GONE_410_HTML = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta name="color-scheme" content="light">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page removed | Sweepr DeepBlock</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" type="image/svg+xml" href="/logo.svg">
  <link rel="stylesheet" href="/sweepr-tailwind.min.css?v=20261122">
  <link rel="stylesheet" href="/style.css?v=20261205">
</head>
<body class="text-gray-800 min-h-screen flex flex-col">
  <nav class="glass-nav px-3 sm:px-4 md:px-6 py-3 sm:py-3.5 md:py-4 flex items-center justify-between" aria-label="Main">
    <a href="/" class="flex items-center gap-2 sm:gap-3 text-inherit no-underline min-w-0">
      <div class="logo-box !w-8 !h-8 sm:!w-10 sm:!h-10" aria-hidden="true"></div>
      <span class="font-extrabold text-sm sm:text-xl tracking-tight text-gray-900 truncate">Sweepr <span class="text-emerald-600">DeepBlock</span></span>
    </a>
  </nav>
  <main class="flex-1 w-full min-w-0 pt-24 sm:pt-32 pb-16 px-4 sm:px-6 max-w-2xl mx-auto flex items-center justify-center">
    <div class="glass-card bg-white border border-gray-200 rounded-2xl p-8 sm:p-10 text-center space-y-5 shadow-lg w-full">
      <h1 class="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">I removed this page</h1>
      <p class="text-sm sm:text-base text-gray-600 leading-relaxed">It was cut while I cleaned up the site. What you wanted is probably here:</p>
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a href="/" class="btn btn-go px-5 py-2.5 rounded-xl font-bold text-sm no-underline">Home</a>
        <a href="/download" class="btn px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-sm border border-emerald-200 no-underline">Download</a>
        <a href="/support" class="btn px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-sm border border-emerald-200 no-underline">Support</a>
      </div>
    </div>
  </main>
</body>
</html>`;

function sendGonePage(req, res) {
  res.writeHead(410, {
    'Content-Type': 'text/html; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'public, max-age=86400',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload'
  });
  return res.end(
    req?.method === 'HEAD'
      ? undefined
      : GONE_410_HTML
  );
}

function sendJson(res, statusCode, payload, extraHeaders = {}, req = null) {
  let corsOrigin = PUBLIC_URL;
  const incomingReq = req || res.req;
  if (incomingReq) {
    const rawOrigin = String(incomingReq.headers?.origin || '').trim().replace(/\/+$/, '');
    if (isAllowedExtensionOrigin(rawOrigin)) {
      corsOrigin = rawOrigin;
    } else {
      corsOrigin = resolveTrustedOrigin(incomingReq);
    }
  }
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': corsOrigin,
    'Vary': 'Origin',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    'Pragma': 'no-cache',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    ...extraHeaders
  });
  res.end(JSON.stringify(payload));
}

function sendHtml(res, statusCode, html, extraHeaders = {}) {
  const isNoIndexDoc = /<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(String(html || ''));
  res.writeHead(statusCode, {
    'Content-Type': 'text/html; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    'Link': '<https://fonts.googleapis.com>; rel=preconnect, <https://fonts.gstatic.com>; rel=preconnect; crossorigin, <https://fonts.googleapis.com>; rel=dns-prefetch, <https://fonts.gstatic.com>; rel=dns-prefetch, </sweepr-tailwind.min.css?v=20261122>; rel=preload; as=style, </logo.svg>; rel=preload; as=image',
    'Content-Security-Policy':
      "default-src 'self'; script-src 'self' 'unsafe-inline' https://js.stripe.com https://pay.google.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self' https://api.stripe.com https://pay.google.com https://google.com/pay https://www.google.com/pay https://www.google-analytics.com https://api.country.is https://get.geojs.io; frame-src 'self' https://js.stripe.com https://hooks.stripe.com https://pay.google.com; frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
    ...(isNoIndexDoc ? { 'X-Robots-Tag': 'noindex, nofollow' } : {}),
    ...extraHeaders
  });
  res.end(html);
}

const COMPRESSIBLE_EXTS = new Set([
  '.html',
  '.css',
  '.js',
  '.json',
  '.xml',
  '.txt',
  '.svg',
  '.ttf',
  '.webmanifest'
]);

function serveStaticOptimized(req, res, fullPath) {
  let reqPathClean = '/';
  let isDownloadDynamicQuery = false;
  try {
    const reqUrl = new URL(String(req.url || '/'), 'http://localhost');
    reqPathClean = reqUrl.pathname.replace(/\/+$/, '') || '/';
    if (reqPathClean === '/download') {
      const sp = reqUrl.searchParams;
      isDownloadDynamicQuery =
        sp.get('install') === '1' ||
        sp.get('direct') === '1' ||
        sp.has('store');
    }
  } catch {
    reqPathClean = String(req.url || '/').split('?')[0].replace(/\/+$/, '') || '/';
  }
  const isDownloadRoute = reqPathClean === '/download';
  fs.stat(fullPath, (err, stats) => {
    if (err || !stats.isFile()) {
      return sendNotFoundPage(req, res);
    }

    const ext = path.extname(fullPath).toLowerCase();
    const isHtml = ext === '.html';
    const isInstallerBinary = ['.exe', '.zip', '.command', '.xpi', '.mobileconfig', '.apk'].includes(ext);
    const isStaticAsset = ['.svg', '.png', '.webp', '.jpg', '.jpeg', '.ico', '.css', '.js', '.woff2', '.woff', '.ttf', '.webmanifest'].includes(ext);
    const isSeoMetaFile = ['.xml', '.txt'].includes(ext);
    const isVideoMedia = ext === '.mp4' || ext === '.webm';

    let cachedSeo = null;
    let isConsolidatedNoIndex = false;
    let selfPath = '/';
    let isNoIndexPrune = false;
    const fileNameLower = path.basename(fullPath).toLowerCase();
    const isSensitiveAuthOrCheckout = fileNameLower === 'order.html' || fileNameLower === 'login.html';
    const rawClarityId = String(process.env.CLARITY_PROJECT_ID || '').trim();
    const clarityId = /^[a-zA-Z0-9_-]{4,32}$/.test(rawClarityId) ? rawClarityId : '';
    const shouldInjectClarity = isHtml && !isSensitiveAuthOrCheckout && fileNameLower !== 'ios-app.html' && Boolean(clarityId);
    // HONOR_GPC=1 tells the inline GA4 block and nav.js to honour Global Privacy Control (TR-26).
    const shouldInjectGpcFlag = isHtml && HONOR_GPC;
    const shouldTransformHtml = shouldInjectClarity || shouldInjectGpcFlag;

    if (isHtml) {
      const relFromWebsite = path.relative(path.resolve(WEBSITE_DIR), fullPath).replace(/\\/g, '/');
      const selfSlug =
        relFromWebsite === 'index.html'
          ? ''
          : relFromWebsite.endsWith('/index.html')
          ? relFromWebsite.replace(/\/index\.html$/, '')
          : relFromWebsite.replace(/\.html$/, '');
      const normalizedRel = relFromWebsite.replace(/\\/g, '/');
      selfPath =
        (normalizedRel === 'tools/test-lab.html' || normalizedRel === 'test-lab.html') &&
        reqPathClean === '/tools/test-lab'
          ? '/tools/test-lab'
          : '/' + selfSlug;
      if (isGone410Route(selfPath)) {
        return sendGonePage(req, res);
      }
      isNoIndexPrune = isNoIndexPruneRoute(selfPath);

      cachedSeo = getCachedSeoHead(fullPath, stats.mtimeMs);
      isConsolidatedNoIndex = Boolean(cachedSeo && cachedSeo.robotsMeta && /\bnoindex\b/i.test(cachedSeo.robotsMeta));
      const targetPath = resolveConsolidationRedirect(selfPath, fullPath, cachedSeo);
      if (targetPath && targetPath !== reqPathClean) {
        res.writeHead(301, {
          'Location': targetPath,
          'Link': `<https://sweeprdeepblock.com${targetPath}>; rel="canonical"`,
          'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
          'X-Content-Type-Options': 'nosniff',
          'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload'
        });
        return res.end();
      }
    }

    // ETag & 304 Not Modified conditional cache verification
    const etag = shouldTransformHtml
      ? `W/"${stats.size.toString(16)}-${Math.floor(stats.mtimeMs).toString(16)}${shouldInjectClarity ? `-cl:${clarityId.slice(0, 8)}` : ''}${shouldInjectGpcFlag ? '-gpc' : ''}"`
      : `W/"${stats.size.toString(16)}-${Math.floor(stats.mtimeMs).toString(16)}"`;
    const lastModified = stats.mtime.toUTCString();

    const ifNoneMatch = req.headers['if-none-match'];
    const ifModifiedSince = req.headers['if-modified-since'];

    if (
      !isInstallerBinary &&
      !isDownloadDynamicQuery &&
      ((ifNoneMatch && ifNoneMatch === etag) ||
       (ifModifiedSince && new Date(ifModifiedSince) >= stats.mtime))
    ) {
      res.writeHead(304, {
        'ETag': etag,
        'Last-Modified': lastModified,
        'Vary': 'Accept-Encoding',
        'Cache-Control': isHtml
          ? 'public, max-age=300, stale-while-revalidate=86400'
          : isSeoMetaFile
          ? 'public, max-age=3600, stale-while-revalidate=86400'
          : 'public, max-age=86400, stale-while-revalidate=604800'
      });
      return res.end();
    }

    // Cache-Control strategy
    const isCodeAsset = ext === '.css' || ext === '.js';
    const hasVersionQuery = Boolean(req.url && req.url.includes('?v='));
    let cacheControl = 'public, max-age=300, stale-while-revalidate=86400';
    if (isInstallerBinary) {
      cacheControl = 'no-store, no-cache, must-revalidate';
    } else if (isCodeAsset) {
      cacheControl = hasVersionQuery
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=86400, stale-while-revalidate=604800';
    } else if (isSeoMetaFile) {
      cacheControl = 'public, max-age=3600, stale-while-revalidate=86400';
    } else if (isVideoMedia || ext === '.vtt') {
      // Not immutable: a re-recorded clip may keep its file name (P1-35).
      cacheControl = 'public, max-age=86400, stale-while-revalidate=604800';
    } else if (isStaticAsset) {
      cacheControl = 'public, max-age=31536000, immutable';
    }

    const headers = {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'ETag': etag,
      'Last-Modified': lastModified,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
      'Content-Security-Policy': isHtml
        ? "default-src 'self'; script-src 'self' 'unsafe-inline' https://js.stripe.com https://pay.google.com https://www.googletagmanager.com https://www.clarity.ms https://scripts.clarity.ms; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self' https://api.stripe.com https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://*.clarity.ms https://api.country.is https://get.geojs.io; frame-src 'self' https://js.stripe.com https://hooks.stripe.com https://pay.google.com; frame-ancestors 'self'; base-uri 'self'; object-src 'none'"
        : "frame-ancestors 'self'; base-uri 'self'; object-src 'none'"
    };
    if (isHtml && !isSensitiveAuthOrCheckout && selfPath === '/tools/test-lab') {
      headers['Content-Security-Policy'] = headers['Content-Security-Policy'].replace(
        "connect-src 'self'",
        `connect-src 'self' ${TEST_LAB_PROBE_ORIGINS.join(' ')}`
      );
    }

    if (isStaticAsset) {
      headers['Timing-Allow-Origin'] = '*';
    }
    if (isInstallerBinary) {
      headers['Accept-Ranges'] = 'bytes';
    }

    if (isHtml) {
      if (fileNameLower === 'ios-app.html' || isSensitiveAuthOrCheckout) {
        headers['Cache-Control'] = 'no-store, no-cache, must-revalidate, private';
      } else if (isDownloadDynamicQuery) {
        headers['Cache-Control'] = 'private, no-store, no-cache, must-revalidate';
      }
      if (isSensitiveAuthOrCheckout) {
        headers['X-Frame-Options'] = 'DENY';
        headers['Content-Security-Policy'] =
          "default-src 'self'; script-src 'self' 'unsafe-inline' https://js.stripe.com https://pay.google.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self' https://api.stripe.com https://pay.google.com https://google.com/pay https://www.google.com/pay https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net; frame-src 'self' https://js.stripe.com https://hooks.stripe.com https://pay.google.com; frame-ancestors 'none'; base-uri 'self'; object-src 'none'";
      }
      // Keep Vary strictly to Accept-Encoding on static HTML so Cloudflare Edge caches HTML (TTFB < 100ms).
      // Dynamic store/OS redirects (?install=1, ?store=chrome|firefox) bypass serveStaticOptimized with no-store at /download,
      // and non-Chrome/non-Firefox/bot fallbacks on /download or /download/ with ?install=1, ?direct=1, or ?store= stay private, no-store.
      headers['Vary'] = isDownloadDynamicQuery ? 'Accept-Encoding, User-Agent' : 'Accept-Encoding';
      if (!isSensitiveAuthOrCheckout && fileNameLower !== 'ios-app.html' && !isDownloadDynamicQuery) {
        headers['CDN-Cache-Control'] = 'public, max-age=600, stale-while-revalidate=86400';
      }

      if (NON_INDEXABLE_PAGES.has(fileNameLower) || isNoIndexPrune) {
        headers['X-Robots-Tag'] = 'noindex, nofollow';
      } else if (isConsolidatedNoIndex) {
        headers['X-Robots-Tag'] = cachedSeo.robotsMeta;
      } else {
        headers['X-Robots-Tag'] = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
      }
      // The raw Railway origin hostname must never be indexed (content-effort audit P3-1).
      if (String((req && req.headers && req.headers.host) || '').toLowerCase().split(':')[0].endsWith('.up.railway.app')) {
        headers['X-Robots-Tag'] = 'noindex, nofollow';
      }
      const baseResourceHints =
        '<https://fonts.googleapis.com>; rel=preconnect, <https://fonts.gstatic.com>; rel=preconnect; crossorigin, <https://fonts.googleapis.com>; rel=dns-prefetch, <https://fonts.gstatic.com>; rel=dns-prefetch, </logo.svg>; rel=preload; as=image';
      if (NON_INDEXABLE_PAGES.has(fileNameLower)) {
        headers['Link'] = baseResourceHints;
      } else if (isNoIndexPrune) {
        headers['Link'] = `<https://sweeprdeepblock.com${selfPath}>; rel="canonical", ` + baseResourceHints;
      } else {
        const canonicalUrl = cachedSeo.canonicalHref || `https://sweeprdeepblock.com${selfPath}`;
        headers['Link'] = `<${canonicalUrl}>; rel="canonical", ` + baseResourceHints;
      }
    }

    if (path.basename(fullPath).toLowerCase() === 'pad.xml') {
      headers['X-Robots-Tag'] = 'noindex, follow';
    }
    if (ext === '.zip' || ext === '.exe' || ext === '.command' || ext === '.apk' || ext === '.mobileconfig' || ext === '.xpi' || ext === '.idsig') {
      headers['X-Robots-Tag'] = 'noindex, nofollow';
      headers['Content-Disposition'] = `attachment; filename="${path.basename(fullPath)}"`;
      headers['Content-Length'] = String(stats.size);
      if (isDownloadRoute) {
        headers['Vary'] = headers['Vary']
          ? (headers['Vary'].includes('User-Agent') ? headers['Vary'] : `${headers['Vary']}, User-Agent`)
          : 'User-Agent';
      }
    }

    // HTTP Range (206) for self-hosted demo clips (P1-35). Safari will not play an MP4 without it.
    // Only a single "bytes=start-end" / "bytes=start-" / "bytes=-suffix" range is accepted; anything
    // else that is sent as a Range header (other units, multiple ranges, junk, out of range) gets 416.
    // fullPath has already passed the traversal, dotfile and realpath checks before this function runs.
    if (isVideoMedia) {
      headers['Accept-Ranges'] = 'bytes';
      const hasRange = Object.prototype.hasOwnProperty.call(req.headers, 'range');
      if (hasRange) {
        const rangeHeader = String(req.headers.range || '').trim();
        const m = /^bytes=(\d{0,15})-(\d{0,15})$/.exec(rangeHeader);
        let start = NaN;
        let end = NaN;
        if (m && (m[1] !== '' || m[2] !== '')) {
          if (m[1] === '') {
            const suffix = Number(m[2]);
            if (suffix > 0) {
              start = Math.max(0, stats.size - suffix);
              end = stats.size - 1;
            }
          } else {
            start = Number(m[1]);
            end = m[2] === '' ? stats.size - 1 : Math.min(Number(m[2]), stats.size - 1);
            if (m[2] !== '' && Number(m[2]) < start) end = NaN;
          }
        }
        if (
          !Number.isSafeInteger(start) ||
          !Number.isSafeInteger(end) ||
          start < 0 ||
          start > end ||
          start >= stats.size
        ) {
          res.writeHead(416, {
            'Content-Range': `bytes */${stats.size}`,
            'Content-Length': '0',
            'Accept-Ranges': 'bytes',
            'X-Content-Type-Options': 'nosniff'
          });
          return res.end();
        }
        headers['Content-Range'] = `bytes ${start}-${end}/${stats.size}`;
        headers['Content-Length'] = String(end - start + 1);
        res.writeHead(206, headers);
        if (req.method === 'HEAD') return res.end();
        const rangeStream = fs.createReadStream(fullPath, { start, end });
        req.on('close', () => { rangeStream.destroy(); });
        rangeStream.on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); });
        return rangeStream.pipe(res);
      }
      headers['Content-Length'] = String(stats.size);
    }

    if (req.method === 'HEAD') {
      res.writeHead(200, headers);
      return res.end();
    }

    // Native Brotli / Gzip / Deflate Compression for text & vector assets
    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    if (shouldTransformHtml) {
      return fs.readFile(fullPath, 'utf8', (readErr, rawHtml) => {
        if (readErr) {
          if (!res.headersSent) res.writeHead(500);
          return res.end();
        }
        const clarityGpcCheck = HONOR_GPC ? '&&navigator.globalPrivacyControl!==true' : '';
        const claritySnippet = `<script>if(!/^\\/(order|login|checkout)/.test(location.pathname)${clarityGpcCheck}&&(function(){try{return localStorage.getItem('sweepr_consent')==='granted'}catch(e){return false}})()){window.addEventListener('load',function(){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(clarityId)});},{once:true});}</script>`;
        let htmlWithClarity = rawHtml;
        if (shouldInjectGpcFlag) {
          // Must run before the inline GA4 block in <head>.
          const gpcFlagScript = '<script>window.__sweeprHonorGpc=true;</script>';
          htmlWithClarity = /<head(\s[^>]*)?>/i.test(htmlWithClarity)
            ? htmlWithClarity.replace(/<head(\s[^>]*)?>/i, (m) => m + gpcFlagScript)
            : gpcFlagScript + htmlWithClarity;
          // /privacy: swap the HONOR_GPC-off GPC paragraph for the on version.
          htmlWithClarity = htmlWithClarity.replace(
            /<li id="global-privacy-control" data-gpc-copy="off">[\s\S]*?<\/li>/,
            () => PRIVACY_GPC_ON_COPY
          );
        }
        if (shouldInjectClarity) {
          htmlWithClarity = /<\/head>/i.test(htmlWithClarity)
            ? htmlWithClarity.replace(/<\/head>/i, `${claritySnippet}</head>`)
            : htmlWithClarity + claritySnippet;
        }
        let outBuf = Buffer.from(htmlWithClarity, 'utf8');
        headers['Vary'] = headers['Vary'] ? (headers['Vary'].includes('Accept-Encoding') ? headers['Vary'] : headers['Vary'] + ', Accept-Encoding') : 'Accept-Encoding';
        if (/\bbr\b/i.test(acceptEncoding) && typeof zlib.brotliCompressSync === 'function') {
          headers['Content-Encoding'] = 'br';
          outBuf = zlib.brotliCompressSync(outBuf, {
            params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 }
          });
        } else if (/\bgzip\b/i.test(acceptEncoding)) {
          headers['Content-Encoding'] = 'gzip';
          outBuf = zlib.gzipSync(outBuf, { level: 6 });
        } else if (/\bdeflate\b/i.test(acceptEncoding)) {
          headers['Content-Encoding'] = 'deflate';
          outBuf = zlib.deflateSync(outBuf);
        }
        headers['Content-Length'] = String(outBuf.length);
        res.writeHead(200, headers);
        return res.end(outBuf);
      });
    }

    if (COMPRESSIBLE_EXTS.has(ext)) {
      headers['Vary'] = headers['Vary'] ? (headers['Vary'].includes('Accept-Encoding') ? headers['Vary'] : headers['Vary'] + ', Accept-Encoding') : 'Accept-Encoding';
      if (/\bbr\b/i.test(acceptEncoding) && typeof zlib.createBrotliCompress === 'function') {
        headers['Content-Encoding'] = 'br';
        res.writeHead(200, headers);
        const readStream = fs.createReadStream(fullPath);
        const brotliStream = zlib.createBrotliCompress({
          params: {
            [zlib.constants.BROTLI_PARAM_QUALITY]: 5
          }
        });
        req.on('close', () => { readStream.destroy(); });
        brotliStream.on('error', () => { readStream.destroy(); if (!res.headersSent) res.writeHead(500); res.end(); });
        readStream.on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); });
        return readStream.pipe(brotliStream).pipe(res);
      } else if (/\bgzip\b/i.test(acceptEncoding)) {
        headers['Content-Encoding'] = 'gzip';
        res.writeHead(200, headers);
        const readStream = fs.createReadStream(fullPath);
        const gzipStream = zlib.createGzip({ level: 6 });
        req.on('close', () => { readStream.destroy(); });
        gzipStream.on('error', () => { readStream.destroy(); if (!res.headersSent) res.writeHead(500); res.end(); });
        readStream.on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); });
        return readStream.pipe(gzipStream).pipe(res);
      } else if (/\bdeflate\b/i.test(acceptEncoding)) {
        headers['Content-Encoding'] = 'deflate';
        res.writeHead(200, headers);
        const readStream = fs.createReadStream(fullPath);
        const deflateStream = zlib.createDeflate();
        req.on('close', () => { readStream.destroy(); });
        deflateStream.on('error', () => { readStream.destroy(); if (!res.headersSent) res.writeHead(500); res.end(); });
        readStream.on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); });
        return readStream.pipe(deflateStream).pipe(res);
      }
    }

    res.writeHead(200, headers);
    const fallbackStream = fs.createReadStream(fullPath);
    req.on('close', () => { fallbackStream.destroy(); });
    fallbackStream.pipe(res);
  });
}

function readRawBody(req, maxBytes = MAX_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    const declaredLen = Number(req.headers?.['content-length'] || 0);
    if (Number.isFinite(declaredLen) && declaredLen > maxBytes) {
      try { req.resume(); } catch {}
      const err = new Error('payload_too_large');
      err.statusCode = 413;
      reject(err);
      return;
    }
    let body = '';
    let totalBytes = 0;
    let rejected = false;
    req.on('data', (chunk) => {
      if (rejected) return;
      totalBytes += chunk.length;
      if (totalBytes > maxBytes) {
        rejected = true;
        body = '';
        try { req.resume(); } catch {}
        const err = new Error('payload_too_large');
        err.statusCode = 413;
        reject(err);
        return;
      }
      body += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (!rejected) resolve(body);
    });
    req.on('error', (err) => {
      if (!rejected) reject(err);
    });
  });
}

async function readBody(req, maxBytes = MAX_BODY_BYTES) {
  try {
    const raw = await readRawBody(req, maxBytes);
    return JSON.parse(raw || '{}');
  } catch (err) {
    if (err && err.statusCode === 413) {
      return { __tooLarge: true };
    }
    return null;
  }
}

// TR-139: purchase value is what Stripe actually charged on the first invoice (minor units).
function getInvoiceAmountPaidMinor(sub) {
  const inv = sub && sub.latest_invoice && typeof sub.latest_invoice === 'object' ? sub.latest_invoice : null;
  if (!inv) return null;
  const paid = Number(inv.amount_paid);
  return Number.isFinite(paid) && paid >= 0 ? Math.round(paid) : null;
}

function minorToMajorAmount(minor, currency) {
  const cfg = PRICING_BY_CURRENCY[String(currency || 'gbp').toLowerCase()];
  return cfg && cfg.zeroDecimal ? Math.round(minor) : Number((minor / 100).toFixed(2));
}

// P1-5 / D3 (owner decision 7): Suite app download links on the success page. The hub pages are the
// default and the no-JS fallback; SUITE_VPN_DOWNLOAD_URL / SUITE_CLEANER_DOWNLOAD_URL optionally override
// the hub (https on sweeprvpn.com / sweeprcleaner.com only). Per-OS targets were checked on the live hubs on 5 Dec 2026. An OS with no entry
// (VPN on Linux, ChromeOS, unknown) keeps the hub link.
function httpsUrlOrNull(value) {
  const v = String(value || '').trim();
  return /^https:\/\/[a-z0-9.-]+(\/[^\s"'<>]*)?$/i.test(v) ? v : null;
}
function suiteHubOverride(value, host) {
  const v = httpsUrlOrNull(value);
  if (!v) return null;
  try {
    const h = new URL(v).hostname.toLowerCase();
    return h === host || h.endsWith('.' + host) ? v : null;
  } catch (_) {
    return null;
  }
}
const SUITE_VPN_URL = suiteHubOverride(process.env.SUITE_VPN_DOWNLOAD_URL, 'sweeprvpn.com') || 'https://sweeprvpn.com/download';
const SUITE_CLEANER_URL = suiteHubOverride(process.env.SUITE_CLEANER_DOWNLOAD_URL, 'sweeprcleaner.com') || 'https://sweeprcleaner.com/download';
const SUITE_APP_OS_DOWNLOADS = {
  vpn: {
    windows: 'https://sweeprvpn.com/download/SWEEPRVPN.exe',
    mac: 'https://sweeprvpn.com/download/SWEEPRVPN.dmg',
    android: 'https://play.google.com/store/apps/details?id=com.sweepr.vpn',
    ios: 'https://sweeprvpn.com/download/SWEEPRVPN.mobileconfig'
  },
  cleaner: {
    windows: 'https://sweeprcleaner.com/download?platform=windows',
    mac: 'https://sweeprcleaner.com/download?platform=mac',
    linux: 'https://sweeprcleaner.com/download?platform=linux',
    android: 'https://play.google.com/store/apps/details?id=com.sweepr.app',
    ios: 'https://sweeprcleaner.com/download?platform=ios'
  }
};
const PLACEHOLDER_ACCOUNT_EMAIL = 'customer@sweeprdeepblock.com';

// P1-5: receipt facts for the success page, read from the verified Stripe subscription (never invented).
function buildSuccessBillingFacts(sub) {
  if (!sub || typeof sub !== 'object') return null;
  const items = Array.isArray(sub.items && sub.items.data) ? sub.items.data : [];
  let renewalMinor = items.length ? 0 : null;
  for (const it of items) {
    const unit = Number(it && it.price && it.price.unit_amount);
    const qty = Number.isFinite(Number(it && it.quantity)) && Number(it.quantity) > 0 ? Number(it.quantity) : 1;
    if (!Number.isFinite(unit) || unit < 0) { renewalMinor = null; break; }
    renewalMinor += unit * qty;
  }
  const recurring = (items[0] && items[0].price && items[0].price.recurring) || {};
  const periodEnd = Number(sub.current_period_end);
  return {
    renewalMinor,
    currency: String((items[0] && items[0].price && items[0].price.currency) || sub.currency || '').toUpperCase(),
    interval: String(recurring.interval || ''),
    intervalCount: Number(recurring.interval_count) > 0 ? Number(recurring.interval_count) : 1,
    renewsAtSec: Number.isFinite(periodEnd) && periodEnd > 0 ? periodEnd : null,
    cancelAtPeriodEnd: sub.cancel_at_period_end === true
  };
}

function formatReceiptAmount(minor, currency) {
  const cfg = ownProp(PRICING_BY_CURRENCY, String(currency || '').toLowerCase());
  if (cfg) return formatAmount(minor, cfg);
  return `${(Number(minor) / 100).toFixed(2)} ${String(currency || '').toUpperCase()}`.trim();
}

function formatReceiptDate(sec) {
  try {
    return new Date(sec * 1000).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
  } catch {
    return '';
  }
}

function describeRenewalInterval(interval, count) {
  if (interval === 'year') return count > 1 ? `every ${count} years` : 'a year';
  if (interval === 'month') return count > 1 ? `every ${count} months` : 'a month';
  return '';
}

function renderCheckoutSuccessPage(acc, paidInvoice = null, billing = null) {
  const rawKey = HIGH_ENTROPY_LICENSE_KEY_RE.test(String(acc?.licenseKey || '')) ? String(acc.licenseKey).trim().toUpperCase() : '';
  const licenseKey = escapeHtml(rawKey);
  const email = escapeHtml(acc?.email || '');
  const planLabel = escapeHtml(
    acc?.plan === 'suite_annual'
      ? 'Complete Security Suite'
      : acc?.plan === 'annual'
      ? 'Annual Plan'
      : acc?.plan === 'six_month'
      ? '6-Month Plan'
      : 'Monthly Plan'
  );
  const purchaseCurrency = String(paidInvoice?.currency || acc?.currency || 'GBP').trim().toUpperCase() || 'GBP';
  const localizedPurchasePricing = buildLocalizedPricing(null, purchaseCurrency);
  const listMinorAmount =
    acc?.plan === 'suite_annual'
      ? localizedPurchasePricing.suiteAnnualAmount
      : acc?.plan === 'annual'
      ? localizedPurchasePricing.annualAmount
      : acc?.plan === 'six_month'
      ? localizedPurchasePricing.sixMonthAmount
      : localizedPurchasePricing.introMonthlyAmount;
  // TR-139: prefer the amount Stripe charged (latest_invoice.amount_paid); the plan price is only a fallback
  // for page loads that did not re-fetch the subscription.
  const purchaseMinorAmount = Number.isFinite(paidInvoice?.amountPaidMinor) ? paidInvoice.amountPaidMinor : listMinorAmount;
  const purchaseValue = Number(
    (purchaseMinorAmount / localizedPurchasePricing.divisor).toFixed(localizedPurchasePricing.zeroDecimal ? 0 : 2)
  );
  const txId = escapeHtml(acc?.stripe_subscription_id || acc?.id || `ord_${Date.now()}`);
  // P1-5: receipt facts (Peak-End Rule). Only facts Stripe returned; per-plan fallback otherwise.
  const realEmail = acc?.email && String(acc.email).toLowerCase() !== PLACEHOLDER_ACCOUNT_EMAIL ? email : '';
  const receiptLines = [];
  if (paidInvoice && Number.isFinite(paidInvoice.amountPaidMinor) && paidInvoice.amountPaidMinor > 0) {
    receiptLines.push(`You paid ${escapeHtml(formatReceiptAmount(paidInvoice.amountPaidMinor, paidInvoice.currency || purchaseCurrency))} today for the ${planLabel}.`);
  }
  const renewDate = billing && billing.renewsAtSec ? formatReceiptDate(billing.renewsAtSec) : '';
  const renewEvery = billing ? describeRenewalInterval(billing.interval, billing.intervalCount) : '';
  if (billing && billing.cancelAtPeriodEnd && renewDate) {
    receiptLines.push(`Auto-renew is off. Your plan ends on ${escapeHtml(renewDate)}.`);
  } else if (billing && renewDate && renewEvery && Number.isFinite(billing.renewalMinor)) {
    receiptLines.push(`Your plan renews on ${escapeHtml(renewDate)} at ${escapeHtml(formatReceiptAmount(billing.renewalMinor, billing.currency || purchaseCurrency))} ${renewEvery}.`);
  } else {
    const p = localizedPurchasePricing;
    receiptLines.push(escapeHtml(
      acc?.plan === 'suite_annual'
        ? `Renews at ${p.suiteAnnualFormatted} a year.`
        : acc?.plan === 'annual'
        ? `Renews at ${p.annualFormatted} a year.`
        : acc?.plan === 'six_month'
        ? `Renews at ${p.sixMonthFormatted} every 6 months.`
        : `Renews at ${p.monthlyFormatted} a month from month 2.`
    ));
  }
  if (!(billing && billing.cancelAtPeriodEnd)) {
    receiptLines.push('Turn off auto-renew any time at <a href="/login" class="text-emerald-700 underline">your account page</a>.');
  }
  receiptLines.push('Changed your mind? Email <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 underline">support@sweeprdeepblock.com</a> within 14 days for a full refund.');
  const receiptHtml = `<div class="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3 text-left">
        <h2 class="text-[11px] font-bold uppercase tracking-wider text-gray-500">Your receipt</h2>
        ${receiptLines.map((line) => `<p class="text-sm text-gray-700">${line}</p>`).join('\n        ')}
      </div>`;
  // P1-5 / D3: Suite fulfilment. Buttons point at the hub (no-JS fallback); the inline script below swaps in
  // the file or store page for the visitor's OS (same detection order as website/nav.js detectedOs).
  const suiteVpnHub = escapeHtml(SUITE_VPN_URL);
  const suiteCleanerHub = escapeHtml(SUITE_CLEANER_URL);
  const suiteOsMapJson = JSON.stringify(SUITE_APP_OS_DOWNLOADS).replace(/</g, '\\u003c');
  const suiteEmailText = realEmail ? ` (${realEmail})` : ' you used here';
  const suiteHtml = acc?.plan === 'suite_annual'
    ? `<div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-left space-y-2">
      <h2 class="text-[11px] font-bold uppercase tracking-wider text-emerald-800">Your other 2 Suite apps</h2>
      <p class="text-sm text-gray-700">Your Suite includes Sweepr VPN and Sweepr Cleaner. Sign in to each app with the same email${suiteEmailText}.</p>
      <div class="flex flex-wrap gap-2 pt-1">
        <a href="${suiteVpnHub}" data-suite-app="vpn" target="_blank" rel="noopener" class="btn no-underline">Download Sweepr VPN</a>
        <a href="${suiteCleanerHub}" data-suite-app="cleaner" target="_blank" rel="noopener" class="btn no-underline">Download Sweepr Cleaner</a>
      </div>
      <p class="text-sm text-gray-600">Setting up another device? See every download for <a href="${suiteVpnHub}" target="_blank" rel="noopener" class="text-emerald-700 underline">Sweepr VPN</a> and <a href="${suiteCleanerHub}" target="_blank" rel="noopener" class="text-emerald-700 underline">Sweepr Cleaner</a>.</p>
    </div>
    <script id="suiteDownloadPicker">
      (function () {
        try {
          var links = ${suiteOsMapJson};
          var ua = (navigator.userAgent || '').toLowerCase();
          var isIpadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
          var os = (/iphone|ipad|ipod/.test(ua) || isIpadOs) ? 'ios'
            : (ua.indexOf('android') !== -1 || (ua.indexOf('linux') !== -1 && navigator.maxTouchPoints > 0)) ? 'android'
            : /windows/.test(ua) ? 'windows'
            : /cros/.test(ua) ? 'chromeos'
            : /macintosh|mac os x/.test(ua) ? 'mac'
            : /linux/.test(ua) ? 'linux'
            : 'other';
          var anchors = document.querySelectorAll('a[data-suite-app]');
          for (var i = 0; i < anchors.length; i++) {
            var app = links[anchors[i].getAttribute('data-suite-app')];
            if (app && Object.prototype.hasOwnProperty.call(app, os)) anchors[i].setAttribute('href', app[os]);
          }
        } catch (e) {}
      })();
    </script>`
    : '';

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta name="color-scheme" content="light">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Payment received | Sweepr DeepBlock Pro</title>
  <link rel="icon" type="image/svg+xml" href="/logo.svg">
  <link rel="stylesheet" href="/sweepr-tailwind.min.css?v=20261122">
  <link rel="stylesheet" href="/style.css?v=20261205">
  <style>
    #licenseKeyText { overflow-wrap: anywhere; }
    #sweeprAutoUnlockedPill { color: #065f46 !important; background: #ecfdf5 !important; border-color: #a7f3d0 !important; }
  </style>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.__sweeprHonorGpc = ${HONOR_GPC ? 'true' : 'false'};
    window.__sweeprGpc = window.__sweeprHonorGpc === true && navigator.globalPrivacyControl === true;
    window.__sweeprGaInit = true;
    (function(){
      var ok = false;
      try { ok = !window.__sweeprGpc && localStorage.getItem('sweepr_consent') === 'granted'; } catch (e) {}
      gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: ok ? 'granted' : 'denied' });
    })();
    gtag('js', new Date());
    gtag('config', 'G-01MNBQSL9K', {
      transport_url: window.location.origin + '/metrics',
      first_party_collection: true
    });
    if (!window.__sweeprGpc) {
      (function(){
        var s = document.createElement('script');
        s.async = true;
        s.src = '/metrics/js?id=G-01MNBQSL9K';
        document.head.appendChild(s);
      })();
    }
    try {
      const txKey = 'sweepr_ga4_purchased_' + ${JSON.stringify(txId)};
      if (!sessionStorage.getItem(txKey)) {
        sessionStorage.setItem(txKey, '1');
        gtag('event', 'purchase', {
          transaction_id: ${JSON.stringify(txId)},
          value: ${Number(purchaseValue)},
          currency: ${JSON.stringify(purchaseCurrency)},
          items: [
            {
              item_id: ${JSON.stringify('deepblock_' + (acc?.plan || 'annual'))},
              item_name: ${JSON.stringify('SWEEPR Deepblock Pro (' + planLabel + ')')},
              price: ${Number(purchaseValue)},
              quantity: 1
            }
          ]
        });
      }
      localStorage.removeItem('deepblock_visited_order');
      localStorage.removeItem('sweepr_visited_order');
      localStorage.removeItem('sweepr_order_draft');
      document.cookie = 'sweepr_visited_order=; path=/; max-age=0';
      document.cookie = 'sweepr_order_draft_active=; path=/; max-age=0; SameSite=Lax';
      const activeKey = ${JSON.stringify(rawKey)};
      if (activeKey) {
        localStorage.setItem('sweepr_license_key', activeKey);
        localStorage.setItem('deepblock_license_key', activeKey);
        window.addEventListener('DOMContentLoaded', () => {
          window.postMessage({ source: 'sweepr-web-portal', type: 'SWEEPR_AUTO_ACTIVATE', licenseKey: activeKey }, window.location.origin);
        });
      }
    } catch (e) {}
  </script>
</head>
<body class="text-gray-800 min-h-screen flex flex-col">
  <nav class="glass-nav px-3 sm:px-4 md:px-6 py-3 sm:py-3.5 md:py-4 flex items-center justify-between">
    <a href="/" class="flex items-center gap-2 sm:gap-3 text-inherit no-underline min-w-0">
      <div class="logo-box !w-8 !h-8 sm:!w-10 sm:!h-10" aria-hidden="true"></div>
      <span class="font-extrabold text-[13px] sm:text-xl tracking-tight text-gray-900 whitespace-nowrap">Sweepr <span class="text-emerald-700">DeepBlock</span></span>
    </a>
  </nav>
  <main class="flex-1 w-full min-w-0 pt-24 sm:pt-32 pb-16 px-4 sm:px-6 max-w-xl mx-auto">
    <div class="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-lg space-y-6 text-center">
      <div>
        <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-3">Pro License Active • ${planLabel}</span>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">${rawKey ? 'Payment received. Here is your key.' : 'Payment received.'}</h1>
        <p class="text-sm sm:text-base text-gray-600 mt-2 leading-relaxed">
          ${rawKey ? `Your key is below.${realEmail ? ` I have also sent it to ${realEmail}.` : ''}` : 'Thank you for your order.'}
        </p>
      </div>

      <div class="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3 text-left">
        ${rawKey ? `<div class="flex items-center justify-between gap-3 border-b border-gray-200 pb-3">
          <div class="min-w-0">
            <div class="text-[11px] font-bold uppercase tracking-wider text-gray-500">Your Extension License Key</div>
            <div id="licenseKeyText" class="font-mono text-xl sm:text-2xl font-black text-emerald-700 tracking-wider mt-0.5">${licenseKey}</div>
          </div>
          <button type="button" aria-live="polite" onclick="(async (btn) => { try { await navigator.clipboard.writeText(document.getElementById('licenseKeyText').textContent.trim()); btn.textContent = 'Copied'; } catch (e) { btn.textContent = 'Select and copy the key above'; } })(this)" class="btn shrink-0">Copy Key</button>
        </div>` : `<p class="text-sm text-gray-700 border-b border-gray-200 pb-3">Your key is on its way to your email. If it is not there in a few minutes, email <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 underline">support@sweeprdeepblock.com</a>.</p>`}
        <div class="text-sm text-gray-600 space-y-1 pt-2">
          <div class="font-bold text-gray-900 mb-1">Your plan covers 5 devices and includes:</div>
          <div>✓ YouTube &amp; Banner Ad Blocker + Element Zapper</div>
          <div>✓ Auto Cookie Pop-Up Closer &amp; URL Tracker Stripper</div>
          <div>✓ Tab &amp; RAM Tamer</div>
        </div>
      </div>

      ${receiptHtml}
      ${suiteHtml}

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <a href="/download?install=1" class="btn btn-go w-full no-underline">Install the extension</a>
        <a href="/login" class="btn w-full no-underline">Open Customer Portal</a>
      </div>

      <div class="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-left space-y-2">
        <h2 class="text-[11px] font-bold uppercase tracking-wider text-gray-500">Verify Your Protection</h2>
        <p class="text-sm text-gray-700">Pin the shield icon, then run my test to see it working.</p>
        <div class="flex flex-wrap gap-2 pt-1">
          <a href="/tools/test-lab" class="btn no-underline">Run the Adblock Test &rarr;</a>
        </div>
      </div>
    </div>
  </main>
</body>
</html>`;
}

const server = http.createServer(async (req, res) => {
  const reqStartMs = Date.now();
  try {
    let parsedUrl;
    try {
      if (typeof req.url === 'string' && req.url.startsWith('//')) {
        return sendErrorResponse(res, 400, '400 Bad Request');
      }
      parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    } catch {
      return sendErrorResponse(res, 400, '400 Bad Request');
    }
    const pathname = parsedUrl.pathname.replace(/\/+$/, '') || '/';
    const ua = req.headers['user-agent'] || '';
    const isCheckoutRoute = pathname === '/api/v1/billing/create-subscription' || pathname === '/api/create-subscription' || pathname === '/api/confirm-subscription';
    res.once('finish', () => {
      recordRequestLatency(Date.now() - reqStartMs, res.statusCode || 200, isCheckoutRoute);
    });

    // Host & scheme canonicalization (content-effort audit P3-1). Only active when PUBLIC_URL is the
    // https production origin. Uses Cloudflare's CF-Visitor header for the visitor's real scheme, because
    // X-Forwarded-Proto describes the Cloudflare -> Railway hop and could cause redirect loops.
    if (CANONICAL_HOST && PUBLIC_URL.startsWith('https://')) {
      const reqHost = String(req.headers.host || '').toLowerCase().split(':')[0];
      const isReadMethod = req.method === 'GET' || req.method === 'HEAD';
      let visitorScheme = '';
      try { visitorScheme = String(JSON.parse(String(req.headers['cf-visitor'] || '{}')).scheme || '').toLowerCase(); } catch {}
      if (isReadMethod && (reqHost === `www.${CANONICAL_HOST}` || (reqHost === CANONICAL_HOST && visitorScheme === 'http'))) {
        res.writeHead(301, { Location: `${PUBLIC_URL}${req.url || '/'}`, 'Cache-Control': 'public, max-age=86400' });
        return res.end();
      }
      if (reqHost.endsWith('.up.railway.app')) {
        // Keep the Railway origin hostname out of search indexes without breaking health checks.
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      }
    }

    // CORS Preflight OPTIONS Handling for all API & v1 routes
    if (req.method === 'OPTIONS') {
      const origin = String(req.headers.origin || '').trim().replace(/\/+$/, '');
      let corsOrigin = PUBLIC_URL;
      if (isAllowedExtensionOrigin(origin)) {
        corsOrigin = origin;
      } else {
        corsOrigin = resolveTrustedOrigin(req);
      }
      res.writeHead(204, {
        'Access-Control-Allow-Origin': corsOrigin,
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, HEAD',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, Origin, Accept, x-sweepr-project, x-sweepr-api-key',
        'Access-Control-Max-Age': '86400',
        'Vary': 'Origin',
        'X-Content-Type-Options': 'nosniff',
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload'
      });
      return res.end();
    }

    // RFC 9116 Security.txt
    if ((req.method === 'GET' || req.method === 'HEAD') && (pathname === '/.well-known/security.txt' || pathname === '/security.txt')) {
      const secPath = fs.existsSync(path.join(WEBSITE_DIR, '.well-known', 'security.txt')) ? path.join(WEBSITE_DIR, '.well-known', 'security.txt') : path.join(WEBSITE_DIR, 'security.txt');
      if (fs.existsSync(secPath)) {
        const content = fs.readFileSync(secPath, 'utf8');
        res.writeHead(200, {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=86400',
          'X-Content-Type-Options': 'nosniff',
          'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload'
        });
        return res.end(req.method === 'HEAD' ? undefined : content);
      }
    }

    // IndexNow Verification Key Files (Served uncompressed with explicit Content-Length for Bing/IndexNow validators)
    if ((req.method === 'GET' || req.method === 'HEAD') && /^\/[a-f0-9]{32}\.txt$/i.test(pathname)) {
      const keyFile = path.join(WEBSITE_DIR, pathname.slice(1));
      if (fs.existsSync(keyFile) && fs.statSync(keyFile).isFile()) {
        const keyContent = fs.readFileSync(keyFile, 'utf8').trim();
        const buf = Buffer.from(keyContent, 'utf8');
        res.writeHead(200, {
          'Content-Type': 'text/plain; charset=utf-8',
          'Content-Length': String(buf.length),
          'Cache-Control': 'public, max-age=3600',
          'X-Content-Type-Options': 'nosniff'
        });
        return res.end(req.method === 'HEAD' ? undefined : buf);
      }
    }

    // Shared Test Lab result (/test-lab/results/:slug). No results are stored, so this
    // page only repeats what the link says. It never invents a grade or score (P0-25, TR-141).
    if ((req.method === 'GET' || req.method === 'HEAD') && /^\/test-lab\/results\/[a-z0-9-]+$/i.test(pathname)) {
      const slug = pathname.split('/').pop() || '';
      const gradeMatch = /grade-([a-f])/i.exec(slug);
      const scoreMatch = /score-(\d{1,3})/i.exec(slug);
      const rawRef = String(parsedUrl.searchParams.get('ref') || '').trim();
      const safeRef = /^[A-Za-z0-9_-]{1,32}$/.test(rawRef) ? rawRef : '';
      const runTestHref = safeRef ? `/tools/test-lab?ref=${encodeURIComponent(safeRef)}` : '/tools/test-lab';
      const rawScore = scoreMatch ? parseInt(scoreMatch[1], 10) : NaN;
      const passed = Number.isFinite(rawScore) ? Math.round((rawScore * 8) / 100) : NaN;
      // The Test Lab score is always Math.round(passed / 8 * 100), so any other number is not a real result.
      const isCompleteResult =
        Boolean(gradeMatch) &&
        Number.isFinite(rawScore) &&
        rawScore >= 0 &&
        rawScore <= 100 &&
        passed >= 0 &&
        passed <= 8 &&
        Math.round((passed / 8) * 100) === rawScore;
      if (!isCompleteResult) {
        const incompleteHtml = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>This result link is incomplete | Sweepr DeepBlock</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" type="image/svg+xml" href="/logo.svg">
  <link rel="stylesheet" href="/sweepr-tailwind.min.css?v=20261122">
</head>
<body class="bg-slate-950 text-white min-h-screen flex items-center justify-center p-6 font-sans antialiased">
  <main class="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-2xl space-y-6">
    <h1 class="text-2xl sm:text-3xl font-black">This result link is incomplete.</h1>
    <p class="text-slate-300 text-sm leading-relaxed">It does not say how many checks passed, so there is no result to show. The test takes a few seconds on your own browser.</p>
    <a href="${runTestHref}" class="inline-block py-3.5 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm no-underline">Run the test yourself →</a>
  </main>
</body>
</html>`;
        return sendHtml(res, 404, incompleteHtml);
      }
      const shareTitle = `My adblock test result: ${passed} of 8 checks | Sweepr DeepBlock`;
      const shareHtml = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${shareTitle}</title>
  <meta name="description" content="A shared Sweepr DeepBlock adblock test result: ${passed} of 8 checks. Run the test on your own browser.">
  <meta name="robots" content="noindex, nofollow">
  <link rel="canonical" href="https://sweeprdeepblock.com/tools/test-lab">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${shareTitle}">
  <meta property="og:description" content="Run the same 8 checks on your browser. It takes a few seconds.">
  <meta property="og:url" content="${PUBLIC_URL}${pathname}">
  <meta property="og:image" content="${PUBLIC_URL}/og-image.png">
  <link rel="icon" type="image/svg+xml" href="/logo.svg">
  <link rel="stylesheet" href="/sweepr-tailwind.min.css?v=20261122">
</head>
<body class="bg-slate-950 text-white min-h-screen flex items-center justify-center p-6 font-sans antialiased">
  <main class="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-2xl space-y-6">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
      Adblock test result
    </div>
    <h1 class="text-2xl sm:text-3xl font-black">${passed} of 8 checks passed</h1>
    <p class="text-slate-300 text-sm leading-relaxed">
      Shared result from the Sweepr DeepBlock adblock test. Its 8 checks test if a blocker stops 4 ad and tracker servers, and if a page can tell it is on. None look for Sweepr DeepBlock itself.
    </p>
    <p class="text-slate-400 text-xs leading-relaxed">
      I do not store results, so this page shows what the link says. Run the test to see your own.
    </p>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
      <a href="${runTestHref}" class="py-3.5 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm no-underline">
        Run your own free test →
      </a>
      <a href="/download" class="py-3.5 px-5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 no-underline">
        Get Sweepr DeepBlock
      </a>
    </div>
  </main>
</body>
</html>`;
      return sendHtml(res, 200, shareHtml);
    }

    // Unique Per-Page OpenGraph PNG Endpoint (/og/<slug>.png)
    if ((req.method === 'GET' || req.method === 'HEAD') && /^\/og\/([a-z0-9_/-]+)\.png$/i.test(pathname) && !pathname.includes('..')) {
      const ogSlug = pathname.match(/^\/og\/([a-z0-9_/-]+)\.png$/i)[1].toLowerCase().replace(/^\/+/, '');
      const ogRoot = path.resolve(WEBSITE_DIR, 'og');
      const staticOgPath = path.resolve(ogRoot, `${ogSlug}.png`);
      let basePngBuf = null;
      if (staticOgPath.startsWith(ogRoot + path.sep) && fs.existsSync(staticOgPath) && fs.statSync(staticOgPath).isFile()) {
        basePngBuf = fs.readFileSync(staticOgPath);
      } else {
        const ogPool = [
          path.join(WEBSITE_DIR, 'og-image.png'),
          path.join(WEBSITE_DIR, 'store-assets', 'marquee-promo-1400x560.png'),
          path.join(WEBSITE_DIR, 'store-assets', 'slide-1-hero-before-after.png'),
          path.join(WEBSITE_DIR, 'store-assets', 'slide-2-video-streaming.png'),
          path.join(WEBSITE_DIR, 'store-assets', 'slide-3-cookie-autoreject.png'),
          path.join(WEBSITE_DIR, 'store-assets', 'slide-4-scam-shop-search.png'),
          path.join(WEBSITE_DIR, 'store-assets', 'slide-5-ram-tamer-privacy.png'),
          path.join(WEBSITE_DIR, 'screenshots', 'devtools-network-blocked-real.png')
        ].filter((p) => fs.existsSync(p));
        let hash = 0;
        for (let i = 0; i < ogSlug.length; i += 1) {
          hash = ((hash * 31) + ogSlug.charCodeAt(i)) >>> 0;
        }
        const pickedPath = ogPool[ogPool.length > 0 ? hash % ogPool.length : 0];
        if (pickedPath && fs.existsSync(pickedPath)) {
          const rawPng = fs.readFileSync(pickedPath);
          const iendSig = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
          const iendIdx = rawPng.lastIndexOf(iendSig);
          if (iendIdx > 8) {
            const textPayload = Buffer.from(`SWEEPR-OG\0${ogSlug.slice(0, 180)}`, 'latin1');
            const chunkTypeAndData = Buffer.concat([Buffer.from('tEXt', 'ascii'), textPayload]);
            const lenBuf = Buffer.alloc(4);
            lenBuf.writeUInt32BE(textPayload.length, 0);
            const crcBuf = Buffer.alloc(4);
            crcBuf.writeUInt32BE(zlib.crc32(chunkTypeAndData) >>> 0, 0);
            basePngBuf = Buffer.concat([rawPng.subarray(0, iendIdx), lenBuf, chunkTypeAndData, crcBuf, iendSig]);
          } else {
            basePngBuf = rawPng;
          }
        }
      }
      if (basePngBuf) {
        res.writeHead(200, {
          'Content-Type': 'image/png',
          'Content-Length': String(basePngBuf.length),
          'Vary': 'Accept-Encoding',
          'Cache-Control': 'public, max-age=86400',
          'X-Content-Type-Options': 'nosniff',
          'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload'
        });
        return res.end(req.method === 'HEAD' ? undefined : basePngBuf);
      }
    }

    // Apple Pay Domain Verification File (/.well-known/apple-developer-merchantid-domain-association)
  if ((req.method === 'GET' || req.method === 'HEAD') && pathname === '/.well-known/apple-developer-merchantid-domain-association') {
    const assocPath = path.join(WEBSITE_DIR, '.well-known', 'apple-developer-merchantid-domain-association');
    if (fs.existsSync(assocPath)) {
      const content = fs.readFileSync(assocPath, 'utf8');
      res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=86400'
      });
      return res.end(req.method === 'HEAD' ? undefined : content);
    }
  }

  if (req.method === 'GET' && BOT_UA_RE.test(ua) && !pathname.startsWith('/api/') && !pathname.startsWith('/metrics')) {
    res.once('finish', () => {
      reportToSweeprCrm('/api/crm/seo/bot-hit?project=deepblock', { user_agent: ua, path: pathname, status: res.statusCode || 200 });
    });
  }

  if (String(req.headers['sec-gpc'] || '').trim() === '1' && !BOT_UA_RE.test(ua)) {
    if (pathname.startsWith('/metrics')) countGpcRequest('metrics');
    else if (req.method === 'GET' && String(req.headers.accept || '').includes('text/html')) countGpcRequest('pages');
  }

  // Capture Affiliate / Partner ?ref= or ?aff= into a 90-day sweepr_ref cookie and report click to Central CRM
  if (req.method === 'GET' && !pathname.startsWith('/api/')) {
    const urlRef = String(
      parsedUrl.searchParams.get('ref') ||
      parsedUrl.searchParams.get('aff') ||
      parsedUrl.searchParams.get('referral') ||
      ''
    )
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '')
      .slice(0, 64);
    if (urlRef) {
      res.setHeader('Set-Cookie', `sweepr_ref=${encodeURIComponent(urlRef)}; Path=/; Max-Age=${86400 * 90}; SameSite=Lax`);
      if (!BOT_UA_RE.test(ua)) {
        crm.reportAffiliateClick({
          code: urlRef,
          landingPath: pathname,
          referrer: req.headers.referer || ''
        }).catch(() => {});
      }
    }
  }

  if (req.method === 'POST' && pathname === '/api/affiliate/click') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'aff_click', 30, 60000)) {
      return sendJson(res, 429, { error: 'rate_limit_exceeded' });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) {
      return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_body' }, {}, req);
    }
    const code = String(body.code || body.ref || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
    if (!code) return sendJson(res, 400, { ok: false, error: 'missing_code' });
    crm.reportAffiliateClick({
      code,
      landingPath: typeof body?.landing_path === 'string' ? body.landing_path.slice(0, 250) : '/',
      referrer: typeof body?.referrer === 'string' ? body.referrer.slice(0, 250) : req.headers.referer || ''
    }).catch(() => {});
    return sendJson(res, 200, { ok: true });
  }

  // API -1a: SLI/SLO Healthcheck & Availability Telemetry Endpoint
  if (req.method === 'GET' && pathname === '/api/healthz') {
    const sorted = [...sliMetrics.recentLatenciesMs].sort((a, b) => a - b);
    const p95LatencyMs = sorted.length > 0 ? sorted[Math.floor(sorted.length * 0.95)] : 0;
    const availabilityPct =
      sliMetrics.totalRequests > 0
        ? +(((sliMetrics.totalRequests - sliMetrics.error5xxCount) / sliMetrics.totalRequests) * 100).toFixed(3)
        : 100;
    return sendJson(res, 200, {
      ok: true,
      service: 'sweepr-deepblock',
      uptimeSec: Math.floor((Date.now() - sliMetrics.startedAt) / 1000),
      sli: {
        availabilityPct,
        sloTargetPct: 99.9,
        p95LatencyMs,
        totalRequests: sliMetrics.totalRequests,
        error5xxCount: sliMetrics.error5xxCount,
        checkoutRequests: sliMetrics.checkoutRequests,
        checkoutErrors: sliMetrics.checkoutErrors,
        webhookSignatureFailures: sliMetrics.webhookSignatureFailures,
        crmDlqDepth: crmSyncDlq.length,
        crmCircuitOpen: Date.now() < crm.circuitOpenUntil
      }
    });
  }

  // API -1a2: Signed CRM Mobile Ops Command Bridge (enqueue CMO, flush DLQ, status, bust caches)
  if (req.method === 'POST' && pathname === '/api/admin/crm-command') {
    const expectedSecret = SWEEPR_CRM_API_KEY || CRM_ADMIN_PASSWORD;
    if (!expectedSecret) {
      return sendJson(res, 503, { error: 'crm_command_secret_not_configured' });
    }
    const provided = String(req.headers['x-sweepr-api-key'] || req.headers['x-crm-api-key'] || '').trim();
    if (!safeCompareSecret(provided, expectedSecret)) {
      return sendJson(res, 401, { error: 'unauthorized' });
    }
    const body = await readBody(req);
    if (!body || body.__tooLarge) {
      return sendJson(res, body?.__tooLarge ? 413 : 400, { error: body?.__tooLarge ? 'payload_too_large' : 'invalid_json' });
    }
    const cmd = String(body.command || 'status').trim();
    if (cmd === 'enqueue_cmo') {
      const targetId = String(body.job_id || 'all').trim();
      const queuedIds = typeof global.__enqueueCmoAutomation === 'function' ? global.__enqueueCmoAutomation(targetId) : [];
      return sendJson(res, 200, { ok: true, command: cmd, queued: queuedIds, snapshot: buildDeepblockHealthSnapshot() });
    }
    if (cmd === 'flush_dlq') {
      const flushResult = await flushCrmDlqNow();
      return sendJson(res, 200, { ok: true, command: cmd, ...flushResult, snapshot: buildDeepblockHealthSnapshot() });
    }
    if (cmd === 'bust_caches') {
      global.__kwMatrixCache = null;
      global.__liveProofCache = null;
      if (typeof cachedDynamicDelta === 'object' && cachedDynamicDelta) {
        cachedDynamicDelta = { mtimeMs: 0, data: null };
      }
      return sendJson(res, 200, { ok: true, command: cmd, busted: true });
    }
    return sendJson(res, 200, {
      ok: true,
      command: 'status',
      snapshot: buildDeepblockHealthSnapshot(),
      queued_jobs: (global.__cmoAutomationQueue || []).map((j) => j.id),
      running_job: global.__cmoRunningJob?.id || null
    });
  }

  let cachedDynamicDelta = { mtimeMs: 0, data: null };
function getCachedDynamicDelta() {
  const deltaPath = path.join(__dirname, 'extension', 'rules', 'dynamic_delta.json');
  try {
    if (fs.existsSync(deltaPath)) {
      const st = fs.statSync(deltaPath);
      if (cachedDynamicDelta.data && cachedDynamicDelta.mtimeMs === st.mtimeMs) {
        return cachedDynamicDelta.data;
      }
      const parsed = JSON.parse(fs.readFileSync(deltaPath, 'utf8'));
      if (parsed && typeof parsed === 'object') {
        cachedDynamicDelta = { mtimeMs: st.mtimeMs, data: parsed };
        return parsed;
      }
    }
  } catch {}
  return null;
}

  // API -1b: Dynamic Filter Delta & Remote Feature-Flag Kill-Switch + Extension Version Gate Endpoint
  const LATEST_EXTENSION_VERSION = String(process.env.LATEST_EXTENSION_VERSION || '1.4.1').trim();
  const MIN_EXTENSION_VERSION = String(process.env.MIN_EXTENSION_VERSION || '1.1.6').trim();
  const FORCE_EXTENSION_UPDATE = process.env.FORCE_EXTENSION_UPDATE === 'true';
  const compareSemver = (latestVer, currentVer) => {
    const parse = (v) =>
      String(v || '0.0.0')
        .replace(/^v/i, '')
        .split('-')[0]
        .split('.')
        .map((n) => parseInt(n, 10) || 0);
    const l = parse(latestVer);
    const c = parse(currentVer);
    for (let i = 0; i < Math.max(l.length, c.length); i++) {
      const lv = l[i] || 0;
      const cv = c[i] || 0;
      if (lv > cv) return true;
      if (lv < cv) return false;
    }
    return false;
  };

  if (req.method === 'GET' && (pathname === '/api/version' || pathname === '/v1/updates/latest.json')) {
    if (!checkRateLimit(req, 'version_check', 120, 60000)) return sendJson(res, 429, { error: 'rate_limit_exceeded' });
    const currentVer = String(parsedUrl.searchParams.get('current_version') || '').trim();
    const updateAvailable = currentVer ? compareSemver(LATEST_EXTENSION_VERSION, currentVer) : false;
    const forceUpdate = currentVer
      ? compareSemver(MIN_EXTENSION_VERSION, currentVer) || (FORCE_EXTENSION_UPDATE && updateAvailable)
      : FORCE_EXTENSION_UPDATE;
    return sendJson(res, 200, {
      ok: true,
      version: LATEST_EXTENSION_VERSION,
      latest_version: LATEST_EXTENSION_VERSION,
      min_version: MIN_EXTENSION_VERSION,
      update_available: updateAvailable,
      force_update: forceUpdate,
      notes:
        process.env.LATEST_EXTENSION_NOTES ||
        'Updated YouTube & anti-adblock stealth rules, faster cookie consent rejection, and Tab & RAM Tamer improvements.',
      url: `${PUBLIC_URL}/download`,
      store_update_url: `${PUBLIC_URL}/download`,
      pub_date: new Date().toISOString()
    });
  }

  if (req.method === 'GET' && pathname === '/api/filters/delta') {
    if (!checkRateLimit(req, 'filters_delta', 120, 60000)) return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
    const currentVer = String(parsedUrl.searchParams.get('current_version') || '').trim();
    const updateAvailable = currentVer ? compareSemver(LATEST_EXTENSION_VERSION, currentVer) : false;
    const forceUpdate = currentVer
      ? compareSemver(MIN_EXTENSION_VERSION, currentVer) || (FORCE_EXTENSION_UPDATE && updateAvailable)
      : FORCE_EXTENSION_UPDATE;
    const versionMeta = {
      latestExtensionVersion: LATEST_EXTENSION_VERSION,
      minExtensionVersion: MIN_EXTENSION_VERSION,
      forceUpdate,
      updateAvailable,
      storeUpdateUrl: `${PUBLIC_URL}/download`
    };
    const dynamicPayload = getCachedDynamicDelta();
    if (dynamicPayload && typeof dynamicPayload === 'object') {
      const isLegacyClient = !currentVer || compareSemver('1.2.6', currentVer);
      const safePayload = isLegacyClient
        ? { ...dynamicPayload, extraCosmeticSelectors: [], extraAntiAdblockSelectors: [] }
        : dynamicPayload;
      return sendJson(res, 200, { ok: true, ...safePayload, ...versionMeta });
    }
    return sendJson(res, 200, {
      ok: true,
      version: '1.0.2',
      updatedAt: '2026-10-24T17:00:00Z',
      ...versionMeta,
      featureFlags: {
        cookieAutoClose: true,
        youtubeAdShield: true,
        antiAdblockStealth: true,
        autoRamTamer: true,
        trackerProtection: true
      },
      extraCmpSelectors: [],
      extraAntiAdblockSelectors: [],
      dynamicDnrRules: []
    });
  }

  // ============================================================================
  // API -0a: Paywall Multi-Armed Bandit & RPV Auto-Promoter (/api/ab/paywall, /api/ab/convert, /api/ab-config)
  // ============================================================================
  function buildLocalizedPaywallVariants(pricing) {
    const p = pricing || buildLocalizedPricing('GB');
    return {
      control_value_stack: {
        id: 'control_value_stack',
        legacyAlias: 'variant_a_breadth',
        experiment: 'paywall_value_framing_v2',
        badge: '5-DEVICE PRO + ECOSYSTEM SUITE',
        headline: `Ad, Cookie & RAM Protection — Save 50% (${p.annualMonthlyEqFormatted}/mo eq.)`,
        subheadline: `Protect 5 devices with Sweepr DeepBlock Pro (${p.annualFormatted}/yr, Tab & RAM Tamer included), or unlock the full Sweepr Pro Ecosystem Suite (Sweepr DeepBlock + VPN + Cleaner across 5 devices) for ${p.suiteAnnualFormatted}/yr.`,
        ctaLabel: `Unlock 5-Device Pro (${p.annualFormatted}/yr) →`,
        defaultPlan: 'annual'
      },
      renewal_transparency: {
        id: 'renewal_transparency',
        legacyAlias: 'variant_b_risk_free_14d',
        experiment: 'paywall_value_framing_v2',
        badge: 'CANCEL IN 1 CLICK • 14-DAY REFUND',
        headline: `Pro on 5 devices for ${p.annualFormatted} a year. Cancel in 1 click`,
        subheadline: `One key covers 5 devices. Cancel at /login in 1 click, or ask for a full refund within 14 days.`,
        ctaLabel: `Start Risk-Free Pro (${p.annualMonthlyEqFormatted}/mo eq.) →`,
        defaultPlan: 'annual'
      },
      ram_speedometer_bundle: {
        id: 'ram_speedometer_bundle',
        legacyAlias: 'variant_c_suite_bundle',
        experiment: 'paywall_value_framing_v2',
        badge: 'SAVE 45% • COMPLETE ECOSYSTEM SUITE',
        headline: 'Tame Heavy Tabs + Block Video Ads & Trackers Across 5 Devices',
        subheadline: `Sweepr DeepBlock Pro includes Tab & RAM Tamer across 5 devices (${p.annualFormatted}/yr), or bundle Sweepr VPN Pro + Desktop Cleaner Pro across 5 devices for ${p.suiteAnnualFormatted}/yr.`,
        ctaLabel: `Get Complete Security Suite (${p.suiteAnnualFormatted}/yr) →`,
        defaultPlan: 'suite_annual'
      }
    };
  }
  const PAYWALL_BANDIT_VARIANTS = buildLocalizedPaywallVariants(buildLocalizedPricing('GB'));

  function loadAbBanditState() {
    if (global.__abBanditState) return global.__abBanditState;
    let state = {
      experiment: 'paywall_value_framing_v2',
      epsilon: 0.2,
      updatedAt: new Date().toISOString(),
      leaderVariantId: 'control_value_stack',
      mode: 'exploration_uniform',
      stats: {
        control_value_stack: { visitors: 0, conversions: 0, suiteAttachCount: 0, totalRevenueGbp: 0 },
        renewal_transparency: { visitors: 0, conversions: 0, suiteAttachCount: 0, totalRevenueGbp: 0 },
        ram_speedometer_bundle: { visitors: 0, conversions: 0, suiteAttachCount: 0, totalRevenueGbp: 0 }
      }
    };
    if (fs.existsSync(AB_STATE_FILE)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(AB_STATE_FILE, 'utf8'));
        if (parsed && parsed.stats) state = { ...state, ...parsed };
      } catch {}
    }
    global.__abBanditState = state;
    return state;
  }

  function recomputeAndSaveAbBanditState(state) {
    const control = state.stats.control_value_stack || { visitors: 1, conversions: 0, totalRevenueGbp: 0 };
    const pControl = control.conversions / Math.max(1, control.visitors);
    let bestVariant = 'control_value_stack';
    let bestRpv = -1;
    let minVisitors = Infinity;
    let totalConversions = 0;

    const computedMetrics = {};
    for (const [vid, s] of Object.entries(state.stats)) {
      const v = Math.max(1, Number(s.visitors || 0));
      const c = Number(s.conversions || 0);
      const rev = Number(s.totalRevenueGbp || 0);
      minVisitors = Math.min(minVisitors, v);
      totalConversions += c;
      const cr = +(c / v).toFixed(4);
      const aov = c > 0 ? +(rev / c).toFixed(2) : 0;
      const rpv = +(rev / v).toFixed(2);
      const pHat = (c + control.conversions) / Math.max(2, v + control.visitors);
      const denom = Math.sqrt(Math.max(1e-9, pHat * (1 - pHat) * (1 / v + 1 / Math.max(1, control.visitors))));
      const zScore = vid === 'control_value_stack' ? 0 : +((cr - pControl) / denom).toFixed(2);
      computedMetrics[vid] = {
        ...s,
        conversionRatePct: +(cr * 100).toFixed(2),
        aovGbp: aov,
        rpvGbp: rpv,
        zScoreVsControl: zScore
      };
      if (rpv > bestRpv) {
        bestRpv = rpv;
        bestVariant = vid;
      }
    }

    state.leaderVariantId = bestVariant;
    state.mode = minVisitors >= 30 && totalConversions >= 5 ? 'bandit_exploitation_80_20' : 'exploration_uniform';
    state.computedMetrics = computedMetrics;
    state.updatedAt = new Date().toISOString();
    global.__abBanditState = state;
    try {
      fs.mkdirSync(path.dirname(AB_STATE_FILE), { recursive: true });
      fs.writeFileSync(AB_STATE_FILE, JSON.stringify(state, null, 2), 'utf8');
    } catch {}
    return state;
  }

  if (req.method === 'GET' && (pathname === '/api/ab-config' || pathname === '/api/ab/paywall')) {
    const state = recomputeAndSaveAbBanditState(loadAbBanditState());
    const seed = String(
      parsedUrl.searchParams.get('device_id') ||
      parsedUrl.searchParams.get('visitor_id') ||
      parsedUrl.searchParams.get('seed') ||
      `${getClientIp(req)}|${req.headers['user-agent'] || ''}`
    ).trim();
    const forceVariant = String(parsedUrl.searchParams.get('force_variant') || '').trim();
    const hashByte = crypto.createHash('sha256').update(seed).digest()[0];
    const keys = Object.keys(PAYWALL_BANDIT_VARIANTS);

    let chosenKey = 'control_value_stack';
    if (Object.hasOwn(PAYWALL_BANDIT_VARIANTS, forceVariant)) {
      chosenKey = forceVariant;
    } else if (forceVariant === 'variant_a_breadth') {
      chosenKey = 'control_value_stack';
    } else if (forceVariant === 'variant_b_risk_free_14d') {
      chosenKey = 'renewal_transparency';
    } else if (state.mode === 'bandit_exploitation_80_20') {
      // Epsilon-greedy (epsilon = 0.20): 80% traffic to highest-RPV leader, 20% split across challengers
      const roll = (hashByte % 100) / 100;
      if (roll < 0.8) {
        chosenKey = state.leaderVariantId || 'ram_speedometer_bundle';
      } else {
        const challengers = keys.filter((k) => k !== state.leaderVariantId);
        chosenKey = challengers[hashByte % challengers.length] || 'control_value_stack';
      }
    } else {
      chosenKey = keys[hashByte % keys.length];
    }

    // Deduplicate visitor impression exposure via rolling in-memory Set
    if (!global.__abSeenVisitors) global.__abSeenVisitors = new Set();
    const visitKey = `${chosenKey}:${crypto.createHash('sha256').update(seed).digest('hex').slice(0, 12)}`;
    if (!global.__abSeenVisitors.has(visitKey)) {
      if (global.__abSeenVisitors.size > 5000) global.__abSeenVisitors.clear();
      global.__abSeenVisitors.add(visitKey);
      state.stats[chosenKey].visitors = (state.stats[chosenKey].visitors || 0) + 1;
      recomputeAndSaveAbBanditState(state);
    }

    const legacyVariant =
      chosenKey === 'renewal_transparency' ? 'variant_b_risk_free_14d' : 'variant_a_breadth';
    const localizedVariants = buildLocalizedPaywallVariants(resolvePricingForRequest(req, parsedUrl));

    return sendJson(
      res,
      200,
      {
        ok: true,
        experiment: 'paywall_value_framing_v2',
        banditMode: state.mode,
        leaderVariantId: state.leaderVariantId,
        variant: pathname === '/api/ab-config' ? legacyVariant : chosenKey,
        banditVariant: chosenKey,
        config: localizedVariants[chosenKey],
        metrics: state.computedMetrics,
        allVariants: localizedVariants
      },
      {},
      req
    );
  }

  if (req.method === 'POST' && pathname === '/api/ab/convert') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'ab_convert', 20, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) {
      return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    }
    const safeBody = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
    const state = loadAbBanditState();
    const rawVar = String(safeBody.variant || safeBody.banditVariant || state.leaderVariantId || 'control_value_stack').trim();
    const chosenKey = Object.hasOwn(PAYWALL_BANDIT_VARIANTS, rawVar)
      ? rawVar
      : rawVar === 'variant_b_risk_free_14d'
      ? 'renewal_transparency'
      : 'control_value_stack';
    const AB_PLAN_CANONICAL_GBP = {
      suite_annual: GBP_PLAN_PRICES.suiteAnnual,
      annual: GBP_PLAN_PRICES.annual,
      six_month: GBP_PLAN_PRICES.sixMonth,
      monthly: GBP_PLAN_PRICES.introMonthly
    };
    const rawPlan = String(safeBody.plan || 'annual').trim().toLowerCase();
    const plan = Object.hasOwn(AB_PLAN_CANONICAL_GBP, rawPlan) ? rawPlan : 'annual';
    const amountGbp = AB_PLAN_CANONICAL_GBP[plan];
    state.stats[chosenKey].conversions = (state.stats[chosenKey].conversions || 0) + 1;
    state.stats[chosenKey].totalRevenueGbp = +(
      (state.stats[chosenKey].totalRevenueGbp || 0) + amountGbp
    ).toFixed(2);
    if (plan === 'suite_annual' || safeBody.includesSuite === true) {
      state.stats[chosenKey].suiteAttachCount = (state.stats[chosenKey].suiteAttachCount || 0) + 1;
    }
    const updated = recomputeAndSaveAbBanditState(state);
    return sendJson(
      res,
      200,
      {
        ok: true,
        attributedVariant: chosenKey,
        amountGbp,
        leaderVariantId: updated.leaderVariantId,
        banditMode: updated.mode,
        metrics: updated.computedMetrics
      },
      {},
      req
    );
  }

  // ============================================================================
  // API -0b: Live Social Proof & Rule Telemetry Feed (/api/telemetry/live-proof)
  // ============================================================================
  if (req.method === 'GET' && pathname === '/api/telemetry/live-proof') {
    const now = Date.now();
    if (!global.__liveProofCache || now - global.__liveProofCache.ts > 30000) {
      let staticRulesCount = 0;
      let rulesetsActive = 0;
      const staticRulesByRuleset = {};
      let otaDeltaCount = 0;
      let blockedSitesTotal = 0;
      let blockedSitesUpdatedAt = null;
      let sampleBlockedDomains = [];

      const extDir = path.join(__dirname, 'extension');
      try {
        const mf = JSON.parse(fs.readFileSync(path.join(extDir, 'manifest.json'), 'utf8'));
        const resources = Array.isArray(mf?.declarative_net_request?.rule_resources)
          ? mf.declarative_net_request.rule_resources
          : [];
        for (const rr of resources) {
          if (!rr || !rr.id || !rr.path) continue;
          const relPath = String(rr.path).replace(/^\/+/, '');
          const absPath = path.resolve(extDir, relPath);
          if (!absPath.startsWith(extDir + path.sep)) continue;
          let count = 0;
          try {
            const parsed = JSON.parse(fs.readFileSync(absPath, 'utf8'));
            if (Array.isArray(parsed)) count = parsed.length;
          } catch {}
          staticRulesByRuleset[rr.id] = count;
          if (rr.enabled) {
            staticRulesCount += count;
            rulesetsActive += 1;
          }
        }
      } catch {}
      try {
        const d = JSON.parse(
          fs.readFileSync(path.join(__dirname, 'extension', 'rules', 'dynamic_delta.json'), 'utf8')
        );
        const arr = Array.isArray(d) ? d : d.dynamicDnrRules || d.rules || [];
        otaDeltaCount = Array.isArray(arr) ? arr.length : 0;
      } catch {}
      try {
        const b = JSON.parse(
          fs.readFileSync(path.join(__dirname, 'data', 'deepblock-blocked-sites.json'), 'utf8')
        );
        const sitesArr = Array.isArray(b?.sites) ? b.sites : Array.isArray(b) ? b : [];
        blockedSitesTotal = Number(b?.total) || sitesArr.length;
        blockedSitesUpdatedAt = b?.updatedAt || null;
        sampleBlockedDomains = sitesArr.slice(0, 5);
      } catch {}

      global.__liveProofCache = {
        ts: now,
        payload: {
          ok: true,
          version: BUNDLED_MANIFEST_VERSION,
          generatedAt: new Date().toISOString(),
          verifiedBlockedDomainsCount: blockedSitesTotal,
          blockedDomainsListUpdatedAt: blockedSitesUpdatedAt,
          activeMv3StaticRules: staticRulesCount,
          staticRulesByRuleset,
          activeOtaDeltaRules: otaDeltaCount,
          rulesetsActive,
          testLabChecksCount: 8,
          maxDevicesPerLicense: MAX_DEVICES_PER_LICENSE,
          sampleBlockedDomains,
          pricingSummary: {
            introMonthlyGbp: GBP_PLAN_PRICES.introMonthly,
            proAnnualGbp: GBP_PLAN_PRICES.annual,
            completeSuiteAnnualGbp: GBP_PLAN_PRICES.suiteAnnual
          }
        }
      };
    }
    return sendJson(res, 200, global.__liveProofCache.payload, {}, req);
  }

  // Same-origin Test Lab synthetic probe endpoints (zero CSP/CORS violations without extension; intercepted by DeepStealth Layer 4 when active)
  if ((req.method === 'GET' || req.method === 'HEAD') && (pathname === '/api/test-lab/probe/adsbygoogle.js' || pathname === '/api/test-lab/probe/adblock-detect')) {
    const probeBody = '/* unblocked_live_probe */\nwindow.__testLabUnblockedProbe = true;\n';
    res.writeHead(200, {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff'
    });
    return res.end(req.method === 'HEAD' ? undefined : probeBody);
  }

  // ============================================================================
  // API -0c: Automated Funnel Health & CRO Diagnostics (/api/cro/funnel-health)
  // ============================================================================
  if (req.method === 'GET' && pathname === '/api/cro/funnel-health') {
    // Internal funnel numbers: admin-only (content-effort audit P3-2).
    if (!isAdminAuthConfigured()) {
      return sendJson(res, 503, { ok: false, error: 'admin_not_configured', message: 'Administrative secret is not configured.' });
    }
    if (!hasBlockedSitesAdminAuth(req)) {
      return sendJson(res, 401, { ok: false, error: 'unauthorized', message: 'Administrative authentication required.' }, { 'X-Robots-Tag': 'noindex, nofollow' }, req);
    }
    const diagPath = path.join(__dirname, 'data', 'cro-funnel-diagnostics.json');
    if (fs.existsSync(diagPath)) {
      try {
        const diag = JSON.parse(fs.readFileSync(diagPath, 'utf8'));
        return sendJson(res, 200, { ok: true, ...diag }, {}, req);
      } catch {}
    }
    return sendJson(res, 200, { ok: true, status: 'initializing', message: 'Run npm run cro:analyze to populate diagnostics.' }, {}, req);
  }

  // ============================================================================
  // API -0d: Zero-Email Viral Test Lab Share-Card & Give-1-Get-1 Referral Loop
  // ============================================================================
  function isValidActiveOwnerLicenseForReferral(candidateKey, refStore) {
    const upperKey = String(candidateKey || '').trim().toUpperCase();
    if (!upperKey || !HIGH_ENTROPY_LICENSE_KEY_RE.test(upperKey)) return '';
    const nowMs = Date.now();
    let acc = resolveLocalAccountForKey(upperKey);
    if (acc && evictExpiredTrialAccountIfNeeded(acc)) {
      acc = null;
    }
    if (acc && (acc.status === 'active' || acc.status === 'trialing')) {
      if (acc.isTrial7d || acc.isReferralTrial) {
        const effectiveExpMs = getEffectiveTrialExpiresMs(acc, refStore);
        if (Number.isFinite(effectiveExpMs) && effectiveExpMs > nowMs) {
          return upperKey;
        }
      } else {
        const expMs = acc.expiresAt ? Date.parse(acc.expiresAt) : NaN;
        if (!acc.expiresAt || (Number.isFinite(expMs) && expMs > nowMs)) {
          return upperKey;
        }
      }
    }
    const refTrial = refStore ? ownProp(refStore.trials, upperKey) : null;
    if (refTrial && (refTrial.status === 'trialing' || refTrial.status === 'active')) {
      const expMs = getEffectiveTrialExpiresMs(refTrial, refStore);
      if (Number.isFinite(expMs) && expMs > nowMs) {
        return upperKey;
      }
    }
    return '';
  }

  if (req.method === 'POST' && pathname === '/api/referral/create') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'referral_create', 20, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) {
      return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_body' }, {}, req);
    }
    const store = loadReferralsStore();
    const rawLicenseKey = String(body.licenseKey || body.license_key || '').trim().toUpperCase();
    let validOwnerLicense = isValidActiveOwnerLicenseForReferral(rawLicenseKey, store);
    if (!validOwnerLicense && rawLicenseKey && HIGH_ENTROPY_LICENSE_KEY_RE.test(rawLicenseKey)) {
      try {
        const crmVerify = await crm.verifyKey(rawLicenseKey, '', getClientIp(req));
        const crmStatus = String(crmVerify?.data?.status || '').toLowerCase();
        if (crmVerify?.ok && crmVerify.data?.valid && (crmStatus === 'active' || crmStatus === 'trialing')) {
          upsertLocalAccount({
            email: crmVerify.data.email || '',
            plan: crmVerify.data.plan || 'annual',
            ramTamerAddon: true,
            status: crmStatus,
            licenseKey: crmVerify.data.licenseKey || crmVerify.data.license_key || rawLicenseKey
          });
          validOwnerLicense = isValidActiveOwnerLicenseForReferral(rawLicenseKey, store);
        }
      } catch {}
    }
    const cleanDeviceId = typeof body.deviceId === 'string' ? body.deviceId.trim().slice(0, 128) : '';
    const cleanAccountId = typeof body.accountId === 'string' ? body.accountId.trim().slice(0, 128) : '';
    const ownerKey = String(validOwnerLicense || cleanDeviceId || cleanAccountId || getClientIp(req)).trim();
    const hmac = crypto.createHash('sha256').update(`sweepr_ref:${ownerKey}`).digest('hex').slice(0, 8);
    const code = `u_${hmac}`;
    const ownerHash = crypto.createHash('sha256').update(ownerKey).digest('hex').slice(0, 16);
    if (!Object.hasOwn(store.codes, code)) {
      store.codes[code] = {
        code,
        ownerHash,
        ownerLicenseKey: validOwnerLicense,
        createdAt: new Date().toISOString(),
        referralsCompleted: 0,
        bonusProDaysEarned: 0
      };
      saveReferralsStore(store);
    } else if (validOwnerLicense && !store.codes[code].ownerLicenseKey) {
      store.codes[code].ownerLicenseKey = validOwnerLicense;
      saveReferralsStore(store);
    }
    return sendJson(
      res,
      200,
      {
        ok: true,
        zeroEmailMode: true,
        code,
        rewardRule: 'Give a 14-Day Sweepr DeepBlock Pro Trial (includes Tab & RAM Tamer across 5 devices), Get +30 Days added to your Pro license when redeemed.',
        shareUrls: {
          downloadInvite: `https://sweeprdeepblock.com/download?ref=${code}`,
          testLabChallenge: `https://sweeprdeepblock.com/tools/test-lab?ref=${code}`,
          svgBadgeUrl: `https://sweeprdeepblock.com/api/test-lab/share-card.svg?ref=${code}`
        },
        stats: {
          code: store.codes[code].code,
          createdAt: store.codes[code].createdAt,
          referralsCompleted: store.codes[code].referralsCompleted || 0,
          bonusProDaysEarned: store.codes[code].bonusProDaysEarned || 0,
          hasLinkedLicense: Boolean(store.codes[code].ownerLicenseKey)
        }
      },
      {},
      req
    );
  }

  if (req.method === 'GET' && pathname === '/api/referral/status') {
    const code = String(parsedUrl.searchParams.get('code') || '').trim();
    const store = loadReferralsStore();
    const rec = ownProp(store.codes, code);
    if (!rec) {
      return sendJson(res, 404, { ok: false, error: 'referral_code_not_found' }, {}, req);
    }
    return sendJson(
      res,
      200,
      {
        ok: true,
        zeroEmailMode: true,
        referral: {
          code: rec.code,
          createdAt: rec.createdAt,
          referralsCompleted: rec.referralsCompleted || 0,
          bonusProDaysEarned: rec.bonusProDaysEarned || 0,
          hasLinkedLicense: Boolean(rec.ownerLicenseKey)
        }
      },
      {},
      req
    );
  }

  if (req.method === 'POST' && pathname === '/api/referral/redeem') {
    if (!isSameOriginWriteRequest(req, { allowExtension: true })) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'referral_redeem', 20, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) {
      return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_body' }, {}, req);
    }
    const code = String(body.code || body.ref || '').trim();
    const friendLicenseKey = String(body.licenseKey || body.license_key || '').trim().toUpperCase();
    const cleanFriendDeviceId = typeof body.deviceId === 'string' ? body.deviceId.trim().slice(0, 128) : '';
    const friendDeviceId = String(cleanFriendDeviceId || getClientIp(req)).trim();
    const store = loadReferralsStore();
    const rec = ownProp(store.codes, code);
    if (!rec) {
      return sendJson(res, 404, { ok: false, error: 'invalid_referral_code' }, {}, req);
    }
    const friendHash = crypto.createHash('sha256').update(friendDeviceId).digest('hex').slice(0, 16);
    const isSelfByLicense = Boolean(friendLicenseKey && rec.ownerLicenseKey && friendLicenseKey === rec.ownerLicenseKey);
    const friendLicenseAsOwnerHash = friendLicenseKey
      ? crypto.createHash('sha256').update(friendLicenseKey).digest('hex').slice(0, 16)
      : '';
    if (friendHash === rec.ownerHash || (friendLicenseAsOwnerHash && friendLicenseAsOwnerHash === rec.ownerHash) || isSelfByLicense) {
      return sendJson(
        res,
        400,
        {
          ok: false,
          error: 'self_referral_not_allowed',
          message: 'You cannot redeem your own referral code.'
        },
        {},
        req
      );
    }
    const alreadyRedeemed = store.redemptions.some((r) => r.code === code && r.friendHash === friendHash);
    if (alreadyRedeemed) {
      return sendJson(
        res,
        409,
        {
          ok: false,
          alreadyRedeemed: true,
          error: 'already_redeemed',
          message: 'This referral reward has already been claimed on this browser.'
        },
        {},
        req
      );
    }

    const currentCodeBonusDays = Math.max(0, Number(rec.bonusProDaysEarned || 0));
    const existingOwnerBonus = rec.ownerLicenseKey ? ownProp(store.licenseBonuses, rec.ownerLicenseKey) : null;
    const currentLicenseBonusDays = Math.max(0, Number(existingOwnerBonus?.bonusDays || 0));
    if (
      currentCodeBonusDays >= MAX_REFERRAL_BONUS_DAYS ||
      currentLicenseBonusDays >= MAX_REFERRAL_BONUS_DAYS
    ) {
      return sendJson(
        res,
        429,
        {
          ok: false,
          error: 'referral_limit_reached',
          maxBonusDays: MAX_REFERRAL_BONUS_DAYS,
          message: `Maximum referral bonus limit (${MAX_REFERRAL_BONUS_DAYS} days) reached.`
        },
        {},
        req
      );
    }

    const genSeg = () => crypto.randomBytes(2).toString('hex').toUpperCase();
    let trialKey = `SWEEPR-DB-${genSeg()}-${genSeg()}-${genSeg()}`;
    while (Object.hasOwn(store.trials, trialKey)) {
      trialKey = `SWEEPR-DB-${genSeg()}-${genSeg()}-${genSeg()}`;
    }
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const trialExpiresAt = new Date(nowMs + 14 * 86400000).toISOString();

    store.trials[trialKey] = {
      trialKey,
      referralCode: code,
      friendHash,
      status: 'trialing',
      plan: 'referral_trial_14d',
      isReferralTrial: true,
      ramTamerAddon: true,
      maxDevices: MAX_DEVICES_PER_LICENSE,
      devices: [],
      createdAt: nowIso,
      expiresAt: trialExpiresAt
    };

    store.redemptions.push({
      code,
      friendHash,
      trialKey,
      redeemedAt: nowIso
    });
    const remainingCodeCap = Math.max(0, MAX_REFERRAL_BONUS_DAYS - currentCodeBonusDays);
    const remainingLicenseCap = rec.ownerLicenseKey
      ? Math.max(0, MAX_REFERRAL_BONUS_DAYS - currentLicenseBonusDays)
      : MAX_REFERRAL_BONUS_DAYS;
    const addedBonusDays = Math.min(30, remainingCodeCap, remainingLicenseCap);

    rec.referralsCompleted = (rec.referralsCompleted || 0) + 1;
    rec.bonusProDaysEarned = currentCodeBonusDays + addedBonusDays;

    if (rec.ownerLicenseKey) {
      const verifiedOwnerKey = isValidActiveOwnerLicenseForReferral(rec.ownerLicenseKey, store);
      if (verifiedOwnerKey && addedBonusDays > 0) {
        const newLicenseBonusDays = Math.min(MAX_REFERRAL_BONUS_DAYS, currentLicenseBonusDays + addedBonusDays);
        store.licenseBonuses[verifiedOwnerKey] = {
          bonusDays: newLicenseBonusDays,
          anchorAt: existingOwnerBonus?.anchorAt || nowIso,
          updatedAt: nowIso
        };
        try {
          const ownerAccount =
            licenses.get(verifiedOwnerKey) ||
            licenses.get(String(verifiedOwnerKey).toUpperCase());
          if (ownerAccount) {
            if (ownerAccount.isTrial7d || ownerAccount.isReferralTrial) {
              const baseTrialMs = Number(ownerAccount.trialExpiresAt || Date.parse(ownerAccount.expiresAt || ''));
              if (Number.isFinite(baseTrialMs) && baseTrialMs > 0) {
                ownerAccount.expiresAt = new Date(baseTrialMs + newLicenseBonusDays * 86400000).toISOString();
                ownerAccount.referralBonusDaysApplied = newLicenseBonusDays;
              }
            } else if (ownerAccount.expiresAt && !Number.isNaN(Date.parse(ownerAccount.expiresAt))) {
              const baseExp = Date.parse(ownerAccount.expiresAt);
              ownerAccount.expiresAt = new Date(baseExp + addedBonusDays * 86400000).toISOString();
              ownerAccount.referralBonusDaysApplied = Math.min(
                MAX_REFERRAL_BONUS_DAYS,
                Number(ownerAccount.referralBonusDaysApplied || 0) + addedBonusDays
              );
            }
            ownerAccount.bonusProDaysEarned = newLicenseBonusDays;
          }
        } catch {}
      }
    }

    saveReferralsStore(store);

    return sendJson(
      res,
      200,
      {
        ok: true,
        zeroEmailMode: true,
        code,
        trialKey,
        trialExpiresAt,
        referrerBonusDaysTotal: rec.bonusProDaysEarned,
        refereeReward: {
          trialKey,
          expiresAt: trialExpiresAt,
          trialDaysGranted: 14,
          includesRamTamer: true,
          maxDevices: MAX_DEVICES_PER_LICENSE,
          suiteDiscountUrl: `/order?plan=suite_annual&ref=${encodeURIComponent(code)}`
        }
      },
      {},
      req
    );
  }

  // No-Card 7-Day Full Pro Trial Start (idempotent by installId / deviceFingerprint, zero payment details)
  if (req.method === 'POST' && (pathname === '/api/trial/start' || pathname === '/v1/trial/start')) {
    if (req.headers.origin || req.headers['sec-fetch-site'] === 'cross-site' || req.headers.referer) {
      if (!isSameOriginWriteRequest(req, { allowExtension: true })) {
        return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
      }
    }
    if (!checkRateLimit(req, 'trial_start', 20, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) {
      return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(
        res,
        400,
        {
          ok: false,
          error: 'invalid_json',
          message: 'Request body must be a valid JSON object.'
        },
        {},
        req
      );
    }
    const rawInstallId = body.installId ?? body.install_id ?? body.deviceId ?? body.device_id;
    const rawFp = body.deviceFingerprint ?? body.device_fingerprint ?? body.fingerprint;
    if (
      (rawInstallId !== undefined && rawInstallId !== null && typeof rawInstallId !== 'string') ||
      (rawFp !== undefined && rawFp !== null && typeof rawFp !== 'string')
    ) {
      return sendJson(
        res,
        400,
        {
          ok: false,
          error: 'invalid_identifier_type',
          message: 'installId and deviceFingerprint must be strings.'
        },
        {},
        req
      );
    }
    const installId = (rawInstallId || '').trim().slice(0, 128);
    const deviceFingerprint = (rawFp || '').trim().slice(0, 256);

    if (!installId && !deviceFingerprint) {
      return sendJson(
        res,
        400,
        {
          ok: false,
          error: 'install_identifier_required',
          message: 'installId or deviceFingerprint is required.'
        },
        {},
        req
      );
    }

    const installHash = installId ? hashTrialIdentity('install', installId) : '';
    const fpHash = deviceFingerprint ? hashTrialIdentity('fp', deviceFingerprint) : '';
    const store = loadTrialsStore();
    const existingKey =
      (installHash && ownProp(store.byIdentityHash, installHash)) ||
      (fpHash && ownProp(store.byIdentityHash, fpHash)) ||
      '';
    const existing = existingKey ? ownProp(store.trials, existingKey) : null;

    if (existing) {
      let mutated = false;
      if (installHash && ownProp(store.byIdentityHash, installHash) !== existing.trialKey) {
        store.byIdentityHash[installHash] = existing.trialKey;
        mutated = true;
      }
      if (fpHash && ownProp(store.byIdentityHash, fpHash) !== existing.trialKey) {
        store.byIdentityHash[fpHash] = existing.trialKey;
        mutated = true;
      }
      if (!Array.isArray(existing.devices)) {
        existing.devices = [];
        mutated = true;
      }
      if (installId && !existing.devices.includes(installId) && existing.devices.length < MAX_DEVICES_PER_LICENSE) {
        existing.devices.push(installId);
        mutated = true;
      }
      if (mutated) saveTrialsStore(store);

      const refStoreForExisting = loadReferralsStore();
      const bonusDaysForExisting = getCappedReferralBonusDaysForKey(existing.trialKey, refStoreForExisting);
      const expMs = getEffectiveTrialExpiresMs(existing, refStoreForExisting);
      const expired = Number.isFinite(expMs) && expMs > 0 && Date.now() >= expMs;
      const effectiveExpiresIso =
        Number.isFinite(expMs) && expMs > 0 ? new Date(expMs).toISOString() : existing.expiresAt;
      return sendJson(
        res,
        200,
        {
          ok: true,
          idempotent: true,
          requiresCard: false,
          trialKey: existing.trialKey,
          licenseKey: existing.trialKey,
          status: expired ? 'trial_expired' : 'trialing',
          plan: existing.plan || 'trial_7d',
          trialStartedAt: existing.trialStartedAt,
          trialExpiresAt: expMs,
          expiresAt: effectiveExpiresIso,
          ...(bonusDaysForExisting > 0 ? { bonusProDaysEarned: bonusDaysForExisting } : {}),
          maxDevices: MAX_DEVICES_PER_LICENSE,
          devicesUsed: existing.devices.length
        },
        {},
        req
      );
    }

    let trialKey = generateHighEntropyLicenseKey();
    while (Object.hasOwn(store.trials, trialKey) || licenses.has(trialKey)) {
      trialKey = generateHighEntropyLicenseKey();
    }
    const nowMs = Date.now();
    const trialExpiresAt = nowMs + 7 * 86400000;
    const expiresIso = new Date(trialExpiresAt).toISOString();
    store.trials[trialKey] = {
      trialKey,
      status: 'trialing',
      plan: 'trial_7d',
      ramTamerAddon: true,
      maxDevices: MAX_DEVICES_PER_LICENSE,
      devices: installId ? [installId] : [],
      trialStartedAt: nowMs,
      trialExpiresAt,
      expiresAt: expiresIso,
      createdAt: new Date(nowMs).toISOString()
    };
    if (installHash) store.byIdentityHash[installHash] = trialKey;
    if (fpHash) store.byIdentityHash[fpHash] = trialKey;
    saveTrialsStore(store);

    return sendJson(
      res,
      200,
      {
        ok: true,
        idempotent: false,
        requiresCard: false,
        trialKey,
        licenseKey: trialKey,
        status: 'trialing',
        plan: 'trial_7d',
        trialStartedAt: nowMs,
        trialExpiresAt,
        expiresAt: expiresIso,
        maxDevices: MAX_DEVICES_PER_LICENSE,
        devicesUsed: installId ? 1 : 0
      },
      {},
      req
    );
  }

  if (req.method === 'GET' && pathname === '/api/test-lab/share-card.svg') {
    const scoreParam = parsedUrl.searchParams.get('score');
    const blockedParam = parsedUrl.searchParams.get('blocked');
    const hasResult =
      scoreParam !== null && scoreParam !== '' && Number.isFinite(Number(scoreParam)) &&
      blockedParam !== null && blockedParam !== '' && Number.isFinite(Number(blockedParam));
    const score = hasResult ? Math.round(Math.max(0, Math.min(100, Number(scoreParam)))) : null;
    const blocked = hasResult ? Math.round(Math.max(0, Math.min(8, Number(blockedParam)))) : null;
    const hasRamParam = parsedUrl.searchParams.has('ram');
    const ram = hasRamParam ? Math.max(10, Math.min(4000, Number(parsedUrl.searchParams.get('ram') || 0))) : 0;
    const ref = String(parsedUrl.searchParams.get('ref') || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 18);
    const cardTestUrl = ref ? `sweeprdeepblock.com/tools/test-lab?ref=${ref}` : 'sweeprdeepblock.com/tools/test-lab';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#020617"/>
      <stop offset="55%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#064e3b"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="44" y="44" width="1112" height="542" rx="28" fill="#0f172a" stroke="#10b981" stroke-width="2" stroke-opacity="0.45"/>
  <text x="88" y="115" fill="#10b981" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="800" letter-spacing="2">SWEEPR DEEPBLOCK v${BUNDLED_MANIFEST_VERSION} • ADBLOCK TEST LAB</text>
  <text x="88" y="195" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="54" font-weight="900">${hasResult ? `Adblock test: ${blocked} of 8 checks passed` : 'Free adblock test: 8 checks'}</text>
  <text x="88" y="250" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="500">${hasResult ? `Test score ${score}/100. 4 blocking and 4 stealth checks.` : 'Run it on your browser to see your result.'}</text>
  <g transform="translate(88, 305)">
    <rect width="310" height="140" rx="18" fill="#1e293b" stroke="#334155"/>
    <text x="28" y="52" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="18" font-weight="700">CHECKS PASSED</text>
    <text x="28" y="108" fill="#34d399" font-family="monospace" font-size="44" font-weight="900">${hasResult ? `${blocked}/8` : '-/8'}</text>
  </g>
  <g transform="translate(428, 305)">
    <rect width="310" height="140" rx="18" fill="#1e293b" stroke="#334155"/>
    <text x="28" y="52" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="18" font-weight="700">${hasRamParam ? 'RAM RECLAIMED' : 'DNR RULESETS'}</text>
    <text x="28" y="108" fill="#38bdf8" font-family="monospace" font-size="44" font-weight="900">${hasRamParam ? `${ram} MB` : '5 ACTIVE'}</text>
  </g>
  <g transform="translate(768, 305)">
    <rect width="344" height="140" rx="18" fill="#1e293b" stroke="#334155"/>
    <text x="28" y="52" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="18" font-weight="700">DEVICE COVERAGE</text>
    <text x="28" y="108" fill="#a78bfa" font-family="monospace" font-size="44" font-weight="900">${MAX_DEVICES_PER_LICENSE} DEVICES</text>
  </g>
  <text x="88" y="525" fill="#e2e8f0" font-family="system-ui, sans-serif" font-size="24" font-weight="700">Test your browser: ${cardTestUrl}</text>
</svg>`;
    res.writeHead(200, {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    });
    return res.end(svg);
  }

  // Benchmarks CSV & JSON Dataset Exports (P2-4)
  if (
    (req.method === 'GET' || req.method === 'HEAD') &&
    (pathname === '/api/benchmarks.csv' ||
      pathname === '/benchmarks.csv' ||
      pathname === '/api/benchmarks.json' ||
      pathname === '/benchmarks.json')
  ) {
    const now = Date.now();
    if (!global.__benchmarksExportCache || now - global.__benchmarksExportCache.ts > 60000) {
      const extDir = path.join(__dirname, 'extension');
      let rulesetsActive = 0;
      let staticDnrRules = 0;
      const rulesByRuleset = {};
      let strippedQueryParams = 229;
      let otaRules = 100;
      let cmpFrameworks = 160;
      try {
        const mf = JSON.parse(fs.readFileSync(path.join(extDir, 'manifest.json'), 'utf8'));
        const resources = Array.isArray(mf?.declarative_net_request?.rule_resources)
          ? mf.declarative_net_request.rule_resources
          : [];
        for (const rr of resources) {
          if (!rr || !rr.id || !rr.path) continue;
          const absPath = path.resolve(extDir, String(rr.path).replace(/^\/+/, ''));
          if (!absPath.startsWith(extDir + path.sep)) continue;
          let count = 0;
          try {
            const parsed = JSON.parse(fs.readFileSync(absPath, 'utf8'));
            const arr = Array.isArray(parsed) ? parsed : parsed?.rules || [];
            count = Array.isArray(arr) ? arr.length : 0;
            if (rr.id === 'tracker_param_stripping') {
              const qp = arr[0]?.action?.redirect?.transform?.queryTransform?.removeParams;
              if (Array.isArray(qp) && qp.length > 0) strippedQueryParams = qp.length;
            }
          } catch {}
          rulesByRuleset[rr.id] = count;
          if (rr.enabled) {
            staticDnrRules += count;
            rulesetsActive += 1;
          }
        }
      } catch {}
      try {
        const deltaRaw = JSON.parse(fs.readFileSync(path.join(extDir, 'rules', 'dynamic_delta.json'), 'utf8'));
        const arr = Array.isArray(deltaRaw) ? deltaRaw : deltaRaw?.dynamicDnrRules || deltaRaw?.rules || [];
        if (Array.isArray(arr) && arr.length > 0) otaRules = arr.length;
      } catch {}
      try {
        const contentSrc = fs.readFileSync(path.join(extDir, 'content', 'deepblock-content.js'), 'utf8');
        const cmpBlock = contentSrc.match(/const\s+CMP_FRAMEWORKS\s*=\s*\[([\s\S]*?)\r?\n\s*\];/);
        if (cmpBlock) {
          const names = new Set([...cmpBlock[1].matchAll(/\bname\s*:\s*['"]([^'"]+)['"]/g)].map((m) => m[1].trim()));
          if (names.size >= 150) cmpFrameworks = names.size;
        }
      } catch {}

      const payload = {
        product: 'Sweepr DeepBlock',
        developer: 'Benjamin Cook (UK Sole Trader)',
        version: BUNDLED_MANIFEST_VERSION,
        canonicalUrl: 'https://sweeprdeepblock.com/benchmarks',
        generatedAt: new Date().toISOString(),
        metrics: {
          staticDnrRules,
          rulesetsActive,
          otaRules,
          cmpFrameworks,
          strippedQueryParams,
          testLabScore: '8/8',
          annualProPriceGbp: `${formatGbp(GBP_PLAN_PRICES.annual)}/yr`,
          devicesPerLicense: MAX_DEVICES_PER_LICENSE,
          trialDays: 7,
          refundDays: 14
        },
        rulesets: rulesByRuleset,
        platformsLive: ['Chrome', 'Microsoft Edge', 'Brave', 'Opera', 'Mozilla Firefox (Desktop & Android)'],
        safariStatus: 'In App Store review'
      };

      const csvRows = [
        ['metric', 'value', 'unit', 'notes'],
        ['static_dnr_rules', String(staticDnrRules), 'rules', `${rulesetsActive} enabled MV3 rulesets (${staticDnrRules.toLocaleString('en-US')})`],
        ['active_rulesets', String(rulesetsActive), 'rulesets', 'ads_and_trackers, easyprivacy_trackers, regional_eu_filters, cryptominers_and_heavy_scripts, tracker_param_stripping'],
        ['ota_delta_rules', String(otaRules), 'rules', 'Synced via /api/filters/delta'],
        ['cmp_frameworks', String(cmpFrameworks), 'frameworks', 'Automated Reject All + scroll restoration'],
        ['stripped_query_parameters', String(strippedQueryParams), 'parameters', 'Network-layer queryTransform parameter stripping'],
        ['test_lab_score', '8/8', 'checks', 'Verified on /tools/test-lab'],
        ['annual_pro_price', `${formatGbp(GBP_PLAN_PRICES.annual)}/yr`, 'GBP', `Flat renewal across ${MAX_DEVICES_PER_LICENSE} devices`],
        ['devices_per_license', String(MAX_DEVICES_PER_LICENSE), 'devices', 'Cross-browser license coverage'],
        ['no_card_trial_days', '7', 'days', 'Full Pro trial on install with no card required']
      ];
      const csvBody = csvRows
        .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        .join('\n') + '\n';

      global.__benchmarksExportCache = {
        ts: now,
        jsonText: JSON.stringify(payload, null, 2),
        csvBody
      };
    }

    const isCsv = pathname.endsWith('.csv');
    const body = isCsv ? global.__benchmarksExportCache.csvBody : global.__benchmarksExportCache.jsonText;
    const headers = {
      'Content-Type': isCsv ? 'text/csv; charset=utf-8' : 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=86400',
      'CDN-Cache-Control': 'public, max-age=600, stale-while-revalidate=86400',
      'Vary': 'Accept-Encoding',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, follow',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
      'Content-Length': String(Buffer.byteLength(body, 'utf8'))
    };
    if (isCsv) {
      headers['Content-Disposition'] = 'inline; filename="sweepr-deepblock-benchmarks.csv"';
    }
    res.writeHead(200, headers);
    return res.end(req.method === 'HEAD' ? undefined : body);
  }

  // ============================================================================
  // API -0e: Autonomous CMO Automation Scheduler Status & Trigger (/api/automations/*)
  // ============================================================================
  if (req.method === 'GET' && pathname === '/api/automations/status') {
    const stateFile = path.join(__dirname, 'data', 'automation-scheduler-state.json');
    let persisted = {};
    if (fs.existsSync(stateFile)) {
      try {
        persisted = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
      } catch {}
    }
    const jobs = (global.__cmoAutomationJobs || []).map((j) => {
      const outAbs = path.join(__dirname, j.outputFile);
      const exists = fs.existsSync(outAbs);
      const mtimeIso = exists ? new Date(fs.statSync(outAbs).mtimeMs).toISOString() : null;
      return {
        id: j.id,
        name: j.name,
        script: j.script,
        intervalHours: +(j.intervalMs / (3600 * 1000)).toFixed(1),
        outputFile: j.outputFile,
        artifactExists: exists,
        artifactLastModifiedAt: mtimeIso,
        lastRunState: persisted[j.id] || { status: exists ? 'ready_on_disk' : 'pending' }
      };
    });
    return sendJson(
      res,
      200,
      {
        ok: true,
        schedulerActive: !isCmoSchedulerDisabled(),
        zeroEmailPolicyEnforced: true,
        queueLength: (global.__cmoAutomationQueue || []).length,
        currentlyRunningJob: global.__cmoRunningJob || null,
        jobs
      },
      {},
      req
    );
  }

  if (req.method === 'POST' && pathname === '/api/automations/run') {
    if (!checkRateLimit(req, 'automations_run', 10, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    if (!isAdminAuthConfigured()) {
      return sendJson(res, 503, { ok: false, error: 'admin_not_configured', message: 'Administrative secret is not configured.' }, {}, req);
    }
    if (!hasBlockedSitesAdminAuth(req)) {
      return sendJson(res, 401, { ok: false, error: 'unauthorized', message: 'Administrative authentication required.' }, {}, req);
    }
    if (req.headers.origin || req.headers['sec-fetch-site'] === 'cross-site' || req.headers.referer) {
      if (!isSameOriginWriteRequest(req)) {
        return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
      }
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) {
      return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    }
    const safeBody = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
    const targetId = String(safeBody.id || safeBody.jobId || 'all').trim();
    if (typeof global.__enqueueCmoAutomation === 'function') {
      const queued = global.__enqueueCmoAutomation(targetId);
      return sendJson(res, 202, { ok: true, status: 'queued', queuedJobs: queued }, {}, req);
    }
    return sendJson(res, 503, { ok: false, error: 'scheduler_not_initialized' }, {}, req);
  }

  // API 0: Geo-IP & Multi-Currency Pricing
  if (req.method === 'GET' && pathname === '/api/pricing') {
    const localizedPricing = resolvePricingForRequest(req, parsedUrl);
    return sendJson(res, 200, localizedPricing);
  }

  // API 1: Public Checkout Configuration (Matches sweeprcleaner /api/checkout-config)
  if (req.method === 'GET' && pathname === '/api/checkout-config') {
    const localizedPricing = resolvePricingForRequest(req, parsedUrl);
    const validPk = STRIPE_PUBLISHABLE_KEY.startsWith('pk_') ? STRIPE_PUBLISHABLE_KEY : '';
    const stripeConfigured = Boolean(STRIPE_SECRET_KEY);
    return sendJson(res, 200, {
      publishableKey: validPk,
      stripeConfigured,
      elementsEnabled: Boolean(stripeConfigured && validPk),
      country: localizedPricing.country,
      countryFlag: localizedPricing.countryFlag,
      language: localizedPricing.language,
      currency: localizedPricing.currency,
      currencyCode: localizedPricing.currencyCode,
      symbol: localizedPricing.symbol,
      symbolPosition: localizedPricing.symbolPosition,
      zeroDecimal: localizedPricing.zeroDecimal,
      pricing: localizedPricing,
      amountTodayPence: localizedPricing.annualAmount,
      amountRegularPence: localizedPricing.annualAmount,
      amountRecurringPence: localizedPricing.annualAmount,
      plans: {
        annual: {
          amountPence: localizedPricing.annualAmount,
          formatted: localizedPricing.annualFormatted,
          monthlyEqFormatted: localizedPricing.annualMonthlyEqFormatted,
          savingsPercent: localizedPricing.annualSavingsPercent,
          interval: 'year',
          includesRamTamer: true,
          name: 'SWEEPR Deepblock Pro (Annual)',
          label: `Annual Plan (${localizedPricing.annualFormatted}/yr — ${localizedPricing.annualMonthlyEqFormatted}/mo, Save 50%)`
        },
        six_month: {
          amountPence: localizedPricing.sixMonthAmount,
          formatted: localizedPricing.sixMonthFormatted,
          monthlyEqFormatted: localizedPricing.sixMonthMonthlyEqFormatted,
          savingsPercent: localizedPricing.sixMonthSavingsPercent,
          interval: '6 months',
          includesRamTamer: true,
          name: 'SWEEPR Deepblock Pro (6-Month)',
          label: `6-Month Plan (${localizedPricing.sixMonthFormatted}/6mo — ${localizedPricing.sixMonthMonthlyEqFormatted}/mo, Save 33%)`
        },
        monthly: {
          amountPence: localizedPricing.monthlyAmount,
          formatted: localizedPricing.monthlyFormatted,
          introPence: localizedPricing.introMonthlyAmount,
          introAmountPence: localizedPricing.introMonthlyAmount,
          introFormatted: localizedPricing.introMonthlyFormatted,
          introSavingsFormatted: localizedPricing.introSavingsFormatted,
          interval: 'month',
          includesRamTamer: true,
          name: 'SWEEPR Deepblock Pro (Monthly)',
          label: `Monthly Plan (${localizedPricing.monthlyFormatted}/mo)`
        },
        suite_annual: {
          amountPence: localizedPricing.suiteAnnualAmount,
          formatted: localizedPricing.suiteAnnualFormatted,
          standaloneAnchorFormatted: localizedPricing.suiteStandaloneAnchorFormatted,
          monthlyEqFormatted: localizedPricing.suiteAnnualMonthlyEqFormatted,
          savingsPercent: localizedPricing.suiteSavingsPercent,
          interval: 'year',
          includesRamTamer: true,
          includesSuiteApps: ['deepblock_pro', 'sweepr_vpn_pro', 'sweepr_cleaner_pro', 'ram_tamer'],
          name: 'Sweepr Complete Security Suite (Annual Bundle)',
          label: `Complete Security Suite (${localizedPricing.suiteAnnualFormatted}/yr vs ${localizedPricing.suiteStandaloneAnchorFormatted} — Save 45%)`
        }
      },
      addons: {
        ram_tamer: {
          id: 'ram_tamer',
          includedInPro: true,
          name: 'Tab & RAM Tamer: Included Free in Pro',
          label: 'Tab & RAM Tamer (Included)',
          annualPence: 0,
          annualAmountPence: 0,
          annualFormatted: formatAmount(0, localizedPricing),
          annualMonthlyEqFormatted: formatAmount(0, localizedPricing),
          sixMonthAmountPence: 0,
          sixMonthFormatted: formatAmount(0, localizedPricing),
          sixMonthMonthlyEqFormatted: formatAmount(0, localizedPricing),
          monthlyPence: 0,
          monthlyAmountPence: 0,
          monthlyFormatted: formatAmount(0, localizedPricing)
        }
      }
    });
  }

  // API 1b: Lead Capture when visitor enters email on /order
  if (req.method === 'POST' && pathname === '/api/lead') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' });
    }
    if (!checkRateLimit(req, 'lead', 20, 60000)) {
      return sendJson(res, 429, { error: 'rate_limit_exceeded' });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_body' }, {}, req);
    }
    const email = (body?.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { error: 'invalid_email' });
    }
    const safeName = typeof body?.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const marketingOptIn = body.marketingOptIn === true;
    const localizedPricing = resolvePricingForRequest(req, parsedUrl, body || {});
    const acc = upsertLocalAccount({
      email,
      name: safeName,
      country: localizedPricing.country,
      status: 'lead'
    });
    reportToSweeprCrm('/api/crm/leads?project=deepblock', {
      project_id: 'deepblock',
      email,
      name: safeName || undefined,
      country: localizedPricing.country,
      source: 'order_page',
      purpose: 'checkout_reminder',
      marketing_opt_in: marketingOptIn
    });
    return sendJson(res, 200, {
      ok: true,
      account_id: acc.id,
      country: localizedPricing.country
    });
  }

  // API 2: Create Stripe Subscription for On-Page Stripe Elements, Google Pay, Apple Pay & PayPal (Matches sweeprcleaner)
  if (req.method === 'POST' && pathname === '/api/create-subscription') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' });
    }
    if (!checkRateLimit(req, 'create_sub', 15, 60000)) {
      return sendJson(res, 429, { error: 'Too many checkout attempts. Please wait a moment and try again.' });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_body' }, {}, req);
    }
    if (!body) return sendJson(res, 400, { error: 'Invalid request body.' });
    if (
      body.cardNumber ||
      body.card_number ||
      body.pan ||
      body.cvc ||
      body.cvv ||
      body.securityCode ||
      body.expMonth ||
      body.exp_month ||
      body.expYear ||
      body.exp_year ||
      (body.card && (body.card.number || body.card.cvc || body.card.cvv))
    ) {
      return sendJson(res, 400, {
        ok: false,
        error: 'raw_card_data_prohibited',
        message: 'Raw card numbers must never be sent to the server. Use Stripe Elements.'
      });
    }
    if (!STRIPE_SECRET_KEY) return sendJson(res, 503, { error: 'stripe_not_configured' });

    const paymentMethod = typeof body.paymentMethod === 'string' ? body.paymentMethod.toLowerCase() : 'card';
    const isPayPal = paymentMethod === 'paypal';
    const isRedirectMethod = ['paypal', 'revolut_pay', 'amazon_pay', 'ideal', 'bancontact', 'cashapp', 'kakao_pay', 'naver_pay'].includes(paymentMethod);
    const isApplePayCheckout = paymentMethod === 'apple_pay';
    const isWallet = paymentMethod === 'wallet' || paymentMethod === 'google_pay' || isApplePayCheckout;
    const isPopup = Boolean(body.popup);
    const providedEmail = (body.email || '').trim().toLowerCase();
    if (providedEmail && !isValidEmail(providedEmail)) {
      return sendJson(res, 400, { error: 'Please enter a valid email address.' });
    }
    const email =
      (providedEmail ? providedEmail : null) ||
      (isRedirectMethod || isWallet
        ? `${isRedirectMethod ? paymentMethod : isApplePayCheckout ? 'applepay' : 'wallet'}_${crypto.randomBytes(4).toString('hex')}@pending.sweeprdeepblock.com`
        : null);

    if (!email) {
      return sendJson(res, 400, { error: 'Please enter a valid email address.' });
    }

    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const addressLine1 = typeof body.address === 'string' ? body.address.trim().slice(0, 200) : '';
    const postalCode = typeof body.postcode === 'string' ? body.postcode.trim().slice(0, 32) : '';
    const rawPlan = typeof body.plan === 'string' ? body.plan.toLowerCase() : 'annual';
    const plan =
      rawPlan === 'suite_annual' || rawPlan === 'suite' || rawPlan === 'bundle'
        ? 'suite_annual'
        : rawPlan === 'annual'
        ? 'annual'
        : rawPlan === 'six_month' || rawPlan === '6month' || rawPlan === 'sixmonth'
        ? 'six_month'
        : 'monthly';
    const applyDiscount = Boolean(body.applyDiscount || body.discountApplied) && plan === 'monthly';
    const winbackTier = String(body.winbackTier || body.winback || '').trim().toLowerCase();
    const includeRamTamer = true;
    const marketingOptIn = body.marketingOptIn === true;

    const localizedPricing = resolvePricingForRequest(req, parsedUrl, body);
    const existingAcc = accountsByEmail.get(email);
    const wasAlreadyActive = Boolean(existingAcc && (existingAcc.status === 'active' || existingAcc.status === 'trialing'));
    // Audit P1-4: an email that already pays must not start a second subscription. Send it to
    // /login to switch plan instead. Local status says paid; Stripe confirms a live subscription.
    // No live subscription in Stripe (none, canceled, deleted) lets checkout go on. Any other
    // Stripe error blocks, so a Stripe outage can never cause a double charge. Runs before the
    // intro check and before anything is written. An email with no paid local account (a new
    // buyer) never reaches the Stripe lookup, so it is never blocked here.
    const hasPaidStatusLocally = Boolean(
      existingAcc && ['active', 'trialing', 'past_due'].includes(String(existingAcc.status || ''))
    );
    if (hasPaidStatusLocally) {
      let liveSub = null;
      let lookupFailed = false;
      try {
        liveSub = await findPortalStripeSubscription(existingAcc);
      } catch (err) {
        if (!(err && (err.status === 404 || err.code === 'resource_missing'))) {
          lookupFailed = true;
          console.error('[create-subscription] existing plan check failed:', err?.status || '', err?.code || err?.message || 'unknown');
        }
      }
      if (lookupFailed || (liveSub && PORTAL_SUBSCRIPTION_STATUSES.has(String(liveSub.status || '')))) {
        return sendJson(
          res,
          409,
          {
            ok: false,
            code: 'existing_plan',
            error: 'This email already has a plan. Sign in to change it, so you do not pay twice.',
            redirect: `/login?switch=${plan}`
          },
          {},
          req
        );
      }
    }
    const canonicalEmail = canonicalizeEmailForDiscount(email);
    const eligibleForIntroDiscount =
      applyDiscount &&
      !wasAlreadyActive &&
      !existingAcc?.introDiscountUsed &&
      !usedIntroDiscountEmails.has(email) &&
      !usedIntroDiscountEmails.has(canonicalEmail);
    if (applyDiscount && !eligibleForIntroDiscount) {
      // Returning customer: do not silently charge the full price after the page showed the intro price (TR-95).
      return sendJson(res, 409, {
        error: `You have used the ${localizedPricing.introMonthlyFormatted} intro month before, so today is ${localizedPricing.monthlyFormatted}.`,
        introNotEligible: true
      });
    }
    const acc = upsertLocalAccount({
      email,
      name,
      country: localizedPricing.country,
      currency: localizedPricing.currency,
      plan,
      ramTamerAddon: true,
      status: 'pending'
    });
    acc.marketing_opt_in = marketingOptIn;
    if (marketingOptIn) acc.marketing_opt_in_at = new Date().toISOString();
    const rawCookieHeader = String(req.headers.cookie || '');
    const cookieRefMatch = rawCookieHeader.match(/(?:^|;\s*)sweepr_ref=([^;]+)/);
    let cookieRef = '';
    if (cookieRefMatch && cookieRefMatch[1]) {
      try { cookieRef = decodeURIComponent(cookieRefMatch[1].trim()); } catch {}
    }
    const refCode = String(
      body.ref ||
      body.affiliate_code ||
      body.referral_code ||
      body.attribution?.ref ||
      parsedUrl.searchParams.get('ref') ||
      parsedUrl.searchParams.get('aff') ||
      cookieRef ||
      ''
    )
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '')
      .slice(0, 64);
    if (refCode) acc.ref = refCode;

    reportToSweeprCrm('/v1/telemetry/event', {
      event_name: 'checkout_started',
      category: 'funnel',
      account_id: acc.id,
      os: 'web',
      properties: { plan, ramTamerAddon: includeRamTamer, paymentMethod, marketing_opt_in: marketingOptIn, ...(refCode ? { ref: refCode } : {}) }
    });

    try {
      const metadata = {
        project_id: 'deepblock',
        account_id: acc.id,
        email,
        license_key: acc.licenseKey,
        plan,
        ram_tamer: includeRamTamer ? 'true' : 'false',
        addons: includeRamTamer ? 'ram_tamer' : '',
        marketing_opt_in: marketingOptIn ? 'true' : 'false',
        ...(winbackTier ? { winback_tier: winbackTier } : {}),
        country: localizedPricing.country,
        ...(refCode ? { ref: refCode } : {})
      };

      let customerId = acc.stripe_customer_id;
      if (customerId && !wasAlreadyActive) {
        try {
          await stripeRequest('POST', `customers/${encodeURIComponent(customerId)}`, {
            ...(providedEmail ? { email: providedEmail } : {}),
            ...(name ? { name } : {}),
            ...(addressLine1 || postalCode
              ? { address: { line1: addressLine1 || undefined, postal_code: postalCode || undefined } }
              : {}),
            metadata
          });
        } catch (custErr) {
          if (custErr.code === 'resource_missing' || String(custErr.message || '').includes('No such customer')) {
            customerId = null;
          } else {
            throw custErr;
          }
        }
      }

      if (!customerId) {
        const customer = await stripeRequest('POST', 'customers', {
          ...(providedEmail ? { email: providedEmail } : {}),
          ...(name ? { name } : {}),
          ...(addressLine1 || postalCode
            ? { address: { line1: addressLine1 || undefined, postal_code: postalCode || undefined } }
            : {}),
          metadata
        });
        customerId = customer.id;
        if (!wasAlreadyActive) {
          acc.stripe_customer_id = customerId;
        }
      }

      const isSuiteAnnual = plan === 'suite_annual';
      const isAnnual = plan === 'annual' || isSuiteAnnual;
      const isSixMonth = plan === 'six_month';
      const productId = await getStripeProductId();
      const unitAmount = isSuiteAnnual
        ? localizedPricing.suiteAnnualAmount
        : isAnnual
        ? localizedPricing.annualAmount
        : isSixMonth
        ? localizedPricing.sixMonthAmount
        : localizedPricing.monthlyAmount;

      const recurringConfig = isAnnual
        ? { interval: 'year' }
        : isSixMonth
        ? { interval: 'month', interval_count: 6 }
        : { interval: 'month' };

      const subItems = [
        {
          price_data: {
            currency: localizedPricing.currency,
            product: productId,
            unit_amount: unitAmount,
            recurring: recurringConfig
          }
        }
      ];

      const introCouponId =
        !isAnnual && !isSixMonth && eligibleForIntroDiscount
          ? await getOrCreateIntroCoupon(localizedPricing.currency, localizedPricing.introSavingsAmount)
          : '';
      if (!isAnnual && !isSixMonth && eligibleForIntroDiscount && !introCouponId) {
        console.error(`[create-subscription] intro coupon unavailable for ${localizedPricing.currency}; no charge made`);
        return sendJson(res, 409, {
          error: `I could not add the ${localizedPricing.introMonthlyFormatted} first month just now, so today is ${localizedPricing.monthlyFormatted}. Pay that now, or try again in a few minutes for ${localizedPricing.introMonthlyFormatted}.`,
          introUnavailable: true
        });
      }

      const hostOrigin = resolveTrustedOrigin(req);

      // Apple Pay cross-browser fallback via Stripe Hosted Checkout (supports iOS 18 Apple Pay QR scan on Windows/Chrome & native Apple Pay on iOS/macOS)
      if (isApplePayCheckout) {
        const lineItems = subItems.map((it) => ({
          price_data: it.price_data,
          quantity: 1
        }));
        const sessionParams = {
          mode: 'subscription',
          customer: customerId,
          payment_method_types: ['card'],
          line_items: lineItems,
          ...(introCouponId ? { discounts: [{ coupon: introCouponId }] } : {}),
          subscription_data: {
            metadata
          },
          metadata,
          success_url: `${hostOrigin}/checkout/success?web=1&session_id={CHECKOUT_SESSION_ID}&account_id=${encodeURIComponent(acc.id)}${isPopup ? '&popup=1' : ''}`,
          cancel_url: `${hostOrigin}/order`
        };
        const checkoutSession = await stripeRequest('POST', 'checkout/sessions', sessionParams);
        if (!checkoutSession?.url) {
          return sendJson(res, 500, { error: 'Could not initialize Apple Pay checkout session.' });
        }
        return sendJson(res, 200, {
          redirectUrl: checkoutSession.url,
          accountId: acc.id,
          plan,
          livemode: Boolean(checkoutSession.livemode)
        });
      }

      const subParams = {
        customer: customerId,
        items: subItems,
        payment_behavior: 'default_incomplete',
        payment_settings: {
          save_default_payment_method: 'on_subscription',
          payment_method_types: isRedirectMethod ? [paymentMethod] : ['card']
        },
        ...(introCouponId ? { discounts: [{ coupon: introCouponId }] } : {}),
        metadata,
        expand: ['latest_invoice.payment_intent', 'latest_invoice.confirmation_secret']
      };

      let subscription = null;
      const subIdempotencyBucket = Math.floor(Date.now() / 15000);
      const subIdempotencyKey = `sub_${acc.id}_${plan}_pro_${paymentMethod}_${subIdempotencyBucket}`;
      try {
        subscription = await stripeRequest('POST', 'subscriptions', subParams, { idempotencyKey: subIdempotencyKey });
      } catch (subErr) {
        if (isRedirectMethod) {
          const sessionParams = {
            mode: 'subscription',
            customer: customerId,
            managed_payments: { enabled: false },
            line_items: subItems.map((it) => ({
              price_data: it.price_data,
              quantity: 1
            })),
            ...(introCouponId ? { discounts: [{ coupon: introCouponId }] } : {}),
            subscription_data: {
              metadata
            },
            metadata,
            success_url: `${hostOrigin}/checkout/success?web=1&session_id={CHECKOUT_SESSION_ID}&account_id=${encodeURIComponent(acc.id)}${isPopup ? '&popup=1' : ''}`,
            cancel_url: `${hostOrigin}/order?error=payment_cancelled`
          };
          const checkoutSession = await stripeRequest('POST', 'checkout/sessions', sessionParams);
          if (checkoutSession?.url) {
            return sendJson(res, 200, {
              redirectUrl: checkoutSession.url,
              subscriptionId: checkoutSession.id,
              accountId: acc.id,
              plan,
              livemode: Boolean(checkoutSession.livemode)
            });
          }
        }
        throw subErr;
      }

      if (!wasAlreadyActive) {
        acc.stripe_subscription_id = subscription.id;
      } else {
        acc.pending_stripe_subscription_id = subscription.id;
      }
      accountsBySubscriptionId.set(subscription.id, acc);

      const latestInvoice = subscription.latest_invoice;
      let paymentIntent = latestInvoice?.payment_intent || null;
      if (typeof paymentIntent === 'string') {
        paymentIntent = await stripeRequest('GET', `payment_intents/${encodeURIComponent(paymentIntent)}`);
      }
      if (!paymentIntent?.id && typeof latestInvoice?.confirmation_secret?.client_secret === 'string') {
        const csSecret = latestInvoice.confirmation_secret.client_secret;
        const piId = csSecret.split('_secret_')[0];
        if (piId) {
          paymentIntent = { id: piId, client_secret: csSecret, livemode: subscription.livemode };
        }
      }

      if (!paymentIntent?.id) {
        return sendJson(res, 500, { error: 'Could not initialize payment intent.' });
      }

      const returnUrl = `${hostOrigin}/checkout/success?web=1&subscription_id=${encodeURIComponent(subscription.id)}&account_id=${encodeURIComponent(acc.id)}${isPopup ? '&popup=1' : ''}`;

      if (isRedirectMethod) {
        const rawIp = getClientIp(req);
        const validIp =
          !rawIp || rawIp === 'local' || rawIp === '::1' || rawIp === '::ffff:127.0.0.1'
            ? '127.0.0.1'
            : rawIp;
        const confirmedPi = await stripeRequest('POST', `payment_intents/${encodeURIComponent(paymentIntent.id)}/confirm`, {
          payment_method_data: {
            type: paymentMethod,
            ...(providedEmail || name
              ? {
                  billing_details: {
                    ...(providedEmail ? { email: providedEmail } : {}),
                    ...(name ? { name } : {})
                  }
                }
              : {})
          },
          mandate_data: {
            customer_acceptance: {
              type: 'online',
              online: {
                ip_address: validIp,
                user_agent: req.headers['user-agent'] || 'Mozilla/5.0'
              }
            }
          },
          return_url: returnUrl
        });

        const redirectUrl = confirmedPi.next_action?.redirect_to_url?.url || null;
        if (!redirectUrl) {
          return sendJson(res, 500, { error: 'Could not initialize payment authorization redirect.' });
        }

        return sendJson(res, 200, {
          redirectUrl,
          subscriptionId: subscription.id,
          accountId: acc.id,
          plan,
          livemode: Boolean(confirmedPi.livemode)
        });
      }

      // Test-mode server confirmation fallback if confirmOnServer is requested with a sk_test_ key (tokenized PM only, no raw PAN)
      if (body.confirmOnServer && paymentIntent.livemode === false) {
        const testPm =
          typeof body.testPaymentMethod === 'string' && /^pm_card_/.test(body.testPaymentMethod)
            ? body.testPaymentMethod
            : 'pm_card_visa';

        await stripeRequest('POST', `payment_intents/${encodeURIComponent(paymentIntent.id)}/confirm`, {
          payment_method: testPm,
          return_url: returnUrl
        });
        acc.status = 'active';
        return sendJson(res, 200, {
          redirectUrl: `/checkout/success?web=1&subscription_id=${encodeURIComponent(subscription.id)}&account_id=${encodeURIComponent(acc.id)}`,
          subscriptionId: subscription.id,
          accountId: acc.id,
          licenseKey: acc.licenseKey,
          entitlements: acc.entitlements,
          plan
        });
      }

      const clientSecret = paymentIntent.client_secret || null;
      if (!clientSecret) {
        return sendJson(res, 500, { error: 'Could not initialize payment intent client secret.' });
      }

      return sendJson(res, 200, {
        clientSecret,
        subscriptionId: subscription.id,
        accountId: acc.id,
        plan
      });
    } catch (err) {
      console.error('[create-subscription] Stripe error:', err.message);
      return sendJson(res, 400, { error: err.message || 'Payment initialization failed.' });
    }
  }

  // API 2b: Confirm & Sync On-Page Subscription after Stripe Elements / Google Pay / Apple Pay confirmation
  if (req.method === 'POST' && pathname === '/api/confirm-subscription') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'confirm_sub', 20, 60000)) {
      return sendJson(res, 429, { error: 'rate_limit_exceeded' });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_body' }, {}, req);
    }
    const subscriptionId = typeof body?.subscriptionId === 'string' ? body.subscriptionId.trim() : '';
    const accountId = typeof body?.accountId === 'string' ? body.accountId.trim() : '';
    const checkOnly = Boolean(body?.checkOnly);
    if (!subscriptionId) return sendJson(res, 400, { error: 'missing_subscription_id' });

    try {
      const sub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(subscriptionId)}`, {
        expand: ['default_payment_method', 'latest_invoice.payment_intent.payment_method']
      });

      if (sub.status !== 'active' && sub.status !== 'trialing') {
        return sendJson(res, checkOnly ? 200 : 402, {
          ok: false,
          status: sub.status
        });
      }

      const metaAccountId = sub.metadata?.account_id || '';
      const sessionData = verifySessionCookie(req);
      if (!metaAccountId || (accountId !== metaAccountId && sessionData?.sub !== metaAccountId)) {
        return sendJson(res, 403, { error: 'subscription_ownership_mismatch' });
      }
      const metaEmail = sub.metadata?.email || '';
      const metaPlan = sub.metadata?.plan || 'annual';
      const hasRamTamer = true;

      let acc =
        accountsById.get(metaAccountId) ||
        accountsById.get(accountId) ||
        accountsBySubscriptionId.get(subscriptionId) ||
        (metaEmail ? accountsByEmail.get(metaEmail) : null);

      acc = upsertLocalAccount({
        email: acc?.email || metaEmail || 'customer@sweeprdeepblock.com',
        name: acc?.name,
        country: sub.metadata?.country || acc?.country || 'GB',
        currency: sub.currency || acc?.currency,
        stripeCustomerId: typeof sub.customer === 'string' ? sub.customer : sub.customer?.id,
        subscriptionId: sub.id,
        plan: metaPlan,
        ramTamerAddon: true,
        status: 'active'
      });
      await syncPayPalCustomerEmail(sub, acc);

      const totalAmount = (sub.items?.data || []).reduce(
        (sum, it) => sum + (it.price?.unit_amount || 0) * (it.quantity || 1),
        0
      );
      const amountPaidMinor = getInvoiceAmountPaidMinor(sub);
      const chargedMinorAmount = amountPaidMinor !== null ? amountPaidMinor : totalAmount || 5999;

      if (sub.metadata?.ref) acc.ref = sub.metadata.ref;
      await syncSubscriptionWithSweeprCrm(acc, {
        amountCents: chargedMinorAmount,
        currency: sub.currency || 'gbp',
        ref: sub.metadata?.ref || acc.ref,
        notes: `Stripe Live Subscription ${sub.id} (${acc.licenseKey})`
      });

      const conversionValue = minorToMajorAmount(chargedMinorAmount, sub.currency || 'gbp');
      const conversionCurrency = String(sub.currency || 'gbp').toUpperCase();
      const contentIds = [`deepblock_${acc.plan || 'annual'}`];

      if (!checkOnly) {
        reportToSweeprCrm('/v1/telemetry/event', {
          event_name: 'purchase_completed',
          category: 'funnel',
          account_id: acc.crm_account_id || acc.id,
          os: 'web',
          properties: {
            plan: acc.plan,
            ramTamerAddon: acc.ramTamerAddon,
            value: conversionValue,
            currency: conversionCurrency,
            contentIds,
            licenseKey: acc.licenseKey,
            subscriptionId: sub.id
          }
        });

        // Retired third-party ad-network CAPI server-side dispatch (Practice What You Preach privacy policy)
      }

      const sessionToken = signSessionCookie(acc.id, acc.email);
      const isHttps = PUBLIC_URL.startsWith('https://') || req.headers['x-forwarded-proto'] === 'https';
      return sendJson(
        res,
        200,
        {
          ok: true,
          status: sub.status,
          subscriptionId: sub.id,
          accountId: acc.id,
          licenseKey: acc.licenseKey,
          entitlements: acc.entitlements,
          plan: acc.plan,
          ramTamerAddon: Boolean(acc.ramTamerAddon),
          conversionValue,
          currency: conversionCurrency,
          contentIds,
          redirect: `/checkout/success?web=1&subscription_id=${encodeURIComponent(subscriptionId)}&account_id=${encodeURIComponent(acc.id)}`
        },
        {
          'Set-Cookie': `sweepr_session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}; Max-Age=${86400 * 30}`
        }
      );
    } catch (err) {
      console.error('[confirm-subscription] error:', err.message);
      return sendJson(res, 400, { error: err.message || 'Verification failed' });
    }
  }

  // API 2b-capi: Disabled third-party ad pixel relay (Practice What You Preach privacy policy)
  if (req.method === 'POST' && pathname === '/api/conversions/openai') {
    return sendJson(res, 410, { ok: false, error: 'ad_pixels_retired' }, {}, req);
  }

  // API 2c: Legacy /api/web-checkout endpoint (Disabled in live production unless ALLOW_DEV_MOCK_CHECKOUT=1)
  if (req.method === 'POST' && pathname === '/api/web-checkout') {
    if (IS_LIVE_STRIPE || !ALLOW_DEV_MOCK_CHECKOUT) {
      return sendJson(res, 403, { ok: false, error: 'legacy_checkout_disabled_use_stripe' });
    }
    const data = await readBody(req);
    if (!data || data.__tooLarge) {
      return sendJson(res, 400, { ok: false, error: 'Invalid checkout request' });
    }
    const email = (data.email || 'customer@example.com').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_email' });
    }
    const plan = data.plan || 'annual';
    const localizedPricing = resolvePricingForRequest(req, parsedUrl, data);

    const acc = upsertLocalAccount({
      email,
      country: localizedPricing.country,
      currency: localizedPricing.currency,
      plan,
      ramTamerAddon: true,
      status: 'active'
    });

    return sendJson(res, 200, {
      ok: true,
      licenseKey: acc.licenseKey,
      plan: acc.plan,
      ramTamerAddon: true,
      entitlements: acc.entitlements,
      status: acc.status
    });
  }

  // API 2d: Live Stripe Webhook Handler (/webhooks/stripe, /api/webhook/stripe, /api/webhooks/stripe)
  if (
    req.method === 'POST' &&
    (pathname === '/webhooks/stripe' || pathname === '/api/webhook/stripe' || pathname === '/api/webhooks/stripe')
  ) {
    let rawBody;
    try {
      rawBody = await readRawBody(req, 256 * 1024);
    } catch {
      return sendJson(res, 413, { error: 'payload_too_large' });
    }
    const sig = req.headers['stripe-signature'] || '';
    if (!STRIPE_WEBHOOK_SECRET) {
      return sendJson(res, 503, { error: 'webhook_secret_not_configured' });
    }
    if (!verifyStripeWebhookSignature(rawBody, sig, STRIPE_WEBHOOK_SECRET)) {
      sliMetrics.webhookSignatureFailures += 1;
      if (sliMetrics.webhookSignatureFailures % 5 === 0) {
        reportToSweeprCrm('/v1/telemetry/event', {
          event_name: 'webhook_signature_alert',
          category: 'incident',
          os: 'server',
          properties: { failures: sliMetrics.webhookSignatureFailures }
        });
      }
      return sendJson(res, 400, { error: 'invalid_signature' });
    }

    let event;
    try {
      event = JSON.parse(rawBody);
    } catch {
      return sendJson(res, 400, { error: 'invalid_json' });
    }

    if (event.id && processedWebhookEventIds.has(event.id)) {
      return sendJson(res, 200, { received: true, deduplicated: true });
    }

    try {
      const obj = event?.data?.object || {};
      let syncedViaApi = false;
      if (
        event.type === 'customer.subscription.created' ||
        event.type === 'customer.subscription.updated' ||
        event.type === 'customer.subscription.deleted'
      ) {
        if (obj.status !== 'incomplete' && obj.status !== 'incomplete_expired') {
          const subStatus = obj.status === 'active' || obj.status === 'trialing' ? 'active' : obj.status || 'canceled';
          const metaEmail = obj.metadata?.email || '';
          const metaPlan = obj.metadata?.plan || 'annual';
          if (metaEmail || obj.id) {
            const custId = typeof obj.customer === 'string' ? obj.customer : obj.customer?.id;
            const cancelAtPeriodEnd = Boolean(obj.cancel_at_period_end);
            const canceledAtSec = obj.canceled_at ?? obj.ended_at ?? undefined;
            const cancelReason =
              obj.cancellation_details?.comment ||
              obj.cancellation_details?.feedback ||
              obj.cancellation_details?.reason ||
              undefined;
            const isCancelOrSchedule = subStatus === 'canceled' || cancelAtPeriodEnd;
            const syncedAcc = upsertLocalAccount({
              email: metaEmail || `${obj.id}@stripe.sweeprdeepblock.com`,
              stripeCustomerId: custId,
              subscriptionId: obj.id,
              plan: metaPlan,
              ramTamerAddon: true,
              status: subStatus
            });
            syncedAcc.cancelAtPeriodEnd = cancelAtPeriodEnd;
            if (subStatus === 'active') clearPaymentIssue(syncedAcc);
            await syncPayPalCustomerEmail(obj, syncedAcc);
            if (obj.metadata?.ref) syncedAcc.ref = obj.metadata.ref;
            await syncSubscriptionWithSweeprCrm(syncedAcc, {
              currency: obj.currency || 'gbp',
              ref: obj.metadata?.ref || syncedAcc.ref,
              canceledAt: isCancelOrSchedule ? canceledAtSec : undefined,
              cancelReason,
              skipInvoice: isCancelOrSchedule,
              notes: `Stripe Webhook (${event.type}) ${obj.id}`
            });
            if (event.type === 'customer.subscription.deleted' || subStatus === 'canceled') {
              await reportBillingEventWithDlq({
                email: syncedAcc.email,
                accountId: syncedAcc.crm_account_id,
                stripeCustomerId: custId,
                eventType: 'cancellation_completed',
                provider: 'stripe',
                source: 'service_bridge',
                externalEventId: `stripe_sub_canceled_${obj.id}`,
                externalSubscriptionId: obj.id,
                plan: syncedAcc.plan || metaPlan,
                cancelAtPeriodEnd: false,
                effectiveAt: canceledAtSec || Math.floor(Date.now() / 1000),
                reason: cancelReason || 'subscription_deleted',
                actor: 'stripe_webhook'
              });
            } else if (cancelAtPeriodEnd) {
              const capSec = obj.cancel_at || obj.current_period_end || Math.floor(Date.now() / 1000);
              await reportBillingEventWithDlq({
                email: syncedAcc.email,
                accountId: syncedAcc.crm_account_id,
                stripeCustomerId: custId,
                eventType: 'cancellation_scheduled',
                provider: 'stripe',
                source: 'service_bridge',
                externalEventId: `stripe_sub_cap_${obj.id}_${capSec}`,
                externalSubscriptionId: obj.id,
                plan: syncedAcc.plan || metaPlan,
                cancelAtPeriodEnd: true,
                effectiveAt: capSec,
                reason: cancelReason || 'cancel_at_period_end',
                actor: 'stripe_webhook'
              });
            } else if (event.data?.previous_attributes?.cancel_at_period_end === true && subStatus === 'active') {
              const periodEndSec = obj.current_period_end || Math.floor(Date.now() / 1000);
              await reportBillingEventWithDlq({
                email: syncedAcc.email,
                accountId: syncedAcc.crm_account_id,
                stripeCustomerId: custId,
                eventType: 'cancellation_reactivated',
                provider: 'stripe',
                source: 'service_bridge',
                externalEventId: `stripe_sub_react_${obj.id}_${periodEndSec}`,
                externalSubscriptionId: obj.id,
                plan: syncedAcc.plan || metaPlan,
                cancelAtPeriodEnd: false,
                reason: 'reactivated',
                actor: 'stripe_webhook'
              });
            }
            syncedViaApi = true;
          }
        }
      } else if (event.type === 'checkout.session.completed' && obj.subscription) {
        const subId = typeof obj.subscription === 'string' ? obj.subscription : obj.subscription.id;
        if (subId && STRIPE_SECRET_KEY) {
          const sub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(subId)}`, {
            expand: ['default_payment_method', 'latest_invoice.payment_intent.payment_method']
          }).catch(() => null);
          if (sub && (sub.status === 'active' || sub.status === 'trialing')) {
            const customerEmail =
              obj.customer_details?.email || obj.customer_email || sub.metadata?.email || `${sub.id}@stripe.sweeprdeepblock.com`;
            const syncedAcc = upsertLocalAccount({
              email: customerEmail,
              name: obj.customer_details?.name || undefined,
              stripeCustomerId: typeof sub.customer === 'string' ? sub.customer : sub.customer?.id,
              subscriptionId: sub.id,
              plan: sub.metadata?.plan || obj.metadata?.plan || 'annual',
              ramTamerAddon: true,
              status: 'active'
            });
            await syncPayPalCustomerEmail(sub, syncedAcc);
            if (sub.metadata?.ref || obj.metadata?.ref) syncedAcc.ref = sub.metadata?.ref || obj.metadata?.ref;
            await syncSubscriptionWithSweeprCrm(syncedAcc, {
              currency: sub.currency || 'gbp',
              ref: syncedAcc.ref,
              notes: `Stripe Checkout Session Completed (${sub.id})`
            });
            syncedViaApi = true;
          }
        }
      } else if (
        event.type === 'invoice.payment_failed' ||
        event.type === 'invoice.paid' ||
        event.type === 'invoice.payment_succeeded'
      ) {
        // Audit P1-1: a failed renewal marks the account 'payment_issue' and starts the 7-day grace
        // (Pro stays on while Stripe Smart Retries run). A paid invoice clears it. syncedViaApi stays
        // false, so the raw event is still forwarded to the CRM below for its own emails.
        const invSubId = typeof obj.subscription === 'string' ? obj.subscription : obj.subscription?.id;
        const invCustId = typeof obj.customer === 'string' ? obj.customer : obj.customer?.id;
        const invEmail = String(obj.customer_email || '').trim().toLowerCase();
        const invAcc =
          (invSubId && accountsBySubscriptionId.get(invSubId)) ||
          (invEmail && accountsByEmail.get(invEmail)) ||
          (invCustId ? Array.from(accountsById.values()).find((a) => a.stripe_customer_id === invCustId) : null) ||
          null;
        if (invAcc) {
          if (event.type === 'invoice.payment_failed') {
            if (obj.billing_reason !== 'subscription_create') {
              if (!invAcc.paymentIssueSince) {
                invAcc.paymentIssueSince = (Number(obj.created) || Math.floor(Date.now() / 1000)) * 1000;
              }
              invAcc.paymentIssue = true;
            }
          } else {
            clearPaymentIssue(invAcc);
          }
        }
      } else if (event.type === 'charge.refunded' || event.type === 'charge.dispute.created') {
        const isDispute = event.type === 'charge.dispute.created';
        const custId = typeof obj.customer === 'string' ? obj.customer : obj.customer?.id;
        const chargeEmail = (
          obj.billing_details?.email ||
          obj.receipt_email ||
          obj.evidence_details?.customer_email_address ||
          ''
        ).trim().toLowerCase();
        const targetAcc =
          (chargeEmail ? accountsByEmail.get(chargeEmail) : null) ||
          Array.from(accountsById.values()).find((a) => custId && a.stripe_customer_id === custId);
        const chargeAmountCents = Number(obj.amount || 0);
        const totalRefundedCents = isDispute ? Number(obj.amount || 0) : Number(obj.amount_refunded || 0);
        const isFullRefund = isDispute || (chargeAmountCents > 0 ? totalRefundedCents >= chargeAmountCents : true);
        if (targetAcc && isFullRefund) {
          targetAcc.status = isDispute ? 'disputed' : 'canceled';
          if (targetAcc.licenseKey) {
            licenses.delete(targetAcc.licenseKey);
            licenses.delete(String(targetAcc.licenseKey).toUpperCase());
          }
        }
        const latestRefund = Array.isArray(obj.refunds?.data) ? obj.refunds.data[0] : null;
        const addonMeta = String(obj.metadata?.addon || '').trim() || undefined;
        const chargeId = isDispute
          ? (typeof obj.charge === 'string' ? obj.charge : obj.charge?.id)
          : obj.id;
        await reportBillingEventWithDlq({
          email: targetAcc?.email || chargeEmail || undefined,
          accountId: targetAcc?.crm_account_id,
          stripeCustomerId: custId || targetAcc?.stripe_customer_id,
          eventType: isDispute
            ? 'dispute_created'
            : addonMeta
              ? 'refund_addon'
              : isFullRefund
                ? 'refund_full'
                : 'refund_partial',
          provider: 'stripe',
          source: 'service_bridge',
          externalEventId: isDispute
            ? `stripe_dispute_${obj.id}`
            : latestRefund?.id
              ? `stripe_refund_${latestRefund.id}`
              : `stripe_charge_refund_${chargeId}_${totalRefundedCents}`,
          externalChargeId: chargeId,
          externalRefundId: isDispute ? obj.id : latestRefund?.id,
          externalInvoiceId: typeof obj.invoice === 'string' ? obj.invoice : obj.invoice?.id,
          plan: targetAcc?.plan,
          amountCents: isDispute ? Number(obj.amount || 0) : Number(latestRefund?.amount || totalRefundedCents || 0),
          chargeAmountCents: chargeAmountCents || undefined,
          totalRefundedCents: isDispute ? undefined : totalRefundedCents,
          addon: addonMeta,
          currency: obj.currency || 'gbp',
          reason: isDispute ? obj.reason || 'dispute_created' : latestRefund?.reason || 'refunded',
          actor: 'stripe_webhook'
        });
      }
      // Forward raw webhook to central sweepr-crm only for event types not already synced via syncSubscriptionWithSweeprCrm
      if (!syncedViaApi) {
        fetch(`${SWEEPR_CRM_URL}/api/webhooks/stripe/deepblock`, {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            ...(sig ? { 'stripe-signature': sig } : {})
          },
          body: rawBody,
          signal: AbortSignal.timeout(4000)
        })
          .then((r) => {
            if (!r.ok) enqueueCrmDlq({ type: 'raw_webhook', rawBody, sig });
          })
          .catch(() => {
            enqueueCrmDlq({ type: 'raw_webhook', rawBody, sig });
          });
      }
      if (event.id) markWebhookEventProcessed(event.id);
    } catch (err) {
      console.error('[webhooks/stripe] handler error:', err.message);
    }

    return sendJson(res, 200, { received: true });
  }

  // Checkout Success Page
  if (req.method === 'GET' && pathname === '/checkout/success') {
    if (!checkRateLimit(req, 'checkout_success', 30, 60000)) {
      return sendErrorResponse(res, 429, '429 Too Many Requests');
    }
    let subscriptionId = (parsedUrl.searchParams.get('subscription_id') || '').trim();
    const checkoutSessionId = (parsedUrl.searchParams.get('session_id') || '').trim();
    const accountId = (parsedUrl.searchParams.get('account_id') || '').trim();
    const redirectStatus = (parsedUrl.searchParams.get('redirect_status') || '').trim();
    const sessionData = verifySessionCookie(req);

    if (redirectStatus === 'failed' || redirectStatus === 'canceled') {
      res.writeHead(302, { Location: '/order?error=payment_cancelled' });
      return res.end();
    }

    if (!subscriptionId && checkoutSessionId && STRIPE_SECRET_KEY) {
      try {
        const cs = await stripeRequest('GET', `checkout/sessions/${encodeURIComponent(checkoutSessionId)}`);
        if (cs && cs.subscription) {
          subscriptionId = typeof cs.subscription === 'string' ? cs.subscription : cs.subscription.id;
        }
      } catch {}
    }

    let acc = (accountId ? accountsById.get(accountId) : null) || null;
    let paidInvoice = null;
    let billing = null;
    if (subscriptionId && STRIPE_SECRET_KEY) {
      try {
        const sub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(subscriptionId)}`, {
          expand: ['default_payment_method', 'latest_invoice.payment_intent.payment_method']
        });
        if (sub.status !== 'active' && sub.status !== 'trialing') {
          res.writeHead(302, { Location: '/order?error=payment_cancelled' });
          return res.end();
        }
        const metaAccountId = sub.metadata?.account_id || '';
        if (!metaAccountId || (accountId !== metaAccountId && sessionData?.sub !== metaAccountId)) {
          res.writeHead(302, { Location: '/login?error=verify_required' });
          return res.end();
        }
        const amountPaidMinor = getInvoiceAmountPaidMinor(sub);
        if (amountPaidMinor !== null) {
          paidInvoice = {
            amountPaidMinor,
            currency: String(sub.latest_invoice.currency || sub.currency || '').toUpperCase()
          };
        }
        billing = buildSuccessBillingFacts(sub);
        acc = upsertLocalAccount({
          email: acc?.email || sub.metadata?.email || 'customer@sweeprdeepblock.com',
          country: sub.metadata?.country || acc?.country || 'GB',
          currency: sub.currency || acc?.currency,
          plan: sub.metadata?.plan || acc?.plan || 'annual',
          ramTamerAddon: true,
          subscriptionId: sub.id,
          status: 'active'
        });
        await syncPayPalCustomerEmail(sub, acc);
        if (sub.metadata?.ref) acc.ref = sub.metadata.ref;
        await syncSubscriptionWithSweeprCrm(acc, {
          amountCents: paidInvoice ? paidInvoice.amountPaidMinor : undefined,
          currency: sub.currency || acc?.currency || 'gbp',
          ref: sub.metadata?.ref || acc.ref,
          notes: `Checkout Success Verified ${sub.id} (${acc.licenseKey})`
        });
      } catch {}
    } else if (acc && acc.status === 'active' && (accountId === acc.id || sessionData?.sub === acc.id)) {
      await syncSubscriptionWithSweeprCrm(acc);
    } else {
      acc = null;
    }

    if (!acc || acc.status !== 'active') {
      res.writeHead(302, { Location: '/order?error=payment_incomplete' });
      return res.end();
    }

    return sendHtml(res, 200, renderCheckoutSuccessPage(acc, paidInvoice, billing));
  }

  // API 3a: Multi-Project Device Licensing Bridge (/v1/license/activate & /v1/license/refresh -> Central SWEEPR CRM)
  if ((pathname === '/v1/license/activate' || pathname === '/v1/license/refresh') && req.method === 'POST') {
    if (!checkRateLimit(req, 'license_activate', 15, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' });
    const clientIp = getClientIp(req);
    if (pathname === '/v1/license/refresh') {
      const crmRes = await crm.refreshLicense({
        accountId: body?.account_id,
        refreshToken: body?.refresh_token,
        deviceId: body?.device_id,
        appVersion: body?.app_version,
        clientIp
      });
      if (crmRes.ok) {
        return sendJson(res, 200, crmRes.data);
      }
      return sendJson(res, crmRes.status || 401, crmRes.data);
    }

    const submittedEmail = String(body?.email || '').trim().toLowerCase();
    const rawKeyCandidate = String(body?.key || body?.license_key || body?.licenseKey || '').trim().toUpperCase();
    const rawCodeCandidate = String(body?.activation_code || '').trim().toUpperCase();
    const submittedOtp = String(body?.otp || '').trim();
    const refreshToken = String(body?.refresh_token || '').trim();
    const verifiedHighKey = HIGH_ENTROPY_LICENSE_KEY_RE.test(rawKeyCandidate)
      ? rawKeyCandidate
      : HIGH_ENTROPY_LICENSE_KEY_RE.test(rawCodeCandidate)
      ? rawCodeCandidate
      : '';
    const isEmailOtpFlow = isValidEmail(submittedEmail) && /^\d{6}$/.test(submittedOtp);

    if (!refreshToken && !isEmailOtpFlow && !verifiedHighKey) {
      return sendJson(res, 400, {
        ok: false,
        error: 'invalid_key_format',
        message: 'Please enter your full SWEEPR-DB-XXXX-XXXX-XXXX license key.'
      });
    }

    const crmRes = await crm.activateDevice({
      email: isEmailOtpFlow ? submittedEmail : body?.email,
      otp: isEmailOtpFlow ? submittedOtp : undefined,
      key: verifiedHighKey || undefined,
      accountId: body?.account_id,
      refreshToken: refreshToken || undefined,
      deviceId: body?.device_id || `ext_db_${crypto.randomBytes(6).toString('hex')}`,
      deviceName: body?.device_name || 'SWEEPR Deepblock Extension',
      os: body?.os || 'browser_extension',
      appVersion: body?.app_version || '1.0.0',
      clientIp
    });
    if (crmRes.ok) {
      return sendJson(res, 200, crmRes.data);
    }
    if (verifiedHighKey) {
      const trialsStoreForActivate = loadTrialsStore();
      const localTrialRec = ownProp(trialsStoreForActivate.trials, verifiedHighKey);
      if (localTrialRec) {
        const refStoreForActivate = loadReferralsStore();
        const bonusDays = getCappedReferralBonusDaysForKey(verifiedHighKey, refStoreForActivate);
        const expMs = getEffectiveTrialExpiresMs(localTrialRec, refStoreForActivate);
        if (Number.isFinite(expMs) && expMs > 0 && Date.now() >= expMs) {
          return sendJson(res, 403, {
            ok: false,
            valid: false,
            status: 'trial_expired',
            error: 'trial_expired',
            ...(bonusDays > 0 ? { bonusProDaysEarned: bonusDays } : {}),
            message: 'Your 7-day Pro trial has expired.'
          });
        }
        const actDeviceId = String(body?.device_id || '').trim().slice(0, 128);
        if (!Array.isArray(localTrialRec.devices)) localTrialRec.devices = [];
        if (actDeviceId && !localTrialRec.devices.includes(actDeviceId)) {
          if (localTrialRec.devices.length >= MAX_DEVICES_PER_LICENSE) {
            return sendJson(res, 403, {
              ok: false,
              valid: false,
              error: 'device_limit_reached',
              message: `Device limit reached (${MAX_DEVICES_PER_LICENSE} devices max).`,
              devices_used: localTrialRec.devices.length,
              devices_max: MAX_DEVICES_PER_LICENSE
            });
          }
          localTrialRec.devices.push(actDeviceId);
          saveTrialsStore(trialsStoreForActivate);
        }
        return sendJson(
          res,
          200,
          applyReferralBonusToVerifyPayload(localTrialRec.trialKey, {
            ok: true,
            valid: true,
            project_id: 'deepblock',
            licenseKey: localTrialRec.trialKey,
            plan: localTrialRec.plan || 'trial_7d',
            status: 'trialing',
            ramTamerAddon: true,
            entitlements: buildDeepblockEntitlements(true, false),
            trialStartedAt: localTrialRec.trialStartedAt,
            trialExpiresAt: expMs,
            expiresAt: localTrialRec.expiresAt,
            devices_used: localTrialRec.devices.length,
            devices_max: MAX_DEVICES_PER_LICENSE,
            maxDevices: MAX_DEVICES_PER_LICENSE
          })
        );
      }
      const refStoreForActivate = loadReferralsStore();
      const refTrialRec = ownProp(refStoreForActivate.trials, verifiedHighKey);
      if (refTrialRec && (refTrialRec.status === 'trialing' || refTrialRec.status === 'active')) {
        const bonusDays = getCappedReferralBonusDaysForKey(verifiedHighKey, refStoreForActivate);
        const expMs = getEffectiveTrialExpiresMs(refTrialRec, refStoreForActivate);
        if (Number.isFinite(expMs) && expMs > 0 && Date.now() >= expMs) {
          evictExpiredTrialAccountIfNeeded(verifiedHighKey);
          return sendJson(res, 403, {
            ok: false,
            valid: false,
            status: 'trial_expired',
            error: 'trial_expired',
            ...(bonusDays > 0 ? { bonusProDaysEarned: bonusDays } : {}),
            message: 'Your 14-day referral Pro trial has expired.'
          });
        }
        const actDeviceId = String(body?.device_id || '').trim().slice(0, 128);
        if (!Array.isArray(refTrialRec.devices)) refTrialRec.devices = [];
        if (actDeviceId && !refTrialRec.devices.some((d) => (typeof d === 'string' ? d : d?.id) === actDeviceId)) {
          if (refTrialRec.devices.length >= MAX_DEVICES_PER_LICENSE) {
            return sendJson(res, 403, {
              ok: false,
              valid: false,
              error: 'device_limit_reached',
              message: `Device limit reached (${MAX_DEVICES_PER_LICENSE} devices max).`,
              devices_used: refTrialRec.devices.length,
              devices_max: MAX_DEVICES_PER_LICENSE
            });
          }
          refTrialRec.devices.push(actDeviceId);
          saveReferralsStore(refStoreForActivate);
        }
        const refStartedAt = refTrialRec.createdAt ? Date.parse(refTrialRec.createdAt) : NaN;
        return sendJson(
          res,
          200,
          applyReferralBonusToVerifyPayload(refTrialRec.trialKey, {
            ok: true,
            valid: true,
            project_id: 'deepblock',
            licenseKey: refTrialRec.trialKey,
            plan: refTrialRec.plan || 'referral_trial_14d',
            isReferralTrial: true,
            status: 'trialing',
            ramTamerAddon: true,
            entitlements: buildDeepblockEntitlements(true, false),
            ...(Number.isFinite(refStartedAt) && refStartedAt > 0 ? { trialStartedAt: refStartedAt } : {}),
            ...(Number.isFinite(expMs) && expMs > 0 ? { trialExpiresAt: expMs } : {}),
            expiresAt: refTrialRec.expiresAt,
            devices_used: refTrialRec.devices.length,
            devices_max: MAX_DEVICES_PER_LICENSE,
            maxDevices: MAX_DEVICES_PER_LICENSE
          })
        );
      }
    }
    return sendJson(res, crmRes.status || 401, crmRes.data);
  }

  // API 3: Extension License Verification (Central SWEEPR CRM authoritative check + Ed25519 JWS + live Stripe fallback)
  if (
    (pathname === '/api/license-verify' || pathname === '/api/license/verify' || pathname === '/v1/license/verify-key') &&
    (req.method === 'GET' || req.method === 'POST')
  ) {
    if (!checkRateLimit(req, 'license_verify', 30, 60000)) {
      return sendJson(res, 429, { valid: false, error: 'rate_limit_exceeded' });
    }
    const body = req.method === 'POST' ? await readBody(req) : {};
    if (body && body.__tooLarge) return sendJson(res, 413, { valid: false, error: 'payload_too_large' });
    const rawKey = String(body?.key || body?.license_key || body?.licenseKey || parsedUrl.searchParams.get('key') || parsedUrl.searchParams.get('license_key') || '').trim();
    const deviceId = String(body?.device_id || parsedUrl.searchParams.get('device_id') || '').trim().slice(0, 128);
    const deviceName = String(body?.device_name || parsedUrl.searchParams.get('device_name') || '').trim().slice(0, 80);
    const platform = String(body?.platform || parsedUrl.searchParams.get('platform') || 'browser_extension').trim().slice(0, 32);
    const isJwsToken = rawKey.split('.').length === 3 && rawKey.length <= 512;
    const isHighEntropyKey = HIGH_ENTROPY_LICENSE_KEY_RE.test(rawKey);
    if (!rawKey || (!isJwsToken && !isHighEntropyKey)) {
      return sendJson(res, 400, {
        valid: false,
        error: 'invalid_key_format',
        message: 'Full SWEEPR-DB-XXXX-XXXX-XXXX license key required.'
      });
    }
    const key = isHighEntropyKey ? rawKey.toUpperCase() : rawKey;
    const clientIp = getClientIp(req);

    // 1. Offline Ed25519 JWS token verification if key is a compact JWS token
    if (isJwsToken && crm.publicKeySpki) {
      const offline = crm.verifyLicenseTokenOffline(key, deviceId || undefined);
      if (offline.valid && offline.claims) {
        // Audit P1-1: a past_due token only stays valid inside its signed grace window (fail closed).
        if (String(offline.claims.status || '') === 'past_due') {
          const tokenGraceUntilMs = Number(offline.claims.grace_until) * 1000;
          if (!(tokenGraceUntilMs > Date.now())) {
            return sendJson(res, 403, {
              valid: false,
              status: 'past_due',
              error: 'subscription_inactive',
              paymentIssue: true,
              ...(tokenGraceUntilMs > 0 ? { graceUntil: tokenGraceUntilMs } : {})
            });
          }
        }
        const planName = offline.claims.plan || 'annual';
        return sendJson(
          res,
          200,
          applyReferralBonusToVerifyPayload(key, {
            valid: true,
            project_id: 'deepblock',
            licenseKey: key,
            plan: planName,
            ramTamerAddon: true,
            entitlements: buildDeepblockEntitlements(true, planName === 'suite_annual'),
            status: offline.claims.status || 'active',
            ...(String(offline.claims.status || '') === 'past_due' && Number(offline.claims.grace_until) > 0
              ? { paymentIssue: true, graceUntil: Number(offline.claims.grace_until) * 1000 }
              : {})
          })
        );
      }
    }

    let record = licenses.get(key) || licenses.get(key.toUpperCase());
    let expiredHydratedTrial = null;
    if (record && evictExpiredTrialAccountIfNeeded(record)) {
      expiredHydratedTrial = record;
      record = null;
    }
    const isNonTrialLocalRecord = Boolean(record && !record.isTrial7d && !record.isReferralTrial);
    const refStoreForVerify = isHighEntropyKey ? loadReferralsStore() : { trials: {} };
    const referralTrialRec = isHighEntropyKey ? ownProp(refStoreForVerify.trials, key.toUpperCase()) : null;
    const trialsStoreForVerify = isHighEntropyKey ? loadTrialsStore() : { trials: {} };
    const trialRec = isHighEntropyKey ? ownProp(trialsStoreForVerify.trials, key.toUpperCase()) : null;

    // 1b. Local trial / referral trial stores are authoritative when no non-trial paid record exists
    if (isHighEntropyKey && !isNonTrialLocalRecord) {
      if (referralTrialRec) {
        const bonusDays = getCappedReferralBonusDaysForKey(referralTrialRec.trialKey, refStoreForVerify);
        const expMs = getEffectiveTrialExpiresMs(referralTrialRec, refStoreForVerify);
        const effectiveExpiresIso =
          Number.isFinite(expMs) && expMs > 0 ? new Date(expMs).toISOString() : referralTrialRec.expiresAt;
        const refStartedAt = referralTrialRec.createdAt ? Date.parse(referralTrialRec.createdAt) : NaN;
        if (Number.isFinite(expMs) && expMs > 0 && Date.now() >= expMs) {
          evictExpiredTrialAccountIfNeeded(key);
          return sendJson(res, 403, {
            valid: false,
            status: 'trial_expired',
            error: 'trial_expired',
            plan: referralTrialRec.plan || 'referral_trial_14d',
            ...(Number.isFinite(refStartedAt) && refStartedAt > 0 ? { trialStartedAt: refStartedAt } : {}),
            trialExpiresAt: expMs,
            expiresAt: effectiveExpiresIso,
            ...(bonusDays > 0 ? { bonusProDaysEarned: bonusDays } : {}),
            message: 'Your 14-day referral Pro trial has expired.'
          });
        }
        if (!Array.isArray(referralTrialRec.devices)) referralTrialRec.devices = [];
        if (deviceId) {
          const alreadyRegistered = referralTrialRec.devices.some((d) => (typeof d === 'string' ? d : d?.id) === deviceId);
          if (!alreadyRegistered) {
            if (referralTrialRec.devices.length >= MAX_DEVICES_PER_LICENSE) {
              return sendJson(res, 403, {
                valid: false,
                error: 'device_limit_reached',
                message: `Device limit reached (${MAX_DEVICES_PER_LICENSE} devices max).`,
                devices_used: referralTrialRec.devices.length,
                devices_max: MAX_DEVICES_PER_LICENSE
              });
            }
            referralTrialRec.devices.push(deviceId);
            saveReferralsStore(refStoreForVerify);
          }
        }
        return sendJson(
          res,
          200,
          applyReferralBonusToVerifyPayload(referralTrialRec.trialKey, {
            valid: true,
            project_id: 'deepblock',
            licenseKey: referralTrialRec.trialKey,
            plan: referralTrialRec.plan || 'referral_trial_14d',
            isReferralTrial: true,
            ramTamerAddon: true,
            entitlements: buildDeepblockEntitlements(true, false),
            status: 'trialing',
            ...(Number.isFinite(refStartedAt) && refStartedAt > 0 ? { trialStartedAt: refStartedAt } : {}),
            ...(Number.isFinite(expMs) && expMs > 0 ? { trialExpiresAt: expMs } : {}),
            expiresAt: referralTrialRec.expiresAt,
            devices_used: referralTrialRec.devices.length,
            devices_max: MAX_DEVICES_PER_LICENSE
          })
        );
      }

      if (trialRec) {
        const bonusDays = getCappedReferralBonusDaysForKey(trialRec.trialKey, refStoreForVerify);
        const expMs = getEffectiveTrialExpiresMs(trialRec, refStoreForVerify);
        const effectiveExpiresIso =
          Number.isFinite(expMs) && expMs > 0 ? new Date(expMs).toISOString() : trialRec.expiresAt;
        if (Number.isFinite(expMs) && expMs > 0 && Date.now() >= expMs) {
          evictExpiredTrialAccountIfNeeded(key);
          return sendJson(
            res,
            403,
            {
              valid: false,
              status: 'trial_expired',
              error: 'trial_expired',
              plan: trialRec.plan || 'trial_7d',
              trialStartedAt: trialRec.trialStartedAt,
              trialExpiresAt: expMs,
              expiresAt: effectiveExpiresIso,
              ...(bonusDays > 0 ? { bonusProDaysEarned: bonusDays } : {}),
              message: 'Your 7-day Pro trial has expired.'
            },
            {},
            req
          );
        }
        if (!Array.isArray(trialRec.devices)) trialRec.devices = [];
        if (deviceId) {
          const alreadyRegistered = trialRec.devices.some((d) => (typeof d === 'string' ? d : d?.id) === deviceId);
          if (!alreadyRegistered) {
            if (trialRec.devices.length >= MAX_DEVICES_PER_LICENSE) {
              return sendJson(
                res,
                403,
                {
                  valid: false,
                  error: 'device_limit_reached',
                  message: `Device limit reached (${MAX_DEVICES_PER_LICENSE} devices max).`,
                  devices_used: trialRec.devices.length,
                  devices_max: MAX_DEVICES_PER_LICENSE
                },
                {},
                req
              );
            }
            trialRec.devices.push(deviceId);
            saveTrialsStore(trialsStoreForVerify);
          }
        }
        return sendJson(
          res,
          200,
          applyReferralBonusToVerifyPayload(trialRec.trialKey, {
            valid: true,
            project_id: 'deepblock',
            licenseKey: trialRec.trialKey,
            plan: trialRec.plan || 'trial_7d',
            status: 'trialing',
            ramTamerAddon: true,
            entitlements: buildDeepblockEntitlements(true, false),
            trialStartedAt: trialRec.trialStartedAt,
            trialExpiresAt: expMs,
            expiresAt: trialRec.expiresAt,
            devices_used: trialRec.devices.length,
            devices_max: MAX_DEVICES_PER_LICENSE,
            maxDevices: MAX_DEVICES_PER_LICENSE
          }),
          {},
          req
        );
      }
    }

    // 2. Central SWEEPR CRM authoritative verification (full high-entropy SWEEPR-DB-... key only)
    const crmVerify = await crm.verifyKey(key, deviceId, clientIp);
    if (crmVerify.status === 403 && crmVerify.data?.error === 'device_limit_reached') {
      return sendJson(res, 403, {
        valid: false,
        error: 'device_limit_reached',
        message: crmVerify.data.message || 'Device limit reached for this license key.'
      });
    }
    const crmSaysPastDue = String(crmVerify.data?.status || '').toLowerCase() === 'past_due';
    if ((crmVerify.ok || (crmVerify.status === 403 && crmSaysPastDue)) && crmVerify.data && typeof crmVerify.data.valid === 'boolean') {
      const crmStatus = String(crmVerify.data.status || 'active').toLowerCase();
      // Audit P1-1: a failed renewal (past_due) keeps Pro for 7 days while Stripe retries the card.
      const pastDueGrace =
        crmStatus === 'past_due'
          ? await getPastDueGrace(key, licenses.get(key) || findLocalAccountByLicenseKey(key), {
              crmGraceUntil: crmVerify.data.grace_until ?? crmVerify.data.graceUntil
            })
          : null;
      const inPaymentGrace = Boolean(pastDueGrace && pastDueGrace.inGrace);
      if ((crmVerify.data.valid && (crmStatus === 'active' || crmStatus === 'trialing')) || inPaymentGrace) {
        const addonsList = Array.isArray(crmVerify.data.addons) ? crmVerify.data.addons : [];
        const rawLocalRec = licenses.get(key) || licenses.get(key.toUpperCase()) || null;
        const localRec = rawLocalRec && !evictExpiredTrialAccountIfNeeded(rawLocalRec) ? rawLocalRec : null;
        if (!inPaymentGrace) clearPaymentIssue(localRec);
        if (localRec) {
          const seatCheck = registerLocalDeviceForAccount(localRec, deviceId, { deviceName, platform });
          if (!seatCheck.ok) {
            return sendJson(res, 403, {
              valid: false,
              error: 'device_limit_reached',
              message: `Device limit reached (${seatCheck.max} devices max).`,
              devices_used: seatCheck.used,
              devices_max: seatCheck.max,
              devices: seatCheck.devices
            });
          }
        }
        const resolvedKey = crmVerify.data.licenseKey || crmVerify.data.license_key || localRec?.licenseKey || key;
        const resolvedPlan = crmVerify.data.plan || localRec?.plan || 'annual';
        return sendJson(
          res,
          200,
          applyReferralBonusToVerifyPayload(resolvedKey, {
            valid: true,
            project_id: 'deepblock',
            account_id: crmVerify.data.account_id || localRec?.id,
            licenseKey: resolvedKey,
            plan: resolvedPlan,
            ramTamerAddon: true,
            addons: addonsList.includes('ram_tamer') ? addonsList : [...addonsList, 'ram_tamer'],
            entitlements: buildDeepblockEntitlements(true, resolvedPlan === 'suite_annual'),
            status: crmStatus,
            ...(inPaymentGrace ? { paymentIssue: true, graceUntil: pastDueGrace.graceUntil } : {}),
            cancelAtPeriodEnd: Boolean(crmVerify.data.cancelAtPeriodEnd || crmVerify.data.cancel_at_period_end),
            expiresAt: crmVerify.data.expiresAt || localRec?.expiresAt,
            token: crmVerify.data.token,
            devices_used: localRec ? localRec.devices.size : 1,
            devices_max: MAX_DEVICES_PER_LICENSE,
            devices: localRec ? listAccountDevices(localRec) : []
          }, crmVerify.data.expiresAt ? 0 : (localRec?.referralBonusDaysApplied || 0))
        );
      }
      if (crmStatus === 'canceled' || crmStatus === 'expired' || crmStatus === 'unpaid' || crmStatus === 'past_due') {
        return sendJson(res, 403, {
          valid: false,
          status: crmStatus,
          error: 'subscription_inactive',
          ...(crmStatus === 'past_due' && pastDueGrace ? { paymentIssue: true, graceUntil: pastDueGrace.graceUntil } : {})
        });
      }
    }

    record = licenses.get(key) || licenses.get(key.toUpperCase());
    if (record && evictExpiredTrialAccountIfNeeded(record)) {
      expiredHydratedTrial = record;
      record = null;
    }
    // Audit P1-1: a paid account whose renewal failed is dropped from the active licence map; find it
    // so the 7-day grace still applies.
    if (!record && !referralTrialRec && !trialRec && isHighEntropyKey) {
      const pastDueAcc = findLocalAccountByLicenseKey(key);
      if (pastDueAcc && pastDueAcc.status === 'past_due') record = pastDueAcc;
    }

    const negExpiresAt = negativeLicenseCache.get(key.toUpperCase());
    if (!record && !referralTrialRec && !trialRec && negExpiresAt && Date.now() < negExpiresAt) {
      return sendJson(res, 404, { valid: false, error: 'license_not_found' });
    }

    // 3. Stateless live Stripe fallback if server restarted and CRM was unreachable during checkout (60s rate-guarded cache)
    if (!record && !referralTrialRec && !trialRec && STRIPE_SECRET_KEY && isHighEntropyKey) {
      try {
        const activeSubs = await getCachedActiveStripeSubs();
        const matchedSub = activeSubs.find(
          (s) => s.metadata?.license_key && s.metadata.license_key.toUpperCase() === key.toUpperCase()
        );
        if (matchedSub) {
          record = upsertLocalAccount({
            email: matchedSub.metadata?.email || `${matchedSub.id}@stripe.sweeprdeepblock.com`,
            stripeCustomerId: typeof matchedSub.customer === 'string' ? matchedSub.customer : matchedSub.customer?.id,
            subscriptionId: matchedSub.id,
            plan: matchedSub.metadata?.plan || 'annual',
            ramTamerAddon: true,
            status: 'active',
            licenseKey: matchedSub.metadata?.license_key
          });
          await syncSubscriptionWithSweeprCrm(record, {
            currency: matchedSub.currency || 'gbp',
            notes: `Auto-synced from live Stripe during key verification (${record.licenseKey})`
          });
        } else {
          if (negativeLicenseCache.size >= 2000) {
            const firstKey = negativeLicenseCache.keys().next().value;
            if (firstKey) negativeLicenseCache.delete(firstKey);
          }
          negativeLicenseCache.set(key.toUpperCase(), Date.now() + 60000);
        }
      } catch {}
    }

    if (record) {
      // Ensure local record is synced to central CRM if CRM wasn't aware of it yet
      if (crmVerify.ok && crmVerify.data?.error === 'key_not_found' && (record.status === 'active' || record.status === 'trialing')) {
        await syncSubscriptionWithSweeprCrm(record);
      }

      // If tied to a Stripe subscription, verify live that the subscription is still active/paid
      let pastDueLiveSub = null;
      if (record.stripe_subscription_id && STRIPE_SECRET_KEY) {
        try {
          const liveSub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(record.stripe_subscription_id)}`);
          if (liveSub.status === 'past_due') {
            record.status = 'past_due';
            pastDueLiveSub = liveSub;
          } else if (liveSub.status !== 'active' && liveSub.status !== 'trialing') {
            record.status = liveSub.status || 'canceled';
            return sendJson(res, 403, {
              valid: false,
              status: record.status,
              error: 'subscription_inactive'
            });
          } else {
            record.status = 'active';
            clearPaymentIssue(record);
          }
        } catch {}
      }

      if (record.isTrial7d && evictExpiredTrialAccountIfNeeded(record)) {
        return sendJson(
          res,
          403,
          {
            valid: false,
            status: 'trial_expired',
            error: 'trial_expired',
            plan: record.plan || 'trial_7d',
            ...(record.trialStartedAt ? { trialStartedAt: record.trialStartedAt } : {}),
            ...(record.trialExpiresAt ? { trialExpiresAt: record.trialExpiresAt } : {}),
            ...(record.expiresAt ? { expiresAt: record.expiresAt } : {}),
            message: 'Your 7-day Pro trial has expired.'
          },
          {},
          req
        );
      }

      if (record.isReferralTrial && evictExpiredTrialAccountIfNeeded(record)) {
        return sendJson(res, 403, {
          valid: false,
          status: 'trial_expired',
          error: 'trial_expired',
          plan: record.plan || 'referral_trial_14d',
          ...(record.trialStartedAt ? { trialStartedAt: record.trialStartedAt } : {}),
          ...(record.trialExpiresAt ? { trialExpiresAt: record.trialExpiresAt } : {}),
          ...(record.expiresAt ? { expiresAt: record.expiresAt } : {}),
          message: 'Your 14-day referral Pro trial has expired.'
        });
      }

      const localPastDueGrace =
        record.status === 'past_due' ? await getPastDueGrace(key, record, { liveSub: pastDueLiveSub }) : null;
      const localInPaymentGrace = Boolean(localPastDueGrace && localPastDueGrace.inGrace);
      if (record.status === 'active' || record.status === 'trialing' || localInPaymentGrace) {
        const seatCheck = registerLocalDeviceForAccount(record, deviceId, { deviceName, platform });
        if (!seatCheck.ok) {
          return sendJson(res, 403, {
            valid: false,
            error: 'device_limit_reached',
            message: `Device limit reached (${seatCheck.max} devices max).`,
            devices_used: seatCheck.used,
            devices_max: seatCheck.max,
            devices: seatCheck.devices
          });
        }
        return sendJson(
          res,
          200,
          applyReferralBonusToVerifyPayload(record.licenseKey, {
            valid: true,
            project_id: 'deepblock',
            account_id: record.id,
            licenseKey: record.licenseKey,
            plan: record.plan,
            ramTamerAddon: true,
            entitlements: buildDeepblockEntitlements(true, record.plan === 'suite_annual'),
            status: record.status,
            ...(localInPaymentGrace ? { paymentIssue: true, graceUntil: localPastDueGrace.graceUntil } : {}),
            ...(record.expiresAt ? { expiresAt: record.expiresAt } : {}),
            devices_used: record.devices.size,
            devices_max: MAX_DEVICES_PER_LICENSE,
            devices: listAccountDevices(record)
          }, record.referralBonusDaysApplied || 0)
        );
      }
      return sendJson(res, 403, {
        valid: false,
        status: record.status,
        error: 'subscription_inactive',
        ...(localPastDueGrace ? { paymentIssue: true, graceUntil: localPastDueGrace.graceUntil } : {})
      });
    }

    if (expiredHydratedTrial) {
      return sendJson(
        res,
        403,
        {
          valid: false,
          status: 'trial_expired',
          error: 'trial_expired',
          plan: expiredHydratedTrial.plan || 'trial_7d',
          ...(expiredHydratedTrial.trialStartedAt ? { trialStartedAt: expiredHydratedTrial.trialStartedAt } : {}),
          ...(expiredHydratedTrial.trialExpiresAt ? { trialExpiresAt: expiredHydratedTrial.trialExpiresAt } : {}),
          ...(expiredHydratedTrial.expiresAt ? { expiresAt: expiredHydratedTrial.expiresAt } : {}),
          message: 'Your 7-day Pro trial has expired.'
        },
        {},
        req
      );
    }

    return sendJson(res, 404, { valid: false, error: 'license_not_found' });
  }

  // API 3a: Cryptographically Verified Chrome Profile Auto-Activation (Paid Customers Only, Read-Only Lookup)
  if (
    req.method === 'POST' &&
    (pathname === '/api/license/chrome-auto-activate' || pathname === '/v1/license/chrome-auto-activate')
  ) {
    if (!checkRateLimit(req, 'license_chrome_auto', 20, 60000)) {
      return sendJson(
        res,
        429,
        { ok: false, valid: false, error: 'rate_limit_exceeded', message: 'Too many activation attempts. Try again later.' },
        {},
        req
      );
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) {
      return sendJson(res, 413, { ok: false, valid: false, error: 'payload_too_large' }, {}, req);
    }
    const googleAccessToken = String(body?.google_access_token || '').trim();
    if (!googleAccessToken) {
      return sendJson(
        res,
        400,
        { ok: false, valid: false, error: 'missing_google_token', message: 'Verified Google OAuth token required.' },
        {},
        req
      );
    }
    const clientIp = getClientIp(req);
    const crmRes = await crm.chromeAutoActivate({
      googleAccessToken,
      deviceId: String(body?.device_id || '').trim().slice(0, 128),
      deviceName: String(body?.device_name || 'SWEEPR Deepblock Chrome Extension').trim().slice(0, 128),
      os: String(body?.os || 'chrome_extension').trim().slice(0, 32),
      appVersion: String(body?.app_version || '').trim().slice(0, 32),
      clientIp
    });

    if (crmRes.ok && crmRes.data && crmRes.data.valid === true) {
      const d = crmRes.data;
      const addonsList = Array.isArray(d.addons) ? d.addons : [];
      const resolvedPlan = d.plan || 'annual';
      return sendJson(
        res,
        200,
        {
          ok: true,
          valid: true,
          auto_activated: true,
          project_id: 'deepblock',
          account_id: d.account_id,
          email_masked: d.email_masked || d.email || '',
          licenseKey: d.licenseKey || d.license_key,
          license_key: d.license_key || d.licenseKey,
          token: d.token || d.license_token,
          license_token: d.license_token || d.token,
          plan: resolvedPlan,
          status: d.status || 'active',
          ramTamerAddon: true,
          addons: addonsList.includes('ram_tamer') ? addonsList : [...addonsList, 'ram_tamer'],
          entitlements: buildDeepblockEntitlements(true, resolvedPlan === 'suite_annual'),
          cancelAtPeriodEnd: Boolean(d.cancelAtPeriodEnd || d.cancel_at_period_end),
          expiresAt: d.expiresAt,
          current_period_end: d.current_period_end,
          devices_used: d.devices_used,
          devices_max: d.devices_max
        },
        {},
        req
      );
    }

    const status = crmRes.status || 502;
    return sendJson(
      res,
      status,
      crmRes.data && typeof crmRes.data === 'object'
        ? crmRes.data
        : { ok: false, valid: false, error: 'crm_unavailable', message: 'Licensing server temporarily unavailable.' },
      {},
      req
    );
  }

  // API 3b-0: Customer Portal Login & 6-Digit OTP Send (Checks that email is already signed up before sending 6-digit OTP)
  if (
    req.method === 'POST' &&
    (pathname === '/api/portal-login' || pathname === '/api/auth/send-otp' || pathname === '/v1/account/send-otp')
  ) {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, otpSent: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'portal_login', 10, 60000)) {
      return sendJson(res, 429, {
        ok: false,
        otpSent: false,
        error: 'Too many login attempts. Please wait a minute and try again.'
      });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, otpSent: false, error: 'payload_too_large' });
    const email = String(body?.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return sendJson(res, 400, {
        ok: false,
        otpSent: false,
        error: 'Please enter a valid email address.'
      });
    }
    if (!checkRateLimit(req, `portal_login_email:${email}`, 5, 900000)) {
      return sendJson(res, 429, {
        ok: false,
        otpSent: false,
        error: 'Too many codes requested for this email. Please wait 15 minutes.'
      });
    }

    // 1. Check if the email is already signed up locally (active/trialing subscription, NOT an unpaid checkout lead/pending draft)
    let localAcc = accountsByEmail.get(email) || null;
    let isSignedUp = Boolean(localAcc && (localAcc.status === 'active' || localAcc.status === 'trialing'));

    // 2. If not active in local cache, check live Stripe subscriptions for this email before requesting OTP
    if (!isSignedUp && STRIPE_SECRET_KEY) {
      try {
        const activeSubs = await getCachedActiveStripeSubs();
        let matchedSub = activeSubs.find((s) => (s.metadata?.email || '').trim().toLowerCase() === email);
        if (!matchedSub) {
          const custList = await stripeRequest('GET', 'customers', { email, limit: 5 });
          const activeCusts = (custList.data || []).filter((c) => !c.deleted);
          const subLists = await Promise.all(
            activeCusts.map((cust) =>
              stripeRequest('GET', 'subscriptions', { customer: cust.id, status: 'all', limit: 5 }).catch(() => ({ data: [] }))
            )
          );
          for (const subs of subLists) {
            const activeSub = (subs.data || []).find(
              (s) => s.status === 'active' || s.status === 'trialing' || s.status === 'past_due'
            );
            if (activeSub) {
              matchedSub = activeSub;
              break;
            }
          }
        }
        if (matchedSub) {
          localAcc = upsertLocalAccount({
            email,
            stripeCustomerId: typeof matchedSub.customer === 'string' ? matchedSub.customer : matchedSub.customer?.id,
            subscriptionId: matchedSub.id,
            plan: matchedSub.metadata?.plan || 'annual',
            ramTamerAddon: matchedSub.metadata?.ram_tamer === 'true',
            status: 'active',
            ...(matchedSub.metadata?.license_key ? { licenseKey: matchedSub.metadata.license_key } : {})
          });
          isSignedUp = true;
        }
      } catch {}
    }

    // 3. Request OTP from central sweepr_crm (which also verifies the email is already signed up before sending a 6-digit single-use OTP)
    const clientIp = getClientIp(req);
    let crmOtpSent = false;
    let crmReachable = false;
    try {
      const crmRes = await crm.sendOtp(email, clientIp);
      if (crmRes && crmRes.status && crmRes.status < 500) {
        crmReachable = true;
        if (crmRes.ok && (crmRes.data?.otpSent || crmRes.data?.ok)) {
          crmOtpSent = true;
        } else if (crmRes.status === 404 && isSignedUp && localAcc) {
          // Sync local active subscription to CRM and retry OTP send
          await syncSubscriptionWithSweeprCrm(localAcc);
          const retryRes = await crm.sendOtp(email, clientIp);
          if (retryRes && retryRes.ok && (retryRes.data?.otpSent || retryRes.data?.ok)) {
            crmOtpSent = true;
          }
        }
      }
    } catch {}

    // TR-83: the same status and text whether or not this email has an account, so the form cannot
    // be used to find out who is a customer. otpSent here means "request accepted", not "mail sent".
    // Only a CRM outage differs, and that says nothing about the email.
    if (!crmOtpSent && !crmReachable) {
      return sendJson(res, 503, {
        ok: false,
        otpSent: false,
        error: 'I could not send a code just now. Please try again in a few minutes.'
      });
    }

    return sendJson(res, 200, {
      ok: true,
      otpSent: true,
      message: 'If this email has a paid plan, I have sent it a 6-digit code. Check your inbox and spam folder.'
    });
  }

  // API 3b-1: Customer Portal 6-Digit Login Code / OTP Verification
  if (
    req.method === 'POST' &&
    (pathname === '/api/verify-otp' || pathname === '/api/auth/verify-otp' || pathname === '/v1/account/verify-otp')
  ) {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'verify_otp', 10, 60000)) {
      return sendJson(res, 429, {
        ok: false,
        error: 'Too many verification attempts. Please wait a minute and try again.'
      });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' });
    const email = String(body?.email || '').trim().toLowerCase();
    const code = String(body?.code || body?.otp || body?.key || '').trim();
    if (!isValidEmail(email) || (!/^\d{6}$/.test(code) && !HIGH_ENTROPY_LICENSE_KEY_RE.test(code))) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Invalid or expired 6-digit login code.'
      });
    }
    if (!checkRateLimit(req, `verify_otp_email:${email}`, 8, 900000)) {
      return sendJson(res, 429, {
        ok: false,
        error: 'Too many verification attempts for this email. Please wait 15 minutes.'
      });
    }

    const portalDeviceId = `portal_db_${crypto.createHash('sha256').update(email).digest('hex').slice(0, 12)}`;
    const clientIp = getClientIp(req);
    const isHighEntropyCode = HIGH_ENTROPY_LICENSE_KEY_RE.test(code);
    let localAcc = accountsByEmail.get(email) || null;
    let crmReachable = false;
    let verifiedData = null;

    // 1. Verify against central SWEEPR CRM (supports 15-min single-use 6-digit email OTP or full SWEEPR-DB-... license key)
    try {
      const otpVerify = await crm.verifyOtp({
        email,
        code,
        deviceId: portalDeviceId,
        platform: 'web',
        deviceLabel: 'SWEEPR Deepblock Portal',
        clientIp
      });
      if (otpVerify && otpVerify.status && otpVerify.status < 500) {
        crmReachable = true;
        if (otpVerify.ok && otpVerify.data?.ok) {
          const d = otpVerify.data;
          localAcc = upsertLocalAccount({
            email,
            plan: d.plan || localAcc?.plan || 'annual',
            ramTamerAddon: true,
            status: d.active || d.status === 'active' || d.status === 'trialing' ? 'active' : d.status || 'active',
            ...(d.licenseKey || d.license_key ? { licenseKey: String(d.licenseKey || d.license_key) } : {})
          });
          if (localAcc.licenseKey) licenses.set(localAcc.licenseKey.toUpperCase(), localAcc);
          verifiedData = {
            ok: true,
            account_id: d.account_id || localAcc.id,
            email,
            status: localAcc.status,
            plan: localAcc.plan,
            licenseKey: localAcc.licenseKey,
            ramTamerAddon: true,
            entitlements: buildDeepblockEntitlements(true, localAcc.plan === 'suite_annual'),
            cancelAtPeriodEnd: Boolean(localAcc.cancelAtPeriodEnd)
          };
        }
      }

      if (!verifiedData && isHighEntropyCode) {
        const crmLookup = await crm.portalLookup(email, code, clientIp);
        if (crmLookup && crmLookup.status && crmLookup.status < 500) {
          crmReachable = true;
          if (crmLookup.ok && crmLookup.data?.ok) {
            const d = crmLookup.data;
            localAcc = upsertLocalAccount({
              email,
              plan: d.plan || localAcc?.plan || 'annual',
              ramTamerAddon: true,
              status: d.status || 'active',
              ...(d.licenseKey || d.license_key ? { licenseKey: String(d.licenseKey || d.license_key) } : {})
            });
            localAcc.cancelAtPeriodEnd = Boolean(d.cancelAtPeriodEnd || d.cancel_at_period_end);
            verifiedData = {
              ok: true,
              account_id: d.account_id || localAcc.id,
              email,
              status: localAcc.status,
              plan: localAcc.plan,
              licenseKey: localAcc.licenseKey,
              ramTamerAddon: true,
              entitlements: buildDeepblockEntitlements(true, localAcc.plan === 'suite_annual'),
              cancelAtPeriodEnd: localAcc.cancelAtPeriodEnd,
              expiresAt: d.expiresAt
            };
          }
        }
      }
    } catch {}

    // 2. Fallback to local active account verification ONLY when code is a full high-entropy SWEEPR-DB-... license key
    if (
      !verifiedData &&
      localAcc &&
      (localAcc.status === 'active' || localAcc.status === 'trialing') &&
      isHighEntropyCode &&
      verifyLocalAccountKeyOrCode(localAcc, code)
    ) {
      verifiedData = {
        ok: true,
        account_id: localAcc.id,
        email: localAcc.email,
        status: localAcc.status,
        plan: localAcc.plan,
        licenseKey: localAcc.licenseKey,
        ramTamerAddon: true,
        entitlements: buildDeepblockEntitlements(true, localAcc.plan === 'suite_annual'),
        cancelAtPeriodEnd: Boolean(localAcc.cancelAtPeriodEnd)
      };
    }

    if (!verifiedData) {
      return sendJson(res, 401, {
        ok: false,
        error: 'Invalid or expired 6-digit login code.'
      });
    }

    // Audit P0-23: mark sessions proven by the 6-digit emailed code (amr: 'otp'). Sessions from a
    // licence key (here or on other routes) carry no amr and cannot open the billing portal.
    const sessionToken = signSessionCookie(
      verifiedData.account_id,
      email,
      /^\d{6}$/.test(code) ? { amr: 'otp' } : {}
    );
    // Audit P1-3: plan, next charge date and amount, and refund eligibility, read from Stripe. Only for
    // the emailed-code sign-in, the same proof the card, refund, resume and switch actions need.
    const billing = /^\d{6}$/.test(code) && localAcc ? await buildPortalBillingSummary(localAcc) : null;
    const isHttps = PUBLIC_URL.startsWith('https://') || req.headers['x-forwarded-proto'] === 'https';
    return sendJson(
      res,
      200,
      {
        ...verifiedData,
        ...(billing ? { cancelAtPeriodEnd: billing.cancelAtPeriodEnd } : {}),
        billing,
        devices_used: localAcc && localAcc.devices instanceof Set ? localAcc.devices.size : 0,
        devices_max: MAX_DEVICES_PER_LICENSE,
        devices: localAcc ? listAccountDevices(localAcc) : [],
        redirect: '/login?verified=1'
      },
      {
        'Set-Cookie': `sweepr_session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}; Max-Age=${86400 * 30}`
      }
    );
  }

  // API 3b-1b: Customer Portal Logout & Session Revocation
  if (req.method === 'POST' && (pathname === '/api/logout' || pathname === '/api/auth/logout')) {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    revokeSessionCookie(req);
    const isHttps = PUBLIC_URL.startsWith('https://') || req.headers['x-forwarded-proto'] === 'https';
    return sendJson(
      res,
      200,
      { ok: true },
      {
        'Set-Cookie': `sweepr_session=; Path=/; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}; Max-Age=0`
      }
    );
  }

  // API 3b: Customer Portal Subscription Lookup & 1-Click Auto-Renewal Cancellation (Delegated to Central SWEEPR CRM)
  if (req.method === 'POST' && pathname === '/api/portal/lookup') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'portal_lookup', 20, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' });
    const rawLookup = String(body?.lookup || body?.email || '').trim();
    const keyOrCode = String(body?.key || body?.code || body?.otp || '').trim();
    const effectiveLookup = rawLookup || keyOrCode;
    if (!effectiveLookup || effectiveLookup.length > 254) {
      return sendJson(res, 400, { ok: false, error: 'lookup_required' });
    }
    if (!checkRateLimit(req, `portal_target:${effectiveLookup.toLowerCase()}`, 8, 900000)) {
      return sendJson(res, 429, { ok: false, error: 'Too many attempts for this account. Please wait 15 minutes.' });
    }
    const isEmail = effectiveLookup.includes('@');
    if (isEmail && (!keyOrCode || keyOrCode.includes('@') || !HIGH_ENTROPY_LICENSE_KEY_RE.test(keyOrCode))) {
      return sendJson(res, 401, {
        ok: false,
        error: 'invalid_key_format',
        message: 'Please enter your full SWEEPR-DB-XXXX-XXXX-XXXX License Key (or sign in with a 15-minute Email OTP on /login).'
      });
    }
    const lookupKey = (isEmail ? keyOrCode : effectiveLookup).toUpperCase();
    if (!HIGH_ENTROPY_LICENSE_KEY_RE.test(lookupKey)) {
      return sendJson(res, 401, {
        ok: false,
        error: 'invalid_key_format',
        message: 'Please enter your full SWEEPR-DB-XXXX-XXXX-XXXX License Key.'
      });
    }

    const clientIp = getClientIp(req);
    // 1. Check Central SWEEPR CRM first
    const crmLookup = await crm.portalLookup(effectiveLookup, lookupKey, clientIp);
    if (crmLookup.ok && crmLookup.data && crmLookup.data.ok) {
      const d = crmLookup.data;
      const rawLocalRec = isEmail
        ? accountsByEmail.get(effectiveLookup.toLowerCase())
        : licenses.get(lookupKey) || licenses.get(lookupKey.toUpperCase());
      const localRec = rawLocalRec && !evictExpiredTrialAccountIfNeeded(rawLocalRec) ? rawLocalRec : null;
      const planName = d.plan || localRec?.plan || 'annual';
      return sendJson(
        res,
        200,
        applyReferralBonusToVerifyPayload(d.licenseKey || d.license_key || localRec?.licenseKey || '', {
          ok: true,
          project_id: 'deepblock',
          account_id: d.account_id || localRec?.id,
          status: d.status,
          plan: planName,
          licenseKey: d.licenseKey || d.license_key,
          ramTamerAddon: true,
          entitlements: buildDeepblockEntitlements(true, planName === 'suite_annual'),
          cancelAtPeriodEnd: Boolean(d.cancelAtPeriodEnd || d.cancel_at_period_end),
          expiresAt: d.expiresAt,
          devices_used: localRec && localRec.devices instanceof Set ? localRec.devices.size : 0,
          devices_max: MAX_DEVICES_PER_LICENSE,
          devices: localRec ? listAccountDevices(localRec) : []
        })
      );
    }

    let record = isEmail
      ? accountsByEmail.get(effectiveLookup.toLowerCase())
      : resolveLocalAccountForKey(lookupKey);
    if (record && evictExpiredTrialAccountIfNeeded(record)) {
      record = null;
    }

    if (isEmail && record && !verifyLocalAccountKeyOrCode(record, lookupKey)) {
      record = null;
    }

    if ((!record || record.status !== 'active') && STRIPE_SECRET_KEY) {
      try {
        const activeSubs = await getCachedActiveStripeSubs();
        const matchedSub = activeSubs.find((s) => {
          const metaKey = (s.metadata?.license_key || '').toUpperCase();
          const keyMatches = Boolean(metaKey && metaKey === lookupKey);
          if (isEmail) {
            return (s.metadata?.email || '').toLowerCase() === effectiveLookup.toLowerCase() && keyMatches;
          }
          return keyMatches;
        });
        if (matchedSub) {
          record = upsertLocalAccount({
            email: matchedSub.metadata?.email || (isEmail ? effectiveLookup.toLowerCase() : 'customer@sweeprdeepblock.com'),
            stripeCustomerId: typeof matchedSub.customer === 'string' ? matchedSub.customer : matchedSub.customer?.id,
            subscriptionId: matchedSub.id,
            plan: matchedSub.metadata?.plan || 'annual',
            ramTamerAddon: true,
            status: 'active',
            ...(matchedSub.metadata?.license_key ? { licenseKey: matchedSub.metadata.license_key } : {})
          });
          await syncSubscriptionWithSweeprCrm(record);
        }
      } catch {}
    }

    if (!record || (record.status !== 'active' && record.status !== 'trialing')) {
      return sendJson(res, 404, {
        ok: false,
        error: 'No active paid Pro subscription found for that license key.'
      });
    }

    const sessionToken = signSessionCookie(record.id, record.email || '');
    const isHttps = PUBLIC_URL.startsWith('https://') || req.headers['x-forwarded-proto'] === 'https';
    return sendJson(
      res,
      200,
      applyReferralBonusToVerifyPayload(record.licenseKey, {
        ok: true,
        account_id: record.id,
        email: isEmail ? record.email : maskEmail(record.email),
        status: record.status,
        plan: record.plan,
        licenseKey: record.licenseKey,
        ramTamerAddon: true,
        entitlements: buildDeepblockEntitlements(true, record.plan === 'suite_annual'),
        cancelAtPeriodEnd: Boolean(record.cancelAtPeriodEnd),
        ...(record.expiresAt ? { expiresAt: record.expiresAt } : {}),
        devices_used: record.devices instanceof Set ? record.devices.size : 0,
        devices_max: MAX_DEVICES_PER_LICENSE,
        devices: listAccountDevices(record)
      }, record.referralBonusDaysApplied || 0),
      {
        'Set-Cookie': `sweepr_session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}; Max-Age=${86400 * 30}`
      }
    );
  }

  if (req.method === 'POST' && pathname === '/api/portal/cancel') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' });
    }
    if (!checkRateLimit(req, 'portal_cancel', 10, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' });
    const rawLookup = String(body?.lookup || body?.email || '').trim();
    const keyOrCode = String(body?.key || body?.code || body?.otp || '').trim();
    const effectiveLookup = rawLookup || keyOrCode;
    if (!effectiveLookup) return sendJson(res, 400, { ok: false, error: 'lookup_required' });
    if (!checkRateLimit(req, `portal_target:${effectiveLookup.toLowerCase()}`, 8, 900000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
    }

    const isEmail = effectiveLookup.includes('@');
    if (isEmail && (!keyOrCode || keyOrCode.includes('@') || !HIGH_ENTROPY_LICENSE_KEY_RE.test(keyOrCode))) {
      return sendJson(res, 401, {
        ok: false,
        error: 'invalid_key_format',
        message: 'A valid full SWEEPR-DB-XXXX-XXXX-XXXX License Key is required to cancel a subscription.'
      });
    }

    const lookupKey = (isEmail ? keyOrCode : effectiveLookup).toUpperCase();
    if (!HIGH_ENTROPY_LICENSE_KEY_RE.test(lookupKey)) {
      return sendJson(res, 401, {
        ok: false,
        error: 'invalid_key_format',
        message: 'Please enter your full SWEEPR-DB-XXXX-XXXX-XXXX License Key.'
      });
    }
    let record = isEmail
      ? accountsByEmail.get(effectiveLookup.toLowerCase())
      : resolveLocalAccountForKey(lookupKey);
    if (record && evictExpiredTrialAccountIfNeeded(record)) {
      record = null;
    }

    if (isEmail && record && !verifyLocalAccountKeyOrCode(record, lookupKey)) {
      return sendJson(res, 401, { ok: false, error: 'invalid_credentials' });
    }

    // Only report a cancel as done once Stripe (or the CRM) confirms it. A swallowed
    // Stripe error used to return ok:true while the card kept renewing (audit P0-3).
    const cancelFailedMessage =
      'Cancel did not go through. Email support@sweeprdeepblock.com and I will cancel it for you by hand.';
    let stripeConfirmed = false;
    let currentPeriodEnd = null;
    if (record && record.stripe_subscription_id && STRIPE_SECRET_KEY) {
      let updatedSub = null;
      try {
        updatedSub = await stripeRequest('POST', `subscriptions/${encodeURIComponent(record.stripe_subscription_id)}`, {
          cancel_at_period_end: 'true'
        });
      } catch (err) {
        console.error('[portal/cancel] Stripe cancel failed:', err?.status || '', err?.code || err?.message || 'unknown');
      }
      if (!updatedSub || updatedSub.cancel_at_period_end !== true) {
        return sendJson(res, 502, { ok: false, error: 'stripe_cancel_failed', message: cancelFailedMessage });
      }
      stripeConfirmed = true;
      record.cancelAtPeriodEnd = true;
      const periodEndSec = Number(updatedSub.current_period_end || updatedSub.items?.data?.[0]?.current_period_end || 0);
      if (Number.isFinite(periodEndSec) && periodEndSec > 0) currentPeriodEnd = periodEndSec;
    }

    const cancelReason = typeof body?.reason === 'string' ? body.reason.trim().slice(0, 500) : '';
    const crmCancel = await crm.portalCancel(effectiveLookup, false, lookupKey, getClientIp(req), cancelReason);
    if (crmCancel.ok && crmCancel.data && crmCancel.data.ok) {
      if (record) record.cancelAtPeriodEnd = true;
      return sendJson(res, 200, {
        ok: true,
        cancelAtPeriodEnd: true,
        status: crmCancel.data.status || record?.status || 'active',
        ...(currentPeriodEnd ? { currentPeriodEnd } : {})
      });
    }

    if (stripeConfirmed) {
      // Stripe is the billing source of truth; the subscription.updated webhook syncs the CRM.
      return sendJson(res, 200, {
        ok: true,
        cancelAtPeriodEnd: true,
        status: record.status,
        ...(currentPeriodEnd ? { currentPeriodEnd } : {})
      });
    }

    if (!record || (record.status !== 'active' && record.status !== 'trialing')) {
      return sendJson(res, 404, { ok: false, error: 'subscription_not_found' });
    }

    if (record.status === 'trialing') {
      // No-card trial with no Stripe subscription: nothing is billed, so nothing can renew.
      record.cancelAtPeriodEnd = true;
      return sendJson(res, 200, { ok: true, cancelAtPeriodEnd: true, status: record.status });
    }

    // An active paid record with no Stripe subscription, and the CRM did not confirm: nothing was cancelled.
    return sendJson(res, 502, { ok: false, error: 'cancel_not_confirmed', message: cancelFailedMessage });
  }

  // Audit P0-23: open a Stripe Billing Portal session so a verified customer can update their card.
  // Needs a saved Customer Portal configuration in the Stripe Dashboard; any Stripe error fails safe
  // with a support message instead of a broken link.
  if (req.method === 'POST' && pathname === '/api/portal/billing-session') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'portal_billing_session', 10, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_body' }, {}, req);
    }
    const billingFailedMessage =
      'I could not open the card page. Email support@sweeprdeepblock.com and I will help you change your card.';
    const noCardMessage =
      'I could not find a card on this plan. If you pay for Sweepr DeepBlock, email support@sweeprdeepblock.com and I will help.';
    const emailCodeMessage = 'To change your card, sign in with the code I email you.';
    const wantsSwitch = body.flow === 'switch_plan';
    // D1 / owner decision 6: 'billing_home' opens the portal home page (invoice history, billing details), which the card deep link hides.
    const wantsHome = body.flow === 'billing_home';
    const homeFailedMessage = 'I could not open your billing page. Email support@sweeprdeepblock.com and I will send you your invoices.';
    const switchFailedMessage =
      'I could not open the plan page. Email support@sweeprdeepblock.com and I will switch your plan for you.';
    const codeRequiredMessage = wantsSwitch
      ? 'To switch plan, sign in with the code I email you.'
      : wantsHome
        ? 'To see your invoices, sign in with the code I email you.'
        : emailCodeMessage;
    // Only a session proven by the emailed 6-digit code may open the card page. A licence key alone
    // (shared across devices and family) is never enough, so body lookup/key fields are ignored here,
    // and the lookup/key resolver used by other routes is deliberately not used (audit P1-3 shares
    // this OTP-only resolver with the refund and resume routes).
    const acc = await resolveOtpSessionAccount(req);
    if (!acc) {
      return sendJson(res, 401, { ok: false, error: 'email_code_required', message: codeRequiredMessage }, {}, req);
    }
    // past_due and unpaid are the customers whose renewal already failed: they need this most.
    const BILLABLE_STATUSES = new Set(['active', 'trialing', 'past_due', 'unpaid']);
    if (!BILLABLE_STATUSES.has(String(acc.status || ''))) {
      return sendJson(res, 404, { ok: false, error: 'no_billing_account', message: noCardMessage }, {}, req);
    }
    if (!STRIPE_SECRET_KEY) {
      return sendJson(res, 503, { ok: false, error: 'billing_unavailable', message: wantsHome ? homeFailedMessage : billingFailedMessage }, {}, req);
    }
    const CUSTOMER_ID_RE = /^cus_[A-Za-z0-9]+$/;
    const customerOf = (obj) => {
      const id = typeof obj?.customer === 'string' ? obj.customer : String(obj?.customer?.id || '');
      return CUSTOMER_ID_RE.test(id) ? id : '';
    };
    // Audit P1-3: 'Switch plan' opens Stripe's own plan-change page, so Stripe changes the price and
    // prorates. /api/portal/switch-plan is not used here: it changes the plan locally without billing.
    // The subscription is found with the same anchors as the card flow (never a bare email search).
    if (wantsSwitch) {
      let switchSub = null;
      try {
        switchSub = await findPortalStripeSubscription(acc);
      } catch (err) {
        console.error('[portal/billing-session] Stripe plan lookup failed:', err?.status || '', err?.code || err?.message || 'unknown');
      }
      const switchCustomer = switchSub ? customerOf(switchSub) : '';
      if (
        !switchSub ||
        !switchCustomer ||
        String(switchSub.status || '') !== 'active' ||
        switchSub.cancel_at_period_end ||
        portalPlanFromStripeSub(switchSub, acc.plan) === 'suite_annual'
      ) {
        return sendJson(res, 404, { ok: false, error: 'switch_unavailable', message: switchFailedMessage }, {}, req);
      }
      let switchSession = null;
      try {
        switchSession = await stripeRequest('POST', 'billing_portal/sessions', {
          customer: switchCustomer,
          return_url: `${resolveTrustedOrigin(req)}/login`,
          flow_data: {
            type: 'subscription_update',
            subscription_update: { subscription: switchSub.id },
            after_completion: { type: 'redirect', redirect: { return_url: `${resolveTrustedOrigin(req)}/login?switched=1` } }
          }
        });
      } catch (err) {
        console.error('[portal/billing-session] Stripe plan switch session failed:', err?.status || '', err?.code || err?.message || 'unknown');
      }
      const switchUrl = String(switchSession?.url || '');
      if (!/^https:\/\/[^\s]+$/.test(switchUrl)) {
        return sendJson(res, 502, { ok: false, error: 'switch_session_failed', message: switchFailedMessage }, {}, req);
      }
      return sendJson(res, 200, { ok: true, url: switchUrl }, {}, req);
    }
    let customerId = CUSTOMER_ID_RE.test(String(acc.stripe_customer_id || '')) ? String(acc.stripe_customer_id) : '';
    try {
      if (!customerId && acc.stripe_subscription_id) {
        const sub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(acc.stripe_subscription_id)}`);
        customerId = customerOf(sub);
      }
      // No stored ids (for example an account rebuilt from the CRM): anchor on the licence this
      // account owns, never on a bare email search (one email can map to several Stripe customers).
      const accKey = String(acc.licenseKey || '').trim().toUpperCase();
      if (!customerId && HIGH_ENTROPY_LICENSE_KEY_RE.test(accKey)) {
        const accEmail = String(acc.email || '').trim().toLowerCase();
        const found = await stripeRequest('GET', 'subscriptions/search', {
          query: `metadata['license_key']:'${accKey}'`,
          limit: 20
        });
        const subs = Array.isArray(found?.data) ? found.data : [];
        const match = subs.find((s) => {
          if (String(s?.metadata?.license_key || '').trim().toUpperCase() !== accKey) return false;
          if (!BILLABLE_STATUSES.has(String(s?.status || ''))) return false;
          const metaEmail = String(s?.metadata?.email || '').trim().toLowerCase();
          if (metaEmail && metaEmail !== accEmail) return false;
          return Boolean(customerOf(s));
        });
        if (match) customerId = customerOf(match);
      }
    } catch (err) {
      console.error('[portal/billing-session] Stripe customer lookup failed:', err?.status || '', err?.code || err?.message || 'unknown');
    }
    if (!customerId) {
      return sendJson(res, 404, { ok: false, error: 'no_billing_account', message: noCardMessage }, {}, req);
    }
    let portalSession = null;
    try {
      const portalParams = {
        customer: customerId,
        return_url: `${resolveTrustedOrigin(req)}/login`
      };
      if (!wantsHome) {
        portalParams.flow_data = {
          type: 'payment_method_update',
          after_completion: { type: 'redirect', redirect: { return_url: `${resolveTrustedOrigin(req)}/login` } }
        };
      }
      portalSession = await stripeRequest('POST', 'billing_portal/sessions', portalParams);
    } catch (err) {
      console.error('[portal/billing-session] Stripe portal session failed:', err?.status || '', err?.code || err?.message || 'unknown');
    }
    const portalUrl = String(portalSession?.url || '');
    if (!/^https:\/\/[^\s]+$/.test(portalUrl)) {
      return sendJson(res, 502, { ok: false, error: 'billing_session_failed', message: wantsHome ? homeFailedMessage : billingFailedMessage }, {}, req);
    }
    return sendJson(res, 200, { ok: true, url: portalUrl }, {}, req);
  }

  // Audit P1-3: 'Request refund' opens a billing ticket with the order ID. Only for an emailed-code
  // session and a paid order under 14 days old. The refund itself stays my decision, made by hand.
  // Lookup/key/email fields in the body are never read: the account comes from the OTP session only.
  if (req.method === 'POST' && pathname === '/api/portal/refund-request') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'portal_refund_request', 5, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const refundFailedMessage =
      'I could not send your request. Email support@sweeprdeepblock.com with your order number and I will help.';
    const acc = await resolveOtpSessionAccount(req);
    if (!acc) {
      return sendJson(
        res,
        401,
        { ok: false, error: 'email_code_required', message: 'To ask for a refund, sign in with the code I email you.' },
        {},
        req
      );
    }
    const accEmail = String(acc.email || '').trim().toLowerCase();
    if (!checkRateLimit(req, `portal_refund_email:${accEmail}`, 3, 86400000, false)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded', message: refundFailedMessage }, {}, req);
    }
    const summary = await buildPortalBillingSummary(acc);
    const order = summary?.latestOrder || null;
    if (!order || !order.invoiceId) {
      return sendJson(res, 404, { ok: false, error: 'no_recent_order', message: refundFailedMessage }, {}, req);
    }
    if (!summary.refundEligible) {
      return sendJson(
        res,
        403,
        {
          ok: false,
          error: 'refund_window_closed',
          message: 'This order is more than 14 days old, so I cannot refund it from here. Email support@sweeprdeepblock.com if something went wrong.'
        },
        {},
        req
      );
    }
    const requested = Array.isArray(acc.refundRequestedInvoiceIds) ? acc.refundRequestedInvoiceIds : [];
    if (requested.includes(order.invoiceId)) {
      return sendJson(res, 200, { ok: true, alreadyRequested: true, orderId: order.id }, {}, req);
    }
    const ticketResult = await submitSupportTicket({
      project_id: 'deepblock',
      email: accEmail,
      name: typeof acc.name === 'string' ? acc.name.slice(0, 120) : '',
      subject: `Refund request: order ${order.id}`.slice(0, 200),
      message: [
        'Refund request from the customer portal (/login).',
        `Order: ${order.id}`,
        `Stripe invoice: ${order.invoiceId}`,
        `Paid: ${order.amountFormatted || 'amount not shown'} on ${new Date(order.paidAt * 1000).toISOString().slice(0, 10)}`,
        `Plan: ${summary.planLabel}`,
        `Account: ${acc.crm_account_id || acc.id || 'unknown'}`
      ].join('\n'),
      category: 'billing',
      os: 'web_portal'
    });
    if (!ticketResult.body || ticketResult.body.ok !== true) {
      return sendJson(res, 503, { ok: false, error: 'refund_request_failed', message: refundFailedMessage }, {}, req);
    }
    acc.refundRequestedInvoiceIds = [...requested, order.invoiceId].slice(-20);
    return sendJson(
      res,
      200,
      { ok: true, orderId: order.id, ticket_number: ticketResult.body.ticket_number || null },
      {},
      req
    );
  }

  // Audit P1-3: 'Resume auto-renew' undoes a scheduled cancel. Turning billing back on needs an
  // emailed-code session (a shared licence key is not enough), and only Stripe's answer counts.
  // Lookup/key/email fields in the body are never read: the account comes from the OTP session only.
  if (req.method === 'POST' && pathname === '/api/portal/resume') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'portal_resume', 10, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const resumeFailedMessage =
      'I could not turn renewal back on. Email support@sweeprdeepblock.com and I will do it for you.';
    const acc = await resolveOtpSessionAccount(req);
    if (!acc) {
      return sendJson(
        res,
        401,
        { ok: false, error: 'email_code_required', message: 'To turn renewal back on, sign in with the code I email you.' },
        {},
        req
      );
    }
    if (!STRIPE_SECRET_KEY) {
      return sendJson(res, 503, { ok: false, error: 'billing_unavailable', message: resumeFailedMessage }, {}, req);
    }
    let sub = null;
    try {
      sub = await findPortalStripeSubscription(acc);
    } catch (err) {
      console.error('[portal/resume] Stripe lookup failed:', err?.status || '', err?.code || err?.message || 'unknown');
    }
    if (!sub || !['active', 'trialing', 'past_due'].includes(String(sub.status || ''))) {
      return sendJson(res, 404, { ok: false, error: 'resume_unavailable', message: resumeFailedMessage }, {}, req);
    }
    if (sub.cancel_at_period_end) {
      let updated = null;
      try {
        updated = await stripeRequest('POST', `subscriptions/${encodeURIComponent(sub.id)}`, {
          cancel_at_period_end: 'false'
        });
      } catch (err) {
        console.error('[portal/resume] Stripe resume failed:', err?.status || '', err?.code || err?.message || 'unknown');
      }
      if (!updated || updated.cancel_at_period_end !== false) {
        return sendJson(res, 502, { ok: false, error: 'stripe_resume_failed', message: resumeFailedMessage }, {}, req);
      }
    }
    acc.cancelAtPeriodEnd = false;
    // The customer.subscription.updated webhook reports 'cancellation_reactivated'; this sync only
    // clears a CRM-side cancel flag and never creates an invoice.
    syncSubscriptionWithSweeprCrm(acc, { skipInvoice: true, notes: 'Renewal resumed in the customer portal' }).catch(() => {});
    const billing = await buildPortalBillingSummary(acc);
    return sendJson(res, 200, { ok: true, cancelAtPeriodEnd: false, billing }, {}, req);
  }

  // Automation A4 + Phase 3 Step 3.3: In-Portal & In-Extension 1-Click Plan Switch & Escalating D30/D60/D90 Win-Back (Zero Emails)
  if (req.method === 'POST' && pathname === '/api/portal/switch-plan') {
    if (!isSameOriginWriteRequest(req, { allowExtension: true })) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'portal_switch_plan', 12, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_body' }, {}, req);
    }
    const winbackTier = String(body.winback_tier || '').trim().toLowerCase();
    const rawPlan = String(body.plan || 'annual').trim().toLowerCase();
    let targetPlan = null;
    if (rawPlan === 'suite_annual' || rawPlan === 'suite' || winbackTier === 'tier_d90') {
      targetPlan = 'suite_annual';
    } else if (rawPlan === 'six_month' || rawPlan === '6month' || winbackTier === 'tier_d30') {
      targetPlan = 'six_month';
    } else if (rawPlan === 'monthly') {
      targetPlan = 'monthly';
    } else if (rawPlan === 'annual') {
      targetPlan = 'annual';
    }
    const acc = await resolveAccountFromSessionOrCredentials(req, body);
    if (
      !acc ||
      acc.isTrial7d ||
      acc.isReferralTrial ||
      acc.plan === 'trial_7d' ||
      acc.plan === 'referral_trial_14d' ||
      acc.status !== 'active'
    ) {
      return sendJson(
        res,
        401,
        { ok: false, error: 'unauthorized', message: 'Valid paid license key or active portal session required.' },
        {},
        req
      );
    }
    if (!targetPlan) {
      return sendJson(res, 400, { ok: false, error: 'invalid_plan', message: 'Unsupported target plan.' }, {}, req);
    }
    const PLAN_TIER_RANK = { monthly: 1, six_month: 2, annual: 3, suite_annual: 4 };
    const currentPlan = String(acc.plan || 'annual').trim().toLowerCase();
    const currentRank = Object.hasOwn(PLAN_TIER_RANK, currentPlan) ? PLAN_TIER_RANK[currentPlan] : 0;
    const targetRank = PLAN_TIER_RANK[targetPlan];
    if (targetRank > currentRank) {
      let billingUpgradeVerified = false;
      if (STRIPE_SECRET_KEY) {
        const checkoutSessionId = String(body.checkoutSessionId || body.session_id || '').trim();
        if (
          checkoutSessionId &&
          /^cs_(?:test|live)_[a-zA-Z0-9]+$/.test(checkoutSessionId) &&
          !consumedUpgradeSessionIds.has(checkoutSessionId)
        ) {
          if (inFlightUpgradeSessionIds.has(checkoutSessionId)) {
            return sendJson(
              res,
              409,
              {
                ok: false,
                error: 'upgrade_in_flight',
                currentPlan,
                targetPlan,
                message: 'Checkout session verification is already in progress.'
              },
              {},
              req
            );
          }
          inFlightUpgradeSessionIds.add(checkoutSessionId);
          try {
            const cs = await stripeRequest('GET', `checkout/sessions/${encodeURIComponent(checkoutSessionId)}`);
            const csPlan = String(cs?.metadata?.plan || '').trim().toLowerCase();
            const csKey = String(cs?.metadata?.license_key || '').trim().toUpperCase();
            const csAccId = String(cs?.metadata?.account_id || '').trim();
            const matchesAccount =
              (csAccId && csAccId === acc.id) ||
              (csKey && acc.licenseKey && csKey === String(acc.licenseKey).toUpperCase());
            if (
              cs &&
              cs.status === 'complete' &&
              cs.payment_status === 'paid' &&
              matchesAccount &&
              csPlan === targetPlan
            ) {
              billingUpgradeVerified = true;
              markUpgradeSessionConsumed(checkoutSessionId);
            }
          } catch {} finally {
            inFlightUpgradeSessionIds.delete(checkoutSessionId);
          }
        }
      }
      if (!billingUpgradeVerified) {
        return sendJson(
          res,
          402,
          {
            ok: false,
            error: 'billing_upgrade_required',
            currentPlan,
            targetPlan,
            // Audit P1-4: /order would start a second subscription; send upgrades to the portal switch.
            checkoutUrl: `/login?switch=${encodeURIComponent(targetPlan)}`,
            message: 'Upgrading to a higher-tier plan requires verified Stripe billing checkout.'
          },
          {},
          req
        );
      }
    }
    acc.plan = targetPlan;
    acc.status = 'active';
    acc.cancelAtPeriodEnd = false;
    acc.stepUpSaveEligible = false;
    acc.ramTamerAddon = true;
    acc.entitlements = buildDeepblockEntitlements(true, targetPlan === 'suite_annual');
    syncSubscriptionWithSweeprCrm(acc, {
      notes: `Switched plan via A4/Phase3 winback (${winbackTier || 'direct'}) to ${targetPlan}`
    }).catch(() => {});
    const confirmMsg =
      targetPlan === 'suite_annual'
        ? `Upgraded to Sweepr Complete Security Suite (${formatGbp(GBP_PLAN_PRICES.suiteAnnual)}/yr: Sweepr DeepBlock Pro + Sweepr VPN + Sweepr Cleaner)`
        : targetPlan === 'six_month'
        ? `Switched to 6-Month Plan (${formatGbp(GBP_PLAN_PRICES.sixMonth)}/6 mo, Tab & RAM Tamer included)`
        : targetPlan === 'monthly'
        ? `Switched to Monthly Plan (${formatGbp(GBP_PLAN_PRICES.monthly)}/mo, Tab & RAM Tamer included)`
        : `Switched to Annual Plan (${formatGbp(GBP_PLAN_PRICES.annual)}/yr, Tab & RAM Tamer included)`;
    return sendJson(res, 200, {
      ok: true,
      plan: acc.plan,
      winbackTier: winbackTier || null,
      ramTamerAddon: true,
      entitlements: acc.entitlements,
      status: acc.status,
      licenseKey: acc.licenseKey,
      message: confirmMsg
    }, {}, req);
  }

  // ==========================================================================
  // API 3c: Unified 5-Device Management & QR Code Device Linking (Flow A & B)
  // ==========================================================================
  async function resolveAccountFromSessionOrCredentials(reqObj, bodyObj = {}) {
    const reqOrigin = String(reqObj?.headers?.origin || '').trim().toLowerCase();
    const isExtOrigin =
      reqOrigin.startsWith('chrome-extension://') ||
      reqOrigin.startsWith('moz-extension://') ||
      reqOrigin.startsWith('safari-web-extension://');
    const clientIp = getClientIp(reqObj);
    const sess = isExtOrigin ? null : verifySessionCookie(reqObj);
    if (sess && sess.sub) {
      let bySub = accountsById.get(sess.sub) || (sess.email ? accountsByEmail.get(String(sess.email).toLowerCase()) : null);
      if (bySub && evictExpiredTrialAccountIfNeeded(bySub)) {
        bySub = null;
      }
      if (!bySub && sess.email && !String(sess.sub).startsWith('trial_')) {
        try {
          const crmLookup = await crm.portalLookup(String(sess.email).toLowerCase(), '', clientIp);
          if (crmLookup && crmLookup.ok && crmLookup.data?.ok) {
            const d = crmLookup.data;
            bySub = upsertLocalAccount({
              email: String(sess.email).toLowerCase(),
              plan: d.plan || 'annual',
              ramTamerAddon: true,
              status: d.status || 'active',
              ...(d.licenseKey || d.license_key ? { licenseKey: String(d.licenseKey || d.license_key) } : {})
            });
          }
        } catch {}
      }
      if (bySub && !evictExpiredTrialAccountIfNeeded(bySub) && (bySub.status === 'active' || bySub.status === 'trialing')) {
        return bySub;
      }
    }
    const rawLookup = String(bodyObj?.lookup || bodyObj?.email || '').trim().toLowerCase();
    const keyOrCode = String(bodyObj?.key || bodyObj?.licenseKey || bodyObj?.code || bodyObj?.otp || '').trim();
    const targetIdentifier = rawLookup || keyOrCode.toLowerCase();
    if (!targetIdentifier) return null;
    if (!checkRateLimit(reqObj, `portal_target:${targetIdentifier}`, 8, 900000)) {
      return null;
    }
    if (rawLookup && rawLookup.includes('@')) {
      if (!keyOrCode || !HIGH_ENTROPY_LICENSE_KEY_RE.test(keyOrCode)) {
        return null;
      }
      let acc = accountsByEmail.get(rawLookup);
      if (acc && evictExpiredTrialAccountIfNeeded(acc)) {
        acc = null;
      }
      if (acc && (acc.status === 'active' || acc.status === 'trialing') && verifyLocalAccountKeyOrCode(acc, keyOrCode)) {
        return acc;
      }
      try {
        const crmLookup = await crm.portalLookup(rawLookup, keyOrCode.toUpperCase(), clientIp);
        if (crmLookup && crmLookup.ok && crmLookup.data?.ok) {
          const d = crmLookup.data;
          acc = upsertLocalAccount({
            email: rawLookup,
            plan: d.plan || 'annual',
            ramTamerAddon: true,
            status: d.status || 'active',
            ...(d.licenseKey || d.license_key ? { licenseKey: String(d.licenseKey || d.license_key) } : {})
          });
          return acc;
        }
      } catch {}
      return null;
    }
    const candidateKey = keyOrCode || rawLookup;
    if (candidateKey && HIGH_ENTROPY_LICENSE_KEY_RE.test(candidateKey)) {
      let acc = resolveLocalAccountForKey(candidateKey);
      if (acc && evictExpiredTrialAccountIfNeeded(acc)) {
        acc = null;
      }
      if (acc && (acc.status === 'active' || acc.status === 'trialing')) {
        return acc;
      }
      try {
        const crmVerify = await crm.verifyKey(candidateKey.toUpperCase(), '', clientIp);
        if (crmVerify && crmVerify.ok && crmVerify.data?.valid) {
          const d = crmVerify.data;
          acc = upsertLocalAccount({
            email: d.email || `${d.account_id || 'pro'}@crm.sweeprdeepblock.com`,
            plan: d.plan || 'annual',
            ramTamerAddon: Boolean(d.ramTamerAddon),
            status: d.status || 'active',
            licenseKey: String(d.licenseKey || d.license_key || candidateKey.toUpperCase())
          });
          if (d.account_id) acc.crm_account_id = d.account_id;
          return acc;
        }
      } catch {}
    }
    return null;
  }

  // Self-Service Device Slot Removal (frees a slot when at 5/5 devices)
  if (req.method === 'POST' && pathname === '/api/portal/devices/remove') {
    if (!isSameOriginWriteRequest(req, { allowExtension: true })) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'portal_device_remove', 20, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' });
    const deviceIdToRemove = String(body?.device_id || '').trim().slice(0, 128);
    if (!deviceIdToRemove) {
      return sendJson(res, 400, { ok: false, error: 'device_id_required' });
    }
    const acc = await resolveAccountFromSessionOrCredentials(req, body || {});
    if (!acc) {
      return sendJson(res, 401, { ok: false, error: 'unauthorized' });
    }
    removeLocalDeviceForAccount(acc, deviceIdToRemove);
    if (acc.crm_account_id) {
      crm.revokeDevice(acc.crm_account_id, deviceIdToRemove).catch(() => {});
    }
    syncSubscriptionWithSweeprCrm(acc, { notes: 'Device removed: ' + deviceIdToRemove }).catch(() => {});
    return sendJson(res, 200, {
      ok: true,
      removed: deviceIdToRemove,
      devices_used: acc.devices instanceof Set ? acc.devices.size : 0,
      devices_max: MAX_DEVICES_PER_LICENSE,
      devices: listAccountDevices(acc)
    });
  }

  // Flow A1: Generate 120-Second Single-Use QR Pairing Token (from Portal or Activated Extension)
  if (req.method === 'POST' && pathname === '/api/device-link/create-token') {
    cleanupExpiredQrStates();
    if (!isSameOriginWriteRequest(req, { allowExtension: true })) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'qr_create_token', 15, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' });
    const acc = await resolveAccountFromSessionOrCredentials(req, body || {});
    if (!acc) {
      return sendJson(res, 401, { ok: false, error: 'active_subscription_required' });
    }
    const callerDeviceId = String(body?.device_id || '').trim().slice(0, 128);
    const usedCount = acc.devices instanceof Set ? acc.devices.size : 0;
    const callerAlreadyRegistered = callerDeviceId && acc.devices instanceof Set && acc.devices.has(callerDeviceId);
    if (usedCount >= MAX_DEVICES_PER_LICENSE && !callerAlreadyRegistered) {
      return sendJson(res, 403, {
        ok: false,
        error: 'device_limit_reached',
        message: `Maximum of ${MAX_DEVICES_PER_LICENSE} active devices reached (${usedCount}/${MAX_DEVICES_PER_LICENSE}). Remove an old device first to link a new one.`,
        devices_used: usedCount,
        devices_max: MAX_DEVICES_PER_LICENSE,
        devices: listAccountDevices(acc)
      });
    }
    const rawToken = `ptk_${crypto.randomBytes(16).toString('hex')}`;
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    const now = Date.now();
    const expiresAt = now + 120 * 1000;
    qrPairingTokens.set(tokenHash, {
      tokenHash,
      accountId: acc.id,
      createdAt: now,
      expiresAt,
      redeemedAt: null,
      redeemedByDeviceId: null
    });
    const hostOrigin = resolveTrustedOrigin(req);
    const pairUrl = `${hostOrigin}/pair?token=${encodeURIComponent(rawToken)}`;
    return sendJson(res, 200, {
      ok: true,
      token: rawToken,
      pair_url: pairUrl,
      qr_svg: generateQrSvg(pairUrl),
      expires_in: 120,
      expires_at: Math.floor(expiresAt / 1000),
      devices_used: usedCount,
      devices_max: MAX_DEVICES_PER_LICENSE,
      devices: listAccountDevices(acc)
    });
  }

  // Flow A2: Redeem 120-Second Single-Use QR Pairing Token (/api/device-link/redeem & /api/device-link/redeem-token)
  if (req.method === 'POST' && (pathname === '/api/device-link/redeem' || pathname === '/api/device-link/redeem-token')) {
    cleanupExpiredQrStates();
    if (!isSameOriginWriteRequest(req, { allowExtension: true })) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'qr_redeem', 15, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' });
    const rawToken = String(body?.token || '').trim();
    const deviceId = String(body?.device_id || `mob_db_${crypto.randomBytes(6).toString('hex')}`).trim().slice(0, 128);
    const deviceName = String(body?.device_name || 'Mobile Browser').trim().slice(0, 80);
    const platform = String(body?.platform || 'mobile').trim().slice(0, 32);

    if (!/^ptk_[a-f0-9]{24,64}$/i.test(rawToken)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_pairing_token' });
    }
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    const row = qrPairingTokens.get(tokenHash);
    if (!row || row.redeemedAt !== null || Date.now() > row.expiresAt) {
      return sendJson(res, 401, { ok: false, error: 'token_expired_or_already_used' });
    }
    let acc = accountsById.get(row.accountId);
    if (acc && evictExpiredTrialAccountIfNeeded(acc)) {
      acc = null;
    }
    if (!acc || (acc.status !== 'active' && acc.status !== 'trialing')) {
      return sendJson(res, 403, { ok: false, error: 'subscription_inactive' });
    }
    if (acc.licenseKey) {
      try {
        const crmSeat = await crm.verifyKey(acc.licenseKey, deviceId, getClientIp(req));
        if (crmSeat && crmSeat.status === 403 && crmSeat.data?.error === 'device_limit_reached') {
          return sendJson(res, 403, {
            ok: false,
            error: 'device_limit_reached',
            message: crmSeat.data.message || `Maximum of ${MAX_DEVICES_PER_LICENSE} active devices reached. Remove a device in your Customer Portal first.`,
            devices_used: MAX_DEVICES_PER_LICENSE,
            devices_max: MAX_DEVICES_PER_LICENSE,
            devices: listAccountDevices(acc)
          });
        }
      } catch {}
    }
    const seatCheck = registerLocalDeviceForAccount(acc, deviceId, { deviceName, platform });
    if (!seatCheck.ok) {
      return sendJson(res, 403, {
        ok: false,
        error: 'device_limit_reached',
        message: `Maximum of ${MAX_DEVICES_PER_LICENSE} active devices reached (${seatCheck.used}/${seatCheck.max}). Remove a device in your Customer Portal first.`,
        devices_used: seatCheck.used,
        devices_max: seatCheck.max,
        devices: seatCheck.devices
      });
    }
    row.redeemedAt = Date.now();
    row.redeemedByDeviceId = deviceId;

    const isExtCaller = isAllowedExtensionOrigin(req.headers.origin || '');
    const sessionToken = signSessionCookie(acc.id, acc.email || '');
    const isHttps = PUBLIC_URL.startsWith('https://') || req.headers['x-forwarded-proto'] === 'https';
    return sendJson(
      res,
      200,
      {
        ok: true,
        valid: true,
        project_id: 'deepblock',
        account_id: acc.id,
        email: maskEmail(acc.email),
        status: acc.status,
        plan: acc.plan,
        licenseKey: acc.licenseKey,
        ramTamerAddon: Boolean(acc.ramTamerAddon),
        entitlements: acc.entitlements,
        devices_used: acc.devices.size,
        devices_max: MAX_DEVICES_PER_LICENSE,
        devices: listAccountDevices(acc)
      },
      isExtCaller
        ? {}
        : {
            'Set-Cookie': `sweepr_session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}; Max-Age=${86400 * 30}`
          }
    );
  }

  // Flow B1: Start Unactivated Extension / Browser QR Challenge (Scan with Phone to Unlock)
  if (req.method === 'POST' && pathname === '/api/device-link/challenge') {
    cleanupExpiredQrStates();
    if (!isSameOriginWriteRequest(req, { allowExtension: true })) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'qr_challenge', 20, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_body' }, {}, req);
    }
    const deviceId = String(body?.device_id || `ext_db_${crypto.randomBytes(6).toString('hex')}`).trim().slice(0, 128);
    const deviceName = String(body?.device_name || 'SWEEPR Deepblock Extension').trim().slice(0, 80);
    const platform = String(body?.platform || 'browser_extension').trim().slice(0, 32);

    const challengeId = `chk_${crypto.randomBytes(16).toString('hex')}`;
    const pollSecret = `psec_${crypto.randomBytes(24).toString('hex')}`;
    const pollSecretHash = crypto.createHash('sha256').update(pollSecret).digest('hex');
    const now = Date.now();
    const expiresAt = now + 120 * 1000;

    qrPairingChallenges.set(challengeId, {
      challengeId,
      pollSecretHash,
      deviceId,
      deviceName,
      platform,
      status: 'pending',
      accountId: null,
      createdAt: now,
      expiresAt
    });

    const hostOrigin = resolveTrustedOrigin(req);
    const approveUrl = `${hostOrigin}/pair?mode=approve&challenge=${encodeURIComponent(challengeId)}`;
    return sendJson(res, 200, {
      ok: true,
      challenge_id: challengeId,
      poll_secret: pollSecret,
      approve_url: approveUrl,
      qr_svg: generateQrSvg(approveUrl),
      expires_in: 120,
      expires_at: Math.floor(expiresAt / 1000)
    });
  }

  // Flow B2: Poll QR Challenge Status from Waiting Browser Extension
  if (req.method === 'GET' && pathname === '/api/device-link/poll') {
    cleanupExpiredQrStates();
    if (!checkRateLimit(req, 'qr_poll', 90, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
    }
    const challengeId = String(parsedUrl.searchParams.get('challenge_id') || '').trim();
    const pollSecret = String(parsedUrl.searchParams.get('poll_secret') || '').trim();
    if (!/^chk_[a-f0-9]{24,64}$/i.test(challengeId) || !/^psec_[a-f0-9]{32,64}$/i.test(pollSecret)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_challenge_params' });
    }
    const ch = qrPairingChallenges.get(challengeId);
    if (!ch) {
      return sendJson(res, 404, { ok: false, status: 'expired', error: 'challenge_not_found' });
    }
    const providedHash = crypto.createHash('sha256').update(pollSecret).digest('hex');
    if (
      providedHash.length !== ch.pollSecretHash.length ||
      !crypto.timingSafeEqual(Buffer.from(providedHash), Buffer.from(ch.pollSecretHash))
    ) {
      return sendJson(res, 403, { ok: false, error: 'invalid_poll_secret' });
    }
    if (Date.now() > ch.expiresAt && ch.status === 'pending') {
      return sendJson(res, 200, { ok: true, status: 'expired' });
    }
    if (ch.status === 'pending') {
      return sendJson(res, 200, {
        ok: true,
        status: 'pending',
        expires_in: Math.max(0, Math.floor((ch.expiresAt - Date.now()) / 1000))
      });
    }
    if (ch.status === 'approved' && ch.accountId) {
      let acc = accountsById.get(ch.accountId);
      if (acc && evictExpiredTrialAccountIfNeeded(acc)) {
        acc = null;
      }
      if (!acc || (acc.status !== 'active' && acc.status !== 'trialing')) {
        return sendJson(res, 403, { ok: false, status: 'expired', error: 'subscription_inactive' });
      }
      ch.status = 'consumed';
      return sendJson(res, 200, {
        ok: true,
        status: 'approved',
        valid: true,
        project_id: 'deepblock',
        account_id: acc.id,
        email: maskEmail(acc.email),
        licenseKey: acc.licenseKey,
        plan: acc.plan,
        ramTamerAddon: Boolean(acc.ramTamerAddon),
        entitlements: acc.entitlements,
        devices_used: acc.devices.size,
        devices_max: MAX_DEVICES_PER_LICENSE,
        devices: listAccountDevices(acc)
      });
    }
    return sendJson(res, 200, { ok: true, status: ch.status });
  }

  // Flow B3: Approve QR Challenge from Authenticated Phone / Portal
  if (req.method === 'POST' && pathname === '/api/device-link/approve') {
    cleanupExpiredQrStates();
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'qr_approve', 15, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' });
    const challengeId = String(body?.challenge_id || '').trim();
    if (!/^chk_[a-f0-9]{24,64}$/i.test(challengeId)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_challenge_id' });
    }
    const ch = qrPairingChallenges.get(challengeId);
    if (!ch || Date.now() > ch.expiresAt || ch.status !== 'pending') {
      return sendJson(res, 404, { ok: false, error: 'challenge_expired_or_already_approved' });
    }
    const acc = await resolveAccountFromSessionOrCredentials(req, body || {});
    if (!acc) {
      return sendJson(res, 401, {
        ok: false,
        error: 'authentication_required',
        message: 'Please enter your Account Email and full SWEEPR-DB-XXXX-XXXX-XXXX License Key to approve this device.'
      });
    }
    if (acc.licenseKey) {
      try {
        const crmSeat = await crm.verifyKey(acc.licenseKey, ch.deviceId, getClientIp(req));
        if (crmSeat && crmSeat.status === 403 && crmSeat.data?.error === 'device_limit_reached') {
          return sendJson(res, 403, {
            ok: false,
            error: 'device_limit_reached',
            message: crmSeat.data.message || `Maximum of ${MAX_DEVICES_PER_LICENSE} active devices reached. Remove a device below to approve ${ch.deviceName}.`,
            devices_used: MAX_DEVICES_PER_LICENSE,
            devices_max: MAX_DEVICES_PER_LICENSE,
            devices: listAccountDevices(acc)
          });
        }
      } catch {}
    }
    const seatCheck = registerLocalDeviceForAccount(acc, ch.deviceId, {
      deviceName: ch.deviceName,
      platform: ch.platform
    });
    if (!seatCheck.ok) {
      return sendJson(res, 403, {
        ok: false,
        error: 'device_limit_reached',
        message: `Maximum of ${MAX_DEVICES_PER_LICENSE} active devices reached (${seatCheck.used}/${seatCheck.max}). Remove a device below to approve ${ch.deviceName}.`,
        devices_used: seatCheck.used,
        devices_max: seatCheck.max,
        devices: seatCheck.devices
      });
    }
    ch.status = 'approved';
    ch.accountId = acc.id;

    const sessionToken = signSessionCookie(acc.id, acc.email || '');
    const isHttps = PUBLIC_URL.startsWith('https://') || req.headers['x-forwarded-proto'] === 'https';
    return sendJson(
      res,
      200,
      {
        ok: true,
        status: 'approved',
        device_id: ch.deviceId,
        device_name: ch.deviceName,
        devices_used: acc.devices.size,
        devices_max: MAX_DEVICES_PER_LICENSE,
        devices: listAccountDevices(acc)
      },
      {
        'Set-Cookie': `sweepr_session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}; Max-Age=${86400 * 30}`
      }
    );
  }

  // Mobile-First QR Pairing & Browser Approval Web Page (/pair)
  if (req.method === 'GET' && pathname === '/pair') {
    cleanupExpiredQrStates();
    const mode = String(parsedUrl.searchParams.get('mode') || '').trim();
    const token = String(parsedUrl.searchParams.get('token') || '').trim();
    const challengeId = String(parsedUrl.searchParams.get('challenge') || '').trim();
    const sess = verifySessionCookie(req);
    let loggedInAcc =
      sess && sess.sub ? accountsById.get(sess.sub) || (sess.email ? accountsByEmail.get(String(sess.email).toLowerCase()) : null) : null;
    if (loggedInAcc && evictExpiredTrialAccountIfNeeded(loggedInAcc)) {
      loggedInAcc = null;
    }
    const ch = challengeId ? qrPairingChallenges.get(challengeId) : null;

    const pairHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Link a device by QR | Sweepr DeepBlock Pro</title>
  <link rel="icon" type="image/svg+xml" href="/logo.svg">
  <link rel="stylesheet" href="/sweepr-tailwind.min.css?v=20261122">
</head>
<body class="bg-[#0b1120] text-white min-h-screen flex items-center justify-center p-5 font-sans antialiased">
  <div class="max-w-md w-full bg-[#131c31] border border-emerald-500/30 rounded-3xl p-7 shadow-2xl space-y-5">
    <div class="flex items-center gap-3">
      <div class="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-xl">🛡️</div>
      <div>
        <div class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">Sweepr DeepBlock Pro</div>
        <h1 class="text-xl font-black tracking-tight">${mode === 'approve' ? 'Approve Browser via QR' : 'Link Device to Pro'}</h1>
      </div>
    </div>

    ${
      mode === 'approve'
        ? ch && ch.status === 'pending' && Date.now() <= ch.expiresAt
          ? `
      <div class="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-4 space-y-2 text-sm">
        <div class="text-xs font-bold uppercase tracking-wider text-slate-400">Waiting Device</div>
        <div class="font-extrabold text-white text-base">${escapeHtml(ch.deviceName)}</div>
        <div class="text-xs text-slate-400">Up to 5 devices (any combination of desktop or mobile) are included in your subscription.</div>
      </div>

      <div id="approveAuthFields" class="${loggedInAcc ? 'hidden' : 'space-y-3'}">
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">Account Email</label>
          <input id="pairEmail" type="email" placeholder="you@example.com" value="${escapeHtml(loggedInAcc?.email || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm">
        </div>
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">Full License Key</label>
          <input id="pairKey" type="text" placeholder="SWEEPR-DB-XXXX-XXXX-XXXX" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm font-mono uppercase">
        </div>
      </div>

      <div id="pairStatus" class="hidden text-xs font-bold rounded-xl p-3"></div>
      <div id="pairDeviceSlots" class="hidden space-y-2"></div>

      <button id="approveBtn" type="button" class="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm shadow-lg cursor-pointer">
        ✓ Approve ${escapeHtml(ch.deviceName)} &amp; Unlock Pro
      </button>
      `
          : `<div class="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4 text-sm text-rose-300 font-semibold">This QR code has expired or was already used. Please click "Scan QR with Phone" again in your browser extension.</div>`
        : token
        ? `
      <div id="redeemContainer" class="space-y-4">
        <div class="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-4 text-sm text-slate-300">
          Tap below to link this device to your <strong>Sweepr DeepBlock Pro</strong> subscription (up to 5 devices total).
        </div>
        <div id="redeemStatus" class="hidden text-xs font-bold rounded-xl p-3"></div>
        <button id="redeemBtn" type="button" class="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm shadow-lg cursor-pointer">
          Link This Device Now →
        </button>
        <div id="redeemSuccessCard" class="hidden bg-slate-900/90 border border-emerald-500/40 rounded-2xl p-4 space-y-3">
          <div class="text-xs font-bold uppercase tracking-wider text-emerald-400">✓ Device Linked (Pro Active)</div>
          <div class="text-xs text-slate-300">License Key: <span id="redeemedKeyText" class="font-mono font-bold text-white"></span></div>
          <div class="grid grid-cols-1 gap-2 pt-1">
            <a href="/download" class="text-center py-2.5 px-4 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs no-underline">Open Extension &amp; Desktop Downloads</a>
          </div>
        </div>
      </div>
      `
        : `<div class="text-sm text-slate-400">Scan a valid Sweepr DeepBlock QR code from your Customer Portal or browser extension.</div>`
    }
  </div>
  <script>
    (function() {
      const challengeId = ${JSON.stringify(challengeId)};
      const token = ${JSON.stringify(token)};
      const KEY_RE = /^SWEEPR-[A-Z0-9]{2,8}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/i;
      const approveBtn = document.getElementById('approveBtn');
      if (approveBtn && challengeId) {
        approveBtn.addEventListener('click', async () => {
          const emailEl = document.getElementById('pairEmail');
          const keyEl = document.getElementById('pairKey');
          const authFieldsEl = document.getElementById('approveAuthFields');
          const statusEl = document.getElementById('pairStatus');
          const slotsEl = document.getElementById('pairDeviceSlots');
          const enteredKey = keyEl ? keyEl.value.trim().toUpperCase() : '';
          const authVisible = authFieldsEl && !authFieldsEl.classList.contains('hidden');
          if ((authVisible || enteredKey) && !KEY_RE.test(enteredKey)) {
            if (statusEl) {
              statusEl.className = 'text-xs font-bold rounded-xl p-3 bg-rose-500/15 border border-rose-500/40 text-rose-300';
              statusEl.textContent = 'Please enter your full SWEEPR-DB-XXXX-XXXX-XXXX license key.';
              statusEl.classList.remove('hidden');
            }
            return;
          }
          approveBtn.disabled = true;
          approveBtn.textContent = 'Approving...';
          try {
            const res = await fetch('/api/device-link/approve', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                challenge_id: challengeId,
                email: emailEl ? emailEl.value.trim() : '',
                key: enteredKey
              })
            });
            const data = await res.json().catch(() => ({}));
            statusEl.classList.remove('hidden');
            if (res.ok && data.ok) {
              statusEl.className = 'text-xs font-bold rounded-xl p-3 bg-emerald-500/15 border border-emerald-500/40 text-emerald-300';
              statusEl.textContent = '✓ Approved! Your browser extension is now unlocked (' + data.devices_used + '/' + data.devices_max + ' devices active).';
              approveBtn.textContent = '✓ Approved';
              if (slotsEl) slotsEl.classList.add('hidden');
            } else {
              approveBtn.disabled = false;
              approveBtn.textContent = '✓ Approve & Unlock Pro';
              statusEl.className = 'text-xs font-bold rounded-xl p-3 bg-rose-500/15 border border-rose-500/40 text-rose-300';
              statusEl.textContent = data.message || data.error || 'Could not approve device.';
              if (data.error === 'authentication_required') {
                const authFields = document.getElementById('approveAuthFields');
                if (authFields) authFields.classList.remove('hidden');
              }
              if (data.error === 'device_limit_reached' && Array.isArray(data.devices) && slotsEl) {
                slotsEl.classList.remove('hidden');
                slotsEl.innerHTML = '<div class="text-xs font-bold text-amber-300">Active Devices (${MAX_DEVICES_PER_LICENSE}/${MAX_DEVICES_PER_LICENSE}) — Remove one to continue:</div>';
                data.devices.forEach((d) => {
                  const row = document.createElement('div');
                  row.className = 'flex items-center justify-between bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs';
                  const nameSpan = document.createElement('span');
                  nameSpan.textContent = (d.device_name || d.device_id) + ' (' + (d.platform || 'device') + ')';
                  const rmBtn = document.createElement('button');
                  rmBtn.className = 'px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 font-bold cursor-pointer';
                  rmBtn.textContent = 'Remove';
                  rmBtn.onclick = async () => {
                    rmBtn.textContent = '...';
                    const r = await fetch('/api/portal/devices/remove', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        device_id: d.device_id,
                        email: emailEl ? emailEl.value.trim() : '',
                        key: keyEl ? keyEl.value.trim() : ''
                      })
                    });
                    if (r.ok) {
                      row.remove();
                      approveBtn.click();
                    }
                  };
                  row.appendChild(nameSpan);
                  row.appendChild(rmBtn);
                  slotsEl.appendChild(row);
                });
              }
            }
          } catch (e) {
            approveBtn.disabled = false;
            approveBtn.textContent = '✓ Approve & Unlock Pro';
          }
        });
      }

      const redeemBtn = document.getElementById('redeemBtn');
      if (redeemBtn && token) {
        redeemBtn.addEventListener('click', async () => {
          const statusEl = document.getElementById('redeemStatus');
          const cardEl = document.getElementById('redeemSuccessCard');
          const keyText = document.getElementById('redeemedKeyText');
          redeemBtn.disabled = true;
          redeemBtn.textContent = 'Linking Device...';
          let devId = localStorage.getItem('sweepr_db_device_id');
          if (!devId) {
            devId = 'mob_db_' + (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
              ? crypto.randomUUID()
              : Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, '0')).join(''));
            localStorage.setItem('sweepr_db_device_id', devId);
          }
          try {
            const res = await fetch('/api/device-link/redeem', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                token: token,
                device_id: devId,
                device_name: /iPhone|iPad|iPod/i.test(navigator.userAgent) ? 'iPhone / iPad Safari' : /Android/i.test(navigator.userAgent) ? 'Android Browser' : 'Web Browser',
                platform: /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop'
              })
            });
            const data = await res.json().catch(() => ({}));
            statusEl.classList.remove('hidden');
            if (res.ok && data.ok) {
              localStorage.setItem('sweepr_license_key', data.licenseKey);
              localStorage.setItem('deepblock_license_key', data.licenseKey);
              window.postMessage({ source: 'sweepr-web-portal', type: 'SWEEPR_AUTO_ACTIVATE', licenseKey: data.licenseKey }, window.location.origin);
              statusEl.className = 'text-xs font-bold rounded-xl p-3 bg-emerald-500/15 border border-emerald-500/40 text-emerald-300';
              statusEl.textContent = '✓ Linked! (' + data.devices_used + '/' + data.devices_max + ' devices active on your subscription).';
              if (keyText) keyText.textContent = data.licenseKey;
              if (cardEl) cardEl.classList.remove('hidden');
              redeemBtn.classList.add('hidden');
            } else {
              redeemBtn.disabled = false;
              redeemBtn.textContent = 'Link This Device Now →';
              statusEl.className = 'text-xs font-bold rounded-xl p-3 bg-rose-500/15 border border-rose-500/40 text-rose-300';
              statusEl.textContent = data.message || data.error || 'Expired or invalid QR pairing token.';
            }
          } catch (e) {
            redeemBtn.disabled = false;
            redeemBtn.textContent = 'Link This Device Now →';
          }
        });
      }
    })();
  </script>
</body>
</html>`;
    return sendHtml(res, 200, pairHtml);
  }

  // API 4: Customer Support Ticket Submission -> Central CRM
  if (req.method === 'POST' && (pathname === '/api/support' || pathname === '/api/support-ticket')) {
    if (!isSameOriginWriteRequest(req, { allowExtension: true })) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'support', 10, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const data = await readBody(req);
    if (data && data.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    if (!data || !isValidEmail(String(data.email || '').trim()) || !data.subject || !data.message) {
      return sendJson(res, 400, { ok: false, error: 'email_subject_and_message_required' }, {}, req);
    }
    const supportContextBlock = buildSupportContextBlock(data);
    const ticketPayload = {
      project_id: 'deepblock',
      email: String(data.email).trim().toLowerCase(),
      name: typeof data.name === 'string' ? data.name.trim().slice(0, 120) : '',
      subject: String(data.subject).slice(0, 200),
      message: String(data.message).slice(0, 4000 - supportContextBlock.length) + supportContextBlock,
      category: typeof data.category === 'string' ? data.category.slice(0, 64) : 'general',
      os: cleanSupportContextValue(data.os).slice(0, 64) || 'browser_extension'
    };
    const ticketResult = await submitSupportTicket(ticketPayload);
    return sendJson(res, ticketResult.status, ticketResult.body, {}, req);
  }

  function extractClientTelemetryMeta(req, props = {}, osFallback = '') {
    const ua = String(req?.headers?.['user-agent'] || '');
    const uaLower = ua.toLowerCase();
    const chUa = String(req?.headers?.['sec-ch-ua'] || '').toLowerCase();
    const chPlat = String(req?.headers?.['sec-ch-ua-platform'] || '').replace(/["']/g, '').toLowerCase();
    const acceptLang = String(req?.headers?.['accept-language'] || '');
    const locale = String(props?.locale || acceptLang.split(',')[0]?.split(';')[0] || '').trim().slice(0, 16);

    let browser = typeof props?.browser === 'string' ? props.browser.trim().slice(0, 40) : '';
    if (!browser) {
      if (chUa.includes('microsoft edge') || uaLower.includes('edg/') || uaLower.includes('edga/') || uaLower.includes('edgios/')) {
        browser = 'Edge';
      } else if (chUa.includes('brave') || uaLower.includes('brave')) {
        browser = 'Brave';
      } else if (chUa.includes('opera') || uaLower.includes('opr/') || uaLower.includes('opera')) {
        browser = 'Opera';
      } else if (uaLower.includes('vivaldi')) {
        browser = 'Vivaldi';
      } else if (uaLower.includes('firefox/') || uaLower.includes('fxios/') || osFallback === 'firefox_amo') {
        browser = 'Firefox';
      } else if (uaLower.includes('samsungbrowser')) {
        browser = 'Samsung Internet';
      } else if (chUa.includes('google chrome') || chUa.includes('chromium') || uaLower.includes('chrome/') || uaLower.includes('chromium/') || uaLower.includes('crios/')) {
        browser = 'Chrome';
      } else if (uaLower.includes('safari/') && !uaLower.includes('chrome')) {
        browser = 'Safari';
      } else if (osFallback === 'chrome_webstore') {
        browser = 'Chrome';
      }
    }

    let osPlatform = typeof props?.os_platform === 'string' ? props.os_platform.trim().slice(0, 32) : '';
    if (!osPlatform) {
      const platSource = `${chPlat} ${uaLower} ${String(osFallback || '').toLowerCase()}`;
      if (platSource.includes('android')) osPlatform = 'Android';
      else if (platSource.includes('iphone') || platSource.includes('ipad') || platSource.includes('ipod') || platSource.includes('ios')) osPlatform = 'iOS';
      else if (platSource.includes('cros')) osPlatform = 'ChromeOS';
      else if (platSource.includes('mac') || platSource.includes('darwin')) osPlatform = 'macOS';
      else if (platSource.includes('windows') || platSource.includes('win64') || platSource.includes('win32')) osPlatform = 'Windows';
      else if (platSource.includes('linux') || platSource.includes('x11')) osPlatform = 'Linux';
    }

    const headerCountry = String(
      req?.headers?.['cf-ipcountry'] ||
      req?.headers?.['x-vercel-ip-country'] ||
      req?.headers?.['x-country-code'] ||
      req?.headers?.['cloudfront-viewer-country'] ||
      req?.headers?.['x-appengine-country'] ||
      ''
    ).trim().toUpperCase();
    const propCountry = String(props?.country || props?.country_hint || '').trim().toUpperCase();
    const langRegionMatch = acceptLang.match(/\b[a-z]{2,3}[-_]([A-Z]{2})\b/i);
    const langCountry = langRegionMatch && langRegionMatch[1] ? langRegionMatch[1].toUpperCase() : '';
    const candidateCountry = /^[A-Z]{2}$/.test(headerCountry) && headerCountry !== 'XX'
      ? headerCountry
      : /^[A-Z]{2}$/.test(propCountry) && propCountry !== 'XX'
      ? propCountry
      : /^[A-Z]{2}$/.test(langCountry) && langCountry !== 'XX'
      ? langCountry
      : '';

    return {
      ...(browser ? { browser } : {}),
      ...(osPlatform ? { os_platform: osPlatform } : {}),
      ...(candidateCountry ? { country: candidateCountry } : {}),
      ...(locale ? { locale } : {})
    };
  }

  // API 5: Extension Telemetry & Funnel Events -> Central CRM (Strict Local-First Privacy Filter: No URLs, Domains, Queries, or Browsing History)
  if (req.method === 'POST' && pathname === '/api/telemetry') {
    if (!isSameOriginWriteRequest(req, { allowExtension: true })) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'telemetry', 60, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
    }
    const data = await readBody(req);
    if (data && data.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' });
    if (!data || (!data.event_name && !data.event)) {
      return sendJson(res, 400, { ok: false, error: 'event_name_required' });
    }
    const FORBIDDEN_PRIVACY_KEYS = new Set(['url', 'domain', 'hostname', 'origin', 'path', 'pathname', 'referrer', 'referer', 'query', 'search', 'history', 'title', 'email', 'ip']);
    let safeProps = {};
    if (data.properties && typeof data.properties === 'object' && !Array.isArray(data.properties)) {
      try {
        const rawJson = JSON.stringify(data.properties);
        if (rawJson.length <= 2048) {
          const parsedProps = JSON.parse(rawJson);
          for (const [k, v] of Object.entries(parsedProps)) {
            const lowerKey = String(k).toLowerCase();
            if (k !== '__proto__' && k !== 'constructor' && k !== 'prototype' && !FORBIDDEN_PRIVACY_KEYS.has(lowerKey)) {
              safeProps[k] = v;
            }
          }
        }
      } catch {}
    }
    const normalizedEventName = String(data.event_name || data.event).slice(0, 120);
    const clientMeta = extractClientTelemetryMeta(req, {
      ...safeProps,
      ...(typeof data.browser === 'string' ? { browser: data.browser } : {})
    });
    safeProps = { ...clientMeta, ...safeProps, ...(clientMeta.country ? { country: clientMeta.country } : {}) };
    const fwdIp = getClientIp(req);
    let referralBonusDays = 0;
    try {
      const refStore = loadReferralsStore();
      const rawLicKey = String(data.license_key || data.licenseKey || safeProps.licenseKey || '').trim().toUpperCase();
      const licBonus = rawLicKey ? ownProp(refStore.licenseBonuses, rawLicKey) : null;
      if (licBonus) {
        referralBonusDays = Math.max(0, Number(licBonus.bonusDays || 0));
      } else if (typeof data.device_id === 'string' && data.device_id.trim()) {
        const devHmac = crypto.createHash('sha256').update(`sweepr_ref:${data.device_id.trim()}`).digest('hex').slice(0, 8);
        const rec = ownProp(refStore.codes, `u_${devHmac}`);
        if (rec) referralBonusDays = Math.max(0, Number(rec.bonusProDaysEarned || 0));
      }
    } catch {}
    const resolvedOs =
      typeof data.os === 'string' && data.os.trim() && data.os !== 'browser_extension'
        ? data.os.slice(0, 64)
        : (clientMeta.os_platform ? clientMeta.os_platform.toLowerCase() : 'browser_extension');
    const crmRes = await requestSweeprCrm('/v1/telemetry/event', {
      method: 'POST',
      extraHeaders: fwdIp ? { 'x-sweepr-forwarded-ip': fwdIp } : {},
      body: {
        project_id: 'deepblock',
        event_name: normalizedEventName,
        category: typeof data.category === 'string' ? data.category.slice(0, 64) : 'funnel',
        account_id: typeof data.account_id === 'string' ? data.account_id.slice(0, 64) : undefined,
        device_id: typeof data.device_id === 'string' ? data.device_id.slice(0, 64) : undefined,
        os: resolvedOs,
        app_version: typeof data.app_version === 'string' ? data.app_version.slice(0, 32) : LATEST_EXTENSION_VERSION,
        properties: safeProps
      }
    });
    return sendJson(res, 200, {
      ok: true,
      event_name: normalizedEventName,
      privacy_filtered: true,
      referralBonusDays,
      ...(crmRes.data && typeof crmRes.data === 'object' ? crmRes.data : {})
    });
  }

  function isAdminAuthConfigured() {
    return Boolean(SWEEPR_CRM_API_KEY || CRM_ADMIN_PASSWORD || (process.env.ADMIN_API_KEY || '').trim());
  }

  function hasBlockedSitesAdminAuth(req) {
    const authKey = String(req.headers['x-sweepr-api-key'] || req.headers['x-crm-api-key'] || '').trim();
    const basicAuth = String(req.headers.authorization || '').trim();
    const adminSecret = SWEEPR_CRM_API_KEY || CRM_ADMIN_PASSWORD || (process.env.ADMIN_API_KEY || '').trim();
    if (!adminSecret) return false;
    if (authKey && timingSafeStringMatch(authKey, adminSecret)) {
      return true;
    }
    if (basicAuth.startsWith('Basic ')) {
      try {
        const creds = Buffer.from(basicAuth.slice(6), 'base64').toString('utf8');
        const pass = creds.split(':')[1] || '';
        if (pass && timingSafeStringMatch(pass, adminSecret)) {
          return true;
        }
      } catch {}
    }
    return false;
  }

  // API 6: Deepblock Verified Blocked Sites Registry & Automation Deduplication API
  if (
    pathname === '/api/crm/deepblock/blocked-sites' ||
    pathname === '/api/deepblock/blocked-sites' ||
    pathname === '/v1/deepblock/blocked-sites'
  ) {
    if (req.method === 'GET') {
      if (!checkRateLimit(req, 'blocked_sites_get', 60, 60000)) return sendJson(res, 429, { error: 'rate_limit_exceeded' });
      const checkQuery = (
        parsedUrl.searchParams.get('domain') ||
        parsedUrl.searchParams.get('url') ||
        parsedUrl.searchParams.get('check') ||
        ''
      ).trim();
      if (checkQuery) {
        const dom = normalizeSiteDomain(checkQuery);
        const site = deepblockBlockedSites.get(dom) || null;
        const alreadyBlocked = Boolean(site && (site.status === 'blocked' || site.status === 'auto_patched' || site.status === 'clean'));
        return sendJson(res, 200, {
          ok: true,
          checked: Boolean(site),
          already_blocked: alreadyBlocked,
          alreadyBlocked,
          skip_scan: alreadyBlocked,
          domain: dom,
          site
        });
      }

      const statusFilter = (parsedUrl.searchParams.get('status') || parsedUrl.searchParams.get('filter') || 'all').trim().toLowerCase();
      const search = (parsedUrl.searchParams.get('search') || '').trim().toLowerCase();
      const limit = Math.min(Math.max(Number(parsedUrl.searchParams.get('limit') || 1000), 1), 5000);
      const allRows = Array.from(deepblockBlockedSites.values());
      const counts = {
        total: allRows.length,
        blocked: 0,
        auto_patched: 0,
        verified_blocked: 0,
        clean: 0,
        manual_review: 0
      };
      const domains = [];
      for (const r of allRows) {
        counts[r.status] = (counts[r.status] || 0) + 1;
        if (r.status === 'blocked' || r.status === 'auto_patched') counts.verified_blocked += 1;
        if (r.status === 'blocked' || r.status === 'auto_patched' || r.status === 'clean') domains.push(r.domain);
      }
      const filtered = allRows
        .filter((r) => {
          if (statusFilter && statusFilter !== 'all') {
            if (statusFilter === 'verified' && r.status !== 'blocked' && r.status !== 'auto_patched') return false;
            if (statusFilter !== 'verified' && r.status !== statusFilter) return false;
          }
          if (search) {
            const hay = `${r.domain} ${r.target_url} ${r.ad_types_blocked} ${r.generated_rules} ${r.notes || ''} ${r.commit_hash}`.toLowerCase();
            if (!hay.includes(search)) return false;
          }
          return true;
        })
        .slice(0, limit);

      return sendJson(res, 200, {
        ok: true,
        total: allRows.length,
        filtered_count: filtered.length,
        counts,
        domains,
        rows: filtered,
        sites: filtered
      });
    }

    if (req.method === 'POST') {
      if (!checkRateLimit(req, 'blocked_sites_write', 30, 60000)) return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
      if (!isAdminAuthConfigured()) return sendJson(res, 503, { ok: false, error: 'admin_not_configured', message: 'Administrative secret is not configured.' });
      if (!hasBlockedSitesAdminAuth(req)) return sendJson(res, 401, { ok: false, error: 'unauthorized', message: 'Administrative authentication required.' });
      const body = await readBody(req);
      if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' });
      const batch = Array.isArray(body)
        ? body
        : Array.isArray(body?.sites)
        ? body.sites
        : Array.isArray(body?.records)
        ? body.records
        : null;

      if (batch) {
        let upserted = 0;
        for (const item of batch) {
          if (upsertLocalBlockedSite(item, false)) upserted += 1;
        }
        flushBlockedSitesStore();
        requestSweeprCrm('/v1/deepblock/blocked-sites', { method: 'POST', body: { sites: batch } }).catch(() => {});
        return sendJson(res, 200, { ok: true, upserted, total: deepblockBlockedSites.size });
      }

      const saved = upsertLocalBlockedSite(body || {}, true);
      if (!saved) return sendJson(res, 400, { ok: false, error: 'valid_domain_or_url_required' });
      requestSweeprCrm('/v1/deepblock/blocked-sites', { method: 'POST', body: saved }).catch(() => {});
      return sendJson(res, 200, { ok: true, site: saved, item: saved });
    }

    if (req.method === 'DELETE') {
      if (!checkRateLimit(req, 'blocked_sites_write', 30, 60000)) return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
      if (!isAdminAuthConfigured()) return sendJson(res, 503, { ok: false, error: 'admin_not_configured', message: 'Administrative secret is not configured.' });
      if (!hasBlockedSitesAdminAuth(req)) return sendJson(res, 401, { ok: false, error: 'unauthorized', message: 'Administrative authentication required.' });
      const dom = normalizeSiteDomain(parsedUrl.searchParams.get('domain') || parsedUrl.searchParams.get('url') || '');
      if (!dom) return sendJson(res, 400, { ok: false, error: 'domain_required' });
      const deleted = deepblockBlockedSites.delete(dom);
      if (deleted) flushBlockedSitesStore();
      return sendJson(res, 200, { ok: true, deleted });
    }
  }

  // Automated Transactional Keyword Research & Low-Competition Opportunity Matrix API
  if (pathname === '/api/seo/keyword-opportunities' || pathname === '/api/seo/keyword-opportunities/refresh') {
    const matrixPath = path.join(__dirname, 'data', 'keyword-opportunity-matrix.json');
    const auditReportPath = path.join(__dirname, 'data', 'daily-seo-audit-report.json');

    if (req.method === 'POST' && pathname === '/api/seo/keyword-opportunities/refresh') {
      if (!checkRateLimit(req, 'seo_kw_refresh', 10, 60000)) {
        return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
      }
      if (!isAdminAuthConfigured()) {
        return sendJson(res, 503, { ok: false, error: 'admin_not_configured', message: 'Administrative secret is not configured.' });
      }
      if (!hasBlockedSitesAdminAuth(req)) {
        return sendJson(res, 401, { ok: false, error: 'unauthorized', message: 'Administrative authentication required.' });
      }
      if (global.__kwEngineRunning && Date.now() - global.__kwEngineRunning < 60000) {
        return sendJson(res, 202, { ok: true, status: 'already_running' });
      }
      global.__kwEngineRunning = Date.now();
      const { execFile } = require('child_process');
      execFile(
        process.execPath,
        [path.join(__dirname, 'scripts', 'keyword-research-engine.mjs')],
        { timeout: 45000 },
        () => {
          global.__kwEngineRunning = 0;
          global.__kwMatrixCache = null;
        }
      );
      return sendJson(res, 202, { ok: true, status: 'refresh_triggered' });
    }

    if ((req.method === 'GET' || req.method === 'HEAD') && pathname === '/api/seo/keyword-opportunities') {
      if (!checkRateLimit(req, 'seo_kw_matrix', 60, 60000)) {
        return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' });
      }
      // Internal keyword strategy: admin-only (content-effort audit P3-2).
      if (!isAdminAuthConfigured()) {
        return sendJson(res, 503, { ok: false, error: 'admin_not_configured', message: 'Administrative secret is not configured.' });
      }
      if (!hasBlockedSitesAdminAuth(req)) {
        return sendJson(res, 401, { ok: false, error: 'unauthorized', message: 'Administrative authentication required.' }, { 'X-Robots-Tag': 'noindex, nofollow' }, req);
      }
      try {
        if (!fs.existsSync(matrixPath)) {
          return sendJson(res, 404, { ok: false, error: 'matrix_not_generated_yet' });
        }
        const stat = fs.statSync(matrixPath);
        if (!global.__kwMatrixCache || global.__kwMatrixCache.mtimeMs !== stat.mtimeMs) {
          global.__kwMatrixCache = {
            mtimeMs: stat.mtimeMs,
            data: JSON.parse(fs.readFileSync(matrixPath, 'utf8'))
          };
        }
        const matrix = global.__kwMatrixCache.data || {};
        const clusterFilter = (parsedUrl.searchParams.get('cluster') || '').trim().toLowerCase();
        const pillarFilter = (parsedUrl.searchParams.get('pillar') || '').trim().toUpperCase();
        const statusFilter = (parsedUrl.searchParams.get('status') || '').trim().toLowerCase();
        const maxKd = Number(parsedUrl.searchParams.get('max_kd') || 100);
        const minScore = Number(parsedUrl.searchParams.get('min_score') || 0);
        const limit = Math.max(1, Math.min(250, Number(parsedUrl.searchParams.get('limit') || 50)));

        let items = Array.isArray(matrix.opportunities) ? matrix.opportunities : [];
        items = items
          .map((opp) => {
            const isPub = Boolean(opp.relPath && fs.existsSync(path.join(WEBSITE_DIR, opp.relPath)));
            return {
              ...opp,
              isPublishedOnDisk: isPub,
              status: isPub ? 'published' : (opp.status || 'approved_for_generation')
            };
          })
          .filter((opp) => {
            if (clusterFilter && opp.cluster !== clusterFilter) return false;
            if (pillarFilter && opp.pillar !== pillarFilter) return false;
            if (statusFilter && statusFilter !== 'all' && opp.status !== statusFilter) return false;
            if (!Number.isNaN(maxKd) && (opp.metrics?.estimatedKD ?? 0) > maxKd) return false;
            if (!Number.isNaN(minScore) && (opp.metrics?.transactionalScore ?? 0) < minScore) return false;
            return true;
          });

        let auditStatus = null;
        if (fs.existsSync(auditReportPath)) {
          try {
            const ar = JSON.parse(fs.readFileSync(auditReportPath, 'utf8'));
            auditStatus = {
              generatedAt: ar.generatedAt,
              status: ar.status,
              pageSpeedCwvAudit: ar.pageSpeedCwvAudit
            };
          } catch {}
        }

        return sendJson(res, 200, {
          ok: true,
          generatedAt: matrix.generatedAt,
          engineVersion: matrix.engineVersion,
          summary: matrix.summary,
          auditStatus,
          filteredCount: items.length,
          opportunities: items.slice(0, limit),
          ctrEnrichmentQueue: Array.isArray(matrix.ctrEnrichmentQueue) ? matrix.ctrEnrichmentQueue.slice(0, 15) : []
        });
      } catch (err) {
        return sendJson(res, 500, { ok: false, error: 'matrix_read_failed', message: String(err?.message || err) });
      }
    }
  }

  if (req.url.includes('%00') || parsedUrl.pathname.includes('\0')) {
    return sendErrorResponse(res, 400, '400 Bad Request');
  }
  try {
    decodeURIComponent(parsedUrl.pathname);
  } catch {
    return sendErrorResponse(res, 400, '400 Bad Request');
  }

  if ((req.method === 'GET' || req.method === 'HEAD') && (parsedUrl.pathname === '/apple-app-site-association' || parsedUrl.pathname === '/.well-known/apple-app-site-association')) {
    const aasaBody = JSON.stringify({ applinks: { apps: [], details: [] }, webcredentials: { apps: ['SWEEPR.sweeprdeepblock.com'] } });
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=86400', 'X-Robots-Tag': 'noindex, nofollow', 'X-Content-Type-Options': 'nosniff' });
    return res.end(req.method === 'HEAD' ? undefined : aasaBody);
  }
  if ((req.method === 'GET' || req.method === 'HEAD') && parsedUrl.pathname.toLowerCase().startsWith('/cdn-cgi/l/email-protection')) {
    res.writeHead(301, { Location: '/support', 'X-Robots-Tag': 'noindex, nofollow', 'X-Content-Type-Options': 'nosniff' });
    return res.end();
  }
  if ((req.method === 'GET' || req.method === 'HEAD') && parsedUrl.pathname === '/' && parsedUrl.searchParams.get('home') === '1') {
    res.writeHead(301, { Location: '/', 'Cache-Control': 'public, max-age=3600', 'X-Content-Type-Options': 'nosniff' });
    return res.end();
  }

  // Single-pass canonical URL & consolidation normalizer (prevents 2-hop/3-hop chains, /<dir>/index duplicates, and SWEEPR case bypasses)
  const STATIC_ASSET_EXT_RE = /\.(?:css|js|svg|png|jpe?g|webp|ico|woff2?|ttf|eot|xml|txt|json|webmanifest|exe|apk|command|zip|xpi|mobileconfig|idsig|nupkg|mp4|webm|vtt)$/i;
  if (
    (req.method === 'GET' || req.method === 'HEAD') &&
    !parsedUrl.pathname.startsWith('/api/') &&
    !parsedUrl.pathname.startsWith('/checkout') &&
    !parsedUrl.pathname.startsWith('/metrics/') &&
    !parsedUrl.pathname.startsWith('/webhooks/') &&
    !parsedUrl.pathname.startsWith('/.well-known/') &&
    !parsedUrl.pathname.startsWith('/download/') &&
    !STATIC_ASSET_EXT_RE.test(parsedUrl.pathname)
  ) {
    const rawPath = parsedUrl.pathname;
    let canon = rawPath.replace(/^\/+/, '/') || '/';
    if (canon.length > 1) {
      canon = canon.replace(/[).,\]]+$/, '') || '/';
    }
    if (canon.length > 1) {
      canon = canon.replace(/\/+$/, '') || '/';
    }
    canon = canon.toLowerCase();
    if (canon.endsWith('.html')) {
      canon = canon === '/index.html' ? '/' : canon.slice(0, -5) || '/';
    }
    if (canon === '/index') {
      canon = '/';
    } else if (canon.length > 1 && canon.endsWith('/index')) {
      canon = canon.slice(0, -6) || '/';
    }
    let consolidated = null;
    if (canon === '/guides/block-youtube-ads') {
      canon = '/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026';
      consolidated = canon;
    } else if (canon === '/features/cookie-consent-blocker') {
      canon = '/guides/how-to-automatically-reject-cookie-banners-uk';
      consolidated = canon;
    } else {
      consolidated = resolveConsolidationRedirect(canon);
      if (consolidated) {
        canon = consolidated;
      }
    }
    canon = ('/' + canon).replace(/^\/+/, '/');
    if (!consolidated && isGone410Route(canon)) {
      return sendGonePage(req, res);
    }
    if (canon !== rawPath) {
      const redirectHeaders = {
        Location: canon + (parsedUrl.search || ''),
        'Cache-Control': 'public, max-age=604800, stale-while-revalidate=2592000',
        'X-Content-Type-Options': 'nosniff',
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload'
      };
      if (resolveConsolidationRedirect(canon) === null && canon !== rawPath.toLowerCase().replace(/\.html$/, '').replace(/\/+$/, '')) {
        redirectHeaders.Link = `<https://sweeprdeepblock.com${canon}>; rel="canonical"`;
      }
      res.writeHead(301, redirectHeaders);
      return res.end();
    }
  }
  // First-Party GA4 Script & Measurement Proxy (/metrics/js, /metrics/g/collect, /metrics/collect, /metrics/_/, /api/analytics/event). Google gets a /24 or /48 IP prefix and allowlisted URL params only (TR-97).
  if ((req.method === 'GET' || req.method === 'HEAD') && pathname === '/metrics/js') {
    const tagId = (parsedUrl.searchParams.get('id') || 'G-01MNBQSL9K').replace(/[^A-Za-z0-9_-]/g, '');
    try {
      if (!global.__ga4ScriptCache || Date.now() - global.__ga4ScriptCache.ts > 3600000) {
        const upstream = await fetch(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagId)}`, {
          headers: { 'User-Agent': req.headers['user-agent'] || 'Mozilla/5.0' },
          signal: AbortSignal.timeout(4000)
        });
        if (upstream.ok) {
          const rawJs = await upstream.text();
          global.__ga4ScriptCache = { ts: Date.now(), body: rawJs };
        }
      }
      if (global.__ga4ScriptCache && global.__ga4ScriptCache.body) {
        res.writeHead(200, {
          'Content-Type': 'application/javascript; charset=utf-8',
          'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
          'X-Robots-Tag': 'noindex, nofollow',
          'X-Content-Type-Options': 'nosniff'
        });
        return res.end(req.method === 'HEAD' ? undefined : global.__ga4ScriptCache.body);
      }
    } catch {}
    res.writeHead(200, {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff'
    });
    return res.end('/* first-party analytics fallback */');
  }

  if (
    (req.method === 'GET' || req.method === 'POST') &&
    (pathname === '/metrics/g/collect' || pathname === '/metrics/collect')
  ) {
    try {
      const ua = String(req.headers['user-agent'] || '');
      if (!BOT_UA_RE.test(ua) && !(HONOR_GPC && String(req.headers['sec-gpc'] || '').trim() === '1')) {
        const rawPost = req.method === 'POST' ? await readRawBody(req, 64 * 1024).catch(() => '') : '';
        const anonIp = truncateIpForAnalytics(getClientIp(req));
        const qs = new URLSearchParams(parsedUrl.search || '');
        scrubAnalyticsParams(qs, 1000);
        if (anonIp) qs.set('_uip', anonIp);
        const cleanPost = rawPost
          ? String(rawPost)
              .split('\n')
              .map((line) => {
                if (!line) return line;
                const lp = new URLSearchParams(line);
                return scrubAnalyticsParams(lp, 1000) ? lp.toString() : line;
              })
              .join('\n')
          : '';
        const targetUrl = `https://region1.google-analytics.com/g/collect?${qs.toString()}`;
        fetch(targetUrl, {
          method: req.method,
          headers: {
            'User-Agent': ua || 'Mozilla/5.0',
            'Content-Type': req.headers['content-type'] || 'text/plain;charset=UTF-8',
            ...(anonIp ? { 'X-Forwarded-For': anonIp } : {})
          },
          body: req.method === 'POST' && cleanPost ? cleanPost : undefined,
          signal: AbortSignal.timeout(3000)
        }).catch(() => {});
      }
    } catch {}
    res.writeHead(204, {
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'X-Robots-Tag': 'noindex, nofollow',
      'Access-Control-Allow-Origin': PUBLIC_URL
    });
    return res.end();
  }

  if ((req.method === 'GET' || req.method === 'HEAD') && pathname.startsWith('/metrics/_/')) {
    if (pathname.endsWith('.js')) {
      res.writeHead(200, {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
        'X-Robots-Tag': 'noindex, nofollow',
        'X-Content-Type-Options': 'nosniff'
      });
      return res.end(req.method === 'HEAD' ? undefined : '/* noop */');
    }
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff'
    });
    return res.end(req.method === 'HEAD' ? undefined : '<!doctype html><html><head><meta name="robots" content="noindex,nofollow"></head><body></body></html>');
  }

  if (req.method === 'POST' && pathname === '/api/analytics/event') {
    if (!checkRateLimit(req, 'analytics_event', 90, 60000)) {
      return sendJson(res, 429, { ok: false });
    }
    const body = await readBody(req, 16 * 1024);
    if (body && body.__tooLarge) {
      return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(res, 400, { ok: false }, {}, req);
    }
    const eventName = String(body.event || '').replace(/[^a-zA-Z0-9_]/g, '').slice(0, 40);
    if (!eventName) return sendJson(res, 400, { ok: false });
    const params = body.params && typeof body.params === 'object' ? body.params : {};
    const clientIp = getClientIp(req);
    const anonIp = truncateIpForAnalytics(clientIp);
    const ua = String(req.headers['user-agent'] || 'Mozilla/5.0');
    const gpcSignal = HONOR_GPC && (String(req.headers['sec-gpc'] || '').trim() === '1' || body.gpc === true);
    const gaConsented = body.consent === 'granted' && !gpcSignal;
    const gaCookieMatch = String(req.headers.cookie || '').match(/(?:^|;\s*)_ga=GA\d+\.\d+\.(\d+\.\d+)/);
    const cid = String(
      body.clientId ||
      (gaCookieMatch ? gaCookieMatch[1] : `${Math.abs(crypto.createHash('sha256').update(clientIp + ua).digest().readInt32BE(0))}.${Math.floor(Date.now() / 1000)}`)
    ).slice(0, 64);

    const gaQs = new URLSearchParams({
      v: '2',
      tid: 'G-01MNBQSL9K',
      cid,
      en: eventName,
      dl: sanitizeAnalyticsUrl(body.url || `${PUBLIC_URL}${body.path || '/'}`, 300) || `${PUBLIC_URL}/`,
      dt: String(body.title || 'SWEEPR Deepblock').slice(0, 120)
    });
    if (anonIp) gaQs.set('_uip', anonIp);
    if (body.referrer) {
      const cleanRef = sanitizeAnalyticsUrl(body.referrer, 300);
      if (cleanRef) gaQs.set('dr', cleanRef);
    }
    for (const [k, v] of Object.entries(params)) {
      const cleanKey = String(k).replace(/[^a-zA-Z0-9_]/g, '').slice(0, 32);
      if (!cleanKey || v === undefined || v === null) continue;
      if (typeof v === 'number' && Number.isFinite(v)) {
        gaQs.set(`epn.${cleanKey}`, String(v));
      } else {
        gaQs.set(`ep.${cleanKey}`, String(v).slice(0, 100));
      }
    }
    if (!BOT_UA_RE.test(ua)) {
      if (gaConsented) {
        fetch(`https://region1.google-analytics.com/g/collect?${gaQs.toString()}`, {
          method: 'POST',
          headers: { 'User-Agent': ua, ...(anonIp ? { 'X-Forwarded-For': anonIp } : {}) },
          signal: AbortSignal.timeout(3000)
        }).catch(() => {});
      }

      reportToSweeprCrm('/v1/telemetry/event', {
        event_name: `ga4_${eventName}`,
        category: 'funnel',
        os: 'web',
        properties: { path: String(body.path || '/').slice(0, 120), ...params }
      });
    }
    return sendJson(res, 200, { ok: true });
  }

  // Canonicalization & trailing-slash/lowercase/.html 301s are handled in single-pass normalizer above.

  const forwardDownloadTelemetry = (osTag, pathWithQuery) => {
    const meta = extractClientTelemetryMeta(req, {}, osTag);
    const fwdIp = getClientIp(req);
    requestSweeprCrm('/v1/telemetry/event', {
      method: 'POST',
      extraHeaders: fwdIp ? { 'x-sweepr-forwarded-ip': fwdIp } : {},
      body: {
        project_id: 'deepblock',
        event_name: 'installer_downloaded',
        category: 'funnel',
        os: osTag,
        properties: {
          path: pathWithQuery,
          referrer: String(req.headers.referer || '').slice(0, 200),
          ...meta
        }
      }
    }).catch(() => {});
  };

  // P1-33: live SHA-256 of the offline ZIP, hashed from the file actually served (it is rebuilt by
  // build-store-packages and the OTA git-deployer, so a hash typed into HTML would go stale).
  // Sits before the download telemetry block so a checksum fetch is never counted as a download.
  // Only ever hashes this one fixed path: no part of the request picks the file.
  if ((req.method === 'GET' || req.method === 'HEAD') && pathname === '/download/sweepr-deepblock-extension.zip.sha256') {
    const zipPath = path.join(WEBSITE_DIR, 'sweepr-deepblock-extension.zip');
    return fs.stat(zipPath, (statErr, st) => {
      if (statErr || !st.isFile()) return sendNotFoundPage(req, res);
      const sendSha = (hex) => {
        const body = `${hex}  sweepr-deepblock-extension.zip\n`;
        res.writeHead(200, {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-cache',
          'X-Robots-Tag': 'noindex, nofollow',
          'X-Content-Type-Options': 'nosniff',
          'Content-Length': String(Buffer.byteLength(body, 'utf8'))
        });
        return res.end(req.method === 'HEAD' ? undefined : body);
      };
      const key = `${st.size}:${st.mtimeMs}`;
      if (zipSha256Cache && zipSha256Cache.key === key) return sendSha(zipSha256Cache.hex);
      const hash = crypto.createHash('sha256');
      fs.createReadStream(zipPath)
        .on('error', () => { if (!res.headersSent) sendNotFoundPage(req, res); })
        .on('data', (chunk) => hash.update(chunk))
        .on('end', () => {
          const hex = hash.digest('hex');
          zipSha256Cache = { key, hex };
          sendSha(hex);
        });
    });
  }

  // Resolve target file for static assets and programmatic SEO landing pages
  if (req.method === 'GET' && pathname.startsWith('/download/') && !BOT_UA_RE.test(String(req.headers['user-agent'] || ''))) {
    const dlOs = pathname.endsWith('.exe')
      ? 'windows'
      : pathname.endsWith('.command')
      ? 'mac'
      : pathname.endsWith('.mobileconfig')
      ? 'ios'
      : pathname.endsWith('.apk')
      ? 'android'
      : 'extension';
    forwardDownloadTelemetry(dlOs, pathname);
  }
  // Deterministic Accept: text/markdown content negotiation on /ai-info and /benchmarks (P3-5)
  // Default text/html, */*, and empty Accept fall through to serveStaticOptimized() preserving Vary: Accept-Encoding.
  if (
    (req.method === 'GET' || req.method === 'HEAD') &&
    (pathname === '/ai-info' || pathname === '/benchmarks') &&
    /\btext\/markdown\b/i.test(String(req.headers.accept || ''))
  ) {
    const mdBody =
      pathname === '/ai-info'
        ? renderFactSheetMarkdown(FACT_SHEET)
        : [
            `# Sweepr DeepBlock v${BUNDLED_MANIFEST_VERSION} Benchmarks & Manifest V3 Architecture`,
            '',
            'Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs.',
            '',
            '## Rule inventory (v1.4.1)',
            '| Metric | Value | Scope |',
            '| --- | --- | --- |',
            '| Static DNR Rules | 36,019 (5 rulesets) | EasyList ads/trackers, EasyPrivacy, Regional DE/FR/ES, Cryptominers, Query Transform |',
            '| Live OTA Rules | 100 | Synced via /api/filters/delta |',
            '| Cookie Auto-Reject | 160 CMP frameworks | Automated Reject All + scroll restoration |',
            '| URL Tracker Stripping | 229 parameters | utm_*, fbclid, gclid, msclkid, ttclid |',
            `| Pricing & Devices | ${formatGbp(GBP_PLAN_PRICES.annual)}/yr flat (${MAX_DEVICES_PER_LICENSE} devices) | 7-day no-card Pro trial, 14-day refund |`,
            '',
            '## Measured results',
            'Not published yet. Measured memory (MB), requests blocked and page load time (ms) per site, extension off and on, will be added with the date and Chrome version.',
            '',
            '## Machine-Readable Exports',
            '- CSV Export: https://sweeprdeepblock.com/api/benchmarks.csv',
            '- JSON Export: https://sweeprdeepblock.com/api/benchmarks.json',
            '- Developer: Benjamin Cook (UK Sole Trader)',
            ''
          ].join('\n');

    res.writeHead(200, {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Vary': 'Accept-Encoding, Accept',
      'Cache-Control': 'private, no-store, no-cache, must-revalidate',
      'X-Content-Type-Options': 'nosniff',
      'Link': `<https://sweeprdeepblock.com${pathname}>; rel="canonical"`,
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
      'Content-Length': String(Buffer.byteLength(mdBody, 'utf8'))
    });
    return res.end(req.method === 'HEAD' ? undefined : mdBody);
  }

  let candidateRel = CLEAN_ROUTES[pathname];
  const CHROME_WEBSTORE_URL =
    process.env.CHROME_WEBSTORE_URL ||
    'https://chromewebstore.google.com/detail/sweepr-deepblock-ad-cooki/bkdfhdgmglfancgpkcbdceinfdlccmpc';
  const FIREFOX_AMO_URL =
    process.env.FIREFOX_AMO_URL ||
    'https://addons.mozilla.org/firefox/addon/sweepr-deepblock/';

  if ((req.method === 'GET' || req.method === 'HEAD') && (pathname === '/download/sweepr-deepblock.mobileconfig' || pathname === '/sweepr-deepblock.mobileconfig')) {
    res.writeHead(302, {
      Location: '/download?ios=coming-soon',
      'Cache-Control': 'no-store, no-cache, must-revalidate'
    });
    return res.end();
  }

  if (req.method === 'GET' && (pathname === '/chrome' || pathname === '/cws')) {
    res.writeHead(302, {
      Location: CHROME_WEBSTORE_URL,
      'Cache-Control': 'no-store, no-cache, must-revalidate'
    });
    return res.end();
  }

  if (req.method === 'GET' && (pathname === '/firefox' || pathname === '/amo')) {
    res.writeHead(302, {
      Location: FIREFOX_AMO_URL,
      'Cache-Control': 'no-store, no-cache, must-revalidate'
    });
    return res.end();
  }

  if (pathname === '/download') {
    const reqPlat = (parsedUrl.searchParams.get('platform') || '').toLowerCase();
    const reqStore = (parsedUrl.searchParams.get('store') || '').toLowerCase();
    const isDirect = parsedUrl.searchParams.get('direct') === '1';
    const isAutoInstall =
      parsedUrl.searchParams.get('install') === '1' ||
      isDirect ||
      reqStore === 'chrome' ||
      reqStore === 'firefox';
    const uaLower = String(req.headers['user-agent'] || '').toLowerCase();
    const isBot = BOT_UA_RE.test(uaLower);
    const chPlat = String(req.headers['sec-ch-ua-platform'] || '').toLowerCase();
    const chMob = String(req.headers['sec-ch-ua-mobile'] || '').toLowerCase();
    const isIosReq = !isBot && (reqPlat === 'ios' || /iphone|ipad|ipod/.test(uaLower) || chPlat.includes('ios'));
    const isFirefoxBrowser = !isBot && !isIosReq && !reqPlat && /firefox\//i.test(uaLower);
    const isAndroidReq =
      !isBot &&
      !isIosReq &&
      (reqPlat === 'android' ||
        reqPlat === 'apk' ||
        (!isFirefoxBrowser &&
          (uaLower.includes('android') ||
            chPlat.includes('android') ||
            (chMob === '?1' && uaLower.includes('linux')) ||
            /mobile|iemobile|opera mini/.test(uaLower))));
    const isDesktopChromium =
      !isBot &&
      !isIosReq &&
      !isAndroidReq &&
      !isFirefoxBrowser &&
      !reqPlat &&
      /chrome\/|chromium\//i.test(uaLower) &&
      !/edg\/|firefox\/|fxios\//i.test(uaLower);
    // ?platform=android shows the download page (Firefox for Android steps; download.html handles it).
    // The .apk is only sent for ?platform=apk, ?direct=1 on Android, or /download/SWEEPRDeepblock.apk.
    const wantsAndroidBinary =
      !isBot && (reqPlat === 'apk' || (isDirect && isAndroidReq));
    const isGetOrHead = req.method === 'GET' || req.method === 'HEAD';

    if (isGetOrHead && !isBot && (reqStore === 'firefox' || (isAutoInstall && isFirefoxBrowser))) {
      if (req.method === 'GET') {
        forwardDownloadTelemetry('firefox_amo', pathname + parsedUrl.search);
      }
      res.writeHead(302, {
        Location: FIREFOX_AMO_URL,
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        Vary: 'User-Agent'
      });
      return res.end();
    } else if (wantsAndroidBinary) {
      candidateRel = 'SWEEPRDeepblock.apk';
    } else if (isGetOrHead && !isBot && (reqStore === 'chrome' || (isAutoInstall && isDesktopChromium))) {
      if (req.method === 'GET') {
        forwardDownloadTelemetry('chrome_webstore', pathname + parsedUrl.search);
      }
      res.writeHead(302, {
        Location: CHROME_WEBSTORE_URL,
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        Vary: 'User-Agent'
      });
      return res.end();
    }
  }
  if (!candidateRel) {
    if (/^\/(solutions|setup|vs|guides|tools|site|glossary|campaigns|de|fr|es|stories|videos|faq)\/[a-z0-9-]+$/i.test(pathname)) {
      candidateRel = pathname.slice(1) + '.html';
    } else if (pathname.length > 1 && !path.extname(pathname)) {
      const htmlCandidate = pathname.slice(1) + '.html';
      const targetAbs = path.resolve(WEBSITE_DIR, htmlCandidate);
      if (
        targetAbs.startsWith(path.resolve(WEBSITE_DIR) + path.sep) &&
        fs.existsSync(targetAbs) &&
        fs.statSync(targetAbs).isFile()
      ) {
        candidateRel = htmlCandidate;
      }
    }
  }
  const mappedRelative = candidateRel || pathname.slice(1);
  const safePath = path.normalize(mappedRelative).replace(/^(\.\.(\/|\\|$))+/, '');
  const fullPath = path.resolve(WEBSITE_DIR, safePath);
  const resolvedRoot = path.resolve(WEBSITE_DIR);

  // Security checks: directory traversal, null bytes, dotfiles, and blocked internal files
  if (req.url.includes('%00') || pathname.includes('\0') || safePath.includes('\0')) {
    return sendErrorResponse(res, 400, '400 Bad Request');
  }

  const BLOCKED_STATIC_FILES = new Set([
    'server.js',
    'sweepr-client.js',
    'package.json',
    'package-lock.json',
    'dockerfile',
    'railway.json',
    'indexing-queue.json',
    'daily-seo-pages-state.json',
    'outreach-seed-deepblock.json',
    '.dockerignore',
    '.gitignore',
    '.env',
    '.env.example'
  ]);

  const BLOCKED_EXTENSIONS = new Set([
    '.env',
    '.bak',
    '.conf',
    '.log',
    '.md',
    '.ts',
    '.mjs',
    '.sh',
    '.yml',
    '.yaml',
    '.sql',
    '.sqlite',
    '.sqlite3',
    '.db',
    '.lock',
    '.pem',
    '.crt',
    '.key',
    '.pfx',
    '.cfg',
    '.ini'
  ]);

  const baseName = path.basename(fullPath).toLowerCase();
  const ext = path.extname(fullPath).toLowerCase();
  const relPath = path.relative(resolvedRoot, fullPath);
  const segments = relPath.split(path.sep);
  const hasHiddenSegment = segments.some((seg) => seg.startsWith('.') && seg !== '.well-known');

  if (
    (fullPath !== resolvedRoot && !fullPath.startsWith(resolvedRoot + path.sep)) ||
    BLOCKED_STATIC_FILES.has(baseName) ||
    BLOCKED_EXTENSIONS.has(ext) ||
    hasHiddenSegment ||
    (ext === '.json' && baseName !== 'manifest.json' && baseName !== 'site.webmanifest' && baseName !== 'geo-benchmark-feed.json')
  ) {
    return sendErrorResponse(res, 403, '403 Forbidden');
  }

  if (isGone410Route(pathname)) {
    return sendGonePage(req, res);
  }

  try {
    const realRoot = fs.realpathSync(resolvedRoot);
    const realTarget = fs.realpathSync(fullPath);
    if (realTarget !== realRoot && !realTarget.startsWith(realRoot + path.sep)) {
      return sendErrorResponse(res, 403, '403 Forbidden');
    }
  } catch (fsErr) {
    if (fsErr && (fsErr.code === 'ENOENT' || fsErr.code === 'ENOTDIR')) {
      return sendNotFoundPage(req, res);
    }
    return sendErrorResponse(res, 403, '403 Forbidden');
  }

  return serveStaticOptimized(req, res, fullPath);
  } catch (err) {
    console.error('[SWEEPR SERVER UNCAUGHT ERROR]', err);
    sliMetrics.error5xxCount += 1;
    reportToSweeprCrm('/v1/telemetry/event', {
      event_name: 'server_uncaught_error',
      category: 'incident',
      os: 'server',
      properties: { message: String(err?.message || err).slice(0, 200) }
    });
    if (!res.headersSent) {
      sendErrorResponse(res, 500, '500 Internal Server Error');
    }
  }
});

// ============================================================================
// AUTONOMOUS CMO AUTOMATION SCHEDULER (Non-Blocking Sequential Worker Queue)
// ============================================================================
global.__cmoAutomationJobs = [
  {
    id: 'keyword_research_engine',
    name: 'Transactional Keyword Research & Low-KD Opportunity Engine',
    script: 'scripts/keyword-research-engine.mjs',
    outputFile: 'data/keyword-opportunity-matrix.json',
    intervalMs: 12 * 60 * 60 * 1000,
    timeoutMs: 90000
  },
  {
    id: 'enrich_pillars_live_proof',
    name: 'E-E-A-T Live Telemetry Proof & CTR Queue Injector',
    script: 'scripts/enrich-pillars-with-live-proof.mjs',
    outputFile: 'website/pillar-enrichment-state.json',
    mutatesHtml: true,
    intervalMs: 24 * 60 * 60 * 1000,
    timeoutMs: 60000
  },
  {
    id: 'competitor_review_miner',
    name: 'Competitor Vulnerability & Paid Ad Copy Refresher',
    script: 'scripts/competitor-review-miner.mjs',
    outputFile: 'data/competitor-review-clusters.json',
    intervalMs: 24 * 60 * 60 * 1000,
    timeoutMs: 60000
  },
  {
    id: 'funnel_cro_analyzer',
    name: 'Funnel Drop-Off & Strike-Zone CRO Analyzer',
    script: 'scripts/funnel-cro-analyzer.mjs',
    outputFile: 'data/cro-funnel-diagnostics.json',
    intervalMs: 6 * 60 * 60 * 1000,
    timeoutMs: 45000
  },
  {
    id: 'reinvestment_stage_gate',
    name: 'Paid Acquisition Stage-Gate & Budget Reinvestment Modeler',
    script: 'scripts/reinvestment-stage-gate.mjs',
    outputFile: 'data/reinvestment-stage-gate-report.json',
    intervalMs: 6 * 60 * 60 * 1000,
    timeoutMs: 45000
  },
  {
    id: 'gsc_strike_zone_optimizer',
    name: 'GSC Strike-Zone & Internal Link Equity Optimizer',
    script: 'scripts/gsc-strike-zone-optimizer.mjs',
    outputFile: 'data/gsc-strike-zone-report.json',
    mutatesHtml: true,
    intervalMs: 12 * 60 * 60 * 1000,
    timeoutMs: 60000
  },
  {
    id: 'build_aso_store_listings',
    name: 'Multi-Locale Store ASO & Compliance Packager (9 Locales)',
    script: 'scripts/build-aso-store-listings.mjs',
    outputFile: 'dist/store-listings/aso-compliance-report.json',
    intervalMs: 24 * 60 * 60 * 1000,
    timeoutMs: 45000
  },
  {
    id: 'build_stage3_expansion_ads',
    name: 'Stage-3 ChatGPT Search & EU DE/FR Ad Pack Builder',
    script: 'scripts/build-stage3-expansion-ads.mjs',
    outputFile: 'dist/chatgpt-search-ads-stage3-export.csv',
    intervalMs: 24 * 60 * 60 * 1000,
    timeoutMs: 45000
  },
  {
    id: 'daily_ad_filter_pipeline',
    name: 'Daily MV3 Ad-Filter Harvest & OTA Delta Pipeline',
    script: 'scripts/daily-ad-filter-pipeline.mjs',
    args: ['25', '--git-mode=dry-run'],
    outputFile: 'data/filter-harvest-report.json',
    intervalMs: 24 * 60 * 60 * 1000,
    timeoutMs: 180000
  },
  {
    id: 'daily_seo_pagespeed_audit',
    name: 'Technical SEO, Cannibalization & CWV Guardrail Audit',
    script: 'scripts/daily-seo-pagespeed-audit.mjs',
    args: ['--read-only', '0'],
    mutatesHtml: false,
    outputFile: 'data/daily-seo-audit-report.json',
    intervalMs: 24 * 60 * 60 * 1000,
    timeoutMs: 120000
  },
  {
    id: 'gsc_consolidation_redirect_guard',
    name: 'GSC Consolidation & 301 Redirect Health Guard',
    script: 'scripts/gsc-consolidation-redirect-guard.mjs',
    mutatesHtml: true,
    outputFile: 'data/gsc-consolidation-health.json',
    intervalMs: 12 * 60 * 60 * 1000,
    timeoutMs: 90000
  },
  {
    id: 'gsc_ga4_cloud_sync',
    name: 'Cloud GSC & GA4 API Telemetry Sync (Service Account JWT)',
    script: 'scripts/gsc-ga4-cloud-sync.mjs',
    outputFile: 'data/gsc-ga4-cloud-sync-report.json',
    intervalMs: 12 * 60 * 60 * 1000,
    timeoutMs: 60000
  },
  {
    id: 'cloud_security_audit',
    name: 'Cloud White-Hat Security & 10-Domain Trust-Boundary Audit',
    script: 'scripts/cloud-security-audit.mjs',
    outputFile: 'data/security-audit-report.json',
    intervalMs: 24 * 60 * 60 * 1000,
    timeoutMs: 45000
  }
];

global.__cmoAutomationQueue = [];
global.__cmoRunningJob = null;

function drainCmoAutomationQueue() {
  if (isCmoSchedulerDisabled()) {
    global.__cmoAutomationQueue = [];
    return;
  }
  if (global.__cmoRunningJob || global.__cmoAutomationQueue.length === 0) return;
  const nextJob = global.__cmoAutomationQueue.shift();
  if (!nextJob) return;
  const scriptAbs = path.join(__dirname, nextJob.script);
  if (!fs.existsSync(scriptAbs)) {
    return setImmediate(drainCmoAutomationQueue);
  }
  global.__cmoRunningJob = { id: nextJob.id, startedAt: new Date().toISOString() };
  const startMs = Date.now();
  const { execFile } = require('child_process');
  execFile(
    process.execPath,
    [scriptAbs, ...(Array.isArray(nextJob.args) ? nextJob.args : [])],
    { cwd: __dirname, timeout: nextJob.timeoutMs || 60000, windowsHide: true },
    (err) => {
      const durationMs = Date.now() - startMs;
      const stateFile = path.join(__dirname, 'data', 'automation-scheduler-state.json');
      let state = {};
      if (fs.existsSync(stateFile)) {
        try {
          state = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
        } catch {}
      }
      state[nextJob.id] = {
        status: err ? 'error' : 'ok',
        lastRunAt: new Date().toISOString(),
        durationMs,
        error: err ? String(err.message || err).slice(0, 200) : null
      };
      try {
        fs.mkdirSync(path.dirname(stateFile), { recursive: true });
        fs.writeFileSync(stateFile, JSON.stringify(state, null, 2), 'utf8');
      } catch {}
      if (nextJob.id === 'keyword_research_engine') global.__kwMatrixCache = null;
      global.__cmoRunningJob = null;
      if (SWEEPR_CRM_API_KEY || CRM_ADMIN_PASSWORD) {
        crm.reportServiceHealth({
          ...buildDeepblockHealthSnapshot(),
          extra: { last_cmo_job: nextJob.id, last_cmo_status: err ? 'error' : 'ok', duration_ms: durationMs }
        }).catch(() => {});
      }
      setTimeout(drainCmoAutomationQueue, 2000).unref();
    }
  );
}

global.__enqueueCmoAutomation = function (targetId = 'all') {
  if (isCmoSchedulerDisabled()) return [];
  const jobs = global.__cmoAutomationJobs || [];
  const matched = targetId === 'all' ? jobs : jobs.filter((j) => j.id === targetId);
  const queuedIds = [];
  for (const j of matched) {
    if (!global.__cmoAutomationQueue.some((q) => q.id === j.id) && global.__cmoRunningJob?.id !== j.id) {
      global.__cmoAutomationQueue.push(j);
      queuedIds.push(j.id);
    }
  }
  setImmediate(drainCmoAutomationQueue);
  return queuedIds;
};

if (require.main === module) {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`SWEEPR Deepblock server running on http://0.0.0.0:${PORT}`);
  });
  if (process.env.NODE_ENV === 'production') {
    const altPort = PORT === 3000 ? 8080 : 3000;
    const altServer = http.createServer((req, res) => server.emit('request', req, res));
    altServer.on('error', () => {});
    altServer.listen(altPort, '0.0.0.0');
  }
  // Report Deepblock service health to SWEEPR CRM every 60 seconds when configured
  const pushServiceHealth = () => {
    if (!(SWEEPR_CRM_API_KEY || CRM_ADMIN_PASSWORD)) return;
    crm.reportServiceHealth(buildDeepblockHealthSnapshot()).catch(() => {});
  };
  setTimeout(pushServiceHealth, 8000).unref();
  setInterval(pushServiceHealth, 60000).unref();
  // Check for stale CMO automation artifacts 15s after boot and every 30 minutes
  // (HTML-mutating builders run via GitHub Actions unless ENABLE_IN_PROCESS_SEO_BUILDERS=true)
  const checkStaleCmoJobs = () => {
    if (isCmoSchedulerDisabled()) return;
    try {
      const now = Date.now();
      const allowHtmlMutations = process.env.ENABLE_IN_PROCESS_SEO_BUILDERS === 'true';
      for (const job of global.__cmoAutomationJobs || []) {
        if (job.mutatesHtml && !allowHtmlMutations) continue;
        const outAbs = path.join(__dirname, job.outputFile);
        const isStale = !fs.existsSync(outAbs) || now - fs.statSync(outAbs).mtimeMs > job.intervalMs;
        if (isStale) {
          global.__enqueueCmoAutomation(job.id);
        }
      }
    } catch {}
  };
  if (!isCmoSchedulerDisabled()) {
    setTimeout(checkStaleCmoJobs, 15 * 1000).unref();
    setInterval(checkStaleCmoJobs, 30 * 60 * 1000).unref();
  }
}

module.exports = server;

// Test hook (D3): lets tests render the success page without a Stripe session. Not used at runtime.
module.exports.renderCheckoutSuccessPage = renderCheckoutSuccessPage;
