#!/usr/bin/env node
/**
 * Sweepr DeepBlock: /videos launch gate (roadmap action P1-35, tribunal TR-63 and TR-64).
 *
 * Rule: no VideoObject, and no /videos URL in a sitemap or the IndexNow queue, until the
 * page has a real, self-hosted video file. A VideoObject without a real file is always an
 * error, sitemap or not.
 *
 * Disk checks (always):
 *   - every website/videos/*.html (not index.html) with a VideoObject must point its
 *     contentUrl at an existing website/media/<slug>.mp4|webm with the right magic bytes,
 *     its thumbnailUrl at an existing JPEG/WebP, have a valid uploadDate and duration,
 *     and the page must hold a <video> with that <source> and a captions <track> that exists.
 *   - every /videos URL in website/sitemap*.xml or website/indexing-queue.json must be a
 *     passing page (the /videos hub needs at least one passing page).
 * HTTP check (only with --base-url, which the owner passes himself; there is no default):
 *   - HEAD each passing contentUrl and require 200/206 with Content-Type video/*.
 *
 * Usage:
 *   node scripts/video-launch-gate.mjs [--root <dir>] [--base-url <url>] [--json]
 * Exit 1 when there is any problem.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://sweeprdeepblock.com';
const CONTENT_URL_RE = /^https:\/\/sweeprdeepblock\.com\/media\/([a-z0-9-]+\.(?:mp4|webm))$/;
const THUMB_URL_RE = /^https:\/\/sweeprdeepblock\.com\/media\/([a-z0-9-]+\.(?:jpe?g|webp))$/;
const UPLOAD_DATE_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$/;
const DURATION_RE = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/;

function readHead(file, n) {
  try {
    const fd = fs.openSync(file, 'r');
    try {
      const buf = Buffer.alloc(n);
      const got = fs.readSync(fd, buf, 0, n, 0);
      return buf.subarray(0, got);
    } finally {
      fs.closeSync(fd);
    }
  } catch {
    return null;
  }
}

/** True when the file exists and its first bytes match the media type of its extension. */
export function hasMediaMagic(file) {
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return false;
  const ext = path.extname(file).toLowerCase();
  const head = readHead(file, 16);
  if (!head) return false;
  if (ext === '.mp4') return head.length >= 8 && head.toString('ascii', 4, 8) === 'ftyp';
  if (ext === '.webm') return head.length >= 4 && head[0] === 0x1a && head[1] === 0x45 && head[2] === 0xdf && head[3] === 0xa3;
  if (ext === '.jpg' || ext === '.jpeg') return head.length >= 3 && head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
  if (ext === '.webp') return head.length >= 12 && head.toString('ascii', 0, 4) === 'RIFF' && head.toString('ascii', 8, 12) === 'WEBP';
  if (ext === '.vtt') {
    const text = fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
    return /^WEBVTT(?:[ \t][^\n]*)?\r?\n/.test(text + '\n') && /\d{2}:\d{2}(?::\d{2})?\.\d{3}\s+-->\s+\d{2}:\d{2}(?::\d{2})?\.\d{3}/.test(text);
  }
  return false;
}

/** Every VideoObject node in a page's JSON-LD blocks (top level, arrays and @graph). */
export function videoObjectsIn(html) {
  const out = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) return node.forEach(walk);
    const t = node['@type'];
    if (t === 'VideoObject' || (Array.isArray(t) && t.includes('VideoObject'))) out.push(node);
    if (node['@graph']) walk(node['@graph']);
  };
  while ((m = re.exec(html))) {
    try {
      walk(JSON.parse(m[1]));
    } catch {
      if (/VideoObject/.test(m[1])) out.push({ __unparsable: true });
    }
  }
  // A VideoObject in microdata or text that JSON-LD parsing missed still counts.
  if (!out.length && /VideoObject/.test(html)) out.push({ __unparsable: true });
  return out;
}

function durationSeconds(iso) {
  const m = DURATION_RE.exec(String(iso || ''));
  if (!m || iso === 'PT') return 0;
  return Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0);
}

function pageProblems(root, slug, html) {
  const problems = [];
  const nodes = videoObjectsIn(html);
  for (const v of nodes) {
    if (v.__unparsable) {
      problems.push(`/videos/${slug}: VideoObject found but not in valid JSON-LD`);
      continue;
    }
    const cm = CONTENT_URL_RE.exec(String(v.contentUrl || ''));
    if (!cm) {
      problems.push(`/videos/${slug}: VideoObject contentUrl must be ${SITE}/media/<file>.mp4|webm (got ${JSON.stringify(v.contentUrl || null)})`);
    } else {
      const local = path.join(root, 'website', 'media', cm[1]);
      if (!hasMediaMagic(local)) problems.push(`/videos/${slug}: contentUrl has no real video file at website/media/${cm[1]} (TR-63)`);
      const srcPath = `/media/${cm[1]}`;
      const videoTag = /<video\b[\s\S]*?<\/video>/i.exec(html);
      if (!videoTag) problems.push(`/videos/${slug}: page has a VideoObject but no <video> element`);
      else {
        if (!videoTag[0].includes(`src="${srcPath}"`)) problems.push(`/videos/${slug}: <video> has no <source src="${srcPath}">`);
        const track = /<track\b[^>]*kind="captions"[^>]*>/i.exec(videoTag[0]);
        const trackSrc = track && /src="\/media\/([a-z0-9-]+\.vtt)"/.exec(track[0]);
        if (!trackSrc) problems.push(`/videos/${slug}: <video> has no captions <track> under /media/`);
        else if (!hasMediaMagic(path.join(root, 'website', 'media', trackSrc[1]))) problems.push(`/videos/${slug}: captions file website/media/${trackSrc[1]} is missing or not WebVTT`);
      }
    }
    const tm = THUMB_URL_RE.exec(String(v.thumbnailUrl || ''));
    if (!tm) problems.push(`/videos/${slug}: VideoObject thumbnailUrl must be ${SITE}/media/<file>.jpg|webp`);
    else if (!hasMediaMagic(path.join(root, 'website', 'media', tm[1]))) problems.push(`/videos/${slug}: thumbnail website/media/${tm[1]} is missing or not a JPEG/WebP`);
    const ud = String(v.uploadDate || '');
    if (!UPLOAD_DATE_RE.test(ud) || Number.isNaN(Date.parse(ud))) problems.push(`/videos/${slug}: uploadDate must be ISO 8601 with a time zone`);
    else if (Date.parse(ud) > Date.now()) problems.push(`/videos/${slug}: uploadDate is in the future`);
    if (durationSeconds(v.duration) <= 0) problems.push(`/videos/${slug}: duration must be a non-zero ISO 8601 duration like PT1M5S`);
  }
  return { hasVideo: nodes.length > 0, problems };
}

function routesInLaunchFiles(root) {
  const found = [];
  const web = path.join(root, 'website');
  let files = [];
  try {
    files = fs.readdirSync(web).filter((f) => /^sitemap.*\.xml$/i.test(f));
  } catch {
    files = [];
  }
  for (const f of files) {
    const xml = fs.readFileSync(path.join(web, f), 'utf8');
    for (const m of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)) found.push({ url: m[1], file: `website/${f}` });
  }
  const queue = path.join(web, 'indexing-queue.json');
  if (fs.existsSync(queue)) {
    const walk = (node) => {
      if (typeof node === 'string') {
        if (node.includes('/videos')) found.push({ url: node, file: 'website/indexing-queue.json' });
      } else if (node && typeof node === 'object') {
        Object.values(node).forEach(walk);
      }
    };
    try {
      walk(JSON.parse(fs.readFileSync(queue, 'utf8')));
    } catch {
      const raw = fs.readFileSync(queue, 'utf8');
      for (const m of raw.matchAll(/[^"'\s]*\/videos[^"'\s,]*/g)) found.push({ url: m[0], file: 'website/indexing-queue.json' });
    }
  }
  const out = [];
  for (const { url, file } of found) {
    let p = url;
    try {
      p = new URL(url, SITE).pathname;
    } catch {
      /* keep raw */
    }
    p = p.replace(/\/+$/, '').replace(/\.html$/, '').toLowerCase();
    if (p === '/videos' || p === '/videos/index' || p.startsWith('/videos/')) out.push({ route: p === '/videos/index' ? '/videos' : p, file });
  }
  return out;
}

export function checkVideoLaunchGate({ root = path.resolve(__dirname, '..') } = {}) {
  const problems = [];
  const passing = [];
  const pending = [];
  const dir = path.join(root, 'website', 'videos');
  const pages = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.html') && f !== 'index.html').sort() : [];
  for (const f of pages) {
    const slug = f.replace(/\.html$/, '');
    const html = fs.readFileSync(path.join(dir, f), 'utf8');
    const r = pageProblems(root, slug, html);
    if (!r.hasVideo) pending.push(slug);
    else if (r.problems.length) problems.push(...r.problems);
    else passing.push(slug);
  }
  const hubPath = path.join(dir, 'index.html');
  if (fs.existsSync(hubPath)) {
    const hub = pageProblems(root, 'index', fs.readFileSync(hubPath, 'utf8'));
    if (hub.hasVideo) problems.push('/videos: the hub must not carry a VideoObject (TR-64)');
  }
  for (const { route, file } of routesInLaunchFiles(root)) {
    if (route === '/videos') {
      if (!passing.length) problems.push(`/videos is in ${file} but no /videos page has a real video file (TR-63)`);
    } else {
      const slug = route.slice('/videos/'.length);
      if (!passing.includes(slug)) problems.push(`${route} is in ${file} but has no real video file (TR-63)`);
    }
  }
  return { ok: problems.length === 0, problems, passing, pending };
}

async function httpCheck(root, baseUrl, passing) {
  const problems = [];
  for (const slug of passing) {
    const html = fs.readFileSync(path.join(root, 'website', 'videos', `${slug}.html`), 'utf8');
    for (const v of videoObjectsIn(html)) {
      const cm = CONTENT_URL_RE.exec(String(v.contentUrl || ''));
      if (!cm) continue;
      const url = new URL(`/media/${cm[1]}`, baseUrl).toString();
      try {
        const res = await fetch(url, { method: 'HEAD', redirect: 'manual' });
        const type = String(res.headers.get('content-type') || '');
        if (![200, 206].includes(res.status) || !type.toLowerCase().startsWith('video/')) {
          problems.push(`/videos/${slug}: HEAD ${url} gave ${res.status} ${type || '(no content-type)'}; need 200/206 video/* (TR-63)`);
        }
      } catch (err) {
        problems.push(`/videos/${slug}: HEAD ${url} failed: ${err.message}`);
      }
    }
  }
  return problems;
}

async function main() {
  const args = process.argv.slice(2);
  const opt = (name) => {
    const i = args.indexOf(name);
    return i >= 0 && args[i + 1] ? args[i + 1] : null;
  };
  const root = opt('--root') ? path.resolve(opt('--root')) : path.resolve(__dirname, '..');
  const baseUrl = opt('--base-url');
  const result = checkVideoLaunchGate({ root });
  if (baseUrl) {
    if (!/^https?:\/\//.test(baseUrl)) {
      result.problems.push(`--base-url must start with http:// or https:// (got ${baseUrl})`);
    } else {
      result.problems.push(...(await httpCheck(root, baseUrl, result.passing)));
    }
    result.ok = result.problems.length === 0;
  }
  if (args.includes('--json')) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    for (const s of result.passing) console.log(`PASS     /videos/${s}`);
    for (const s of result.pending) console.log(`PENDING  /videos/${s} (no video yet; must stay out of sitemap and IndexNow)`);
    for (const p of result.problems) console.log(`FAIL     ${p}`);
    console.log(`\npassing: ${result.passing.length}, pending: ${result.pending.length}, problems: ${result.problems.length}${baseUrl ? `, http checked against ${baseUrl}` : ''}`);
  }
  process.exit(result.ok ? 0 : 1);
}

if (path.resolve(process.argv[1] || '') === fileURLToPath(import.meta.url)) {
  main();
}
