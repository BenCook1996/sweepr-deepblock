// SWEEPR Deepblock — Full-Tab Dashboard & Options Controller (Option 1 Zero-Travel Ergonomics)
const WELCOME_VERIFY_ENDPOINTS = [
  'https://sweeprdeepblock.com/api/license-verify'
];

const WELCOME_REDEEM_ENDPOINTS = [
  'https://sweeprdeepblock.com/api/device-link/redeem'
];

const FULL_LICENSE_KEY_RE = /^SWEEPR-[A-Z0-9]{2,8}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/i;
const PAIRING_TOKEN_RE = /^ptk_[A-Za-z0-9_-]{12,64}$/;
const hasChromeStorage = typeof chrome !== 'undefined' && Boolean(chrome.storage && chrome.storage.local);
const hasChromeRuntime = typeof chrome !== 'undefined' && Boolean(chrome.runtime && chrome.runtime.sendMessage);

function createExtDeviceId() {
  if (typeof crypto !== 'undefined') {
    if (typeof crypto.randomUUID === 'function') {
      return `ext_db_${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`;
    }
    if (typeof crypto.getRandomValues === 'function') {
      const buf = new Uint8Array(8);
      crypto.getRandomValues(buf);
      return `ext_db_${Array.from(buf, (b) => b.toString(16).padStart(2, '0')).join('')}`;
    }
  }
  return `ext_db_${Date.now().toString(16)}`;
}

async function directVerifyAndPersistLicense(rawKey) {
  const key = String(rawKey || '').trim();
  const ptkMatch = key.match(/ptk_[A-Za-z0-9_-]{12,64}/);
  if (!ptkMatch && !FULL_LICENSE_KEY_RE.test(key)) {
    return { ok: false, valid: false, error: 'Please enter a full SWEEPR-DB-XXXX-XXXX-XXXX license key or ptk_ pairing token.' };
  }
  const stored = hasChromeStorage ? await chrome.storage.local.get(['deviceId']) : {};
  const deviceId =
    stored && typeof stored.deviceId === 'string' && stored.deviceId.startsWith('ext_db_')
      ? stored.deviceId
      : createExtDeviceId();
  if (ptkMatch) {
    for (const redeemUrl of WELCOME_REDEEM_ENDPOINTS) {
      try {
        const r = await fetch(redeemUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            token: ptkMatch[0],
            device_id: deviceId,
            device_name: 'SWEEPR Deepblock Browser Extension',
            platform: 'browser_extension'
          })
        });
        const d = await r.json().catch(() => ({}));
        if (r.ok && d && (d.ok || d.valid)) {
          const canonicalKey = d.licenseKey || d.license_key || '';
          if (!canonicalKey || canonicalKey.startsWith('ptk_')) continue;
          const settings = {
            cookieAutoClose: true,
            trackerProtection: true,
            adBlocking: true,
            silentMode: false,
            autoRamTamer: true,
            cloudTabSyncEnabled: false
          };
          if (hasChromeStorage) {
            await chrome.storage.local.set({
              deviceId,
              proActive: true,
              ramTamerActive: true,
              licenseKey: canonicalKey,
              draftLicenseKey: '',
              licenseDrawerOpen: false,
              subscriptionStatus: 'active',
              plan: d.plan || 'annual',
              licenseExpiresAt: d.expiresAt || '',
              trialExpiresAt: 0,
              bonusProDaysEarned: Number(d.bonusProDaysEarned || 0),
              licenseVerifiedAt: Date.now(),
              settings
            });
          }
          if (hasChromeRuntime) {
            try {
              chrome.runtime.sendMessage({ type: 'VERIFY_LICENSE', key: canonicalKey }).catch(() => {});
            } catch (e) {}
          }
          return { ok: true, valid: true, licenseKey: canonicalKey, ramTamerActive: true, settings };
        }
      } catch (e) {}
    }
    return { ok: false, valid: false, error: 'This QR pairing code has expired or already been used.' };
  }

  for (const baseUrl of WELCOME_VERIFY_ENDPOINTS) {
    try {
      const res = await fetch(
        `${baseUrl}?key=${encodeURIComponent(key)}&device_id=${encodeURIComponent(deviceId)}`,
        {
          method: 'GET',
          headers: { Accept: 'application/json', 'x-sweepr-project': 'deepblock' }
        }
      );
      const data = await res.json().catch(() => ({}));
      if (res.ok && data && data.valid === true) {
        const subStatus = String(data.status || 'active').toLowerCase();
        if (subStatus === 'active' || subStatus === 'trialing') {
          const ramTamerActive = true;
          const canonicalKey = data.licenseKey || data.license_key || key;
          const settings = {
            cookieAutoClose: true,
            trackerProtection: true,
            adBlocking: true,
            silentMode: false,
            autoRamTamer: true,
            cloudTabSyncEnabled: false
          };
          const isTrialPlan = subStatus === 'trialing' || String(data.plan || '').toLowerCase() === 'trial_7d';
          const resolvedTrialExp = isTrialPlan ? Number(data.trialExpiresAt || 0) : 0;
          if (hasChromeStorage) {
            await chrome.storage.local.set({
              deviceId,
              proActive: true,
              ramTamerActive: true,
              licenseKey: canonicalKey,
              draftLicenseKey: '',
              licenseDrawerOpen: false,
              licenseToken: data.token || data.license_token || '',
              crmAccountId: data.account_id || '',
              subscriptionStatus: subStatus,
              plan: data.plan || 'annual',
              licenseExpiresAt: data.expiresAt || '',
              trialExpiresAt: resolvedTrialExp,
              ...(isTrialPlan && data.trialStartedAt ? { trialStartedAt: Number(data.trialStartedAt) } : {}),
              bonusProDaysEarned: Number(data.bonusProDaysEarned || 0),
              licenseVerifiedAt: Date.now(),
              settings
            });
          }
          try {
            if (typeof chrome !== 'undefined' && chrome.declarativeNetRequest && chrome.declarativeNetRequest.updateEnabledRulesets) {
              await chrome.declarativeNetRequest.updateEnabledRulesets({
                enableRulesetIds: [
                  'ads_and_trackers',
                  'regional_eu_filters',
                  'easyprivacy_trackers',
                  'tracker_param_stripping',
                  'cryptominers_and_heavy_scripts'
                ],
                disableRulesetIds: []
              });
            }
          } catch (e) {}
          return {
            ok: true,
            valid: true,
            licenseKey: canonicalKey,
            ramTamerActive: true,
            status: subStatus,
            plan: data.plan || 'annual',
            expiresAt: data.expiresAt || '',
            trialExpiresAt: resolvedTrialExp,
            bonusProDaysEarned: Number(data.bonusProDaysEarned || 0),
            settings
          };
        }
      }
      if (res.status === 400 || res.status === 403 || res.status === 404 || data?.valid === false) {
        return {
          ok: false,
          valid: false,
          error: '✗ Invalid or unpaid license key. Please complete checkout first.'
        };
      }
    } catch (e) {}
  }
  return {
    ok: false,
    valid: false,
    error: 'Could not reach licensing server. Please check your internet connection.'
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('welcomeLicenseInput');
  const btn = document.getElementById('welcomeActivateBtn');
  const pasteBtn = document.getElementById('welcomePasteBtn');
  const tabKeyBtn = document.getElementById('welcomeTabKey');
  const tabBuyBtn = document.getElementById('welcomeTabBuy');
  const tabSetupBtn = document.getElementById('welcomeTabSetup');
  const panelSetup = document.getElementById('welcomePanelSetup');
  const setupCountEl = document.getElementById('welcomeSetupCount');
  const stepPinEl = document.getElementById('welcomeStepPin');
  const stepPinStatus = document.getElementById('welcomeStepPinStatus');
  const stepPinManualBtn = document.getElementById('welcomeStepPinManualBtn');
  const stepAccessEl = document.getElementById('welcomeStepAccess');
  const stepAccessStatus = document.getElementById('welcomeStepAccessStatus');
  const stepAccessBtn = document.getElementById('welcomeStepAccessBtn');
  const stepSeeEl = document.getElementById('welcomeStepSee');
  const stepSeeStatus = document.getElementById('welcomeStepSeeStatus');
  const WELCOME_FLOW_VERSION = 'setup_first_v1'; // CRM-welcome / TR-17: splits pre/post welcome_tab_choice data
  const WELCOME_DAY_MS = 24 * 60 * 60 * 1000;
  let userPickedWelcomeTab = false;
  let hostAccessGranted = true;
  const panelKey = document.getElementById('welcomePanelKey');
  const panelBuy = document.getElementById('welcomePanelBuy');
  const inlineTrialBtn = document.getElementById('welcomeInlineTrialBtn');
  const feedback = document.getElementById('welcomeKeyFeedback');
  const badge = document.getElementById('welcomeStatusBadge');
  const welcomeTrialBanner = document.getElementById('welcomeTrialBanner');
  const welcomeTrialBannerTitle = document.getElementById('welcomeTrialBannerTitle');
  const welcomeTrialBannerDesc = document.getElementById('welcomeTrialBannerDesc');
  const welcomeBuyTitle = document.getElementById('welcomeBuyTitle');
  const welcomeBuyDesc = document.getElementById('welcomeBuyDesc');
  const welcomeBuyCtaText = document.getElementById('welcomeBuyCtaText');
  const welcomeHostPermBanner = document.getElementById('welcomeHostPermBanner');
  const welcomeGrantPermBtn = document.getElementById('welcomeGrantPermBtn');
  const welcomeShortcutsFooter = document.getElementById('welcomeShortcutsFooter');
  const welcomeChromeAutoBanner = document.getElementById('welcomeChromeAutoBanner');
  const welcomeChromeAutoBannerText = document.getElementById('welcomeChromeAutoBannerText');
  const welcomeChromeAutoPortalLink = document.getElementById('welcomeChromeAutoPortalLink');
  const welcomeChromeAutoVerifyBtn = document.getElementById('welcomeChromeAutoVerifyBtn');
  const welcomeChromeAutoVerifyNote = document.getElementById('welcomeChromeAutoVerifyNote');
  const welcomeTitleEl = document.getElementById('welcomeTitle');
  const WELCOME_TITLE_DEFAULT = welcomeTitleEl ? welcomeTitleEl.textContent.trim() : '';
  function setWelcomeTitle(text) {
    if (welcomeTitleEl) welcomeTitleEl.textContent = text || WELCOME_TITLE_DEFAULT;
  }
  const hasChromeIdentity =
    typeof chrome !== 'undefined' && chrome.identity && typeof chrome.identity.getAuthToken === 'function';

  if (typeof chrome !== 'undefined' && chrome.i18n && typeof chrome.i18n.getMessage === 'function') {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      try {
        const msg = chrome.i18n.getMessage(el.getAttribute('data-i18n'));
        if (msg) el.textContent = msg;
      } catch (e) {}
    });
  }

  const isTouchWelcome =
    (typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(pointer: coarse)').matches) ||
    (typeof navigator !== 'undefined' &&
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || ''));
  if (welcomeShortcutsFooter) {
    if (isTouchWelcome) {
      welcomeShortcutsFooter.style.display = 'none';
    } else if (typeof chrome !== 'undefined' && chrome.commands && typeof chrome.commands.getAll === 'function') {
      try {
        chrome.commands.getAll((cmds) => {
          if (!Array.isArray(cmds)) return;
          document.querySelectorAll('[data-kbd-cmd]').forEach((kbdEl) => {
            const name = kbdEl.getAttribute('data-kbd-cmd');
            const match = cmds.find((c) => c.name === name);
            if (match && match.shortcut) {
              kbdEl.textContent = match.shortcut;
            } else if (kbdEl.parentElement) {
              kbdEl.parentElement.style.display = 'none';
            }
          });
        });
      } catch (e) {}
    }
  }

  function refreshHostPermBanner() {
    if (!welcomeHostPermBanner) return;
    const setupVisible = Boolean(panelSetup && !panelSetup.classList.contains('hidden'));
    // The setup checklist already shows this step, so hide the duplicate banner while it is visible.
    welcomeHostPermBanner.style.display = !hostAccessGranted && !setupVisible ? 'flex' : 'none';
  }

  function applyHostAccess(granted) {
    hostAccessGranted = Boolean(granted);
    refreshHostPermBanner();
    setupState.access = hostAccessGranted;
    renderSetupChecklist();
  }

  function readHostAccess() {
    if (typeof chrome === 'undefined' || !chrome.permissions || typeof chrome.permissions.contains !== 'function') return;
    try {
      chrome.permissions.contains({ origins: ['<all_urls>'] }, (granted) => applyHostAccess(granted));
    } catch (e) {}
  }

  function requestSiteAccess() {
    if (typeof chrome === 'undefined' || !chrome.permissions || typeof chrome.permissions.request !== 'function') return;
    try {
      chrome.permissions.request({ origins: ['<all_urls>'] }, (granted) => {
        applyHostAccess(granted);
        if (hasChromeRuntime) {
          try {
            chrome.runtime.sendMessage({ type: 'CHECK_HOST_PERMISSIONS', granted: Boolean(granted) }, () => {});
          } catch (e) {}
        }
      });
    } catch (e) {}
  }

  if (welcomeGrantPermBtn) welcomeGrantPermBtn.addEventListener('click', requestSiteAccess);
  if (stepAccessBtn) stepAccessBtn.addEventListener('click', requestSiteAccess);
  try {
    if (typeof chrome !== 'undefined' && chrome.permissions) {
      if (chrome.permissions.onAdded && typeof chrome.permissions.onAdded.addListener === 'function') {
        chrome.permissions.onAdded.addListener(readHostAccess);
      }
      if (chrome.permissions.onRemoved && typeof chrome.permissions.onRemoved.addListener === 'function') {
        chrome.permissions.onRemoved.addListener(readHostAccess);
      }
    }
  } catch (e) {}

  // P0-20: setup checklist (pin, site access, first catch).
  const setupState = { pinned: false, pinSupported: true, access: false, seen: false, caught: 0 };
  const PIN_MANUAL_KEY = 'sweeprWelcomePinnedManual';

  function setStep(el, statusEl, done, doneText) {
    if (el) {
      if (done) el.classList.add('done');
      else el.classList.remove('done');
      const tick = el.querySelector ? el.querySelector('.setup-tick') : null;
      if (tick) tick.textContent = done ? '✓' : '';
    }
    if (statusEl) statusEl.textContent = done ? doneText : 'Not done yet';
  }

  function renderSetupChecklist() {
    const showPin = !isTouchWelcome; // no toolbar pinning on Firefox for Android
    if (stepPinEl) stepPinEl.style.display = showPin ? '' : 'none';
    if (stepPinManualBtn) {
      stepPinManualBtn.style.display = showPin && !setupState.pinSupported && !setupState.pinned ? '' : 'none';
    }
    setStep(stepPinEl, stepPinStatus, setupState.pinned, 'Done. The icon is on your toolbar.');
    setStep(stepAccessEl, stepAccessStatus, setupState.access, 'Done. Site access is on.');
    setStep(
      stepSeeEl,
      stepSeeStatus,
      setupState.seen,
      `Done. ${setupState.caught} ${setupState.caught === 1 ? 'ad or cookie banner' : 'ads and cookie banners'} caught so far.`
    );
    const steps = showPin ? [setupState.access, setupState.pinned, setupState.seen] : [setupState.access, setupState.seen];
    const done = steps.filter(Boolean).length;
    if (setupCountEl) {
      setupCountEl.textContent = done === steps.length ? `All ${steps.length} done` : `${done} of ${steps.length} done`;
    }
  }

  function readManualPin() {
    try {
      return typeof localStorage !== 'undefined' && localStorage.getItem(PIN_MANUAL_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  let pinPollTimer = null;
  function checkPinned() {
    const api =
      typeof chrome !== 'undefined' && chrome.action && typeof chrome.action.getUserSettings === 'function'
        ? chrome.action
        : null;
    if (!api) {
      setupState.pinSupported = false;
      setupState.pinned = readManualPin();
      renderSetupChecklist();
      return;
    }
    try {
      const p = api.getUserSettings();
      if (p && typeof p.then === 'function') {
        p.then((s) => {
          setupState.pinned = Boolean(s && s.isOnToolbar);
          renderSetupChecklist();
          if (setupState.pinned && pinPollTimer) {
            clearInterval(pinPollTimer);
            pinPollTimer = null;
          }
        }).catch(() => {
          setupState.pinSupported = false;
          setupState.pinned = readManualPin();
          renderSetupChecklist();
        });
      }
    } catch (e) {
      setupState.pinSupported = false;
      setupState.pinned = readManualPin();
      renderSetupChecklist();
    }
  }

  if (stepPinManualBtn) {
    stepPinManualBtn.addEventListener('click', () => {
      try {
        if (typeof localStorage !== 'undefined') localStorage.setItem(PIN_MANUAL_KEY, '1');
      } catch (e) {}
      setupState.pinned = true;
      renderSetupChecklist();
    });
  }

  function applyStats(stats) {
    const st = stats || {};
    const caught = (Number(st.adsBlocked) || 0) + (Number(st.cookiePromptsDetected) || 0); // same sum as first_value_seen
    setupState.caught = caught;
    setupState.seen = caught >= 1;
    renderSetupChecklist();
  }

  if (!isTouchWelcome) {
    checkPinned();
    try {
      if (
        typeof chrome !== 'undefined' &&
        chrome.action &&
        chrome.action.onUserSettingsChanged &&
        typeof chrome.action.onUserSettingsChanged.addListener === 'function'
      ) {
        chrome.action.onUserSettingsChanged.addListener((s) => {
          setupState.pinned = Boolean(s && s.isOnToolbar);
          renderSetupChecklist();
        });
      } else if (typeof chrome !== 'undefined' && chrome.action && typeof chrome.action.getUserSettings === 'function') {
        pinPollTimer = setInterval(checkPinned, 3000);
      }
    } catch (e) {}
  }
  readHostAccess();
  renderSetupChecklist();

  function setActiveWelcomeTab(tab, focusInput = false) {
    const tabs = {
      setup: [tabSetupBtn, panelSetup],
      buy: [tabBuyBtn, panelBuy],
      key: [tabKeyBtn, panelKey]
    };
    let target = tabs[tab] ? tab : 'setup';
    if (!tabs[target][0] || !tabs[target][1]) target = 'buy';
    for (const [name, pair] of Object.entries(tabs)) {
      const [tabBtn, panel] = pair;
      const isActive = name === target;
      if (tabBtn) {
        if (isActive) tabBtn.classList.add('active');
        else tabBtn.classList.remove('active');
        tabBtn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      }
      if (panel) {
        if (isActive) panel.classList.remove('hidden');
        else panel.classList.add('hidden');
      }
    }
    if (target === 'key' && focusInput && input) input.focus();
    refreshHostPermBanner();
  }

  // Default tab for the current state. Never overrides a tab the user picked.
  function applyDefaultWelcomeTab(tab) {
    if (userPickedWelcomeTab) return;
    setActiveWelcomeTab(tab, false);
  }

  function sendWelcomeTabChoice(choice) {
    if (!hasChromeRuntime) return;
    try {
      chrome.runtime.sendMessage(
        {
          type: 'SEND_TELEMETRY_EVENT',
          eventName: 'welcome_tab_choice',
          properties: { choice, welcome_flow: WELCOME_FLOW_VERSION },
          onceKey: `telemetrySent_welcome_tab_choice_${choice}`
        },
        () => {}
      );
    } catch (e) {}
  }

  function onWelcomeTabClick(tab) {
    userPickedWelcomeTab = true;
    setActiveWelcomeTab(tab, tab === 'key');
    sendWelcomeTabChoice(tab);
  }

  if (tabSetupBtn) tabSetupBtn.addEventListener('click', () => onWelcomeTabClick('setup'));
  if (tabBuyBtn) tabBuyBtn.addEventListener('click', () => onWelcomeTabClick('buy'));
  if (tabKeyBtn) tabKeyBtn.addEventListener('click', () => onWelcomeTabClick('key'));

  let dashboardState = {
    proActive: false,
    subscriptionStatus: 'unactivated',
    plan: '',
    trialStartedAt: 0,
    trialExpiresAt: 0,
    settings: {}
  };

  if (!btn || !input || !feedback) return;

  function parseEpochMs(v) {
    if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
    if (typeof v === 'string' && v.trim()) {
      const num = Number(v);
      if (Number.isFinite(num) && num > 0) return num;
      const parsed = Date.parse(v);
      return Number.isFinite(parsed) ? parsed : 0;
    }
    return 0;
  }

  function formatRemainingVerbose(expMs) {
    const diff = Number(expMs) - Date.now();
    if (!Number.isFinite(diff) || diff <= 0) return '0 hours left';
    const totalHours = Math.floor(diff / 3600000);
    const days = Math.floor(totalHours / 24);
    const hours = totalHours % 24;
    if (days > 0) {
      return `${days} day${days === 1 ? '' : 's'} ${hours} hour${hours === 1 ? '' : 's'} left`;
    }
    if (hours > 0) return `${hours} hour${hours === 1 ? '' : 's'} left`;
    return 'Less than 1 hour left';
  }

  function deriveWelcomeTrialState(stored) {
    const st = stored || {};
    const isPro = Boolean(st.proActive);
    const status = String(st.subscriptionStatus || '').toLowerCase();
    const plan = String(st.plan || '').toLowerCase();
    const expMs = parseEpochMs(st.trialExpiresAt || (status === 'trialing' ? st.licenseExpiresAt : 0));
    const expiredByClock = expMs > 0 && Date.now() >= expMs;
    const isActiveTrial = isPro && (status === 'trialing' || plan === 'trial_7d') && !expiredByClock;
    const isTrialExpired =
      status === 'trial_expired' ||
      (!isPro && status === 'expired' && plan === 'trial_7d') ||
      (!isPro && plan === 'trial_7d' && Boolean(st.trialStartedAt || expMs)) ||
      (status === 'trialing' && expiredByClock);
    const remainingText = isActiveTrial && expMs > 0 ? formatRemainingVerbose(expMs) : '';
    return { isPro, isActiveTrial, isTrialExpired, expiresAtMs: expMs, remainingText };
  }

  function markProActivated(licenseKey, settings) {
    dashboardState.proActive = true;
    dashboardState.licenseKey = licenseKey || dashboardState.licenseKey || input.value.trim();
    if (settings) dashboardState.settings = settings;
    if (welcomeTrialBanner) welcomeTrialBanner.style.display = 'none';
    setActiveWelcomeTab('key', false);
    if (inlineTrialBtn && inlineTrialBtn.parentElement) {
      inlineTrialBtn.parentElement.style.display = 'none';
    }
    feedback.style.display = 'block';
    feedback.style.color = '#10b981';
    feedback.textContent =
      '✓ Paid Pro Subscription Verified! All protection features are now active across your browser.';
    btn.textContent = '✓ Pro Protection Active';
    btn.style.background = '#047857';
    if (badge) {
      badge.className = 'badge';
      badge.textContent = 'Pro subscription active — all modules unlocked';
    }
    if (licenseKey && !input.value) {
      input.value = licenseKey;
    }
    if (welcomeChromeAutoVerifyBtn) {
      welcomeChromeAutoVerifyBtn.style.display = 'none';
    }
    if (welcomeChromeAutoVerifyNote) welcomeChromeAutoVerifyNote.style.display = 'none';
  }

  function renderWelcomeState(stored) {
    dashboardState = { ...dashboardState, ...(stored || {}) };
    const info = deriveWelcomeTrialState(dashboardState);
    if (info.isActiveTrial && dashboardState.plan !== 'referral_trial_14d') {
      if (badge) {
        badge.className = 'badge';
        const startedMs = parseEpochMs(dashboardState.trialStartedAt);
        const isStandard7d =
          startedMs > 0 && info.expiresAtMs > 0 && info.expiresAtMs - startedMs <= 7 * WELCOME_DAY_MS + 60000;
        badge.textContent = isStandard7d
          ? 'Your 7-day trial is on. Day 8: blocking pauses unless you subscribe.'
          : info.expiresAtMs > 0
            ? `Your Pro trial is on. Blocking pauses on ${new Date(info.expiresAtMs).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })} unless you subscribe.`
            : 'Your Pro trial is on. Blocking pauses when it ends unless you subscribe.';
      }
      if (welcomeTrialBanner && welcomeTrialBannerTitle && welcomeTrialBannerDesc) {
        welcomeTrialBanner.className = 'trial-banner';
        welcomeTrialBanner.style.display = 'block';
        welcomeTrialBannerTitle.textContent = info.remainingText
          ? `Pro trial: ${info.remainingText}`
          : 'Pro trial is on';
        const tabSyncOn = Boolean(dashboardState.settings && dashboardState.settings.cloudTabSyncEnabled === true);
        welcomeTrialBannerDesc.textContent =
          'No card needed. Sweepr DeepBlock blocks YouTube ads, rejects cookie banners from 160 consent tools and puts idle tabs to sleep.' +
          (tabSyncOn
            ? ' It also saves your recent tabs to your browser sync. Turn that off in the popup under Sync Saved Tab Sessions.'
            : '');
      }
      if (welcomeBuyTitle) welcomeBuyTitle.textContent = 'Upgrade to Full Pro Anytime';
      if (welcomeBuyDesc) {
        welcomeBuyDesc.textContent =
          'Keep uninterrupted YouTube Shield, Cookie Auto-Reject, OTA filter updates, Tab & RAM Tamer, and 5-device sync after your 7-day trial.';
      }
      if (welcomeBuyCtaText) welcomeBuyCtaText.textContent = 'Upgrade to Pro Protection';
      if (inlineTrialBtn && inlineTrialBtn.parentElement) {
        inlineTrialBtn.parentElement.style.display = '';
      }
      btn.textContent = 'Activate Paid License Key';
      btn.style.background = '';
      const msLeft = info.expiresAtMs > 0 ? info.expiresAtMs - Date.now() : Infinity;
      // Buy is the default only from trial day 5 (the last 3 days); before that, setup comes first.
      setWelcomeTitle();
      applyDefaultWelcomeTab(msLeft <= 3 * WELCOME_DAY_MS ? 'buy' : 'setup');
      renderChromeAutoBanner(dashboardState.chromeAutoActivateResult, true);
      return;
    }

    if (info.isTrialExpired) {
      setWelcomeTitle('Your trial has ended. Blocking is paused.');
      dashboardState.proActive = false;
      if (badge) {
        badge.className = 'badge expired';
        badge.textContent = 'Trial Expired — Upgrade to Pro';
      }
      if (welcomeTrialBanner && welcomeTrialBannerTitle && welcomeTrialBannerDesc) {
        welcomeTrialBanner.className = 'trial-banner expired';
        welcomeTrialBanner.style.display = 'block';
        welcomeTrialBannerTitle.textContent = 'Your 7-Day Pro Trial Has Expired';
        welcomeTrialBannerDesc.textContent =
          'Pro features (YouTube Shield, Cookie Auto-Reject + Scroll Unlock, OTA Delta, Tab & RAM Tamer and 5-device sync) are paused. Upgrade or enter a paid license key to restore full protection.';
      }
      if (welcomeBuyTitle) welcomeBuyTitle.textContent = 'Your 7-Day Pro Trial Has Expired';
      if (welcomeBuyDesc) {
        welcomeBuyDesc.textContent =
          'Upgrade now to immediately re-enable YouTube Shield, Cookie Auto-Reject + Scroll Unlock, OTA Delta, Tab & RAM Tamer, and 5-device sync.';
      }
      if (welcomeBuyCtaText) welcomeBuyCtaText.textContent = 'Upgrade to Restore Pro Protection';
      if (inlineTrialBtn && inlineTrialBtn.parentElement) {
        inlineTrialBtn.parentElement.style.display = '';
      }
      btn.textContent = 'Activate Pro Protection';
      btn.style.background = '';
      if (dashboardState.draftLicenseKey && !input.value) {
        input.value = dashboardState.draftLicenseKey;
      }
      applyDefaultWelcomeTab('buy');
      renderChromeAutoBanner(dashboardState.chromeAutoActivateResult, false);
      return;
    }

    if (dashboardState.proActive && dashboardState.licenseKey) {
      setWelcomeTitle();
      markProActivated(dashboardState.licenseKey, dashboardState.settings);
      renderChromeAutoBanner(dashboardState.chromeAutoActivateResult, true);
      return;
    }

    if (welcomeTrialBanner) welcomeTrialBanner.style.display = 'none';
    if (badge) {
      badge.className = 'badge';
      setWelcomeTitle('Sweepr DeepBlock is installed');
      badge.textContent = 'Installed. Add your licence key to turn on Pro.';
    }
    if (welcomeBuyTitle) welcomeBuyTitle.textContent = 'Unlock Sweepr DeepBlock Pro';
    if (welcomeBuyDesc) {
      welcomeBuyDesc.textContent =
        'Block YouTube and web ads, auto-reject cookie banners, strip URL trackers, and hibernate background tabs across up to 5 devices.';
    }
    if (welcomeBuyCtaText) welcomeBuyCtaText.textContent = 'Unlock Full Pro Protection';
    if (dashboardState.licenseKey || dashboardState.draftLicenseKey) {
      if (!input.value) {
        input.value = dashboardState.licenseKey || dashboardState.draftLicenseKey;
      }
      applyDefaultWelcomeTab('key');
    } else {
      applyDefaultWelcomeTab('setup');
    }
    renderChromeAutoBanner(dashboardState.chromeAutoActivateResult, false);
  }

  function renderChromeAutoBanner(autoRes, isProActive) {
    if (!welcomeChromeAutoBanner || !welcomeChromeAutoBannerText) return;
    if (!autoRes || typeof autoRes !== 'object') {
      welcomeChromeAutoBanner.style.display = 'none';
      return;
    }
    if (autoRes.status === 'activated' && isProActive) {
      const expText = autoRes.expiresAt
        ? ` · active until ${new Date(autoRes.expiresAt).toLocaleDateString()}`
        : '';
      const slotsText =
        autoRes.devicesUsed && autoRes.devicesMax
          ? ` (${autoRes.devicesUsed}/${autoRes.devicesMax} devices)`
          : '';
      const whoText = autoRes.emailMasked ? ` for ${autoRes.emailMasked}` : '';
      welcomeChromeAutoBanner.style.display = 'flex';
      welcomeChromeAutoBanner.style.background = '#ecfdf5';
      welcomeChromeAutoBanner.style.borderColor = '#a7f3d0';
      welcomeChromeAutoBanner.style.color = '#065f46';
      welcomeChromeAutoBannerText.textContent = `✓ Pro verified${whoText}${slotsText}${expText}.`;
      if (welcomeChromeAutoPortalLink) welcomeChromeAutoPortalLink.style.display = 'none';
      return;
    }
    if (autoRes.status === 'device_limit_reached' && !isProActive) {
      const whoText = autoRes.emailMasked ? ` (${autoRes.emailMasked})` : '';
      const countText =
        autoRes.devicesUsed && autoRes.devicesMax ? ` (${autoRes.devicesUsed}/${autoRes.devicesMax} devices)` : '';
      welcomeChromeAutoBanner.style.display = 'flex';
      welcomeChromeAutoBanner.style.background = '#fffbeb';
      welcomeChromeAutoBanner.style.borderColor = '#f59e0b';
      welcomeChromeAutoBanner.style.color = '#92400e';
      welcomeChromeAutoBannerText.textContent = `Paid Pro subscription found${whoText}, but all device slots are in use${countText}. Remove an unused device to activate this Chrome profile.`;
      if (welcomeChromeAutoPortalLink) welcomeChromeAutoPortalLink.style.display = 'inline-block';
      return;
    }
    welcomeChromeAutoBanner.style.display = 'none';
  }

  if (welcomeChromeAutoVerifyBtn) {
    if (hasChromeIdentity) {
      welcomeChromeAutoVerifyBtn.style.display = 'flex';
      if (welcomeChromeAutoVerifyNote) welcomeChromeAutoVerifyNote.style.display = 'block';
    }
    welcomeChromeAutoVerifyBtn.addEventListener('click', () => {
      if (!hasChromeRuntime || welcomeActivationInFlight) return;
      welcomeActivationInFlight = true;
      welcomeChromeAutoVerifyBtn.disabled = true;
      const origText = welcomeChromeAutoVerifyBtn.textContent;
      welcomeChromeAutoVerifyBtn.textContent = 'Checking Chrome Google account...';
      feedback.style.display = 'block';
      feedback.style.color = '#9ca3af';
      feedback.textContent = 'Verifying paid subscription via Google account...';
      chrome.runtime.sendMessage({ type: 'CHROME_GOOGLE_AUTO_ACTIVATE', interactive: true }, async (res) => {
        try {
          welcomeChromeAutoVerifyBtn.disabled = false;
          welcomeChromeAutoVerifyBtn.textContent = origText;
          if (res && res.ok && res.valid && res.alreadyActive) {
            // P1-37: nothing new was linked, so do not claim "Pro verified". Show the stored state as it is.
            feedback.style.display = 'block';
            feedback.style.color = '#059669';
            feedback.textContent = 'Pro is already on in this browser.';
            chrome.storage.local.get(WELCOME_STATE_KEYS, (s) => renderWelcomeState(s || {}));
          } else if (res && res.ok && res.valid) {
            markProActivated(res.licenseKey, res.settings);
            renderChromeAutoBanner({
              status: 'activated',
              emailMasked: res.emailMasked || '',
              expiresAt: res.expiresAt || '',
              devicesUsed: res.devicesUsed,
              devicesMax: res.devicesMax
            }, true);
          } else {
            if (res && res.reason === 'device_limit_reached') {
              renderChromeAutoBanner({
                status: 'device_limit_reached',
                emailMasked: res.emailMasked || '',
                devicesUsed: res.devicesUsed,
                devicesMax: res.devicesMax
              }, false);
            }
            feedback.style.display = 'block';
            feedback.style.color = res && res.reason === 'device_limit_reached' ? '#d97706' : '#ef4444';
            feedback.textContent =
              (res && res.error) || 'No active paid Sweepr DeepBlock subscription found for this Chrome Google account.';
          }
        } finally {
          welcomeActivationInFlight = false;
        }
      });
    });
  }

  const WELCOME_STATE_KEYS = [
    'proActive',
    'licenseKey',
    'draftLicenseKey',
    'settings',
    'chromeAutoActivateResult',
    'subscriptionStatus',
    'plan',
    'trialStartedAt',
    'trialExpiresAt',
    'licenseExpiresAt'
  ];

  if (hasChromeStorage) {
    chrome.storage.local.get(WELCOME_STATE_KEYS, (stored) => {
      renderWelcomeState(stored || {});
    });
    chrome.storage.local.get(['stats'], (s) => applyStats(s && s.stats));

    if (chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local' || !changes) return;
        if (changes.stats) applyStats(changes.stats.newValue);
        if (
          changes.proActive ||
          changes.subscriptionStatus ||
          changes.trialExpiresAt ||
          changes.licenseExpiresAt ||
          changes.plan ||
          changes.licenseKey
        ) {
          chrome.storage.local.get(WELCOME_STATE_KEYS, (s) => {
            renderWelcomeState(s || {});
          });
        } else if (changes.chromeAutoActivateResult && changes.chromeAutoActivateResult.newValue) {
          renderChromeAutoBanner(changes.chromeAutoActivateResult.newValue, Boolean(dashboardState.proActive));
        }
      });
    }
  } else {
    applyDefaultWelcomeTab('setup');
  }

  const welcomeTrialInterval = setInterval(() => {
    const info = deriveWelcomeTrialState(dashboardState);
    if (info.isActiveTrial || info.isTrialExpired) {
      renderWelcomeState(dashboardState);
    }
  }, 60000);
  const stopWelcomeInterval = () => {
    clearInterval(welcomeTrialInterval);
    if (pinPollTimer) clearInterval(pinPollTimer);
  };
  window.addEventListener('pagehide', stopWelcomeInterval);
  window.addEventListener('unload', stopWelcomeInterval);

  let welcomeActivationInFlight = false;

  async function applyActivationResult(finalRes, key) {
    btn.disabled = false;
    if (finalRes && finalRes.ok && finalRes.valid) {
      const planLower = String(finalRes.plan || 'annual').toLowerCase();
      const statusLower = String(finalRes.status || 'active').toLowerCase();
      if (planLower === 'trial_7d' || statusLower === 'trialing') {
        renderWelcomeState({
          ...dashboardState,
          proActive: true,
          licenseKey: finalRes.licenseKey || key,
          plan: finalRes.plan || 'trial_7d',
          subscriptionStatus: finalRes.status || 'trialing',
          trialExpiresAt: Number(finalRes.trialExpiresAt || dashboardState.trialExpiresAt || 0),
          licenseExpiresAt: finalRes.expiresAt || dashboardState.licenseExpiresAt || '',
          settings: finalRes.settings || dashboardState.settings
        });
        return;
      }
      dashboardState.plan = finalRes.plan || 'annual';
      dashboardState.subscriptionStatus = finalRes.status || 'active';
      dashboardState.trialExpiresAt = 0;
      markProActivated(finalRes.licenseKey || key, finalRes.settings || {
        cookieAutoClose: true,
        trackerProtection: true,
        adBlocking: true,
        silentMode: false,
        autoRamTamer: true,
        cloudTabSyncEnabled: Boolean(dashboardState.settings && dashboardState.settings.cloudTabSyncEnabled)
      });
    } else {
      btn.textContent = 'Activate Pro Protection';
      feedback.style.display = 'block';
      feedback.style.color = '#ef4444';
      feedback.textContent =
        (finalRes && finalRes.error) ||
        '✗ Invalid or unpaid license key. Please complete checkout first.';
    }
  }

  async function handleActivate() {
    if (welcomeActivationInFlight) return;
    const key = (input.value || '').trim();
    if (!key) {
      feedback.style.display = 'block';
      feedback.style.color = '#ef4444';
      feedback.textContent = 'Please paste your SWEEPR-DB-... license key or ptk_ pairing token first.';
      return;
    }
    if (!FULL_LICENSE_KEY_RE.test(key) && !PAIRING_TOKEN_RE.test(key)) {
      feedback.style.display = 'block';
      feedback.style.color = '#ef4444';
      feedback.textContent = 'Enter your full SWEEPR-DB-XXXX-XXXX-XXXX license key or ptk_ pairing token.';
      return;
    }

    welcomeActivationInFlight = true;
    btn.textContent = 'Verifying...';
    btn.disabled = true;
    feedback.style.display = 'block';
    feedback.style.color = '#9ca3af';
    feedback.textContent = 'Checking active subscription status...';

    if (hasChromeRuntime) {
      chrome.runtime.sendMessage({ type: 'ACTIVATE_LICENSE', licenseKey: key }, async (res) => {
        try {
          const finalRes =
            res && typeof res === 'object' ? res : await directVerifyAndPersistLicense(key);
          await applyActivationResult(finalRes, key);
        } finally {
          welcomeActivationInFlight = false;
        }
      });
    } else {
      try {
        const finalRes = await directVerifyAndPersistLicense(key);
        await applyActivationResult(finalRes, key);
      } finally {
        welcomeActivationInFlight = false;
      }
    }
  }

  if (pasteBtn && input) {
    pasteBtn.addEventListener('click', async () => {
      let pastedText = '';
      let clipboardFailed = false;
      try {
        pastedText = await navigator.clipboard.readText();
      } catch (err1) {
        clipboardFailed = true;
        if (typeof chrome !== 'undefined' && chrome.permissions && typeof chrome.permissions.request === 'function') {
          try {
            const granted = await new Promise((resolve) => {
              chrome.permissions.request({ permissions: ['clipboardRead'] }, (ok) => resolve(Boolean(ok)));
            });
            if (granted) {
              pastedText = await navigator.clipboard.readText();
              clipboardFailed = false;
            }
          } catch (err2) {
            clipboardFailed = true;
          }
        }
      }
      if (pastedText && pastedText.trim()) {
        input.value = pastedText.trim();
        handleActivate();
        return;
      }
      if ((input.value || '').trim()) {
        handleActivate();
        return;
      }
      input.focus();
      if (clipboardFailed && feedback) {
        const isMac = typeof navigator !== 'undefined' && /Mac|Darwin/i.test(navigator.platform || '');
        feedback.style.display = 'block';
        feedback.style.color = '#d97706';
        feedback.textContent = isMac
          ? 'Clipboard blocked — click the field and press ⌘V to paste your key.'
          : 'Clipboard blocked — click the field and press Ctrl+V to paste your key.';
      }
    });
  }

  input.addEventListener('input', () => {
    const raw = (input.value || '').trim();
    if (hasChromeStorage) {
      chrome.storage.local.set({ draftLicenseKey: input.value });
    }
    if ((!dashboardState.proActive || dashboardState.plan === 'trial_7d') && raw !== dashboardState.licenseKey) {
      if (FULL_LICENSE_KEY_RE.test(raw) || PAIRING_TOKEN_RE.test(raw)) {
        feedback.style.display = 'block';
        feedback.style.color = '#059669';
        feedback.textContent = 'Verifying license key automatically...';
        handleActivate();
      } else if (feedback) {
        feedback.style.display = 'block';
        feedback.style.color = '#94a3b8';
        feedback.textContent = 'Found in your welcome email or Customer Portal.';
      }
    }
  });

  btn.addEventListener('click', handleActivate);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleActivate();
    }
  });

  // Support Ticket Submission Handler -> Central CRM + Owner Email
  const supportEmailEl = document.getElementById('welcomeSupportEmail');
  const supportSubjectEl = document.getElementById('welcomeSupportSubject');
  const supportMessageEl = document.getElementById('welcomeSupportMessage');
  const supportSendBtn = document.getElementById('welcomeSupportSendBtn');
  const supportFeedback = document.getElementById('welcomeSupportFeedback');

  // Audit P1-21 (TR-143): browser, OS, extension version, plan and site access go with each ticket
  // so the first reply is not a question. Shown read-only in "Sent with your message". Never reads
  // or sends the licence key; server.js sanitises every value again.
  function detectSupportBrowserOs() {
    let browser = '';
    let os = '';
    try {
      const ua = String(navigator.userAgent || '');
      const brands = Array.isArray(navigator.userAgentData && navigator.userAgentData.brands)
        ? navigator.userAgentData.brands.map((b) => String(b.brand || '').toLowerCase()).join(' ')
        : '';
      let m;
      if ((m = ua.match(/Edg\/(\d+)/))) browser = `Edge ${m[1]}`;
      else if ((m = ua.match(/OPR\/(\d+)/))) browser = `Opera ${m[1]}`;
      else if ((m = ua.match(/Vivaldi\/(\d+)/))) browser = `Vivaldi ${m[1]}`;
      else if ((m = ua.match(/Firefox\/(\d+)/))) browser = `Firefox ${m[1]}`;
      else if ((m = ua.match(/Chrome\/(\d+)/))) browser = `${navigator.brave || brands.includes('brave') ? 'Brave' : 'Chrome'} ${m[1]}`;
      const plat = String((navigator.userAgentData && navigator.userAgentData.platform) || ua).toLowerCase();
      if (plat.includes('android')) os = 'Android';
      else if (plat.includes('cros') || plat.includes('chrome os')) os = 'ChromeOS';
      else if (plat.includes('win')) os = 'Windows';
      else if (plat.includes('mac')) os = 'macOS';
      else if (plat.includes('linux') || plat.includes('x11')) os = 'Linux';
    } catch (e) {}
    return { browser, os };
  }

  function formatSupportDate(v) {
    const ms = parseEpochMs(v);
    if (!ms) return '';
    try {
      return new Date(ms).toISOString().slice(0, 10);
    } catch (e) {
      return '';
    }
  }

  async function collectSupportContext() {
    const { browser, os } = detectSupportBrowserOs();
    const ctx = { browser, os, extension_version: '', plan_state: '', site_access: '' };
    try {
      ctx.extension_version = String(chrome.runtime.getManifest().version || '');
    } catch (e) {}
    try {
      if (hasChromeStorage) {
        const st = await new Promise((resolve) => {
          chrome.storage.local.get(['plan', 'subscriptionStatus', 'trialExpiresAt', 'proActive'], (s) => resolve(s || {}));
        });
        const status = String(st.subscriptionStatus || (st.proActive ? 'active' : 'free')).slice(0, 24);
        const plan = st.plan ? String(st.plan).slice(0, 24) : '';
        const trialEnd = formatSupportDate(st.trialExpiresAt);
        ctx.plan_state = [status, plan && plan !== status ? plan : '', trialEnd ? `trial ends ${trialEnd}` : '']
          .filter(Boolean)
          .join(', ');
      }
    } catch (e) {}
    try {
      if (typeof chrome !== 'undefined' && chrome.permissions && typeof chrome.permissions.contains === 'function') {
        const granted = await new Promise((resolve) => {
          chrome.permissions.contains({ origins: ['<all_urls>'] }, (g) => resolve(Boolean(g)));
        });
        ctx.site_access = granted ? 'all sites' : 'not granted';
      }
    } catch (e) {}
    return ctx;
  }

  // Same format and cleaning as server.js buildSupportContextBlock, used only for the direct CRM
  // fallback (which skips server.js).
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

  function buildSupportContextBlock(ctx) {
    const rows = [
      ['Browser', ctx.browser],
      ['OS', ctx.os],
      ['Extension version', ctx.extension_version],
      ['Plan', ctx.plan_state],
      ['Site access', ctx.site_access]
    ]
      .map((r) => [r[0], cleanSupportContextValue(r[1])])
      .filter((r) => r[1]);
    return rows.length ? `\n\n--- Sent with this message ---\n${rows.map((r) => `${r[0]}: ${r[1]}`).join('\n')}` : '';
  }

  const supportContextListEl = document.getElementById('welcomeSupportContext');
  async function renderSupportContext() {
    const ctx = await collectSupportContext();
    if (supportContextListEl) {
      supportContextListEl.textContent = '';
      [
        ['Browser', ctx.browser],
        ['Operating system', ctx.os],
        ['Extension version', ctx.extension_version],
        ['Plan', ctx.plan_state],
        ['Site access', ctx.site_access]
      ].forEach(([label, value]) => {
        if (!value) return;
        const dt = document.createElement('dt');
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.textContent = value;
        supportContextListEl.appendChild(dt);
        supportContextListEl.appendChild(dd);
      });
    }
    return ctx;
  }
  renderSupportContext();

  const SUPPORT_TOPIC_CONFIG = {
    'Ad Blocking Report': {
      category: 'ad_report',
      placeholder: 'Include the website URL where ads or popups appeared...'
    },
    'License Key Activation': {
      category: 'activation_key',
      placeholder: 'Add your checkout email. Please do not paste your licence key.'
    },
    'Billing or Refund Request': {
      category: 'billing_refund',
      placeholder: 'Include your checkout email or invoice number...'
    },
    'General Question': {
      category: 'general',
      placeholder: 'Which site, and what did you see?'
    }
  };
  let selectedSupportCategory = 'general';

  const welcomeSupportChipsWrap = document.getElementById('welcomeSupportChips');
  if (welcomeSupportChipsWrap) {
    const presetTopics = new Set();
    welcomeSupportChipsWrap.querySelectorAll('[data-support-topic]').forEach((chip) => {
      const val = chip.getAttribute('data-support-topic') || '';
      if (val) presetTopics.add(val);
    });
    welcomeSupportChipsWrap.querySelectorAll('[data-support-topic]').forEach((chip) => {
      chip.addEventListener('click', () => {
        welcomeSupportChipsWrap.querySelectorAll('[data-support-topic]').forEach((b) => {
          const isTarget = b === chip;
          b.classList.toggle('active', isTarget);
          b.setAttribute('aria-checked', isTarget ? 'true' : 'false');
        });
        const topic = chip.getAttribute('data-support-topic') || '';
        const topicCfg = SUPPORT_TOPIC_CONFIG[topic] || SUPPORT_TOPIC_CONFIG['General Question'];
        selectedSupportCategory = topicCfg.category;
        if (supportMessageEl && topicCfg.placeholder) {
          supportMessageEl.placeholder = topicCfg.placeholder;
        }
        if (supportSubjectEl && topic) {
          let customSuffix = (supportSubjectEl.value || '').trim();
          for (const preset of presetTopics) {
            if (customSuffix.toLowerCase() === preset.toLowerCase()) {
              customSuffix = '';
              break;
            }
            const prefix = `${preset}: `;
            if (customSuffix.toLowerCase().startsWith(prefix.toLowerCase())) {
              customSuffix = customSuffix.slice(prefix.length).trim();
              break;
            }
          }
          supportSubjectEl.value = customSuffix ? `${topic}: ${customSuffix}` : topic;
        }
      });
    });
  }

  if (supportSendBtn && supportEmailEl && supportMessageEl && supportFeedback) {
    supportSendBtn.addEventListener('click', async () => {
      const email = (supportEmailEl.value || '').trim().toLowerCase();
      const subject = ((supportSubjectEl && supportSubjectEl.value) || 'Sweepr DeepBlock extension support').trim();
      const message = (supportMessageEl.value || '').trim();
      if (!email || !email.includes('@')) {
        supportFeedback.style.display = 'inline';
        supportFeedback.style.color = '#ef4444';
        supportFeedback.textContent = 'Add your email so I can reply.';
        supportEmailEl.focus();
        return;
      }
      if (!message) {
        supportFeedback.style.display = 'inline';
        supportFeedback.style.color = '#ef4444';
        supportFeedback.textContent = 'Write what happened, then press Send again.';
        supportMessageEl.focus();
        return;
      }
      supportSendBtn.disabled = true;
      supportSendBtn.textContent = 'Sending...';
      supportFeedback.style.display = 'inline';
      supportFeedback.style.color = '#6b7280';
      supportFeedback.textContent = 'Sending...';

      const ctx = await renderSupportContext();
      const payload = {
        project_id: 'deepblock',
        email,
        subject,
        message,
        category: selectedSupportCategory,
        os: ctx.os || 'browser_extension',
        browser: ctx.browser,
        extension_version: ctx.extension_version,
        plan_state: ctx.plan_state,
        site_access: ctx.site_access
      };
      // The direct CRM fallback skips server.js, so it gets the same block in `message` and only
      // the keys the CRM already accepts (TR-143).
      const crmFallbackPayload = {
        project_id: 'deepblock',
        email,
        subject,
        message: message.slice(0, 4000) + buildSupportContextBlock(ctx),
        category: selectedSupportCategory,
        os: ctx.os || 'browser_extension'
      };
      const supportUrls = [
        'https://sweeprdeepblock.com/api/support',
        'https://sweepr-crm-production.up.railway.app/api/support/contact'
      ];
      let sentOk = false;
      let ticketId = '';
      for (const url of supportUrls) {
        try {
          const r = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-sweepr-project': 'deepblock' },
            body: JSON.stringify(url.includes('/api/support/contact') ? crmFallbackPayload : payload)
          });
          const d = await r.json().catch(() => ({}));
          if (r.ok && d && (d.ok || d.ticket_number || d.ticket_id || d.id)) {
            sentOk = true;
            ticketId = d.ticket_id || d.ticket_number || d.id || '';
            break;
          }
        } catch (e) {}
      }

      supportSendBtn.disabled = false;
      supportSendBtn.textContent = 'Send my message';
      if (sentOk) {
        supportMessageEl.value = '';
        if (supportSubjectEl) supportSubjectEl.value = '';
        selectedSupportCategory = 'general';
        if (welcomeSupportChipsWrap) {
          welcomeSupportChipsWrap.querySelectorAll('[data-support-topic]').forEach((b) => {
            b.classList.remove('active');
            b.setAttribute('aria-checked', 'false');
          });
        }
        supportFeedback.style.color = '#10b981';
        supportFeedback.textContent =
          `Sent.${ticketId ? ` Ticket ${ticketId}.` : ''} I will reply by email within 24 hours.`;
      } else {
        supportFeedback.style.color = '#ef4444';
        supportFeedback.textContent = 'Your message did not send. Check your connection and press Send again, or email support@sweeprdeepblock.com.';
      }
    });
  }
});
