// P1-20 / TR-20: per-page next-step config for /faq/* answers. Edit CONFIG and re-run: node scripts/faq-next-steps.mjs
// Each answer shows 1 primary and 1 secondary button; the other links stay as plain text links.
// Support-intent answers (cancel, refund: TR-18) get a support ending and the body class that
// hides the mobile install bar (TR-27). Use --check to list files that would change without writing.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FAQ_DIR = join(ROOT, 'website', 'faq');

// The 7 links the old shared block carried. Normal answers keep every one of them
// (as a button or a text link) so no crawl path is lost.
const LINKS = {
  trial: { label: 'Start 7-Day Free Trial', href: '/download' },
  pricing: { label: 'Compare Pro Plans', href: '/pricing' },
  testLab: { label: 'Run 8/8 Test Lab', href: '/tools/test-lab' },
  benchmarks: { label: 'View v1.4.1 Benchmarks', href: '/benchmarks' },
  vsTotal: { label: 'vs Total Adblock', href: '/vs/total-adblock' },
  ramCalc: { label: 'Browser RAM Calculator', href: '/tools/browser-ram-calculator' },
  vsUbol: { label: 'vs uBlock Origin Lite', href: '/vs/ublock-origin-lite' },
};
const LINK_ORDER = ['trial', 'pricing', 'testLab', 'benchmarks', 'vsTotal', 'ramCalc', 'vsUbol'];

const MAIL = '<a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 font-semibold underline">support@sweeprdeepblock.com</a>';

const CONFIG = {
  'is-sweepr-deepblock-free': {
    heading: 'Try Pro free for 7 days',
    intro: 'Install it and every Pro tool is on for 7 days. I never ask for a card.',
    primary: LINKS.trial,
    secondary: LINKS.pricing,
  },
  'does-sweepr-deepblock-work-on-youtube': {
    heading: 'See it block YouTube ads',
    intro: 'Try Sweepr DeepBlock on YouTube for 7 days with no card. Or test your current blocker first in the free Test Lab.',
    primary: LINKS.trial,
    secondary: LINKS.testLab,
  },
  'how-many-devices-one-license': {
    heading: 'Use one key on up to 5 devices',
    intro: 'One Pro key covers up to 5 browsers or devices. Start the 7-day trial, then pick the plan that suits you.',
    primary: LINKS.trial, // TR-18: trial stays primary here (pre-purchase intent)
    secondary: LINKS.pricing,
  },
  'sweepr-deepblock-vs-ublock-origin-lite': {
    heading: 'Compare them side by side',
    intro: 'Read the full comparison, or try Sweepr DeepBlock for 7 days with no card.',
    primary: { label: 'Read the full comparison', href: LINKS.vsUbol.href },
    secondary: LINKS.trial,
  },
  'how-auto-reject-cookie-popups-works': {
    heading: 'Stop clicking cookie pop-ups',
    intro: 'Try auto-reject for 7 days with no card, then pick a plan if you want to keep it.',
    primary: LINKS.trial,
    secondary: LINKS.pricing,
  },
  'what-is-total-tab-and-ram-tamer': {
    heading: 'Try Tab &amp; RAM Tamer',
    intro: 'Try Tab &amp; RAM Tamer for 7 days with no card. Or check how much memory your tabs use in the free RAM calculator.',
    primary: LINKS.trial,
    secondary: LINKS.ramCalc,
  },
  'does-sweepr-deepblock-work-on-firefox': {
    heading: 'Install it on Firefox',
    intro: 'Get it from Mozilla Add-ons on desktop or Android. Pro is free for 7 days, with no card.',
    primary: LINKS.trial,
    secondary: { label: 'Firefox setup guide', href: '/setup/mozilla-firefox-desktop-android' },
  },
  'is-safari-supported-yet': {
    heading: 'Use it in another browser for now',
    intro: 'Safari is still in App Store review. Until then, Sweepr DeepBlock works in Chrome, Edge, Brave, Opera and Firefox.',
    primary: { label: 'See supported browsers', href: '/download' },
    secondary: LINKS.pricing,
  },
  'does-sweepr-deepblock-track-browsing-history': {
    heading: 'Check it for yourself',
    intro: 'Ad and tracker filtering runs on your device. Try Sweepr DeepBlock for 7 days with no card, or test your current blocker in the free Test Lab.',
    primary: LINKS.trial,
    secondary: LINKS.testLab,
  },
  'how-229-url-tracker-stripping-works': {
    heading: 'Strip tracking tags from your links',
    intro: 'Try link cleaning for 7 days with no card. Or test your current blocker first in the free Test Lab.',
    primary: LINKS.trial,
    secondary: LINKS.testLab,
  },
  // TR-18 support-intent answers: no trial link, support action first.
  'how-to-cancel-sweepr-deepblock': {
    supportIntent: true,
    heading: 'Still stuck?',
    intro: `Email ${MAIL} and I will cancel it for you. I read every message myself.`,
    primary: { label: 'Open the Customer Portal', href: '/login' },
    secondary: null,
    supportLinks: [
      { label: 'Refund Policy', href: '/refund' },
      { label: 'Support', href: '/support' },
    ],
    links: [LINKS.pricing, LINKS.benchmarks, LINKS.testLab],
  },
  '14-day-refund-policy': {
    supportIntent: true,
    heading: 'Need something else?',
    intro: `Email ${MAIL} from your checkout email to ask for a refund. To stop the next charge, cancel renewal in 1 click in the Customer Portal.`,
    primary: { label: 'Email me', href: 'mailto:support@sweeprdeepblock.com' },
    secondary: { label: 'Read the full Refund Policy', href: '/refund' },
    supportLinks: [
      { label: 'Cancel renewal in the portal', href: '/login' },
      { label: 'Support', href: '/support' },
    ],
    links: [LINKS.pricing, LINKS.benchmarks, LINKS.testLab],
  },
};

const BODY_OLD = '<body class="text-gray-800 min-h-screen flex flex-col">';
const BODY_NEW = '<body class="text-gray-800 min-h-screen flex flex-col support-intent">';
const CSS_OLD = '/style.css?v=20261122';
const CSS_NEW = '/style.css?v=20261205';
const BLOCK_RE = /<section aria-labelledby="nextStepHeading"[\s\S]*?<\/section>/g;

const rel = (href) => (href.startsWith('/login') ? ' rel="nofollow"' : '');
const textLink = (l) => `        <a href="${l.href}"${rel(l.href)} class="inline-flex items-center min-h-[44px] text-emerald-700 font-semibold underline">${l.label}</a>`;
const textRow = (label, links) => [
  '      <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">',
  `        <span class="text-gray-600">${label}</span>`,
  ...links.map(textLink),
  '      </div>',
];

function defaultLinks(cfg) {
  const used = new Set([cfg.primary.href, cfg.secondary && cfg.secondary.href].filter(Boolean));
  return LINK_ORDER.map((k) => LINKS[k]).filter((l) => !used.has(l.href));
}

function render(cfg) {
  const lines = [
    '<section aria-labelledby="nextStepHeading" class="glass-card bg-emerald-50/70 border border-emerald-200 rounded-2xl p-6 space-y-4">',
    `      <h2 id="nextStepHeading" class="text-xl font-extrabold text-gray-900">${cfg.heading}</h2>`,
    `      <p class="text-base text-gray-700 max-w-prose m-0">${cfg.intro}</p>`,
    '      <div class="flex flex-col sm:flex-row flex-wrap gap-3">',
    `        <a href="${cfg.primary.href}"${rel(cfg.primary.href)} class="btn btn-go min-h-[48px] px-4 text-sm font-bold justify-center no-underline">${cfg.primary.label}</a>`,
  ];
  if (cfg.secondary) {
    lines.push(`        <a href="${cfg.secondary.href}"${rel(cfg.secondary.href)} class="btn min-h-[48px] px-4 text-sm font-bold bg-white border border-gray-200 text-gray-900 justify-center no-underline">${cfg.secondary.label}</a>`);
  }
  lines.push('      </div>');
  if (cfg.supportLinks) lines.push(...textRow('Related help:', cfg.supportLinks));
  lines.push(...textRow(cfg.supportIntent ? 'Other pages:' : 'More:', cfg.links || defaultLinks(cfg)));
  lines.push('    </section>');
  return lines.join('\n');
}

const check = process.argv.includes('--check');
const changed = [];
for (const [slug, cfg] of Object.entries(CONFIG)) {
  const file = join(FAQ_DIR, `${slug}.html`);
  const before = readFileSync(file, 'utf8');
  const matches = before.match(BLOCK_RE) || [];
  if (matches.length !== 1) throw new Error(`${slug}: expected 1 next-step block, found ${matches.length}`);
  let after = before.replace(BLOCK_RE, () => render(cfg));
  if (cfg.supportIntent) {
    if (!after.includes(BODY_NEW)) after = after.replace(BODY_OLD, BODY_NEW);
    after = after.replace(CSS_OLD, CSS_NEW);
  }
  if (after !== before) {
    changed.push(`website/faq/${slug}.html`);
    if (!check) writeFileSync(file, after);
  }
}

if (check) {
  if (changed.length) {
    console.log(`faq-next-steps: ${changed.length} file(s) out of date:\n${changed.join('\n')}`);
    process.exit(1);
  }
  console.log(`faq-next-steps: all ${Object.keys(CONFIG).length} FAQ answers up to date`);
} else {
  console.log(`faq-next-steps: wrote ${changed.length} of ${Object.keys(CONFIG).length} FAQ answers`);
}
