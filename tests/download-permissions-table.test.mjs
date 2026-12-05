import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { buildChromeWebStoreManifest } from '../scripts/lib/installer-builder.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(path.join(root, rel), 'utf8');

const manifest = JSON.parse(read('extension/manifest.json'));
const downloadHtml = read('website/download.html');
const indexHtml = read('website/index.html');
const buildScript = read('scripts/build-store-packages.mjs');

const SETUP_WITH_NOTE = [
  'arc-browser-windows-mac',
  'brave-browser-deepstealth',
  'chromium-linux-ubuntu',
  'floorp-browser-firefox-fork',
  'google-chrome-manifest-v3',
  'kiwi-browser-android',
  'librewolf-hardened-firefox',
  'microsoft-edge-windows-11',
  'mozilla-firefox-desktop-android',
  'opera-gx-gaming-browser',
  'orion-browser-macos-ios',
  'ungoogled-chromium-mv3',
  'vivaldi-power-user-browser',
  'waterfox-privacy-browser',
  'zen-browser-privacy-tabs'
];
const SETUP_PROTECTED = ['thorium-chromium-browser', 'brave-macos-apple-silicon'];

function permissionsSection() {
  const m = downloadHtml.match(/<section id="permissions"[\s\S]*?<\/section>/);
  assert.ok(m, 'download.html must contain <section id="permissions">');
  return m[0];
}

function decode(s) {
  return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

function permissionNote(html) {
  const m = html.match(/<p id="permissionNote"[\s\S]*?<\/p>/);
  assert.ok(m, 'page must contain <p id="permissionNote">');
  return m[0];
}

test('permission table matches manifest.json exactly', () => {
  const expected = new Set([
    ...(manifest.permissions || []),
    ...(manifest.optional_permissions || []),
    ...(manifest.host_permissions || [])
  ]);
  const found = [...permissionsSection().matchAll(/data-permission="([^"]+)"/g)].map((x) => decode(x[1]));
  const foundSet = new Set(found);
  assert.equal(found.length, foundSet.size, 'no duplicate rows');
  const missing = [...expected].filter((p) => !foundSet.has(p));
  const extra = [...foundSet].filter((p) => !expected.has(p));
  assert.deepEqual(missing, [], 'permissions in manifest but missing from table');
  assert.deepEqual(extra, [], 'permissions in table but not in manifest');
});

test('optional permissions are marked optional', () => {
  const section = permissionsSection();
  for (const perm of manifest.optional_permissions || []) {
    const rowRe = new RegExp(`<tr data-permission="${perm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>[\\s\\S]*?</tr>`);
    const row = section.match(rowRe);
    assert.ok(row, `row for ${perm}`);
    assert.match(row[0], /data-optional="true"/);
    assert.match(row[0], /\(optional\)/);
  }
});

test('permission notes link to the table', () => {
  assert.match(permissionNote(downloadHtml), /href="#permissions"/);
  assert.match(permissionNote(indexHtml), /href="\/download#permissions"/);
});

test('only the 15 non-protected setup pages link to the table', () => {
  for (const slug of SETUP_WITH_NOTE) {
    const html = read(`website/setup/${slug}.html`);
    assert.equal(html.split('href="/download#permissions"').length - 1, 1, slug);
  }
  for (const slug of SETUP_PROTECTED) {
    const html = read(`website/setup/${slug}.html`);
    assert.ok(!html.includes('href="/download#permissions"'), `${slug} is protected and must not change`);
  }
});

test('new copy has no em-dashes or false privacy claims', () => {
  const chunks = [permissionsSection(), permissionNote(downloadHtml), permissionNote(indexHtml)];
  for (const slug of SETUP_WITH_NOTE) {
    const line = read(`website/setup/${slug}.html`).split('\n').find((l) => l.includes('href="/download#permissions"'));
    assert.ok(line, slug);
    chunks.push(line);
  }
  for (const c of chunks) {
    assert.ok(!c.includes('—'), 'no em-dash');
    assert.ok(!/nothing leaves your browser/i.test(c), 'no "Nothing leaves your browser"');
    assert.ok(!/zero telemetry/i.test(c), 'no "zero telemetry"');
  }
});

// Per-store manifests: Chrome is built by buildChromeWebStoreManifest (also used for
// the website ZIP); Edge, Firefox, Opera and Safari strip permissions in
// scripts/build-store-packages.mjs. Work out what each store strips from the build
// script itself, so the table notes fail this test if the builds change.
function allPerms(m) {
  return new Set([...(m.permissions || []), ...(m.optional_permissions || []), ...(m.host_permissions || [])]);
}

function storeSection(startMarker, endMarker) {
  const start = buildScript.indexOf(startMarker);
  assert.ok(start >= 0, `build script section ${startMarker}`);
  const end = endMarker ? buildScript.indexOf(endMarker, start) : buildScript.length;
  assert.ok(end > start, `build script section end ${endMarker}`);
  return buildScript.slice(start, end);
}

function strippedIn(section) {
  const out = new Set();
  for (const m of section.matchAll(/p !== '([^']+)'/g)) out.add(m[1]);
  const set = section.match(/DisallowedPerms = new Set\(\[([^\]]*)\]\)/);
  if (set) for (const m of set[1].matchAll(/'([^']+)'/g)) out.add(m[1]);
  return out;
}

function expectedStoreNotes() {
  const base = allPerms(manifest);
  const chrome = allPerms(buildChromeWebStoreManifest(manifest, 'test-client-id'));
  const stores = {
    edge: strippedIn(storeSection('// 1b. Build Microsoft Edge', '// 2. Build Mozilla Firefox')),
    firefox: strippedIn(storeSection('// 2. Build Mozilla Firefox', '// 3. Build Opera')),
    opera: strippedIn(storeSection('// 3. Build Opera', '// 4. Build Apple Safari')),
    safari: strippedIn(storeSection('// 4. Build Apple Safari', null))
  };
  const others = Object.keys(stores);
  const notes = {};
  for (const perm of base) {
    assert.ok(chrome.has(perm), `${perm} must be in the Chrome Web Store build`);
    const missingFrom = others.filter((s) => stores[s].has(perm));
    if (missingFrom.length === 0) continue;
    if (missingFrom.length === others.length) notes[perm] = 'chrome-only';
    else if (missingFrom.length === 1) notes[perm] = `not-${missingFrom[0]}`;
    else notes[perm] = `not-${missingFrom.sort().join('-')}`;
  }
  return notes;
}

const STORE_NOTE_TEXT = {
  'chrome-only': 'Only in the Chrome Web Store version, my Windows installer and my ZIP download',
  'not-opera': 'Not in the Opera version',
  'not-safari': 'Not in the Safari version'
};

test('rows say which store versions leave a permission out', () => {
  const notes = expectedStoreNotes();
  assert.deepEqual(notes, {
    identity: 'chrome-only',
    'identity.email': 'chrome-only',
    declarativeNetRequestWithHostAccess: 'not-opera',
    clipboardRead: 'not-safari'
  }, 'per-store builds changed: update the table notes and this expectation');
  const section = permissionsSection();
  const rows = [...section.matchAll(/<tr data-permission="([^"]+)"[\s\S]*?<\/tr>/g)];
  assert.equal(rows.length, allPerms(manifest).size);
  for (const [row, rawPerm] of rows) {
    const perm = decode(rawPerm);
    const tags = [...row.matchAll(/data-stores="([^"]+)"/g)].map((x) => x[1]);
    if (notes[perm]) {
      assert.deepEqual(tags, [notes[perm]], `${perm} needs data-stores="${notes[perm]}"`);
      assert.ok(row.includes(STORE_NOTE_TEXT[notes[perm]]), `${perm} needs visible text "${STORE_NOTE_TEXT[notes[perm]]}"`);
    } else {
      assert.deepEqual(tags, [], `${perm} is in every store build and must not carry a store note`);
    }
  }
});

test('email notes name the Chrome Web Store version, Windows installer and ZIP, not "some browsers"', () => {
  const chunks = [permissionNote(downloadHtml)];
  for (const slug of SETUP_WITH_NOTE) {
    chunks.push(read(`website/setup/${slug}.html`).split('\n').find((l) => l.includes('href="/download#permissions"')));
  }
  for (const c of chunks) {
    assert.ok(!/some browsers also list your email/i.test(c), 'vague email sentence removed');
    assert.match(c, /The Chrome Web Store version, my Windows installer and my ZIP download also ask to see your email address\./);
  }
});
