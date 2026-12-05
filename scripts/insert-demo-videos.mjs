#!/usr/bin/env node
/**
 * Sweepr DeepBlock: publish the real demo clips on /videos (roadmap action P1-35).
 *
 * The owner films each clip, puts <slug>.mp4, <slug>-poster.jpg and <slug>.vtt (and an
 * optional <slug>.webm) in website/media/, and fills in the "recorded" record for that clip
 * in scripts/demo-videos.json. This script then swaps the "not recorded yet" block for a
 * self-hosted player (preload="none", so no bytes load until play), adds a VideoObject with
 * the real upload date and length (TR-64), replaces the script with the real transcript from
 * the captions file, updates the hub badge and intro, and links the clip from its FAQ.
 * It never invents a clip: a page only changes when the files exist and the record is complete.
 *
 * Usage:
 *   node scripts/insert-demo-videos.mjs --check     list the state of every clip, change nothing
 *   node scripts/insert-demo-videos.mjs             publish or refresh recorded clips
 *   Options: --root <dir> (default: repo root), --manifest <file> (default: scripts/demo-videos.json)
 *
 * It does not touch sitemap.xml, IndexNow, robots, <title>, <h1>, meta tags, canonical or
 * breadcrumbs, and only writes inside website/videos/ and website/faq/.
 * Run scripts/video-launch-gate.mjs afterwards.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { hasMediaMagic } from './video-launch-gate.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? path.resolve(args[i + 1]) : fallback;
};
const ROOT = opt('--root', path.resolve(__dirname, '..'));
const MANIFEST = opt('--manifest', path.join(ROOT, 'scripts', 'demo-videos.json'));
const CHECK_ONLY = args.includes('--check');
const EXTENSION_VERSION = 'v1.4.1';
const SITE = 'https://sweeprdeepblock.com';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const UPLOAD_DATE_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$/;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const decode = (s) =>
  String(s)
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&rarr;/g, '→')
    .replace(/&amp;/g, '&');

export const isoDuration = (sec) => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${s || (!h && !m) ? `${s}S` : ''}`;
};
export const displayDuration = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

const media = (slug, suffix) => path.join(ROOT, 'website', 'media', `${slug}${suffix}`);

function ffprobeSeconds(file) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', file], { encoding: 'utf8' });
  if (r.error || r.status !== 0) return null;
  const n = Number(String(r.stdout).trim());
  return Number.isFinite(n) ? n : null;
}

let ffprobeNoted = false;
function problems(entry) {
  const r = entry.recorded;
  const out = [];
  const now = Date.now();
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(r.date || '');
  if (!d || Number.isNaN(Date.parse(`${r.date}T00:00:00Z`))) out.push('recorded.date must be YYYY-MM-DD');
  else if (Date.parse(`${r.date}T00:00:00Z`) > now) out.push('recorded.date is in the future');
  if (!UPLOAD_DATE_RE.test(r.uploadDate || '') || Number.isNaN(Date.parse(r.uploadDate))) {
    out.push('recorded.uploadDate must look like 2027-01-05T10:00:00+00:00');
  } else {
    if (Date.parse(r.uploadDate) > now) out.push('recorded.uploadDate is in the future');
    if (d && r.uploadDate.slice(0, 10) < r.date) out.push('recorded.uploadDate is before recorded.date');
  }
  if (!r.browser) out.push('recorded.browser is empty (e.g. "Chrome")');
  if (!r.os) out.push('recorded.os is empty (e.g. "Windows 11")');
  if (!/^\d+(\.\d+){1,3}$/.test(r.browserVersion || '')) out.push('recorded.browserVersion must look like 131.0.6778.86');
  if (!Number.isInteger(r.durationSeconds) || r.durationSeconds < 5 || r.durationSeconds > 900) out.push('recorded.durationSeconds must be a whole number from 5 to 900');
  for (const k of ['width', 'height']) if (!Number.isInteger(r[k]) || r[k] <= 0) out.push(`recorded.${k} must be a positive whole number`);
  const mp4 = media(entry.slug, '.mp4');
  if (!hasMediaMagic(mp4)) out.push(`missing or not an MP4 file: website/media/${entry.slug}.mp4`);
  if (fs.existsSync(media(entry.slug, '.webm')) && !hasMediaMagic(media(entry.slug, '.webm'))) out.push(`not a WebM file: website/media/${entry.slug}.webm`);
  if (!hasMediaMagic(media(entry.slug, '-poster.jpg'))) out.push(`missing or not a JPEG file: website/media/${entry.slug}-poster.jpg`);
  if (!hasMediaMagic(media(entry.slug, '.vtt'))) out.push(`missing or not WebVTT with at least 1 cue: website/media/${entry.slug}.vtt`);
  if (hasMediaMagic(mp4) && Number.isInteger(r.durationSeconds)) {
    const real = ffprobeSeconds(mp4);
    if (real === null) {
      if (!ffprobeNoted) console.log('NOTE            ffprobe not found; clip length not checked against the file');
      ffprobeNoted = true;
    } else if (Math.abs(real - r.durationSeconds) > 1) {
      out.push(`recorded.durationSeconds is ${r.durationSeconds} but the MP4 is ${real.toFixed(1)} s long`);
    }
  }
  return out;
}

function parseVtt(text) {
  const cues = [];
  const blocks = text.replace(/^﻿/, '').replace(/\r\n?/g, '\n').split(/\n{2,}/);
  for (const block of blocks) {
    const lines = block.split('\n');
    const i = lines.findIndex((l) => l.includes('-->'));
    if (i < 0) continue;
    const m = /^(?:(\d+):)?(\d{2}):(\d{2})\.\d{3}\s+-->/.exec(lines[i].trim());
    if (!m) continue;
    const start = Number(m[1] || 0) * 3600 + Number(m[2]) * 60 + Number(m[3]);
    const words = lines
      .slice(i + 1)
      .join(' ')
      .replace(/<[^>]*>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (words) cues.push({ start, text: decode(words) });
  }
  return cues;
}

function transcriptParas(cues) {
  const paras = [];
  for (const c of cues) {
    const last = paras[paras.length - 1];
    if (!last || c.start - last.start >= 15) paras.push({ start: c.start, text: c.text });
    else last.text += ` ${c.text}`;
  }
  return paras;
}

const mmss = (sec) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

// Markers are empty hidden spans, not HTML comments (the site keeps 0 HTML comments, test T1-14).
const marker = (name, side) => `<span hidden data-demo-marker="${name}-${side}"></span>`;

function replaceBlock(html, name, inner) {
  const re = new RegExp(`(${marker(name, 'start')})[\\s\\S]*?(${marker(name, 'end')})`);
  const m = re.exec(html);
  if (!m) throw new Error(`marker ${marker(name, 'start')} not found`);
  const lineStart = html.lastIndexOf('\n', m.index) + 1;
  const indent = html.slice(lineStart, m.index);
  const body = inner ? `\n${inner}\n${indent}` : `\n${indent}`;
  return html.slice(0, m.index) + m[1] + body + m[2] + html.slice(m.index + m[0].length);
}

function applyWatchPage(html, entry) {
  const r = entry.recorded;
  const slug = entry.slug;
  const [y, mo, d] = r.date.split('-').map(Number);
  const when = `${d} ${MONTHS[mo - 1]} ${y}`;
  const hasWebm = hasMediaMagic(media(slug, '.webm'));
  const i = '      ';
  const player = [
    `${i}<h2 class="text-xl font-extrabold text-gray-900">Watch the demo</h2>`,
    `${i}<figure class="m-0 space-y-2">`,
    `${i}  <div class="rounded-2xl overflow-hidden border border-gray-200 bg-gray-900" style="aspect-ratio:16/9;width:100%">`,
    `${i}    <video controls preload="none" playsinline poster="/media/${slug}-poster.jpg" width="${r.width}" height="${r.height}" style="width:100%;height:100%;display:block;object-fit:contain">`,
    ...(hasWebm ? [`${i}      <source src="/media/${slug}.webm" type="video/webm">`] : []),
    `${i}      <source src="/media/${slug}.mp4" type="video/mp4">`,
    `${i}      <track kind="captions" src="/media/${slug}.vtt" srclang="en" label="English" default>`,
    `${i}      <a href="/media/${slug}.mp4">Download the video (MP4)</a>`,
    `${i}    </video>`,
    `${i}  </div>`,
    `${i}  <figcaption class="text-xs text-gray-600 leading-relaxed">Recorded ${when} in ${esc(r.browser)} ${esc(r.browserVersion)} on ${esc(r.os)}, with Sweepr DeepBlock ${EXTENSION_VERSION}. Length ${displayDuration(r.durationSeconds)}.</figcaption>`,
    `${i}</figure>`
  ].join('\n');
  const paras = transcriptParas(parseVtt(fs.readFileSync(media(slug, '.vtt'), 'utf8')));
  const transcript = [
    `${i}<h2 id="transcriptHeading" class="text-xl font-extrabold text-gray-900">Transcript</h2>`,
    `${i}<div class="space-y-2.5 text-base text-gray-800 leading-relaxed">`,
    ...paras.map((p) => `${i}  <p class="m-0 max-w-prose">${mmss(p.start)}: ${esc(p.text)}</p>`),
    `${i}</div>`
  ].join('\n');

  let out = replaceBlock(html, 'status', '');
  out = replaceBlock(out, 'player', player);
  out = replaceBlock(out, 'transcript', transcript);

  const h1 = /<h1\b[^>]*>([\s\S]*?)<\/h1>/i.exec(out);
  const desc = /<meta\s+name="description"\s+content="([^"]*)"/i.exec(out);
  if (!h1 || !desc) throw new Error('h1 or meta description not found');
  const ldRe = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g;
  let done = false;
  out = out.replace(ldRe, (all, open, json, close) => {
    if (done) return all;
    let data;
    try {
      data = JSON.parse(json);
    } catch {
      return all;
    }
    if (!Array.isArray(data['@graph']) || !data['@graph'].some((n) => n['@type'] === 'BreadcrumbList')) return all;
    data['@graph'] = data['@graph'].filter((n) => n['@type'] !== 'VideoObject');
    data['@graph'].push({
      '@type': 'VideoObject',
      name: decode(h1[1].replace(/<[^>]*>/g, '').trim()),
      description: decode(desc[1]),
      thumbnailUrl: `${SITE}/media/${slug}-poster.jpg`,
      uploadDate: r.uploadDate,
      duration: isoDuration(r.durationSeconds),
      contentUrl: `${SITE}/media/${slug}.mp4`,
      width: r.width,
      height: r.height,
      inLanguage: 'en-GB'
    });
    done = true;
    return open + JSON.stringify(data) + close;
  });
  if (!done) throw new Error('JSON-LD block with the BreadcrumbList @graph not found');
  return out;
}

function applyHub(html, manifest, readySet) {
  let out = html;
  for (const entry of manifest.clips) {
    const live = readySet.has(entry.slug);
    const badge = live
      ? `<span data-demo-badge="${entry.slug}" class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">Video, ${displayDuration(entry.recorded.durationSeconds)}</span>`
      : `<span data-demo-badge="${entry.slug}" class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700">Script ready, not filmed yet</span>`;
    const re = new RegExp(`<span data-demo-badge="${entry.slug}"[^>]*>[^<]*</span>`);
    if (!re.test(out)) throw new Error(`hub badge for ${entry.slug} not found`);
    out = out.replace(re, () => badge);
  }
  const n = readySet.size;
  if (n > 0) {
    const text =
      n >= manifest.clips.length
        ? `Five short demos, filmed in my own Chrome, with my own voice. Each one has the full transcript.`
        : `I'm filming five short demos in my own Chrome, with my own voice. ${n} of 5 are up. The others have the script and the steps, so you can try them now.`;
    out = replaceBlock(out, 'hub-status', `      <p class="text-base text-gray-700 leading-relaxed max-w-prose">${text}</p>`);
  }
  return out;
}

function applyFaq(html, entry) {
  let out = html.replace(/[ \t]*<p data-demo-video-link[^>]*>[\s\S]*?<\/p>\n?/, '');
  const at = out.indexOf('<section aria-labelledby="nextStepHeading"');
  if (at < 0) throw new Error(`${entry.faq}: <section aria-labelledby="nextStepHeading"> not found`);
  const lineStart = out.lastIndexOf('\n', at) + 1;
  const indent = out.slice(lineStart, at);
  const block = `${indent}<p data-demo-video-link class="text-base text-gray-800 max-w-prose m-0"><a href="/videos/${entry.slug}" class="text-emerald-700 font-bold underline">${esc(entry.faqLinkText)} (${displayDuration(entry.recorded.durationSeconds)})</a></p>\n`;
  return out.slice(0, lineStart) + block + out.slice(lineStart);
}

function writeIfChanged(rel, next, prev) {
  const abs = path.resolve(ROOT, rel);
  const allowed = ['website/videos/', 'website/faq/'].some((d) => abs.startsWith(path.join(ROOT, d)));
  if (!allowed) throw new Error(`refusing to write outside website/videos or website/faq: ${rel}`);
  if (next !== prev) fs.writeFileSync(abs, next, 'utf8');
  return next !== prev;
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  const counts = { ready: 0, pending: 0, invalid: 0 };
  const ready = new Set();
  let failed = false;
  for (const entry of manifest.clips) {
    if (!entry.recorded) {
      counts.pending++;
      console.log(`PENDING         ${entry.slug}  -> film it, then fill "recorded" in ${path.relative(ROOT, MANIFEST)}`);
      continue;
    }
    const bad = problems(entry);
    if (bad.length) {
      counts.invalid++;
      failed = true;
      console.log(`INVALID         ${entry.slug}: ${bad.join('; ')}`);
      continue;
    }
    ready.add(entry.slug);
    counts.ready++;
    if (CHECK_ONLY) {
      console.log(`READY           ${entry.slug}`);
      continue;
    }
    const pagePrev = fs.readFileSync(path.join(ROOT, entry.file), 'utf8');
    const pageChanged = writeIfChanged(entry.file, applyWatchPage(pagePrev, entry), pagePrev);
    const faqPrev = fs.readFileSync(path.join(ROOT, entry.faq), 'utf8');
    const faqChanged = writeIfChanged(entry.faq, applyFaq(faqPrev, entry), faqPrev);
    console.log(`${pageChanged || faqChanged ? 'INSERTED ' : 'UNCHANGED'}       ${entry.slug}`);
  }
  if (!CHECK_ONLY && ready.size > 0) {
    const hubRel = 'website/videos/index.html';
    const hubPrev = fs.readFileSync(path.join(ROOT, hubRel), 'utf8');
    const hubChanged = writeIfChanged(hubRel, applyHub(hubPrev, manifest, ready), hubPrev);
    console.log(`${hubChanged ? 'UPDATED  ' : 'UNCHANGED'}       /videos hub (${ready.size} of ${manifest.clips.length} up)`);
  }
  console.log(`\nready: ${counts.ready}, pending: ${counts.pending}, invalid: ${counts.invalid}${CHECK_ONLY ? ' (check only, nothing changed)' : ''}`);
  if (!CHECK_ONLY && ready.size) console.log('Next: node scripts/video-launch-gate.mjs');
  process.exit(failed ? 1 : 0);
}

if (path.resolve(process.argv[1] || '') === fileURLToPath(import.meta.url)) {
  main();
}
