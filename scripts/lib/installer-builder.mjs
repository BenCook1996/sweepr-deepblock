import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT_DIR = path.resolve(__dirname, '..', '..');
export const DEFAULT_CSC_PATH = 'C:\\Windows\\Microsoft.NET\\Framework64\\v4.0.30319\\csc.exe';

export function sanitizeProdManifest(manifest) {
  const clone = JSON.parse(JSON.stringify(manifest));
  const isLocalPattern = (p) => /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?\//i.test(String(p || ''));
  if (Array.isArray(clone.host_permissions)) {
    clone.host_permissions = clone.host_permissions.filter((p) => !isLocalPattern(p));
  }
  if (clone.externally_connectable && Array.isArray(clone.externally_connectable.matches)) {
    clone.externally_connectable.matches = clone.externally_connectable.matches.filter((p) => !isLocalPattern(p));
  }
  return clone;
}

export function buildChromeWebStoreManifest(baseManifest, oauthClientId = process.env.GOOGLE_CHROME_EXT_CLIENT_ID) {
  const sanitized = sanitizeProdManifest(baseManifest);
  const clientId = String(oauthClientId || '').trim();
  const chromeManifest = {
    ...sanitized,
    default_locale: 'en',
    name: '__MSG_extName__',
    short_name: 'DeepBlock',
    description: '__MSG_extDescription__',
    minimum_chrome_version: '116',
    permissions: Array.from(new Set([...(sanitized.permissions || []), 'identity', 'identity.email'])),
    background: {
      service_worker: 'background.js'
    }
  };
  if (clientId) {
    chromeManifest.oauth2 = {
      client_id: clientId,
      scopes: ['https://www.googleapis.com/auth/userinfo.email']
    };
  } else {
    delete chromeManifest.oauth2;
  }
  delete chromeManifest.browser_specific_settings;
  return chromeManifest;
}

export function compileWindowsInstallerExe({
  rootDir = DEFAULT_ROOT_DIR,
  exePath = path.join(DEFAULT_ROOT_DIR, 'website', 'SWEEPRDeepblockSetup.exe'),
  zipPath = path.join(DEFAULT_ROOT_DIR, 'website', 'sweepr-deepblock-extension.zip'),
  csPath = path.join(DEFAULT_ROOT_DIR, 'installer', 'SWEEPRDeepblockSetup.cs'),
  iconPath = path.join(DEFAULT_ROOT_DIR, 'installer', 'app.ico'),
  manifestPath = path.join(DEFAULT_ROOT_DIR, 'installer', 'app.manifest'),
  cscPath = DEFAULT_CSC_PATH
} = {}) {
  if (process.platform !== 'win32') {
    throw new Error(`compileWindowsInstallerExe requires Windows (current platform: ${process.platform})`);
  }
  if (!fs.existsSync(cscPath)) {
    throw new Error(`csc.exe not found at ${cscPath}`);
  }
  if (!fs.existsSync(csPath)) {
    throw new Error(`Installer C# source not found at ${csPath}`);
  }
  if (!fs.existsSync(zipPath)) {
    throw new Error(`Embedded extension ZIP not found at ${zipPath}`);
  }

  fs.mkdirSync(path.dirname(exePath), { recursive: true });

  const args = [
    '/nologo',
    '/target:winexe',
    `/out:${exePath}`,
    '/optimize+',
    ...(fs.existsSync(iconPath) ? [`/win32icon:${iconPath}`] : []),
    ...(fs.existsSync(manifestPath) ? [`/win32manifest:${manifestPath}`] : []),
    `/resource:${zipPath},SWEEPRDeepblock.Extension.zip`,
    '/reference:System.IO.Compression.dll',
    '/reference:System.IO.Compression.FileSystem.dll',
    '/reference:System.Windows.Forms.dll',
    '/reference:System.Drawing.dll',
    csPath
  ];

  try {
    execFileSync(cscPath, args, {
      cwd: rootDir,
      encoding: 'utf8',
      stdio: 'pipe'
    });
  } catch (err) {
    const stdout = String(err?.stdout || '').trim();
    const stderr = String(err?.stderr || '').trim();
    const details = [stdout, stderr].filter(Boolean).join('\n');
    throw new Error(
      `csc.exe failed (exit ${err?.status ?? 'unknown'}) compiling ${exePath}: ${details || err.message}`
    );
  }

  if (!fs.existsSync(exePath)) {
    throw new Error(`csc.exe exited 0 but output file missing: ${exePath}`);
  }

  return {
    exePath,
    bytes: fs.statSync(exePath).size
  };
}
