import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkVideoLaunchGate } from './video-launch-gate.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const WEBSITE_DIR = path.join(ROOT_DIR, 'website');
const SERVER_PATH = path.join(ROOT_DIR, 'server.js');
const SCRIPTS_DIR = path.join(ROOT_DIR, 'scripts');
const STRICT_MODE = process.argv.includes('--strict');
const MANIFEST_JSON = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'extension', 'manifest.json'), 'utf8'));
const EXT_VERSION = String(MANIFEST_JSON.version || '1.4.0').trim();
const EXPECTED_STATIC_RULES = (MANIFEST_JSON.declarative_net_request?.rule_resources || [])
  .filter((r) => r.enabled)
  .reduce((sum, r) => {
    const rp = path.join(ROOT_DIR, 'extension', r.path);
    return sum + (fs.existsSync(rp) ? JSON.parse(fs.readFileSync(rp, 'utf8')).length : 0);
  }, 0);

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(full));
    } else if (file.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = walk(WEBSITE_DIR);
console.log(`[AUDIT] Found ${htmlFiles.length} HTML files in website/`);

const results = {
  strictMode: STRICT_MODE,
  htmlIssues: [],
  htmlWarnings: [],
  pagesAnalyzed: htmlFiles.length,
  indexablePages: 0,
  nonIndexablePages: 0,
  consolidated301Pages: 0,
  prunedNoIndexPages: 0,
  serverAudit: {},
  scriptsAudit: {}
};

function recordMigrationFinding(finding) {
  if (STRICT_MODE) {
    results.htmlIssues.push(finding);
  } else {
    results.htmlWarnings.push(finding);
  }
}

// Build index of clean routes & track consolidated vs pruned noindex routes
const existingCleanRoutes = new Set();
const consolidated301Routes = new Set();
const prunedNoIndexRoutes = new Set();
const allNoIndexRoutes = new Set();
const incomingInternalLinks = new Map();
const htmlContentCache = new Map();
for (const f of htmlFiles) {
  const rel = path.relative(WEBSITE_DIR, f).replace(/\\/g, '/');
  const clean = rel === 'index.html' ? '/' : (rel.endsWith('/index.html') ? '/' + rel.replace(/\/index\.html$/, '') : '/' + rel.replace(/\.html$/, ''));
  existingCleanRoutes.add(clean);
  if (rel === 'test-lab.html') existingCleanRoutes.add('/tools/test-lab');
  const raw = fs.readFileSync(f, 'utf8');
  htmlContentCache.set(f, raw);
  const robotsContent = (raw.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i)?.[1] || '').toLowerCase();
  if (/\bnoindex\b/.test(robotsContent)) {
    allNoIndexRoutes.add(clean);
    if (/\bnofollow\b/.test(robotsContent)) {
      prunedNoIndexRoutes.add(clean);
    } else if (/^(solutions|setup|vs|guides|glossary)\//i.test(rel)) {
      consolidated301Routes.add(clean);
    }
  }
}
// Add website static assets & download files
const websiteRootFiles = fs.readdirSync(WEBSITE_DIR);
for (const rf of websiteRootFiles) {
  existingCleanRoutes.add('/' + rf);
  existingCleanRoutes.add('/download/' + rf);
}

const seenTitles = new Map();
const seenH1s = new Map();
const seenTargetKeywords = new Map();

for (const filePath of htmlFiles) {
  const content = htmlContentCache.get(filePath) ?? fs.readFileSync(filePath, 'utf8');
  const rel = path.relative(WEBSITE_DIR, filePath).replace(/\\/g, '/');
  const robotsContent = (content.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i)?.[1] || '').toLowerCase();
  const isNoIndex = /\bnoindex\b/.test(robotsContent);
  const isNoFollow = /\bnofollow\b/.test(robotsContent);

  if (isNoIndex) {
    results.nonIndexablePages++;
    if (isNoFollow) {
      results.prunedNoIndexPages++;
      if (/^(solutions|setup|vs|guides|glossary)\//i.test(rel)) {
        const canMatchNoIdx = content.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
        const selfRoute = '/' + rel.replace(/\.html$/, '');
        const targetRoute = canMatchNoIdx ? canMatchNoIdx[1].trim().replace(/^https?:\/\/(?:www\.)?sweeprdeepblock\.com/i, '') || '/' : null;
        if (targetRoute && targetRoute !== selfRoute) {
          results.htmlIssues.push({
            file: rel,
            type: 'noindex_prune_301_hijack_risk',
            msg: `Pruned (noindex, nofollow) page points canonical to ${targetRoute} instead of self (${selfRoute})`
          });
        }
      }
      continue;
    }

    results.consolidated301Pages++;
    if (/^(solutions|setup|vs|guides|glossary)\//i.test(rel)) {
      const canMatchNoIdx = content.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
      const selfUrl = `https://sweeprdeepblock.com/${rel.replace(/\.html$/, '')}`;
      if (!canMatchNoIdx || canMatchNoIdx[1].trim() === selfUrl) {
        recordMigrationFinding({
          file: rel,
          type: 'noindex_self_canonical',
          msg: 'Consolidated noindex, follow PSEO page should canonicalize to its parent Pillar URL'
        });
      } else {
        const targetRoute = canMatchNoIdx[1].trim().replace(/^https?:\/\/(?:www\.)?sweeprdeepblock\.com/i, '') || '/';
        if (!existingCleanRoutes.has(targetRoute)) {
          results.htmlIssues.push({
            file: rel,
            type: 'broken_consolidation_canonical',
            msg: `Consolidated noindex PSEO page canonicalizes to non-existent target: ${targetRoute}`
          });
        } else if (allNoIndexRoutes.has(targetRoute)) {
          results.htmlIssues.push({
            file: rel,
            type: 'consolidation_redirect_chain',
            msg: `Consolidated noindex PSEO page canonicalizes to another noindex page (redirect chain): ${targetRoute}`
          });
        }
      }
      for (const m of content.matchAll(/<a\s+[^>]*href=["'](\/(?:solutions|setup|vs|guides|glossary)\/[a-z0-9-]+)["']/gi)) {
        if (allNoIndexRoutes.has(m[1])) {
          results.htmlWarnings.push({
            file: rel,
            type: 'link_to_noindex_page',
            msg: `Consolidated page links to another noindex URL: ${m[1]}`
          });
          break;
        }
      }
    }
    continue;
  }
  results.indexablePages++;

  // Title tag
  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : null;
  if (!title) {
    results.htmlIssues.push({ file: rel, type: 'missing_title', msg: 'Missing <title> tag' });
  } else {
    const decodedTitle = title.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    if (title.length > 70) {
      results.htmlWarnings.push({ file: rel, type: 'long_title', msg: `Title exceeds 70 chars (${title.length} chars): "${title}"` });
    }
    if (decodedTitle.length < 25) {
      results.htmlWarnings.push({ file: rel, type: 'short_title', msg: `Title under 25 chars (${decodedTitle.length} chars): "${decodedTitle}"` });
    }
    if (decodedTitle.endsWith('...') || decodedTitle.endsWith('…')) {
      results.htmlWarnings.push({ file: rel, type: 'truncated_title', msg: `Title contains trailing ellipses: "${decodedTitle}"` });
    }
    const normTitleKey = decodedTitle.toLowerCase().replace(/\s+/g, ' ').trim();
    if (seenTitles.has(normTitleKey)) {
      results.htmlWarnings.push({ file: rel, type: 'duplicate_title', msg: `Duplicate <title> with ${seenTitles.get(normTitleKey)}: "${decodedTitle}"` });
    } else {
      seenTitles.set(normTitleKey, rel);
    }
  }

  // Meta description
  const descMatch = content.match(/<meta\s+name=["']description["']\s+content="([^"]*)"/i) ||
                    content.match(/<meta\s+name=["']description["']\s+content='([^']*)'/i) ||
                    content.match(/<meta\s+content="([^"]*)"\s+name=["']description["']/i) ||
                    content.match(/<meta\s+content='([^']*)'\s+name=["']description["']/i);
  const desc = descMatch ? descMatch[1].trim() : null;
  if (!desc) {
    results.htmlIssues.push({ file: rel, type: 'missing_description', msg: 'Missing meta description' });
  } else {
    if (desc.length > 170) {
      results.htmlWarnings.push({ file: rel, type: 'long_description', msg: `Description exceeds 170 chars (${desc.length} chars)` });
    }
    if (desc.length < 50) {
      results.htmlWarnings.push({ file: rel, type: 'short_description', msg: `Description under 50 chars (${desc.length} chars)` });
    }
    if (desc.endsWith('...') || desc.endsWith('…')) {
      results.htmlWarnings.push({ file: rel, type: 'truncated_description', msg: `Description contains trailing ellipses: "${desc}"` });
    }
  }

  // Canonical tag
  const canMatch = content.match(/<link\s+rel=["']canonical["']\s+href="([^"]*)"/i) ||
                   content.match(/<link\s+rel=["']canonical["']\s+href='([^']*)'/i) ||
                   content.match(/<link\s+href="([^"]*)"\s+rel=["']canonical["']/i) ||
                   content.match(/<link\s+href='([^']*)'\s+rel=["']canonical["']/i);
  if (!canMatch) {
    results.htmlIssues.push({ file: rel, type: 'missing_canonical', msg: 'Missing canonical link tag' });
  } else {
    const canHref = canMatch[1].trim();
    if (canHref.endsWith('.html')) {
      results.htmlIssues.push({ file: rel, type: 'canonical_has_html', msg: `Canonical link has .html extension: "${canHref}"` });
    }
    if (!canHref.startsWith('https://sweeprdeepblock.com')) {
      results.htmlIssues.push({ file: rel, type: 'non_production_canonical', msg: `Canonical link does not start with https://sweeprdeepblock.com: "${canHref}"` });
    }
    const expectedSlug = rel === 'index.html'
      ? ''
      : rel === 'test-lab.html'
        ? 'tools/test-lab'
        : (rel.endsWith('/index.html') ? rel.replace(/\/index\.html$/, '') : rel.replace(/\.html$/, ''));
    const expectedUrl = `https://sweeprdeepblock.com/${expectedSlug}`;
    if (canHref !== expectedUrl) {
      results.htmlIssues.push({ file: rel, type: 'canonical_mismatch', msg: `Canonical href "${canHref}" does not match expected "${expectedUrl}"` });
    }
  }

  // Viewport
  if (!content.includes('name="viewport"') && !content.includes("name='viewport'")) {
    results.htmlIssues.push({ file: rel, type: 'missing_viewport', msg: 'Missing viewport meta tag' });
  }

  // Charset
  if (!content.includes('charset=') && !content.includes('charset =')) {
    results.htmlIssues.push({ file: rel, type: 'missing_charset', msg: 'Missing charset meta tag' });
  }

  // Lang attribute
  const langMatch = content.match(/<html[^>]*lang=["']([^"']+)["']/i);
  if (!langMatch) {
    results.htmlIssues.push({ file: rel, type: 'missing_lang', msg: 'Missing lang attribute on <html>' });
  }

  // Theme color & Webmanifest
  if (!content.includes('name="theme-color"')) {
    results.htmlWarnings.push({ file: rel, type: 'missing_theme_color', msg: 'Missing theme-color meta tag' });
  }
  if (!content.includes('rel="manifest"') && !content.includes("rel='manifest'")) {
    results.htmlWarnings.push({ file: rel, type: 'missing_manifest_link', msg: 'Missing link to site.webmanifest' });
  }
  if (!content.includes('rel="icon"') && !content.includes("rel='icon'")) {
    results.htmlWarnings.push({ file: rel, type: 'missing_favicon', msg: 'Missing favicon link tag' });
  }

  // Resource hints
  if (!content.includes('rel="preconnect"')) {
    results.htmlWarnings.push({ file: rel, type: 'missing_preconnect', msg: 'Missing preconnect resource hints for PageSpeed' });
  }

  // H1 tag & Cannibalization checks
  const h1Matches = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || [];
  if (h1Matches.length === 0) {
    results.htmlIssues.push({ file: rel, type: 'missing_h1', msg: 'Missing <h1> tag' });
  } else if (h1Matches.length > 1) {
    results.htmlWarnings.push({ file: rel, type: 'multiple_h1', msg: `Contains ${h1Matches.length} <h1> tags` });
  } else {
    const h1Text = h1Matches[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    if (h1Text.length > 10) {
      if (seenH1s.has(h1Text)) {
        results.htmlWarnings.push({ file: rel, type: 'duplicate_h1', msg: `Duplicate <h1> with ${seenH1s.get(h1Text)}` });
      } else {
        seenH1s.set(h1Text, rel);
      }
    }
  }

  const kwMatch = content.match(/data-target-keyword=["']([^"']+)["']/i);
  if (kwMatch && kwMatch[1]) {
    const kwNorm = kwMatch[1].trim().toLowerCase();
    if (seenTargetKeywords.has(kwNorm)) {
      results.htmlWarnings.push({ file: rel, type: 'keyword_cannibalization', msg: `Duplicate data-target-keyword "${kwNorm}" with ${seenTargetKeywords.get(kwNorm)}` });
    } else {
      seenTargetKeywords.set(kwNorm, rel);
    }
  }

  // Holographic Pearl Light Shell, Extension Version Freshness, Static Rules & Removed-Feature Checks
  if (/\bv?1\.2\.\d+\b/i.test(content) || /Version\s+1\.2\.\d+/i.test(content)) {
    recordMigrationFinding({
      file: rel,
      type: 'stale_v12_version',
      msg: `Indexable page contains stale v1.2.x version string (expected v${EXT_VERSION})`
    });
  }

  if (
    /<section\b[^>]*\bid=["'](?:deepblock-live-rule-proof|deepblock-ctr-intent-enrichment|deepblock-ctr-enrichment)["']/i.test(content) ||
    (/<section\b[^>]*\bid=["']gsc-exact-query-enrichment["'][^>]*>/i.test(content) &&
      /<section\b[^>]*\bid=["']gsc-exact-query-enrichment["'][^>]*(?:#0f172a|#1e293b|bg-slate-900)/i.test(content))
  ) {
    recordMigrationFinding({
      file: rel,
      type: 'legacy_slop_block_present',
      msg: 'Indexable page still contains legacy dark telemetry/enrichment slop section'
    });
  }

  const hasColorSchemeLight = /<meta\s+name=["']color-scheme["']\s+content=["']light["']/i.test(content);
  const hasGlassNav = /class=["'][^"']*\bglass-nav\b/i.test(content);
  const hasTailwindCss = /\/sweepr-tailwind\.min\.css/i.test(content);
  const hasStyleCss = /\/style\.css/i.test(content);
  const hasNavJs = /\/nav\.js/i.test(content);
  const mainTag = (content.match(/<main\b[^>]*>/i) || [''])[0];
  const hasSafeMain = /\bw-full\b/.test(mainTag) && /\bmin-w-0\b/.test(mainTag) && /\bpt-24\b/.test(mainTag);
  const hasDarkWrapper = /background\s*:\s*(?:#090d16|#0b0f19)/i.test(content) || /<body\b[^>]*\bbg-slate-950\b/i.test(content);
  if (!hasColorSchemeLight || !hasGlassNav || !hasTailwindCss || !hasStyleCss || !hasNavJs || !hasSafeMain || hasDarkWrapper) {
    recordMigrationFinding({
      file: rel,
      type: 'holographic_pearl_shell_mismatch',
      msg: `Missing Holographic Pearl shell parity (light:${hasColorSchemeLight}, glassNav:${hasGlassNav}, css:${hasTailwindCss && hasStyleCss}, navJs:${hasNavJs}, safeMain:${hasSafeMain}, darkWrapper:${hasDarkWrapper})`
    });
  }

  if (!rel.startsWith('tools/')) {
    const strippedForClaimCheck = content
      .replace(/not\s+shipped[^.<]*[.<]/gi, '')
      .replace(/coming\s+soon[^.<]*[.<]/gi, '')
      .replace(/discontinued[^.<]*[.<]/gi, '')
      .replace(/does\s+not\s+(?:include|ship|offer)[^.<]*[.<]/gi, '');
    if (
      /\b(?:Fake\s+Online\s+Shop|fakeShopAlerts|AI\s+Slop\s+(?:Search\s+)?(?:Cleanser|Filter|Purifier)|AI\s+Search\s+Slop\s+Cleansed|filters\s+AI\s+spam|filtering\s+AI\s+slop|AI\s+slop\s+and\s+sponsored\s+malvertising|AI\s+Slop\s*&(?:amp;)?\s*Scam\s+Shield|hideSearchSpam|Recipe[^<]{0,40}Clutter\s+Stripper|processRecipeAndNewsClutter|DoH\s+DNS\s+proxy)\b/i.test(
        strippedForClaimCheck
      ) ||
      /\.mobileconfig/i.test(strippedForClaimCheck)
    ) {
      recordMigrationFinding({
        file: rel,
        type: 'removed_feature_claim',
        msg: 'Indexable page references removed/unshipped v1.2.x features (Fake Shop, AI Slop Cleanser, Recipe Stripper, or DoH proxy)'
      });
    }
  }

  if (/\b(?:242|271)\s+(?:static\s+)?(?:C\+\+\s+)?(?:declarativeNetRequest|DNR)\s+rules/i.test(content)) {
    recordMigrationFinding({
      file: rel,
      type: 'stale_rule_count',
      msg: `Indexable page references stale 242/271 DNR rule count (expected ${EXPECTED_STATIC_RULES.toLocaleString('en-US')} static rules)`
    });
  }

  if (/cdn\.tailwindcss\.com/i.test(content)) {
    results.htmlIssues.push({
      file: rel,
      type: 'runtime_tailwind_cdn',
      msg: 'Page still references runtime cdn.tailwindcss.com instead of static /sweepr-tailwind.min.css'
    });
  }

  if (rel === 'index.html' || rel === 'de/index.html' || rel === 'fr/index.html' || rel === 'es/index.html') {
    for (const hLang of ['en', 'de', 'fr', 'es', 'x-default']) {
      if (!new RegExp(`rel=["']alternate["'][^>]*hreflang=["']${hLang}["']`, 'i').test(content)) {
        results.htmlIssues.push({
          file: rel,
          type: 'missing_reciprocal_hreflang',
          msg: `Multilingual hub missing reciprocal hreflang="${hLang}" alternate link`
        });
      }
    }
  }

  // Open Graph
  const hasOgTitle = /property=["']og:title["']/i.test(content);
  const hasOgDesc = /property=["']og:description["']/i.test(content);
  const hasOgImage = /property=["']og:image["']/i.test(content);
  const hasOgUrl = /property=["']og:url["']/i.test(content);
  if (!hasOgTitle || !hasOgDesc || !hasOgImage || !hasOgUrl) {
    results.htmlWarnings.push({
      file: rel,
      type: 'incomplete_og',
      msg: `Incomplete Open Graph tags (title:${hasOgTitle}, desc:${hasOgDesc}, image:${hasOgImage}, url:${hasOgUrl})`
    });
  }

  // Twitter Cards
  const hasTwCard = /name=["']twitter:card["']/i.test(content);
  const hasTwImage = /name=["']twitter:image["']/i.test(content);
  if (!hasTwCard || !hasTwImage) {
    results.htmlWarnings.push({
      file: rel,
      type: 'incomplete_twitter_card',
      msg: `Incomplete Twitter card tags (card:${hasTwCard}, image:${hasTwImage})`
    });
  }

  // JSON-LD structured data (Merchant Listings / Product / SoftwareApplication)
  const jsonLdMatches = content.match(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi);
  if (!jsonLdMatches || jsonLdMatches.length === 0) {
    results.htmlWarnings.push({ file: rel, type: 'missing_json_ld', msg: 'Missing JSON-LD structured data' });
  } else {
    for (const tag of jsonLdMatches) {
      const raw = tag.replace(/<script[^>]*>|<\/script>/gi, '').trim();
      try {
        const parsed = JSON.parse(raw);
        const items = Array.isArray(parsed) ? parsed : (parsed['@graph'] || [parsed]);
        for (const item of items) {
          const itemType = item['@type'];
          if (
            itemType === 'FAQPage' ||
            itemType === 'HowTo' ||
            (Array.isArray(itemType) && (itemType.includes('FAQPage') || itemType.includes('HowTo')))
          ) {
            results.htmlIssues.push({
              file: rel,
              type: 'deprecated_schema_type',
              msg: `JSON-LD contains deprecated @type: ${Array.isArray(itemType) ? itemType.join(', ') : itemType}`
            });
          }
          if (item['@type'] === 'SoftwareApplication' || item['@type'] === 'Product') {
            if (item['@type'] === 'SoftwareApplication') {
              if (item.softwareVersion && String(item.softwareVersion) !== EXT_VERSION) {
                recordMigrationFinding({
                  file: rel,
                  type: 'stale_schema_version',
                  msg: `SoftwareApplication softwareVersion is "${item.softwareVersion}" (expected "${EXT_VERSION}")`
                });
              }
              if (item.operatingSystem && /\borion\b/i.test(String(item.operatingSystem))) {
                recordMigrationFinding({
                  file: rel,
                  type: 'invalid_schema_os_orion',
                  msg: `SoftwareApplication operatingSystem lists unsupported Orion browser: "${item.operatingSystem}"`
                });
              }
            }
            if (!item.offers) {
              results.htmlWarnings.push({ file: rel, type: 'json_ld_missing_offers', msg: 'Schema missing offers field' });
            } else {
              const offers = Array.isArray(item.offers) ? item.offers : [item.offers];
              for (const off of offers) {
                if (!off.priceValidUntil) {
                  results.htmlWarnings.push({ file: rel, type: 'offers_missing_priceValidUntil', msg: 'Offer missing priceValidUntil for Merchant Listings' });
                }
                if (!off.validFrom) {
                  results.htmlWarnings.push({ file: rel, type: 'offers_missing_validFrom', msg: 'Offer missing validFrom for Merchant Listings' });
                }
              }
            }
            if (item.aggregateRating && (String(item.aggregateRating.reviewCount) === '1280' || String(item.aggregateRating.reviewCount) === '428')) {
              results.htmlWarnings.push({ file: rel, type: 'unverified_aggregateRating', msg: 'Schema contains unverified hardcoded aggregateRating' });
            }
          }
        }
      } catch (err) {
        results.htmlIssues.push({ file: rel, type: 'invalid_json_ld', msg: `Invalid JSON-LD syntax: ${err.message}` });
      }
    }
  }

  // Internal Links check
  const aMatches = content.matchAll(/<a\s+[^>]*href=["']([^"'#]+)(?:#[^"']*)?["'][^>]*>/gi);
  for (const m of aMatches) {
    const href = m[1].trim();
    if (href.startsWith('http://') || href.startsWith('https://')) {
      if (href.startsWith('https://sweeprdeepblock.com')) {
        const urlObj = new URL(href);
        const p = urlObj.pathname;
        if (p.endsWith('.html')) {
          results.htmlIssues.push({ file: rel, type: 'link_has_html', msg: `Internal link with .html extension: ${href}` });
        }
        if (p.length > 1 && p.endsWith('/')) {
          results.htmlIssues.push({ file: rel, type: 'link_has_trailing_slash', msg: `Internal link with trailing slash: ${href}` });
        }
      }
    } else if (href.startsWith('/')) {
      if (href.endsWith('.html')) {
        results.htmlIssues.push({ file: rel, type: 'link_has_html', msg: `Internal link with .html extension: ${href}` });
      }
      if (href.length > 1 && href.endsWith('/')) {
        results.htmlIssues.push({ file: rel, type: 'link_has_trailing_slash', msg: `Internal link with trailing slash: ${href}` });
      }
      const cleanPath = href.split('?')[0];
      incomingInternalLinks.set(cleanPath, (incomingInternalLinks.get(cleanPath) || 0) + 1);
      if (cleanPath !== '/' && !existingCleanRoutes.has(cleanPath)) {
        if (!cleanPath.startsWith('/api/') && !cleanPath.startsWith('/checkout') && !cleanPath.startsWith('/cdn-cgi') && !cleanPath.startsWith('/test-lab/results/')) {
          results.htmlIssues.push({ file: rel, type: 'broken_internal_link', msg: `Internal link to non-existent route: ${href}` });
        }
      }
    }
  }

  // Images without alt, width/height
  const imgMatches = content.match(/<img[^>]+>/gi) || [];
  for (const img of imgMatches) {
    if (!/alt=["'][^"']*["']/i.test(img)) {
      results.htmlWarnings.push({ file: rel, type: 'img_missing_alt', msg: `Image missing alt attribute: ${img.slice(0, 80)}` });
    }
    if (!/width=["'][^"']+["']/i.test(img) || !/height=["'][^"']+["']/i.test(img)) {
      results.htmlWarnings.push({ file: rel, type: 'img_missing_dims', msg: `Image missing explicit width/height: ${img.slice(0, 80)}` });
    }
  }
}

// Check for orphan indexable pages (0 incoming internal links)
let orphanPagesCount = 0;

for (const filePath of htmlFiles) {
  const content = htmlContentCache.get(filePath) ?? fs.readFileSync(filePath, 'utf8');
  if (/meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(content)) continue;
  const rel = path.relative(WEBSITE_DIR, filePath).replace(/\\/g, '/');
  const clean = rel === 'index.html' ? '/' : (rel.endsWith('/index.html') ? '/' + rel.replace(/\/index\.html$/, '') : '/' + rel.replace(/\.html$/, ''));
  if (clean !== '/' && (incomingInternalLinks.get(clean) || 0) === 0) {
    orphanPagesCount++;
    results.htmlWarnings.push({ file: rel, type: 'orphan_page', msg: `Indexable page has 0 incoming internal links: ${clean}` });
  }
}
console.log(`[AUDIT] Orphan indexable pages (0 incoming internal links): ${orphanPagesCount}`);

// Verify Keyword Opportunity Matrix Connectivity (>= 3 incoming internal links on published keyword pages)
const kwMatrixPath = path.join(ROOT_DIR, 'data', 'keyword-opportunity-matrix.json');
if (fs.existsSync(kwMatrixPath)) {
  try {
    const kwMatrix = JSON.parse(fs.readFileSync(kwMatrixPath, 'utf8'));
    for (const opp of kwMatrix.opportunities || []) {
      if (!opp.relPath || !opp.targetRoute) continue;
      const absOppPath = path.join(WEBSITE_DIR, opp.relPath);
      if (!fs.existsSync(absOppPath)) continue;
      const inLinks = incomingInternalLinks.get(opp.targetRoute) || 0;
      if (inLinks < 3) {
        results.htmlWarnings.push({
          file: opp.relPath,
          type: 'underlinked_keyword_page',
          msg: `Published keyword page ${opp.targetRoute} has only ${inLinks} incoming internal links (minimum 3 required)`
        });
      }
    }
  } catch {}
}

// Check sitemap.xml (+ partitioned sitemap-sites.xml)
const sitemapPath = path.join(WEBSITE_DIR, 'sitemap.xml');
const sitemapSitesPath = path.join(WEBSITE_DIR, 'sitemap-sites.xml');
let sitemapUrls = [];
if (fs.existsSync(sitemapPath)) {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  const locMatches = sitemapXml.match(/<loc>([^<]+)<\/loc>/g) || [];
  sitemapUrls = locMatches.map(m => m.replace(/<\/?loc>/g, '').trim());
  if (fs.existsSync(sitemapSitesPath)) {
    const sitesXml = fs.readFileSync(sitemapSitesPath, 'utf8');
    const siteMatches = sitesXml.match(/<loc>([^<]+)<\/loc>/g) || [];
    for (const m of siteMatches) {
      const u = m.replace(/<\/?loc>/g, '').trim();
      if (!sitemapUrls.includes(u)) sitemapUrls.push(u);
    }
  }
  console.log(`[AUDIT] Found ${sitemapUrls.length} URLs across sitemap.xml + sitemap-sites.xml`);

  for (const u of sitemapUrls) {
    if (u.endsWith('.html') && !u.endsWith('pad.xml')) {
      results.htmlIssues.push({ file: 'sitemap.xml', type: 'sitemap_url_with_html', msg: `Sitemap contains .html extension: ${u}` });
    }
    const p = u.replace(/^https?:\/\/(?:www\.)?sweeprdeepblock\.com/i, '') || '/';
    const cleanP = p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p;
    if (allNoIndexRoutes.has(cleanP)) {
      results.htmlIssues.push({ file: 'sitemap.xml', type: 'noindex_url_in_sitemap', msg: `Noindex URL present in sitemap: ${u}` });
    }
  }

  const POST_GATE_STAGED_ROUTES = new Set([
    '/ai-info',
    '/deals',
    '/reddit',
    '/releases',
    '/videos',
    '/faq',
    '/en-au',
    '/en-ca',
    '/en-ie',
    '/en-nz'
  ]);
  const isPostGateStagedRoute = (routePath) =>
    POST_GATE_STAGED_ROUTES.has(routePath) ||
    routePath.startsWith('/videos/') ||
    routePath.startsWith('/faq/');
  const sitemapPathSetForCount = new Set(
    sitemapUrls.map((u) => {
      const p = u.replace(/^https?:\/\/(?:www\.)?sweeprdeepblock\.com/i, '') || '/';
      return p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p;
    })
  );
  const pruneGateCleared = process.env.PRUNE_GATE_CLEARED === '1';
  if (!pruneGateCleared) {
    for (const smRoute of sitemapPathSetForCount) {
      if (isPostGateStagedRoute(smRoute)) {
        results.htmlIssues.push({
          file: 'sitemap.xml',
          type: 'staged_route_in_sitemap_pre_gate',
          msg: `Staged post-gate route ${smRoute} must NOT be in website/sitemap.xml before PRUNE_GATE_CLEARED=1`
        });
      }
    }
  }
  // TR-63/TR-64 (P1-35): no /videos URL in a sitemap or IndexNow queue, and no VideoObject, without a real video file.
  const videoGate = checkVideoLaunchGate({ root: ROOT_DIR });
  for (const msg of videoGate.problems) {
    results.htmlIssues.push({ file: 'website/videos', type: 'video_launch_gate', msg });
  }
  let stagedHeldCount = 0;
  for (const filePath of htmlFiles) {
    const content = htmlContentCache.get(filePath) ?? fs.readFileSync(filePath, 'utf8');
    if (/meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(content)) continue;
    const rel = path.relative(WEBSITE_DIR, filePath).replace(/\\/g, '/');
    const clean =
      rel === 'index.html'
        ? '/'
        : rel === 'test-lab.html'
          ? '/tools/test-lab'
          : rel.endsWith('/index.html')
            ? '/' + rel.replace(/\/index\.html$/, '')
            : '/' + rel.replace(/\.html$/, '');
    if (isPostGateStagedRoute(clean) && !sitemapPathSetForCount.has(clean)) {
      stagedHeldCount++;
    }
  }
  if (sitemapUrls.length !== (results.indexablePages - stagedHeldCount)) {
    results.htmlIssues.push({
      file: 'sitemap.xml',
      type: 'sitemap_count_mismatch',
      msg: `Sitemap URL count (${sitemapUrls.length}) does not match indexable HTML pages (${results.indexablePages - stagedHeldCount}, plus ${stagedHeldCount} post-gate staged routes)`
    });
  }

  // ---- Internal Link Equity, Click Depth & Nofollow Regression Gates ----
  const canonicalPathSet = new Set(
    sitemapUrls.map((u) => {
      const p = u.replace(/^https?:\/\/sweeprdeepblock\.com/i, '') || '/';
      const c = p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p;
      return c === '/test-lab' ? '/tools/test-lab' : c;
    })
  );
  const toDiskHtml = (urlPath) => {
    if (urlPath === '/') return path.join(WEBSITE_DIR, 'index.html');
    if (urlPath === '/tools/test-lab' || urlPath === '/test-lab') return path.join(WEBSITE_DIR, 'tools', 'test-lab.html');
    const clean = urlPath.replace(/^\/+/, '');
    if (fs.existsSync(path.join(WEBSITE_DIR, `${clean}.html`))) return path.join(WEBSITE_DIR, `${clean}.html`);
    if (fs.existsSync(path.join(WEBSITE_DIR, clean, 'index.html'))) return path.join(WEBSITE_DIR, clean, 'index.html');
    return null;
  };
  const followedInlinks = new Map([...canonicalPathSet].map((p) => [p, new Set()]));
  const followedAdj = new Map([...canonicalPathSet].map((p) => [p, []]));
  const isDisallowedUtility = (p) =>
    /^\/(order|login|checkout)(\/|$|\.html$)/i.test(p) ||
    /^\/(?:download\/)?[^/]+\.(exe|apk|xpi|zip|command|mobileconfig|idsig)$/i.test(p);

  for (const srcPath of canonicalPathSet) {
    const abs = toDiskHtml(srcPath);
    if (!abs) continue;
    const html = htmlContentCache.get(abs) ?? fs.readFileSync(abs, 'utf8');
    const relSrc = path.relative(WEBSITE_DIR, abs).replace(/\\/g, '/');
    const outTargets = new Set();
    for (const m of html.matchAll(/<a\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi)) {
      const tag = m[0];
      const hm = tag.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
      if (!hm) continue;
      const href = (hm[1] ?? hm[2] ?? '').trim();
      if (!href || /^(mailto:|tel:|javascript:|#)/i.test(href)) continue;
      let targetPath = null;
      if (href.startsWith('/') && !href.startsWith('//')) {
        targetPath = href.split('#')[0].split('?')[0];
      } else if (/^https?:\/\/(?:www\.)?sweeprdeepblock\.com(?:\/|$|\?|#)/i.test(href)) {
        try {
          targetPath = new URL(href).pathname || '/';
        } catch {
          targetPath = null;
        }
      }
      if (!targetPath) continue;
      targetPath = targetPath.replace(/\/{2,}/g, '/');
      if (targetPath.length > 1 && targetPath.endsWith('/')) targetPath = targetPath.slice(0, -1);

      const relMatch = tag.match(/\brel\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
      const isNofollow = Boolean(relMatch && /\bnofollow\b/i.test(relMatch[1] ?? relMatch[2] ?? ''));

      if (isDisallowedUtility(targetPath) && !isNofollow) {
        results.htmlIssues.push({
          file: relSrc,
          type: 'followed_disallowed_utility_link',
          msg: `Followed link without rel="nofollow" points to robots-disallowed target: ${targetPath}`
        });
      } else if (isNofollow && canonicalPathSet.has(targetPath) && !isDisallowedUtility(targetPath)) {
        results.htmlIssues.push({
          file: relSrc,
          type: 'nofollow_on_sitemap_url',
          msg: `Internal rel="nofollow" points to indexable sitemap URL: ${targetPath}`
        });
      }

      if (!isNofollow && targetPath !== srcPath && canonicalPathSet.has(targetPath)) {
        followedInlinks.get(targetPath)?.add(srcPath);
        outTargets.add(targetPath);
      }
    }
    followedAdj.set(srcPath, [...outTargets]);
  }

  for (const p of canonicalPathSet) {
    if (p === '/') continue;
    const count = followedInlinks.get(p)?.size ?? 0;
    if (count < 4) {
      results.htmlIssues.push({
        file: p,
        type: 'weak_sitemap_inlinks',
        msg: `Canonical sitemap URL has only ${count} followed incoming sitemap link(s) (minimum 4 required)`
      });
    }
  }

  const bfsDepth = new Map([['/', 0]]);
  const bfsQueue = ['/'];
  while (bfsQueue.length > 0) {
    const cur = bfsQueue.shift();
    for (const nxt of followedAdj.get(cur) || []) {
      if (!bfsDepth.has(nxt)) {
        bfsDepth.set(nxt, bfsDepth.get(cur) + 1);
        bfsQueue.push(nxt);
      }
    }
  }
  for (const p of canonicalPathSet) {
    const d = bfsDepth.get(p);
    if (d === undefined || d > 3) {
      results.htmlIssues.push({
        file: p,
        type: 'excessive_click_depth',
        msg: `Canonical sitemap URL click depth is ${d === undefined ? 'unreachable' : d} (maximum 3 allowed)`
      });
    }
  }

  const privacyInlinks = followedInlinks.get('/privacy')?.size ?? 0;
  const glossaryInlinks = followedInlinks.get('/glossary')?.size ?? 0;
  const maxUtilityInlinks = Math.max(privacyInlinks, glossaryInlinks);
  for (const moneyRoute of ['/download', '/pricing', '/vs']) {
    const mCount = followedInlinks.get(moneyRoute)?.size ?? 0;
    if (mCount <= maxUtilityInlinks) {
      results.htmlIssues.push({
        file: moneyRoute,
        type: 'inverted_commercial_link_equity',
        msg: `Money page ${moneyRoute} (${mCount} inlinks) must strictly exceed /privacy (${privacyInlinks}) and /glossary (${glossaryInlinks})`
      });
    }
  }
} else {
  results.htmlIssues.push({ file: 'sitemap.xml', type: 'missing_sitemap', msg: 'sitemap.xml not found!' });
}

// Check robots.txt
const robotsPath = path.join(WEBSITE_DIR, 'robots.txt');
if (fs.existsSync(robotsPath)) {
  const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
  if (!robotsTxt.includes('Sitemap: https://sweeprdeepblock.com/sitemap.xml')) {
    results.htmlIssues.push({ file: 'robots.txt', type: 'missing_sitemap_directive', msg: 'robots.txt missing standard Sitemap URL' });
  }
  for (const [idx, rawLine] of robotsTxt.split(/\r?\n/).entries()) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    if (!/^(User-agent|Allow|Disallow|Sitemap|Crawl-delay):/i.test(line)) {
      results.htmlIssues.push({ file: 'robots.txt', type: 'invalid_rfc9309_directive', msg: `Line ${idx + 1} invalid RFC 9309 directive: "${line}"` });
    }
  }
  if (!robotsTxt.includes('Disallow: /extension-ux-prototype')) {
    results.htmlWarnings.push({ file: 'robots.txt', type: 'missing_prototype_disallow', msg: 'robots.txt missing Disallow: /extension-ux-prototype' });
  }
  if (!robotsTxt.includes('Disallow: /sweepr-vpn-concepts')) {
    results.htmlWarnings.push({ file: 'robots.txt', type: 'missing_vpn_concepts_disallow', msg: 'robots.txt missing Disallow: /sweepr-vpn-concepts' });
  }
  if (!robotsTxt.includes('User-agent: ClaudeBot') || !robotsTxt.includes('User-agent: GPTBot') || !robotsTxt.includes('User-agent: PerplexityBot')) {
    results.htmlWarnings.push({ file: 'robots.txt', type: 'missing_ai_crawlers', msg: 'robots.txt missing explicit directives for ClaudeBot, GPTBot, or PerplexityBot' });
  }
  // Ensure 0 URLs in sitemap.xml / sitemap-sites.xml conflict with robots.txt Disallow rules
  const disallowPrefixes = [];
  let activeAgent = '*';
  for (const rawLine of robotsTxt.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const uaMatch = line.match(/^User-agent:\s*(.+)$/i);
    if (uaMatch) {
      activeAgent = uaMatch[1].trim();
      continue;
    }
    const disMatch = line.match(/^Disallow:\s*(.+)$/i);
    if (disMatch && (activeAgent === '*' || /Googlebot/i.test(activeAgent))) {
      const prefix = disMatch[1].trim();
      if (prefix && prefix !== '/') disallowPrefixes.push(prefix);
    }
  }
  for (const u of sitemapUrls) {
    const urlPath = u.replace(/^https?:\/\/sweeprdeepblock\.com/i, '') || '/';
    for (const prefix of disallowPrefixes) {
      if (urlPath === prefix || urlPath.startsWith(prefix + '/') || (prefix.endsWith('/') && urlPath.startsWith(prefix))) {
        results.htmlIssues.push({
          file: 'sitemap.xml',
          type: 'sitemap_robots_disallow_conflict',
          msg: `Sitemap URL "${u}" conflicts with robots.txt "Disallow: ${prefix}"`
        });
      }
    }
  }
} else {
  results.htmlIssues.push({ file: 'robots.txt', type: 'missing_robots', msg: 'robots.txt not found!' });
}

// Check site.webmanifest
const manifestPath = path.join(WEBSITE_DIR, 'site.webmanifest');
if (fs.existsSync(manifestPath)) {
  try {
    const manifestJson = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    if (!manifestJson.name || !manifestJson.short_name || !manifestJson.icons) {
      results.htmlWarnings.push({ file: 'site.webmanifest', type: 'incomplete_manifest', msg: 'site.webmanifest missing name, short_name or icons' });
    }
  } catch (err) {
    results.htmlIssues.push({ file: 'site.webmanifest', type: 'invalid_manifest_json', msg: `site.webmanifest JSON error: ${err.message}` });
  }
} else {
  results.htmlWarnings.push({ file: 'site.webmanifest', type: 'missing_webmanifest', msg: 'site.webmanifest not found!' });
}

// Check pad.xml
const padPath = path.join(WEBSITE_DIR, 'pad.xml');
if (fs.existsSync(padPath)) {
  const padXml = fs.readFileSync(padPath, 'utf8');
  if (!padXml.includes('<Program_Name>') || !padXml.includes('<Program_Version>') || !padXml.includes('<Program_Cost_Other>')) {
    results.htmlIssues.push({ file: 'pad.xml', type: 'incomplete_pad_xml', msg: 'pad.xml missing standard PAD metadata fields' });
  }
} else {
  results.htmlIssues.push({ file: 'pad.xml', type: 'missing_pad_xml', msg: 'pad.xml not found!' });
}

// Verify legacy llms.txt / llms-full.txt remain retired (P0-3: deleted on disk & 410 Gone in server.js in favor of M2 /ai-info)
const llmsPath = path.join(WEBSITE_DIR, 'llms.txt');
const llmsFullPath = path.join(WEBSITE_DIR, 'llms-full.txt');
if (fs.existsSync(llmsPath)) {
  results.htmlWarnings.push({ file: 'llms.txt', type: 'legacy_llms_txt_present', msg: 'Legacy llms.txt still exists on disk (retired under P0-3 in favor of /ai-info)' });
}
if (fs.existsSync(llmsFullPath)) {
  results.htmlWarnings.push({ file: 'llms-full.txt', type: 'legacy_llms_full_txt_present', msg: 'Legacy llms-full.txt still exists on disk (retired under P0-3 in favor of /ai-info)' });
}

// Check indexing-queue.json
const queuePath = path.join(WEBSITE_DIR, 'indexing-queue.json');
if (fs.existsSync(queuePath)) {
  try {
    const queueJson = JSON.parse(fs.readFileSync(queuePath, 'utf8'));
    if (!queueJson.indexnow_key || !Array.isArray(queueJson.pending_urls)) {
      results.htmlWarnings.push({ file: 'indexing-queue.json', type: 'incomplete_indexing_queue', msg: 'indexing-queue.json missing indexnow_key or pending_urls array' });
    }
  } catch (err) {
    results.htmlIssues.push({ file: 'indexing-queue.json', type: 'invalid_queue_json', msg: `indexing-queue.json JSON error: ${err.message}` });
  }
} else {
  results.htmlWarnings.push({ file: 'indexing-queue.json', type: 'missing_indexing_queue', msg: 'indexing-queue.json not found!' });
}

// Server.js audit
const serverCode = fs.readFileSync(SERVER_PATH, 'utf8');
results.serverAudit = {
  hasBrotliCompression: serverCode.includes('createBrotliCompress') && serverCode.includes("'br'"),
  hasGzipCompression: serverCode.includes('createGzip') || serverCode.includes('zlib'),
  hasBrotliStreamErrorHandling: serverCode.includes("brotliStream.on('error'"),
  hasETagSupport: /etag/i.test(serverCode),
  hasIfNoneMatch: /if-none-match/i.test(serverCode),
  hasTrailingSlashRedirect: serverCode.includes('endsWith(\'/\')') || serverCode.includes('endsWith("/")'),
  hasHtmlExtensionRedirect: serverCode.includes('.html'),
  hasDynamicHtmlFallback: serverCode.includes('htmlCandidate') || serverCode.includes('directHtmlCandidate'),
  hasSecurityHeaders: serverCode.includes('Strict-Transport-Security') && serverCode.includes('X-Content-Type-Options'),
  hasXRobotsTagSupport: serverCode.includes('X-Robots-Tag'),
  hasExtendedStaticCaching: serverCode.includes('max-age=31536000') || serverCode.includes('max-age=604800'),
  hasBotHitTelemetry: serverCode.includes('BOT_UA_RE') && serverCode.includes('bot-hit'),
  hasPreconnectHeaders: serverCode.includes('rel=preconnect'),
  hasPreloadHeaders: serverCode.includes('rel=preload'),
  hasPrototypeNoIndex: serverCode.includes("'extension-ux-prototype.html'"),
  hasInstallerCleanAliases: serverCode.includes('SWEEPRDeepblockSetup.command') && serverCode.includes('sweepr-deepblock-extension.zip'),
  hasSecurityTxtRfc9116: serverCode.includes('security.txt') && serverCode.includes('/.well-known/security.txt'),
  hasVaryPreservation: serverCode.includes("headers['Vary']") && serverCode.includes('Accept-Encoding'),
  hasIdSigSupport: serverCode.includes('.idsig') && serverCode.includes('application/octet-stream'),
  hasLowercaseRedirect: serverCode.includes('pathname.toLowerCase()') && serverCode.includes('/[A-Z]/.test'),
  hasPageSpeedLighthouseTelemetry: serverCode.includes('chrome-lighthouse') && serverCode.includes('pagespeed'),
  hasConsolidatedNoIndexHeaderParity: serverCode.includes('isConsolidatedNoIndex') && serverCode.includes('__deepblockHtmlSeoCache'),
  hasFirstPartyGa4Proxy:
    serverCode.includes("pathname === '/metrics/js'") &&
    serverCode.includes("pathname === '/metrics/g/collect'") &&
    serverCode.includes("pathname === '/api/analytics/event'"),
  hasServerSideGa4PurchaseRelay: (() => {
    const orderHtmlPath = path.join(WEBSITE_DIR, 'order.html');
    const orderHtml = fs.existsSync(orderHtmlPath) ? fs.readFileSync(orderHtmlPath, 'utf8') : '';
    return (
      serverCode.includes('region1.google-analytics.com/g/collect') &&
      serverCode.includes("pathname === '/api/analytics/event'") &&
      serverCode.includes("gtag('event', 'purchase'") &&
      orderHtml.includes("gtag('event', 'purchase'") &&
      orderHtml.includes("sweeprTrackEvent('purchase'")
    );
  })(),
  hasNoOrderDraftRedirectTrap: !serverCode.includes('sweepr_order_draft_active=1(?:;|$)/.test')
};

if (!results.serverAudit.hasConsolidatedNoIndexHeaderParity) {
  results.htmlIssues.push({
    file: 'server.js',
    type: 'missing_consolidated_noindex_header_parity',
    msg: 'server.js must sync X-Robots-Tag and Link canonical headers with HTML <meta name="robots"> on consolidated noindex pages'
  });
}
if (!results.serverAudit.hasFirstPartyGa4Proxy) {
  results.htmlIssues.push({
    file: 'server.js',
    type: 'missing_first_party_ga4_proxy',
    msg: 'server.js must expose /metrics/js, /metrics/g/collect, and /api/analytics/event for first-party GA4 telemetry'
  });
}
if (!results.serverAudit.hasServerSideGa4PurchaseRelay) {
  results.htmlIssues.push({
    file: 'server.js',
    type: 'missing_server_side_ga4_purchase_relay',
    msg: 'server.js (/api/analytics/event + checkout success) and website/order.html must preserve genuine GA4 purchase telemetry to region1.google-analytics.com/g/collect'
  });
}
if (!results.serverAudit.hasNoOrderDraftRedirectTrap) {
  results.htmlIssues.push({
    file: 'server.js',
    type: 'order_draft_redirect_trap_detected',
    msg: 'server.js must not forcibly 302 redirect users with sweepr_order_draft_active=1 back to /order'
  });
}

// GA4 & Self-Blocking Regression Guard: Check extension/rules/tracker_params.json + static_ads_and_trackers.json & core funnel files
const staticRulesPath = path.join(ROOT_DIR, 'extension', 'rules', 'static_ads_and_trackers.json');
const trackerParamsRulesPath = path.join(ROOT_DIR, 'extension', 'rules', 'tracker_params.json');
if (fs.existsSync(staticRulesPath)) {
  try {
    const dnrRules = JSON.parse(fs.readFileSync(staticRulesPath, 'utf8'));
    const trackerParamsRules = fs.existsSync(trackerParamsRulesPath)
      ? JSON.parse(fs.readFileSync(trackerParamsRulesPath, 'utf8'))
      : [];
    const rule6 = trackerParamsRules.find((r) => r.id === 6) || dnrRules.find((r) => r.id === 6);
    const rule43 = dnrRules.find((r) => r.id === 43);
    const rule44 = dnrRules.find((r) => r.id === 44);
    if (!rule6?.condition?.excludedRequestDomains?.includes('sweeprdeepblock.com')) {
      results.htmlIssues.push({
        file: fs.existsSync(trackerParamsRulesPath) ? 'extension/rules/tracker_params.json' : 'extension/rules/static_ads_and_trackers.json',
        type: 'self_blocking_utm_rule_6',
        msg: 'Rule #6 (queryTransform removeParams) must exclude sweeprdeepblock.com in excludedRequestDomains'
      });
    }
    if (
      !rule43?.condition?.excludedInitiatorDomains?.includes('sweeprdeepblock.com') ||
      !rule44?.condition?.excludedInitiatorDomains?.includes('sweeprdeepblock.com')
    ) {
      results.htmlIssues.push({
        file: 'extension/rules/static_ads_and_trackers.json',
        type: 'self_blocking_ga4_rules_43_44',
        msg: 'Rules #43 (google-analytics.com) and #44 (googletagmanager.com) must exclude sweeprdeepblock.com in excludedInitiatorDomains'
      });
    }
  } catch (err) {
    results.htmlIssues.push({
      file: 'extension/rules/static_ads_and_trackers.json',
      type: 'invalid_static_dnr_json',
      msg: `Failed to parse static_ads_and_trackers.json: ${err.message}`
    });
  }
}

const navJsPath = path.join(WEBSITE_DIR, 'nav.js');
if (fs.existsSync(navJsPath)) {
  const navJs = fs.readFileSync(navJsPath, 'utf8');
  if (!navJs.includes('window.sweeprTrackEvent') || !navJs.includes('extension_install_started')) {
    results.htmlIssues.push({
      file: 'nav.js',
      type: 'missing_ga4_funnel_dispatcher',
      msg: 'website/nav.js must define window.sweeprTrackEvent and track extension_install_started'
    });
  }
  if (navJs.includes("window.location.replace('/order')")) {
    results.htmlIssues.push({
      file: 'nav.js',
      type: 'order_draft_redirect_trap_in_nav',
      msg: 'website/nav.js must not forcibly redirect visitors to /order via window.location.replace'
    });
  }
}

const funnelChecks = [
  { file: 'index.html', required: ['/metrics/js?id=G-01MNBQSL9K', 'heroLiveScannerCard', 'interactiveDemo'] },
  { file: 'order.html', required: ['/metrics/js?id=G-01MNBQSL9K', 'begin_checkout', 'order_payment_error', "'purchase'"] },
  { file: 'download.html', required: ['/metrics/js?id=G-01MNBQSL9K', 'addToBrowserBtn'] },
  { file: 'tools/test-lab.html', required: ['/metrics/js?id=G-01MNBQSL9K', 'test_lab_benchmark_completed'] },
  { file: 'pricing.html', required: ['/metrics/js?id=G-01MNBQSL9K', 'view_item_list'] }
];
for (const fc of funnelChecks) {
  const fp = path.join(WEBSITE_DIR, fc.file);
  if (fs.existsSync(fp)) {
    const content = fs.readFileSync(fp, 'utf8');
    for (const token of fc.required) {
      if (!content.includes(token)) {
        results.htmlIssues.push({
          file: fc.file,
          type: 'missing_ga4_funnel_token',
          msg: `${fc.file} is missing required GA4/CRO token: ${token}`
        });
      }
    }
  }
}
const downloadHtmlPath = path.join(WEBSITE_DIR, 'download.html');
if (fs.existsSync(downloadHtmlPath) && /sweeprTrackEvent\(\s*['"]extension_install_started/.test(fs.readFileSync(downloadHtmlPath, 'utf8'))) {
  results.htmlIssues.push({
    file: 'download.html',
    type: 'duplicate_install_event',
    msg: 'download.html must not fire extension_install_started; nav.js sends the single click event (TR-12)'
  });
}

console.log('\n=== AUDIT SUMMARY ===');
console.log(`Total HTML files scanned: ${results.pagesAnalyzed}`);
console.log(`Indexable pages: ${results.indexablePages}`);
console.log(`Non-indexable pages: ${results.nonIndexablePages}`);
console.log(`Total Errors / Issues: ${results.htmlIssues.length}`);
console.log(`Total Warnings / Non-Optimized: ${results.htmlWarnings.length}`);

console.log('\n--- Server Capabilities ---');
console.log(JSON.stringify(results.serverAudit, null, 2));

console.log('\n--- Issues Breakdown ---');
const issueTypes = {};
for (const i of results.htmlIssues) {
  issueTypes[i.type] = (issueTypes[i.type] || 0) + 1;
}
console.log('Issues by type:', issueTypes);

const warningTypes = {};
for (const w of results.htmlWarnings) {
  warningTypes[w.type] = (warningTypes[w.type] || 0) + 1;
}
console.log('Warnings by type:', warningTypes);

if (results.htmlIssues.length > 0) {
  console.log('\nSample Issues (first 10):');
  console.log(JSON.stringify(results.htmlIssues.slice(0, 10), null, 2));
}

if (results.htmlWarnings.length > 0) {
  console.log('\nSample Warnings (first 10):');
  console.log(JSON.stringify(results.htmlWarnings.slice(0, 10), null, 2));
}

if (results.htmlIssues.length > 0) {
  process.exit(1);
} else {
  console.log('\n[PASS] All Technical SEO, Crawlability, and PageSpeed checks passed with 100% compliance.');
}
