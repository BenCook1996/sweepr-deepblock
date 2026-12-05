export const DEEPBLOCK_ANDROID_HTML = `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<title>Sweepr DeepBlock for Android</title>
<style>
  :root[data-theme="light"] {
    --bg: #f8fafc;
    --card: #ffffff;
    --card-sub: #f1f5f9;
    --glass: rgba(255, 255, 255, 0.94);
    --text: #0f172a;
    --text-sub: #334155;
    --muted: #64748b;
    --border: #e2e8f0;
    --border-strong: #cbd5e1;
    --accent: #059669;
    --accent-bright: #10b981;
    --accent-soft: #d1fae5;
    --accent-fg: #065f46;
    --accent-border: #10b981;
    --orb-off-bg: linear-gradient(145deg, #ffffff, #f1f5f9);
    --orb-off-border: #cbd5e1;
    --orb-off-text: #0f172a;
    --orb-off-ring: rgba(148, 163, 184, 0.14);
    --orb-on-bg: radial-gradient(circle at 30% 30%, #10b981, #059669);
    --orb-on-border: #34d399;
    --orb-on-text: #ffffff;
    --orb-on-ring: rgba(16, 185, 129, 0.16);
    --shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
    --input-bg: #ffffff;
  }

  :root[data-theme="dark"] {
    --bg: #070b14;
    --card: #0f172a;
    --card-sub: #1e293b;
    --glass: rgba(15, 23, 42, 0.94);
    --text: #f8fafc;
    --text-sub: #cbd5e1;
    --muted: #94a3b8;
    --border: rgba(148, 163, 184, 0.16);
    --border-strong: rgba(148, 163, 184, 0.32);
    --accent: #10b981;
    --accent-bright: #34d399;
    --accent-soft: rgba(16, 185, 129, 0.16);
    --accent-fg: #34d399;
    --accent-border: rgba(52, 211, 153, 0.45);
    --orb-off-bg: linear-gradient(145deg, #1e293b, #0f172a);
    --orb-off-border: #334155;
    --orb-off-text: #f8fafc;
    --orb-off-ring: rgba(148, 163, 184, 0.1);
    --orb-on-bg: radial-gradient(circle at 30% 30%, #34d399, #059669);
    --orb-on-border: #6ee7b7;
    --orb-on-text: #022c22;
    --orb-on-ring: rgba(16, 185, 129, 0.22);
    --shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
    --input-bg: #090d16;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Inter, sans-serif;
    -webkit-tap-highlight-color: transparent;
  }

  .mono {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-variant-numeric: tabular-nums;
  }

  body {
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    padding: 66px 16px 86px;
    display: flex;
    flex-direction: column;
    transition: background 0.2s ease, color 0.2s ease;
    user-select: none;
  }

  .topbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 58px;
    background: var(--glass);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 14px;
    z-index: 100;
  }
  .topbar-left { display: flex; align-items: center; gap: 10px; }
  .icon-btn {
    width: 38px;
    height: 38px;
    border-radius: 11px;
    border: 1px solid var(--border);
    background: var(--card);
    color: var(--text);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .brand { display: flex; align-items: center; gap: 8px; font-weight: 900; font-size: 16px; letter-spacing: -0.02em; }
  .logo {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    background: linear-gradient(135deg, #10b981, #059669);
    color: #fff;
    font-weight: 900;
    font-size: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .topbar-right { display: flex; align-items: center; gap: 8px; }

  .drawer-backdrop { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.45); z-index: 140; display: none; }
  .drawer-backdrop.open { display: block; }
  .drawer {
    position: fixed;
    top: 58px;
    left: 12px;
    right: 12px;
    background: var(--card);
    border: 1px solid var(--border-strong);
    border-radius: 20px;
    padding: 10px;
    z-index: 150;
    box-shadow: var(--shadow);
    display: none;
    flex-direction: column;
    gap: 4px;
  }
  .drawer.open { display: flex; }
  .drawer-item {
    border: none;
    background: transparent;
    color: var(--text);
    padding: 12px 14px;
    border-radius: 12px;
    font-size: 13.5px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    text-align: left;
  }
  .drawer-item.active, .drawer-item:hover { background: var(--card-sub); }

  .view {
    display: none;
    flex-direction: column;
    flex: 1;
    max-width: 460px;
    width: 100%;
    margin: 0 auto;
    gap: 14px;
  }
  .view.active { display: flex; }

  /* Concept 3 Tactile Power Orb Home */
  .c3-status-header { text-align: center; padding-top: 10px; }
  .c3-status-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 900;
    padding: 5px 14px;
    border-radius: 999px;
    background: var(--accent-soft);
    color: var(--accent-fg);
    border: 1px solid var(--accent-border);
    letter-spacing: 0.04em;
  }
  .c3-headline { font-size: 22px; font-weight: 900; margin-top: 12px; letter-spacing: -0.02em; }
  .c3-subline { font-size: 13px; color: var(--muted); font-weight: 600; margin-top: 4px; }


  .c3-bottom-deck { display: flex; flex-direction: column; gap: 10px; margin-top: auto; }
  .c3-metrics-row { display: grid; grid-template-columns: 1fr; gap: 10px; }
  .c3-metric-box {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 11px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    font-weight: 700;
  }

  .card { background: var(--card); border: 1px solid var(--border); border-radius: 22px; padding: 18px; box-shadow: var(--shadow); }
  .input {
    width: 100%;
    padding: 12px 14px;
    border-radius: 13px;
    border: 1px solid var(--border-strong);
    background: var(--input-bg);
    color: var(--text);
    font-size: 13.5px;
    margin-top: 8px;
  }
  .btn-primary {
    width: 100%;
    padding: 14px;
    border-radius: 14px;
    border: none;
    background: linear-gradient(135deg, #10b981, #059669);
    color: #fff;
    font-weight: 900;
    font-size: 14px;
    margin-top: 12px;
    cursor: pointer;
  }

  .bottom-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 68px;
    background: var(--glass);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-top: 1px solid var(--border);
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    padding: 6px 10px 10px;
    gap: 6px;
    z-index: 100;
  }
  .nav-tab {
    border: none;
    background: transparent;
    color: var(--muted);
    border-radius: 13px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 800;
    cursor: pointer;
  }
  .nav-tab.active { color: var(--accent-fg); background: var(--accent-soft); }
  .c3-cta { display: block; text-align: center; text-decoration: none; }
  .c3-help { font-size: 13px; color: var(--text-sub); line-height: 1.5; text-align: center; }
  .c3-help a { color: var(--text); font-weight: 700; text-decoration: underline; }
  .legal-links { display: flex; justify-content: center; gap: 20px; padding: 14px 0 4px; font-size: 13px; }
  .legal-links a { color: var(--text); font-weight: 700; text-decoration: underline; min-height: 44px; display: inline-flex; align-items: center; }
</style>
</head>
<body>

  <header class="topbar">
    <div class="topbar-left">
      <button class="icon-btn" onclick="toggleDrawer()" aria-label="Menu">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
      <div class="brand">
        <div class="logo">S</div>
        <span>Sweepr <span style="color:var(--accent)">DeepBlock</span></span>
      </div>
    </div>
    <div class="topbar-right">
      <button class="icon-btn" onclick="toggleTheme()" aria-label="Toggle Light/Dark Mode">
        <svg id="iconSun" style="display:none" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
        <svg id="iconMoon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      </button>
    </div>
  </header>

  <div id="drawerBackdrop" class="drawer-backdrop" onclick="closeDrawer()"></div>
  <nav id="drawerMenu" class="drawer">
    <button class="drawer-item active" data-drawer="home" onclick="switchTab('home')"><span>Companion Status</span><span style="font-size:11px;color:var(--muted)">Home</span></button>
    <button class="drawer-item" data-drawer="filters" onclick="switchTab('filters')"><span>Firefox &amp; Coverage</span><span style="font-size:11px;color:var(--muted)">Setup</span></button>
    <button class="drawer-item" data-drawer="dns" onclick="switchTab('dns')"><span>System Private DNS</span><span style="font-size:11px;color:var(--muted)">Inspector</span></button>
    <button class="drawer-item" data-drawer="account" onclick="switchTab('account')"><span>Your licence</span><span style="font-size:11px;color:var(--muted)">Pro</span></button>
    <button class="drawer-item" onclick="toggleTheme(); closeDrawer();"><span>Appearance Mode</span><span id="drawerThemeText" style="font-size:11px;font-weight:800;color:var(--accent)">Light Mode</span></button>
  </nav>

  <!-- TAB 1: HOME -->
  <main id="view-home" class="view active">
    <div class="c3-status-header">
      <div class="c3-status-pill">Companion app</div>
      <h1 class="c3-headline">This app does not block ads.</h1>
      <p class="c3-subline">Use Firefox for Android with the Sweepr DeepBlock add-on.</p>
    </div>

    <a class="btn-primary c3-cta" href="https://addons.mozilla.org/firefox/addon/sweepr-deepblock/" rel="noopener">Get the Firefox add-on</a>
    <p class="c3-help">No Firefox yet? <a href="https://play.google.com/store/apps/details?id=org.mozilla.firefox" rel="noopener">Get Firefox from Google Play</a> first.</p>

    <div class="card">
      <p style="font-size:13px;color:var(--text-sub);line-height:1.5">This companion app only checks your phone's Private DNS setting. It has no Pro features, so it does not use one of your 5 Pro devices.</p>
      <div class="c3-metrics-row" style="margin-top:12px">
        <div class="c3-metric-box">
          <span style="color:var(--muted)">Private DNS</span>
          <span id="privateDnsValue" class="mono">Checking...</span>
        </div>
      </div>
      <div id="dnsMsg" style="font-size:12px;font-weight:700;margin-top:10px;line-height:1.45"></div>
    </div>
  </main>

  <section id="view-filters" class="view">
    <div class="card">
      <h2 style="font-size:17px;font-weight:900;margin-bottom:8px">Firefox add-on and this app</h2>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border);font-size:13.5px;font-weight:700"><span>Sweepr DeepBlock for Firefox for Android</span><a href="https://addons.mozilla.org/firefox/addon/sweepr-deepblock/" rel="noopener" style="color:var(--accent-fg);text-decoration:underline;min-height:44px;display:inline-flex;align-items:center">Get it</a></div>
      <div style="padding:12px 0;font-size:13.5px;font-weight:700">Private DNS check: available</div>
      <p style="font-size:12.5px;color:var(--muted);line-height:1.45;margin-top:10px">This companion app checks your Private DNS setting. It does not run a VPN and does not block ads in other apps. To block ads and cookie banners, add Sweepr DeepBlock to Firefox for Android.</p>
    </div>
  </section>

  <section id="view-dns" class="view">
    <div class="card">
      <div style="font-size:17px;font-weight:900;margin-bottom:6px">Android Private DNS Inspector</div>
      <p id="dnsInspectorDesc" style="font-size:12.5px;color:var(--muted);line-height:1.45">Inspects whether Android Private DNS is configured on your active network connection and opens Android Network Settings. This companion app does not create a local VPN or filter non-browser app traffic.</p>
      <button class="btn-primary" onclick="refreshAndroidDnsStatus(true)">Open Android Network Settings</button>
    </div>
  </section>

  <section id="view-account" class="view">
    <div class="card">
      <h2 style="font-size:16px;font-weight:900">Your Pro licence</h2>
      <p style="font-size:13px;color:var(--text-sub);margin-top:6px;line-height:1.5">You do not need to add your licence here. This app has no Pro features, so it does not use one of your 5 Pro devices.</p>
      <p style="font-size:13px;color:var(--text-sub);margin-top:8px;line-height:1.5">To use Pro on this phone, open the Sweepr DeepBlock add-on in Firefox and add your licence key there.</p>
      <a class="btn-primary c3-cta" href="https://sweeprdeepblock.com/login" rel="noopener">Manage your devices</a>
    </div>
  </section>

  <footer class="legal-links">
    <a href="https://sweeprdeepblock.com/privacy" rel="noopener">Privacy policy</a>
    <a href="https://sweeprdeepblock.com/terms" rel="noopener">Terms</a>
  </footer>

  <nav class="bottom-nav">
    <button class="nav-tab active" id="tab-home" onclick="switchTab('home')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
      <span>Status</span>
    </button>
    <button class="nav-tab" id="tab-filters" onclick="switchTab('filters')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
      <span>Firefox</span>
    </button>
    <button class="nav-tab" id="tab-dns" onclick="switchTab('dns')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
      <span>Private DNS</span>
    </button>
    <button class="nav-tab" id="tab-account" onclick="switchTab('account')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>
      <span>Licence</span>
    </button>
  </nav>

<script>
function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  document.getElementById('iconSun').style.display = isDark ? 'block' : 'none';
  document.getElementById('iconMoon').style.display = isDark ? 'none' : 'block';
  document.getElementById('drawerThemeText').textContent = isDark ? 'Dark Mode' : 'Light Mode';
  localStorage.setItem('sweepr_db_theme', isDark ? 'dark' : 'light');
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(cur === 'dark' ? 'light' : 'dark');
}

function toggleDrawer() {
  document.getElementById('drawerMenu').classList.toggle('open');
  document.getElementById('drawerBackdrop').classList.toggle('open');
}

function closeDrawer() {
  document.getElementById('drawerMenu').classList.remove('open');
  document.getElementById('drawerBackdrop').classList.remove('open');
}

function switchTab(tab) {
  closeDrawer();
  ['home', 'filters', 'dns', 'account'].forEach(v => {
    document.getElementById('view-' + v).classList.toggle('active', v === tab);
    document.getElementById('tab-' + v).classList.toggle('active', v === tab);
    const d = document.querySelector('[data-drawer="' + v + '"]');
    if (d) d.classList.toggle('active', v === tab);
  });
}

function refreshAndroidDnsStatus(openSettings) {
  const dnsVal = document.getElementById('privateDnsValue');
  const msg = document.getElementById('dnsMsg');
  let status = { supported: false, active: false, host: '' };
  try {
    if (window.SweeprAndroid && typeof window.SweeprAndroid.getPrivateDnsStatus === 'function') {
      status = JSON.parse(window.SweeprAndroid.getPrivateDnsStatus() || '{}');
    }
  } catch (e) {}

  if (status && status.active) {
    if (dnsVal) {
      dnsVal.textContent = status.host || 'On';
      dnsVal.style.color = 'var(--accent-fg)';
    }
    if (msg) {
      msg.style.color = 'var(--accent-fg)';
      msg.textContent = (status.host ? 'Private DNS is on (' + status.host + ').' : 'Private DNS is on.') +
        ' For ad blocking in your browser, use Firefox with the Sweepr DeepBlock add-on.';
    }
  } else {
    if (dnsVal) {
      dnsVal.textContent = status && status.supported === false ? 'Needs Android 9 or newer' : 'Off or automatic';
      dnsVal.style.color = 'var(--muted)';
    }
    if (msg) {
      msg.style.color = 'var(--muted)';
      msg.textContent = window.SweeprAndroid
        ? 'Private DNS is off or set to automatic. This app does not run a VPN. To block ads and cookie banners, use Firefox for Android with the Sweepr DeepBlock add-on.'
        : 'Open this screen in the Sweepr DeepBlock Android app to check Private DNS.';
    }
  }
  if (openSettings && window.SweeprAndroid && typeof window.SweeprAndroid.openWirelessSettings === 'function') {
    window.SweeprAndroid.openWirelessSettings();
  }
}

// Earlier versions stored a licence key here. This app no longer uses one.
function clearOldLicenceData() {
  try {
    localStorage.removeItem('sweepr_db_key');
    localStorage.removeItem('sweepr_db_verified_at');
  } catch (e) {}
}

function init() {
  applyTheme(localStorage.getItem('sweepr_db_theme') || 'light');
  clearOldLicenceData();
  refreshAndroidDnsStatus(false);
}

init();
</script>
</body>
</html>`;
