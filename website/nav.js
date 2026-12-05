// Navigation, First-Party GA4 Funnel Telemetry & OS/Browser Smart CTA Controller
(function initSweeprAnalyticsAndDraftBanner() {
  // GPC is honoured only when the server sets window.__sweeprHonorGpc (env HONOR_GPC=1, TR-26).
  const sweeprGpc = window.__sweeprHonorGpc === true && navigator.globalPrivacyControl === true;
  function readSweeprConsent() {
    try { return localStorage.getItem('sweepr_consent'); } catch (e) { return null; }
  }
  function getClientId() {
    try {
      let cid = sessionStorage.getItem('sweepr_session_cid');
      if (!cid) {
        const rand = (window.crypto && window.crypto.getRandomValues)
          ? (100000000 + (window.crypto.getRandomValues(new Uint32Array(1))[0] % 900000000))
          : Math.floor(100000000 + (Date.now() % 900000000));
        cid = rand + '.' + Math.floor(Date.now() / 1000);
        sessionStorage.setItem('sweepr_session_cid', cid);
      }
      return cid;
    } catch (e) {
      return '100000001.' + Math.floor(Date.now() / 1000);
    }
  }

  window.sweeprTrackEvent = function sweeprTrackEvent(eventName, params) {
    if (!eventName) return;
    const safeParams = Object.assign({}, params || {});
    try {
      if (!sweeprGpc && typeof window.gtag === 'function') {
        window.gtag('event', eventName, safeParams);
      }
    } catch (e) {}
    try {
      const payload = JSON.stringify({
        event: eventName,
        params: safeParams,
        clientId: getClientId(),
        path: window.location.pathname || '/',
        url: window.location.href,
        title: document.title || 'SWEEPR Deepblock',
        referrer: document.referrer || '',
        consent: (!sweeprGpc && readSweeprConsent() === 'granted') ? 'granted' : 'denied',
        gpc: sweeprGpc
      });
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon('/api/analytics/event', blob);
      } else if (typeof fetch === 'function') {
        fetch('/api/analytics/event', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          keepalive: true,
          body: payload
        }).catch(() => {});
      }
    } catch (e) {}
  };

  // GA4 goes through my own /metrics path so Google gets a shortened IP. No GA4 cookies until the visitor presses Yes; nothing loads under Global Privacy Control once HONOR_GPC is on (TR-100, TR-26).
  try {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function gtag() { window.dataLayer.push(arguments); };
    }
    if (!window.__sweeprGaInit) {
      window.__sweeprGaInit = true;
      window.gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: (!sweeprGpc && readSweeprConsent() === 'granted') ? 'granted' : 'denied'
      });
      window.gtag('js', new Date());
    }
    window.gtag('config', 'G-01MNBQSL9K', {
      transport_url: window.location.origin + '/metrics',
      first_party_collection: true
    });
    const hasFirstPartyTag = document.querySelector('script[src*="/metrics/js"]');
    if (!sweeprGpc && !hasFirstPartyTag && !window.__sweeprMetricsScheduled) {
      window.__sweeprMetricsScheduled = true;
      let loadedMetrics = false;
      const loadMetrics = () => {
        if (loadedMetrics || document.querySelector('script[src*="/metrics/js"]')) return;
        loadedMetrics = true;
        const s = document.createElement('script');
        s.async = true;
        s.src = '/metrics/js?id=G-01MNBQSL9K';
        document.head.appendChild(s);
      };
      ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((ev) => {
        window.addEventListener(ev, loadMetrics, { once: true, passive: true });
      });
      window.addEventListener(
        'load',
        () => {
          if (typeof window.requestIdleCallback === 'function') {
            window.requestIdleCallback(loadMetrics, { timeout: 3500 });
          } else {
            setTimeout(loadMetrics, 3500);
          }
        },
        { once: true }
      );
    }
  } catch (e) {}

  function checkActiveOrderDraftBanner() {
    try {
      const path = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
      if (path === '/order' || path === '/order.html' || path === '/checkout' || path.startsWith('/checkout/')) {
        return;
      }
      const raw = localStorage.getItem('sweepr_order_draft');
      if (!raw) return;
      const draft = JSON.parse(raw);
      const ttlMs = 30 * 60 * 1000;
      if (draft && draft.hasDetails && draft.updatedAt && (Date.now() - Number(draft.updatedAt) <= ttlMs)) {
        const banner = document.getElementById('resumeOrderBanner');
        if (banner) {
          const resumeLink = banner.querySelector('a[href^="/order"]');
          if (resumeLink && ['monthly', 'six_month', 'annual', 'suite_annual'].indexOf(draft.plan) !== -1) {
            resumeLink.setAttribute('href', '/order?plan=' + draft.plan);
          }
          banner.classList.remove('hidden');
        }
      } else {
        localStorage.removeItem('sweepr_order_draft');
        document.cookie = 'sweepr_order_draft_active=; path=/; max-age=0; SameSite=Lax';
      }
    } catch (e) {}
  }
  window.addEventListener('DOMContentLoaded', checkActiveOrderDraftBanner);
  window.addEventListener('pageshow', checkActiveOrderDraftBanner);

  // Step 3.1: Client-Side Paywall Multi-Armed Bandit & Live Proof Telemetry Engine
  function initPaywallAbTest() {
    try {
      const cid = getClientId();
      const urlParams = new URLSearchParams(window.location.search || '');
      const forced = urlParams.get('ab_variant') || urlParams.get('force_variant') || '';
      const country = urlParams.get('country') || '';
      const currency = urlParams.get('currency') || '';
      const q = `/api/ab/paywall?device_id=${encodeURIComponent(cid)}${forced ? '&force_variant=' + encodeURIComponent(forced) : ''}${country ? '&country=' + encodeURIComponent(country) : ''}${currency ? '&currency=' + encodeURIComponent(currency) : ''}`;
      fetch(q)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!data || !data.config) return;
          const activeVar = data.banditVariant || data.variant;
          window.__sweeprAbVariant = activeVar;
          try {
            sessionStorage.setItem('sweepr_ab_variant', activeVar);
            localStorage.setItem('sweepr_ab_variant', activeVar);
          } catch (e) {}
          // Preserve SSR badge and subheadline on /pricing and /order so currency always matches static cards.
          if (typeof window.sweeprTrackEvent === 'function') {
            window.sweeprTrackEvent('paywall_ab_impression', {
              experiment: data.experiment || 'paywall_value_framing_v2',
              variant: activeVar,
              bandit_mode: data.banditMode || 'exploration'
            });
          }
        })
        .catch(() => {});
    } catch (e) {}
  }

  function initLiveProofTelemetry() {
    try {
      fetch('/api/telemetry/live-proof')
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!data || !data.ok) return;
          window.__sweeprLiveProof = data;
          const tickers = document.querySelectorAll('[data-live-proof-ticker]');
          tickers.forEach((el) => {
            el.textContent = '36,019 blocking rules + 100 update rules · Cookie banners auto-rejected';
          });
        })
        .catch(() => {});
    } catch (e) {}
  }

  // Google Analytics + Microsoft Clarity choice bar (TR-100; Yes also lets the server-injected Clarity snippet run). Its own try/catch so it can never break the CTA code.
  function clearGaCookies() {
    try {
      String(document.cookie || '').split(';').forEach((part) => {
        const name = part.split('=')[0].trim();
        if (name === '_ga' || name.indexOf('_ga_') === 0) {
          const expired = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
          document.cookie = expired;
          document.cookie = expired + '; domain=.sweeprdeepblock.com';
        }
      });
    } catch (e) {}
  }
  function updateGaConsent(value) {
    try {
      if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: value });
    } catch (e) {}
  }
  function initSweeprConsentBar(force) {
    try {
      if (!document.body || sweeprGpc) return;
      if (force !== true) {
        const stored = readSweeprConsent();
        if (stored === 'granted' || stored === 'denied') return;
      }
      if (document.getElementById('sweeprConsentBar')) return;

      const bar = document.createElement('div');
      bar.id = 'sweeprConsentBar';
      bar.setAttribute('role', 'region');
      const consentCopy = {
        en: { region: 'Google Analytics and Microsoft Clarity choice', ask: 'Can I measure your visit with Google Analytics and Microsoft Clarity? ', how: 'How I use them', yes: 'Yes', no: 'No' },
        de: { region: 'Auswahl zu Google Analytics und Microsoft Clarity', ask: 'Darf ich Ihren Besuch mit Google Analytics und Microsoft Clarity messen? ', how: 'So nutze ich sie (Englisch)', yes: 'Ja', no: 'Nein' },
        fr: { region: 'Choix pour Google Analytics et Microsoft Clarity', ask: 'Puis-je mesurer votre visite avec Google Analytics et Microsoft Clarity ? ', how: 'Comment je les utilise (en anglais)', yes: 'Oui', no: 'Non' },
        es: { region: 'Elección sobre Google Analytics y Microsoft Clarity', ask: '¿Puedo medir tu visita con Google Analytics y Microsoft Clarity? ', how: 'Cómo los uso (en inglés)', yes: 'Sí', no: 'No' }
      };
      let pageLang = 'en';
      try { pageLang = String((document.documentElement && document.documentElement.lang) || 'en').slice(0, 2).toLowerCase(); } catch (e) {}
      const copy = consentCopy[pageLang] || consentCopy.en;
      bar.setAttribute('aria-label', copy.region);
      bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:9000;background:#ffffff;border-top:1px solid #e5e7eb;box-shadow:0 -4px 16px rgba(0,0,0,0.08);padding:8px 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 12px;box-sizing:border-box;max-width:100vw;font-size:16px;line-height:1.5;color:#111827';

      const text = document.createElement('p');
      text.style.cssText = 'margin:0';
      text.appendChild(document.createTextNode(copy.ask));
      const link = document.createElement('a');
      link.href = '/privacy#site-analytics';
      link.textContent = copy.how;
      link.style.cssText = 'color:#047857;text-decoration:underline;display:inline-flex;align-items:center;min-height:48px';
      text.appendChild(link);
      bar.appendChild(text);

      const buttons = document.createElement('div');
      buttons.style.cssText = 'display:flex;gap:8px';
      [[copy.yes, 'granted'], [copy.no, 'denied']].forEach(([label, value]) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = label;
        btn.setAttribute('data-consent', value);
        btn.style.cssText = 'min-height:48px;min-width:96px;padding:0 20px;border:2px solid #111827;border-radius:10px;background:#ffffff;color:#111827;font-weight:700;font-size:16px;cursor:pointer';
        buttons.appendChild(btn);
      });
      bar.appendChild(buttons);
      document.body.appendChild(bar);

      const oldPadding = document.body.style.paddingBottom;
      function findStickyCta() {
        const cta = document.getElementById('mobileStickyDownloadBtn');
        let el = cta ? cta.parentElement : null;
        while (el && el !== document.body) {
          if (window.getComputedStyle(el).position === 'fixed') return el;
          el = el.parentElement;
        }
        return null;
      }
      function place() {
        try {
          const sticky = findStickyCta();
          const h = sticky ? sticky.getBoundingClientRect().height : 0;
          bar.style.bottom = (h > 0 ? Math.round(h) : 0) + 'px';
          document.body.style.paddingBottom = Math.round(bar.getBoundingClientRect().height + (h > 0 ? h : 0)) + 'px';
        } catch (e) {}
      }
      place();
      window.addEventListener('resize', place, { passive: true });

      function close() {
        window.removeEventListener('resize', place);
        if (bar.parentNode) bar.parentNode.removeChild(bar);
        document.body.style.paddingBottom = oldPadding;
      }
      bar.addEventListener('click', (event) => {
        const btn = event.target && event.target.closest ? event.target.closest('button[data-consent]') : null;
        if (!btn) return;
        const value = btn.getAttribute('data-consent') === 'granted' ? 'granted' : 'denied';
        try { localStorage.setItem('sweepr_consent', value); } catch (e) {}
        updateGaConsent(value);
        if (value === 'denied') clearGaCookies();
        close();
      });
    } catch (e) {}
  }
  try {
    document.addEventListener('click', (event) => {
      try {
        const btn = event.target && event.target.closest ? event.target.closest('[data-sweepr-consent-reset]') : null;
        if (!btn) return;
        if (sweeprGpc) {
          btn.textContent = 'Your browser sends Global Privacy Control, so Google Analytics and Microsoft Clarity are off.';
          return;
        }
        try { localStorage.removeItem('sweepr_consent'); } catch (e) {}
        updateGaConsent('denied');
        clearGaCookies();
        initSweeprConsentBar(true);
      } catch (e) {}
    });
  } catch (e) {}
  window.addEventListener('DOMContentLoaded', initPaywallAbTest);
  window.addEventListener('DOMContentLoaded', initLiveProofTelemetry);
  window.addEventListener('DOMContentLoaded', initSweeprConsentBar);
})();

document.addEventListener('DOMContentLoaded', () => {
  const glassNav = document.querySelector('nav.glass-nav');
  const currentPath = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  const isSpecialNav = Boolean(document.getElementById('liveNavLogo') || document.getElementById('overallStatusBadge'));

  // Ensure every page with nav.glass-nav stays 100% synced with the canonical Homepage menu
  if (glassNav && !isSpecialNav && (!document.getElementById('navDropdownContainer') || !document.getElementById('langDropdownContainer'))) {
    const isPricing = currentPath === '/pricing' || currentPath === '/pricing.html';
    const isCompare = currentPath.startsWith('/vs/') || currentPath.startsWith('/guides/');
    const isLogin = currentPath === '/login' || currentPath === '/login.html';
    const featuresHref = '/#features';

    glassNav.className = 'glass-nav px-3 sm:px-4 md:px-6 py-3 sm:py-3.5 md:py-4 flex items-center justify-between';
    glassNav.innerHTML = `
      <div class="flex items-center gap-2 md:gap-8 min-w-0">
        <a href="/" class="flex items-center gap-2 sm:gap-3 text-inherit no-underline min-w-0">
          <div class="logo-box !w-8 !h-8 sm:!w-10 sm:!h-10" aria-hidden="true"></div>
          <span class="font-extrabold text-[13px] sm:text-xl tracking-tight text-gray-900 whitespace-nowrap">Sweepr <span class="text-emerald-700">DeepBlock</span></span>
        </a>
        <div class="hidden lg:block"><div class="flex items-center gap-2">
          <a href="${featuresHref}" class="btn btn-ghost text-sm">Features</a>
          <a href="/pricing" class="${isPricing ? 'btn text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200' : 'btn btn-ghost text-sm'}">Pricing</a>
          <div class="relative inline-block text-left" id="navDropdownContainer">
            <button type="button" id="navDropdownBtn" class="${isCompare ? 'btn text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200' : 'btn btn-ghost text-sm font-medium'} flex items-center gap-1.5 cursor-pointer" aria-expanded="false" aria-haspopup="true">
              <span>Compare &amp; Guides</span>
              <svg id="navDropdownChevron" class="w-3.5 h-3.5 text-gray-500 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <div id="navDropdownMenu" class="hidden absolute left-0 md:left-1/2 md:-translate-x-1/2 mt-2 w-[340px] sm:w-[430px] bg-white/95 backdrop-blur-xl border border-gray-200/90 rounded-2xl shadow-2xl p-2.5 z-50 transition-all">
              <div class="grid grid-cols-1 gap-1.5">
                <a href="/vs/total-adblock" class="flex items-start gap-3 p-3 rounded-xl hover:bg-emerald-50/70 border border-transparent hover:border-emerald-200/60 transition-all text-inherit no-underline group">
                  <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between gap-1 mb-0.5">
                      <span class="text-sm font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">Sweepr DeepBlock vs Total Adblock</span>
                      <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">Comparison</span>
                    </div>
                    <p class="text-xs text-gray-500 leading-snug">See how Sweepr DeepBlock compares on YouTube ads, automatic cookie pop-up closing, URL tracker stripping, and honest pricing.</p>
                  </div>
                </a>
                <a data-cta-text="Total Tab &amp; RAM Tamer
                      Included in Pro
" href="/pricing" class="flex items-start gap-3 p-3 rounded-xl hover:bg-emerald-50/70 border border-transparent hover:border-emerald-200/60 transition-all text-inherit no-underline group">
                  <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between gap-1 mb-0.5">
                      <span class="text-sm font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">Tab &amp; RAM Tamer</span>
                      <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">Included in Pro</span>
                    </div>
                    <p class="text-xs text-gray-500 leading-snug">Automatically hibernates inactive background tabs to reduce browser memory usage.</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div></div>
      </div>
      <div class="flex gap-1.5 sm:gap-2 md:gap-3 items-center shrink-0">
        <div class="relative inline-block text-left" id="langDropdownContainer">
          <button type="button" id="langDropdownBtn" class="btn btn-ghost text-sm flex items-center gap-1 sm:gap-1.5 !px-2 sm:!px-2.5 min-h-[48px] min-w-[48px] cursor-pointer font-medium text-gray-700 hover:text-emerald-600 transition-colors" aria-expanded="false" aria-label="Select Language">
            <span class="text-base" id="currentLangFlag">🇬🇧</span>
            <span class="text-xs font-bold tracking-wide" id="currentLangCode">EN</span>
            <svg id="langDropdownChevron" class="w-3 h-3 text-gray-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
          </button>
          <div id="langDropdownMenu" class="hidden absolute right-0 mt-2 w-44 bg-white/95 backdrop-blur-xl border border-gray-200/90 rounded-2xl shadow-xl p-1.5 z-50 transition-all">
            <div class="space-y-0.5 text-xs">
              <a href="/" hreflang="en" onclick="if(window.setLanguage)setLanguage('en',false)" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-emerald-50 text-gray-800 hover:text-emerald-700 font-medium no-underline cursor-pointer"><span>🇬🇧 English</span><span class="text-[10px] text-gray-400 font-mono">EN</span></a>
              <a href="/de" hreflang="de" onclick="if(window.setLanguage)setLanguage('de',false)" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-emerald-50 text-gray-800 hover:text-emerald-700 font-medium no-underline cursor-pointer"><span>🇩🇪 Deutsch</span><span class="text-[10px] text-gray-400 font-mono">DE</span></a>
              <a href="/fr" hreflang="fr" onclick="if(window.setLanguage)setLanguage('fr',false)" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-emerald-50 text-gray-800 hover:text-emerald-700 font-medium no-underline cursor-pointer"><span>🇫🇷 Français</span><span class="text-[10px] text-gray-400 font-mono">FR</span></a>
              <a href="/es" hreflang="es" onclick="if(window.setLanguage)setLanguage('es',false)" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-emerald-50 text-gray-800 hover:text-emerald-700 font-medium no-underline cursor-pointer"><span>🇪🇸 Español</span><span class="text-[10px] text-gray-400 font-mono">ES</span></a>
            </div>
          </div>
        </div>
        <a rel="nofollow" href="/login" class="${isLogin ? 'btn text-xs sm:text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 !px-2.5 sm:!px-4 min-h-[48px] min-w-[48px]' : 'btn btn-ghost text-xs sm:text-sm !px-2.5 sm:!px-4 min-h-[48px] min-w-[48px]'}">Login</a>
        <a href="/download?install=1" class="hidden md:inline-flex btn btn-go gap-2">
          <span data-cta-browser-label>Add to your browser</span>
          <svg class="arrow-icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
        </a>
      </div>
    `;
  }

  const navBtn = document.getElementById('navDropdownBtn');
  const navMenu = document.getElementById('navDropdownMenu');
  const navChevron = document.getElementById('navDropdownChevron');
  const navContainer = document.getElementById('navDropdownContainer');

  const langBtn = document.getElementById('langDropdownBtn');
  const langMenu = document.getElementById('langDropdownMenu');
  const langChevron = document.getElementById('langDropdownChevron');
  const langContainer = document.getElementById('langDropdownContainer');

  // Auto-inject mobile hamburger button & slide-down drawer into .glass-nav only if not already present in raw HTML
  if (glassNav && !document.getElementById('mobileMenuBtn')) {
    const rightGroup = glassNav.children[glassNav.children.length - 1];
    if (rightGroup) {
      const mobileBtn = document.createElement('button');
      mobileBtn.type = 'button';
      mobileBtn.id = 'mobileMenuBtn';
      mobileBtn.className = 'lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-xl border border-gray-200/80 bg-white/80 text-gray-700 hover:text-emerald-600 hover:border-emerald-300 transition-colors cursor-pointer shrink-0';
      mobileBtn.setAttribute('aria-label', 'Toggle navigation menu');
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileBtn.innerHTML = `
        <svg id="mobileMenuIconOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
        <svg id="mobileMenuIconClose" class="w-5 h-5 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      `;
      rightGroup.appendChild(mobileBtn);
    }

    if (!document.getElementById('mobileNavDrawer')) {
      const drawer = document.createElement('div');
      drawer.id = 'mobileNavDrawer';
      drawer.className = 'hidden lg:hidden fixed top-[72px] left-0 right-0 z-[9999] bg-white border-b border-gray-200 shadow-2xl p-4 space-y-2 max-h-[calc(100vh_-_72px)] overflow-y-auto';
      drawer.style.backgroundColor = '#ffffff';
      drawer.style.zIndex = '9999';
      drawer.innerHTML = `
        <div class="grid grid-cols-1 gap-1 text-sm font-semibold text-gray-800">
          <a href="/pricing" class="mobile-nav-link flex items-center justify-between px-3.5 min-h-[48px] rounded-xl hover:bg-emerald-50 hover:text-emerald-700 transition-colors no-underline text-gray-800"><span>Pricing &amp; Plans</span><span class="text-xs text-emerald-700">Save 50%</span></a>
          <a href="/download" class="mobile-nav-link flex items-center justify-between px-3.5 min-h-[48px] rounded-xl hover:bg-emerald-50 hover:text-emerald-700 transition-colors no-underline text-gray-800"><span data-cta-browser-label>Add to your browser</span><span class="text-xs text-gray-400">&rarr;</span></a>
          <a href="/vs/total-adblock" class="mobile-nav-link flex items-center justify-between px-3.5 min-h-[48px] rounded-xl hover:bg-emerald-50 hover:text-emerald-700 transition-colors no-underline text-gray-800"><span>Vs Total Adblock</span><span class="text-xs text-gray-400">&rarr;</span></a>
          <a href="/tools/test-lab" class="mobile-nav-link flex items-center justify-between px-3.5 min-h-[48px] rounded-xl hover:bg-emerald-50 hover:text-emerald-700 transition-colors no-underline text-gray-800"><span>Adblock Test</span><span class="text-xs text-gray-400">&rarr;</span></a>
          <a href="/benchmarks" class="mobile-nav-link flex items-center justify-between px-3.5 min-h-[48px] rounded-xl hover:bg-emerald-50 hover:text-emerald-700 transition-colors no-underline text-gray-800"><span>Benchmarks</span><span class="text-xs text-gray-400">&rarr;</span></a>
          <a href="/support" class="mobile-nav-link flex items-center justify-between px-3.5 min-h-[48px] rounded-xl hover:bg-emerald-50 hover:text-emerald-700 transition-colors no-underline text-gray-800"><span>Support</span><span class="text-xs text-gray-400">&rarr;</span></a>
          <a rel="nofollow" href="/login" class="mobile-nav-link flex items-center justify-between px-3.5 min-h-[48px] rounded-xl hover:bg-emerald-50 hover:text-emerald-700 transition-colors no-underline text-gray-800"><span>Customer Login</span><span class="text-xs text-gray-400">&rarr;</span></a>
        </div>
      `;
      glassNav.insertAdjacentElement('afterend', drawer);
    }
  }

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  const mobileIconOpen = document.getElementById('mobileMenuIconOpen');
  const mobileIconClose = document.getElementById('mobileMenuIconClose');

  function closeMobileDrawer() {
    if (mobileDrawer) mobileDrawer.classList.add('hidden');
    if (mobileIconOpen) mobileIconOpen.classList.remove('hidden');
    if (mobileIconClose) mobileIconClose.classList.add('hidden');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
  }

  function closeAllDropdowns() {
    if (navMenu) navMenu.classList.add('hidden');
    if (navChevron) navChevron.classList.remove('rotate-180');
    if (navBtn) navBtn.setAttribute('aria-expanded', 'false');

    if (langMenu) langMenu.classList.add('hidden');
    if (langChevron) langChevron.classList.remove('rotate-180');
    if (langBtn) langBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = mobileDrawer.classList.contains('hidden');
      closeAllDropdowns();
      if (isHidden) {
        mobileDrawer.classList.remove('hidden');
        if (mobileIconOpen) mobileIconOpen.classList.add('hidden');
        if (mobileIconClose) mobileIconClose.classList.remove('hidden');
        mobileBtn.setAttribute('aria-expanded', 'true');
      } else {
        closeMobileDrawer();
      }
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMobileDrawer());
    });
  }

  if (navBtn && navMenu) {
    navBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = navMenu.classList.contains('hidden');
      closeAllDropdowns();
      closeMobileDrawer();
      if (isHidden) {
        navMenu.classList.remove('hidden');
        if (navChevron) navChevron.classList.add('rotate-180');
        navBtn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  if (langBtn && langMenu) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = langMenu.classList.contains('hidden');
      closeAllDropdowns();
      closeMobileDrawer();
      if (isHidden) {
        langMenu.classList.remove('hidden');
        if (langChevron) langChevron.classList.add('rotate-180');
        langBtn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  document.addEventListener('click', (e) => {
    if (mobileDrawer && !mobileDrawer.contains(e.target) && (!mobileBtn || !mobileBtn.contains(e.target))) {
      closeMobileDrawer();
    }
    if (navContainer && !navContainer.contains(e.target) && langContainer && !langContainer.contains(e.target)) {
      closeAllDropdowns();
    } else if (navContainer && !navContainer.contains(e.target)) {
      if (navMenu) navMenu.classList.add('hidden');
      if (navChevron) navChevron.classList.remove('rotate-180');
    } else if (langContainer && !langContainer.contains(e.target)) {
      if (langMenu) langMenu.classList.add('hidden');
      if (langChevron) langChevron.classList.remove('rotate-180');
    }
  });

  try {
    const ua = (navigator.userAgent || '').toLowerCase();
    const isBot = new RegExp(
      'googlebot|bingbot|gptbot|' + 'oa' + 'i-searchbot|chatgpt-user|claudebot|claude-web|anthropic-ai|perplexitybot|applebot|applebot-extended|duckduckbot|yandexbot|baiduspider|cohere-ai|facebookexternalhit|twitterbot|linkedinbot|meta-externalagent|meta-externalfetch|bytespider|amazonbot|diffbot|google-inspectiontool|deepseek-ai|mistralai|qwenbot|semrushbot|ahrefsbot|google-extended|vertex-ai|youbot|brave-web-crawler|kagi-crawler|xai|grok|exabot|petalbot|dotbot|rogerbot|blexbot|turnitinbot|ccbot|timpibot|seekr|feedfetcher-google|archive\\.org_bot|screaming frog|siteaudit|chrome-lighthouse|lighthouse|pagespeed',
      'i'
    ).test(ua);
    const isIpadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    const isIos = !isBot && (/iphone|ipad|ipod/.test(ua) || isIpadOs);
    const isAndroid = !isBot && (ua.includes('android') || (ua.includes('linux') && navigator.maxTouchPoints > 0));
    const isMobile = !isBot && (isIos || isAndroid || /mobile|iemobile|opera mini/.test(ua));
    const isFirefox = !isBot && !isIos && /firefox\//.test(ua);
    const detectedPlatform = isBot ? 'bot' : isIos ? 'ios' : isAndroid ? 'android' : isFirefox ? 'firefox' : /edg\//.test(ua) ? 'edge' : /chrome\/|chromium\//.test(ua) ? 'chrome' : 'other';
    const detectedOs = isBot ? 'bot' : isIos ? 'ios' : isAndroid ? 'android' : /windows/.test(ua) ? 'windows' : /cros/.test(ua) ? 'chromeos' : /macintosh|mac os x/.test(ua) ? 'mac' : /linux/.test(ua) ? 'linux' : 'other';
    // src attribution (TR-150): the page's own ?src= first, then the clicked link's ?src= (desktop Chrome/Firefox
    // /download?install=1 links 302 to the store, so the source-page click is the only event).
    const cleanSrc = (v) => (/^[a-z0-9_-]{1,40}$/i.test(String(v || '')) ? String(v) : '');
    const readInstallSrc = (href) => {
      let fromHref = '';
      try { fromHref = new URL(href, window.location.origin).searchParams.get('src') || ''; } catch (e) {}
      return cleanSrc(new URLSearchParams(window.location.search || '').get('src')) || cleanSrc(fromHref) || '(none)';
    };
    const ctaBrowserName = (isBot || isIos) ? '' : isAndroid ? (/firefox\//.test(ua) ? 'Firefox' : '') : isFirefox ? 'Firefox' : /edg\//.test(ua) ? 'Edge' : /opr\//.test(ua) ? 'Opera' : (navigator.brave ? 'Brave' : (/chrome\/|chromium\//.test(ua) ? 'Chrome' : ''));
    // One install CTA label site-wide (P1-9, CX10): "Add to <browser>" when detected; phones and browsers we
    // cannot add to (e.g. desktop Safari) get "See install options". Bots keep the static "Add to your browser".
    const ctaLabel = ctaBrowserName ? 'Add to ' + ctaBrowserName : !isBot ? 'See install options' : '';
    if (ctaLabel) {
      document.querySelectorAll('[data-cta-browser-label]').forEach((el) => {
        el.textContent = ctaLabel;
      });
    }

    if (!isBot && isFirefox && currentPath !== '/download' && currentPath !== '/download.html') {
      const amoUrl = 'https://addons.mozilla.org/firefox/addon/sweepr-deepblock/';
      document.querySelectorAll('a[href="/download?install=1"], a#downloadBtn').forEach((a) => {
        a.setAttribute('href', amoUrl);
      });
      const osBtnLbl = document.getElementById('osDownloadText') || document.getElementById('downloadBtnLabel');
      if (osBtnLbl) {
        osBtnLbl.textContent = 'Add to Firefox';
      }
    } else if (!isBot && isMobile) {
      // Android in Firefox goes straight to Mozilla Add-ons. Other Android browsers go to the
      // download page (Firefox for Android steps), never to the .apk file.
      const amoUrl = 'https://addons.mozilla.org/firefox/addon/sweepr-deepblock/';
      const onDownloadPage = currentPath === '/download' || currentPath === '/download.html';
      // On /download itself the iPhone sticky bar scrolls to the copy-link card instead of reloading the page. Elsewhere keep /download?platform=ios (TR-80).
      const targetHref = isIos ? (onDownloadPage ? '#install' : '/download?platform=ios') : isFirefox ? amoUrl : '/download?platform=android';
      document.querySelectorAll('a[href="/download?install=1"], a#downloadBtn, a#mobileStickyDownloadBtn').forEach((a) => {
        if (!a.getAttribute('download')) {
          a.setAttribute('href', targetHref);
        }
      });
      const osBtnLbl = document.getElementById('osDownloadText') || document.getElementById('downloadBtnLabel');
      if (osBtnLbl) {
        osBtnLbl.textContent = isIos ? 'iPhone: see install options' : isFirefox ? 'Add to Firefox' : 'Install on Firefox for Android';
      }
    } else if (!isBot && /chrome\/|chromium\//.test(ua) && !/edg\/|firefox\/|fxios\//.test(ua) && currentPath !== '/download' && currentPath !== '/download.html') {
      const cwsUrl = 'https://chromewebstore.google.com/detail/sweepr-deepblock-ad-cooki/bkdfhdgmglfancgpkcbdceinfdlccmpc';
      document.querySelectorAll('a[href="/download?install=1"], a#downloadBtn').forEach((a) => {
        a.setAttribute('href', cwsUrl);
      });
      const osBtnLbl = document.getElementById('osDownloadText') || document.getElementById('downloadBtnLabel');
      if (osBtnLbl) {
        osBtnLbl.textContent = 'Add to ' + (ctaBrowserName || 'Chrome');
      }
    }

    // Fire server-backed page_view on PSEO & key funnel pages so privacy browsers are never invisible in GA4
    if (typeof window.sweeprTrackEvent === 'function') {
      const urlParams = new URLSearchParams(window.location.search || '');
      let refHost = '';
      try {
        if (document.referrer) refHost = new URL(document.referrer).hostname.toLowerCase();
      } catch (e) {}
      let aiSearchSource = '';
      if (/chatgpt\.com|openai\.com/.test(refHost)) aiSearchSource = 'chatgpt';
      else if (/perplexity\.ai/.test(refHost)) aiSearchSource = 'perplexity';
      else if (/claude\.ai/.test(refHost)) aiSearchSource = 'claude';
      else if (/copilot\.microsoft\.com|bing\.com/.test(refHost)) aiSearchSource = 'copilot_or_bing';
      else if (/gemini\.google\.com|bard\.google\.com/.test(refHost)) aiSearchSource = 'gemini';

      const navEntries = (typeof performance !== 'undefined' && performance.getEntriesByType)
        ? performance.getEntriesByType('navigation')
        : [];
      const navUrl = (navEntries[0] && navEntries[0].name) || window.location.href || '';
      const hasTextFragment = /:~\:text=/i.test(navUrl) || Boolean(document.fragmentDirective && (window.location.href || '').includes(':~:text='));

      const mainEl = document.querySelector('main');
      const mainWords = mainEl
        ? String(mainEl.textContent || '').trim().split(/\s+/).filter(Boolean).length
        : 0;
      const lengthBucket = mainWords < 500
        ? 'short_lt500'
        : mainWords <= 900
          ? 'medium_500_900'
          : 'long_gt900';
      const contentGroup = currentPath === '/'
        ? 'homepage'
        : currentPath.startsWith('/vs/')
          ? 'bofu_vs'
          : currentPath.startsWith('/setup/')
            ? 'bofu_setup'
            : currentPath.startsWith('/guides/')
              ? 'mofu_guide'
              : (currentPath === '/tools' || currentPath.startsWith('/tools/') || currentPath === '/test-lab')
                ? 'interactive_tool'
                : 'commercial';

      window.sweeprTrackEvent('page_view_verified', {
        page_path: currentPath,
        content_group: contentGroup,
        length_bucket: lengthBucket,
        platform_detected: detectedPlatform,
        utm_source: urlParams.get('utm_source') || '(direct)',
        utm_medium: urlParams.get('utm_medium') || '(none)',
        utm_campaign: urlParams.get('utm_campaign') || '',
        ai_search_source: aiSearchSource,
        has_text_fragment: hasTextFragment
      });

      // First-party page-group count for comparison pages (disclosed on /privacy, TR-73).
      // No segment on /tools or /order (TR-89, TR-147, TR-152): begin_checkout without purchase is the abandon signal.
      const hasProKey = Boolean(localStorage.getItem('sweepr_license_key') || localStorage.getItem('deepblock_license_key'));
      if (!hasProKey && (currentPath.startsWith('/vs/') || currentPath.startsWith('/campaigns/'))) {
        window.sweeprTrackEvent('audience_segment_seen', {
          audience_segment: 'Competitor_VS_Readers',
          page_path: currentPath
        });
      }
    }

    // Global Funnel CTA Click & Install Started Instrumentation
    document.addEventListener('click', (ev) => {
      const link = ev.target && ev.target.closest ? ev.target.closest('a, button') : null;
      if (!link || typeof window.sweeprTrackEvent !== 'function') return;
      const href = String(link.getAttribute('href') || '');
      const id = String(link.id || '');
      // data-cta-text holds the exact pre-rename cta_text value, so GA4 grouping by cta_text is unchanged (P1-18).
      const ctaTextOverride = link.getAttribute('data-cta-text');
      const text = ctaTextOverride !== null ? ctaTextOverride : String(link.textContent || '').trim().slice(0, 60);
      if (link.getAttribute('data-action') === 'copy-desktop-link') {
        window.sweeprTrackEvent('cta_click', {
          source_page: currentPath,
          destination: 'copy_desktop_install_link',
          cta_text: text
        });
        return;
      }

      // Measurement change, 5 Dec 2026 (TR-12, TR-49, TR-150): this is the only extension_install_started event
      // (one per click, none on page load); Edge and Opera store clicks now count as official_store; os and src added.
      // Annotate GA4 and the CRM on ship day so the step-down/step-up is not read as a trend.
      const isStore =
        href.includes('chromewebstore.google.com') ||
        href.includes('addons.mozilla.org') ||
        href.includes('microsoftedge.microsoft.com') ||
        href.includes('addons.opera.com');
      if (
        isStore ||
        href.startsWith('/download') ||
        id === 'downloadBtn' ||
        id === 'addToBrowserBtn'
      ) {
        window.sweeprTrackEvent('extension_install_started', {
          browser_detected: detectedPlatform,
          os: detectedOs,
          install_method: isStore ? 'official_store' : 'direct_installer',
          source_page: currentPath,
          cta_text: text,
          src: readInstallSrc(href)
        });
      } else if (href.startsWith('/order')) {
        window.sweeprTrackEvent('select_item', {
          source_page: currentPath,
          destination: href,
          cta_text: text
        });
      } else if (href.startsWith('/tools/test-lab') || href.startsWith('/test-lab') || href.startsWith('/pricing')) {
        window.sweeprTrackEvent('cta_click', {
          source_page: currentPath,
          destination: href,
          cta_text: text
        });
      }
    });
  } catch {}
});
