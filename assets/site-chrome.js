/**
 * MOTIONFLIX · Shared Header, Mobile Drawer, Footer, Analytics,
 * ?menu=novo (4-item test flag) & Global Search trigger (Fases 1 e 2)
 */
(function () {
  'use strict';

  var currentBasePath = '';
  var gsScriptLoaded = false;

  /* -----------------------------------------------------------------
   * Motion 4.0 · Abertura e entrada de seções
   * Roda no <head>, antes do primeiro frame: liga html.mf-motion (só se
   * o usuário não pediu movimento reduzido) e escolhe o modo da abertura:
   *  - "full": chegou de fora do site ou recarregou → sequência completa;
   *  - "short": veio de outra página do Motionflix → só a entrada rápida.
   * ----------------------------------------------------------------- */
  var motionOK = false;
  var introMode = '';
  var introEndsAt = 0;
  try {
    motionOK = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (motionOK) {
      var cameFromSite = false;
      try {
        cameFromSite = !!document.referrer && new URL(document.referrer).origin === location.origin;
      } catch (e) {}
      var navEntry = window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      var isReload = !!navEntry && navEntry.type === 'reload';
      introMode = !cameFromSite || isReload ? 'full' : 'short';
      document.documentElement.classList.add('mf-motion');
      document.documentElement.setAttribute('data-mf-intro', introMode);
    }
  } catch (e) {
    motionOK = false;
  }

  /**
   * Configuração global de medição.
   * Google Analytics 4: preencha `ga4Id` com o ID da métrica (formato G-XXXXXXXXXX).
   * O GA4 usa cookies, então só carrega depois do "Aceitar" no banner de
   * consentimento (LGPD). Com `ga4Id` vazio, banner e aviso do rodapé somem.
   *
   * Alternativas sem cookies (Fase 0):
   * Para ativar o GoatCounter, preencha `goatcounterCode` com seu subdomínio
   * (ex.: 'motionflix' -> https://motionflix.goatcounter.com/count).
   */
  window.MOTIONFLIX_CONFIG = Object.assign(
    {
      ga4Id: 'G-VYWC2D7SBX',
      goatcounterCode: '',
      plausibleDomain: '',
      siteUrl: 'https://motionflix.pro/',
      radarCadence: 'Semanal'
    },
    window.MOTIONFLIX_CONFIG || {}
  );

  function initGoogleAnalytics(id) {
    // Não mede testes locais (INICIAR_MOTIONFLIX.bat, arquivo aberto direto)
    if (/^(localhost|127\.0\.0\.1|)$/.test(location.hostname)) return;
    if (document.querySelector('script[data-mf-ga4]')) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    g.setAttribute('data-mf-ga4', id);
    document.head.appendChild(g);
  }

  /* -----------------------------------------------------------------
   * Consentimento de cookies (LGPD)
   * A escolha fica em localStorage por 12 meses e pode ser trocada a
   * qualquer momento em "Preferências de cookies", no rodapé.
   * ----------------------------------------------------------------- */
  var CONSENT_KEY = 'mf_cookie_consent';
  var CONSENT_MAX_AGE = 365 * 24 * 60 * 60 * 1000;

  function readConsent() {
    try {
      var saved = JSON.parse(localStorage.getItem(CONSENT_KEY));
      var valid = saved && (saved.choice === 'granted' || saved.choice === 'denied');
      if (valid && Date.now() - saved.at < CONSENT_MAX_AGE) return saved.choice;
    } catch (e) { /* sem armazenamento: pergunta de novo */ }
    return '';
  }

  function clearAnalyticsCookies() {
    var parts = location.hostname.split('.');
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (!/^_ga(_|$)/.test(name)) return;
      var expired = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      document.cookie = expired;
      for (var i = 0; i < parts.length - 1; i++) {
        document.cookie = expired + '; domain=.' + parts.slice(i).join('.');
      }
    });
  }

  function applyConsent(choice) {
    var id = window.MOTIONFLIX_CONFIG.ga4Id;
    window['ga-disable-' + id] = choice !== 'granted';
    if (choice === 'granted') initGoogleAnalytics(id);
    else clearAnalyticsCookies();
  }

  function saveConsent(choice) {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice: choice, at: Date.now() }));
    } catch (e) { /* sem armazenamento: vale só para esta página */ }
    applyConsent(choice);
  }

  function closeCookieBanner() {
    var el = document.getElementById('mf-cookie-banner');
    if (el) el.remove();
  }

  function openCookieBanner(opener) {
    if (!document.getElementById('mf-cookie-banner')) {
      var current = readConsent();
      var status = current
        ? '<p class="mf-cookie__status">Sua escolha atual: ' + (current === 'granted' ? 'aceitos' : 'recusados') + '.</p>'
        : '';
      var el = document.createElement('section');
      el.id = 'mf-cookie-banner';
      el.className = 'mf-cookie';
      el.tabIndex = -1;
      el.setAttribute('aria-labelledby', 'mf-cookie-title');
      el.innerHTML =
        '<h2 id="mf-cookie-title" class="mf-cookie__title">Podemos medir sua visita?</h2>' +
        '<p class="mf-cookie__text">Com sua permissão, o Google Analytics usa cookies para mostrar quais páginas são mais vistas. Se recusar, o site funciona igual. ' +
        '<a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR" target="_blank" rel="noopener noreferrer">Como o Google usa os dados</a></p>' +
        status +
        '<div class="mf-cookie__actions">' +
        '<button type="button" class="mf-cookie__btn mf-btn-tactile" data-choice="denied">Recusar</button>' +
        '<button type="button" class="mf-cookie__btn mf-btn-tactile" data-choice="granted">Aceitar</button>' +
        '</div>';
      el.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-choice]');
        if (!btn) return;
        saveConsent(btn.getAttribute('data-choice'));
        closeCookieBanner();
        if (opener) opener.focus({ preventScroll: true });
      });
      document.body.appendChild(el);
    }
    if (opener) document.getElementById('mf-cookie-banner').focus({ preventScroll: true });
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest && e.target.closest('[data-mf-cookie-prefs]');
    if (trigger) openCookieBanner(trigger);
  });

  function initAnalytics() {
    var cfg = window.MOTIONFLIX_CONFIG;
    if (cfg.ga4Id) {
      var choice = readConsent();
      applyConsent(choice);
      if (!choice) openCookieBanner();
    }
    if (cfg.goatcounterCode && !document.querySelector('script[data-goatcounter]')) {
      var s = document.createElement('script');
      s.async = true;
      s.src = '//gc.zgo.at/count.js';
      s.setAttribute('data-goatcounter', 'https://' + cfg.goatcounterCode + '.goatcounter.com/count');
      document.head.appendChild(s);
    } else if (cfg.plausibleDomain && !document.querySelector('script[data-domain]')) {
      var p = document.createElement('script');
      p.defer = true;
      p.src = 'https://plausible.io/js/script.js';
      p.setAttribute('data-domain', cfg.plausibleDomain);
      document.head.appendChild(p);
    }
  }

  /**
   * Feature flag do Menu de 4 itens (?menu=novo) — Fase 2.
   * Só ativa quando solicitado via ?menu=novo (persiste na sessão até ?menu=atual).
   */
  function isNewMenuActive() {
    try {
      var params = new URLSearchParams(window.location.search);
      var flag = params.get('menu');
      if (flag === 'novo') {
        sessionStorage.setItem('mf_menu_mode', 'novo');
        return true;
      }
      if (flag === 'atual' || flag === 'antigo' || flag === 'padrao') {
        sessionStorage.removeItem('mf_menu_mode');
        return false;
      }
      return sessionStorage.getItem('mf_menu_mode') === 'novo';
    } catch (e) {
      return false;
    }
  }

  function withMenuParam(href, newMenu) {
    if (!newMenu) return href;
    var hashIdx = href.indexOf('#');
    var before = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
    var hash = hashIdx >= 0 ? href.slice(hashIdx) : '';
    if (before.indexOf('menu=') >= 0) return href;
    return before + (before.indexOf('?') >= 0 ? '&' : '?') + 'menu=novo' + hash;
  }

  function getExitNewMenuUrl() {
    var params = new URLSearchParams(window.location.search);
    params.set('menu', 'atual');
    var qs = params.toString();
    return window.location.pathname + (qs ? '?' + qs : '') + (window.location.hash || '');
  }

  function openGlobalSearch(initialQuery) {
    if (window.MotionflixGlobalSearch) {
      window.MotionflixGlobalSearch.open({ basePath: currentBasePath, initialQuery: initialQuery });
      return;
    }
    if (gsScriptLoaded) return;
    gsScriptLoaded = true;
    var s = document.createElement('script');
    s.src = currentBasePath + 'assets/global-search.js';
    s.onload = function () {
      if (window.MotionflixGlobalSearch) {
        window.MotionflixGlobalSearch.open({ basePath: currentBasePath, initialQuery: initialQuery });
      }
    };
    document.head.appendChild(s);
  }

  // Atalho global Ctrl+K / Cmd+K em qualquer página
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (window.MotionflixGlobalSearch) {
        var modal = document.getElementById('mf-global-search-modal');
        if (modal && !modal.classList.contains('hidden')) window.MotionflixGlobalSearch.close();
        else openGlobalSearch();
      } else {
        openGlobalSearch();
      }
    }
  });

  // Carrega 1 único pacote de ícones (Phosphor Icons: regular + fill) em todas as páginas
  (function loadPhosphorIcons() {
    if (document.querySelector('link[data-mf-phosphor]')) return;
    var weights = ['regular', 'fill'];
    weights.forEach(function (w) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/' + w + '/style.css';
      link.setAttribute('data-mf-phosphor', w);
      document.head.appendChild(link);
    });
  })();

  var ICONS = {
    home: '<i class="ph ph-house text-[16px]" aria-hidden="true"></i>',
    creators: '<i class="ph ph-users-three text-[16px]" aria-hidden="true"></i>',
    styles: '<i class="ph ph-palette text-[16px]" aria-hidden="true"></i>',
    grid: '<i class="ph ph-film-strip text-[16px]" aria-hidden="true"></i>',
    compass: '<i class="ph ph-compass text-[16px]" aria-hidden="true"></i>',
    radar: '<i class="ph ph-lightning text-[16px]" aria-hidden="true"></i>',
    tools: '<i class="ph ph-wrench text-[16px]" aria-hidden="true"></i>',
    search: '<i class="ph ph-magnifying-glass text-[16px] text-slate-300 pointer-events-none" aria-hidden="true"></i>',
    globeSearch: '<i class="ph ph-magnifying-glass-plus text-[16px]" aria-hidden="true"></i>',
    menu: '<i class="ph ph-list text-[20px]" aria-hidden="true"></i>',
    share: '<i class="ph ph-share-network text-[16px]" aria-hidden="true"></i>',
    info: '<i class="ph ph-info text-[16px]" aria-hidden="true"></i>',
    bookmark: '<i class="ph ph-bookmark-simple text-[16px]" aria-hidden="true"></i>',
    rss: '<i class="ph ph-rss text-[16px]" aria-hidden="true"></i>',
    close: '<i class="ph ph-x text-[16px]" aria-hidden="true"></i>'
  };

  function getBadgeHtml(page) {
    // Motion 5.0: um só chip neutro (hairline) em todas as páginas; só o texto muda.
    var label =
      page === 'insights' || page === 'article' ? 'IA News'
      : page === 'skills' ? 'Ferramentas'
      : page === 'styles' ? 'Estilos'
      : page === 'mylist' ? 'Minha Lista'
      : page === 'sobre' ? 'Sobre'
      : 'Pro';
    return '<span class="mf-page-badge hidden 2xl:inline-block">' + label + '</span>';
  }

  function toggleMobileDrawer() {
    var drawer = document.getElementById('mf-mobile-drawer');
    var btn = document.getElementById('mf-mobile-menu-btn');
    if (!drawer || !btn) return;
    var isHidden = drawer.classList.toggle('hidden');
    btn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
  }

  function closeMobileDrawer() {
    var drawer = document.getElementById('mf-mobile-drawer');
    var btn = document.getElementById('mf-mobile-menu-btn');
    if (drawer && !drawer.classList.contains('hidden')) {
      drawer.classList.add('hidden');
    }
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function renderHeader(options) {
    var opts = Object.assign(
      {
        mountId: 'site-header-mount',
        page: 'index',
        basePath: '',
        showSearch: false,
        searchId: 'search-input',
        searchHandler: 'handleSearch(this.value)',
        searchPlaceholder: 'Buscar...',
        searchAriaLabel: 'Buscar no Motionflix',
        showClearBtn: false,
        showShareButton: false,
        showProtocolBanner: false,
        topClass: 'top-0',
        addSpacer: true,
        skipTarget: '#main-content'
      },
      options || {}
    );

    currentBasePath = opts.basePath || '';
    var mount = document.getElementById(opts.mountId);
    if (!mount) return;

    var p = opts.basePath;
    var isIndex = opts.page === 'index';
    var isRadar = opts.page === 'insights' || opts.page === 'article';
    var isSkills = opts.page === 'skills';
    var newMenu = isNewMenuActive();

    // Motion 5.0: links âncora limpos (texto + traço ativo), sem pílulas.
    var baseNavCls = 'mf-nav-link';
    var inactiveCls = baseNavCls;
    var activeBrandCls = baseNavCls + ' is-active';
    var radarCls = baseNavCls + ' mf-nav-link--radar' + (isRadar ? ' is-active' : '');
    var skillsCls = baseNavCls + ' mf-nav-link--tools' + (isSkills ? ' is-active' : '');

    var logoHref = isIndex ? '#' : withMenuParam(p + 'index.html', newMenu);
    var logoOnClick = isIndex ? ' onclick="setView(\'home\'); return false;"' : '';

    var desktopNavHtml = '';
    var mobileNavHtml = '';

    if (newMenu) {
      // ==================== MENU EM 4 ITENS (?menu=novo · Fase 2) ====================
      // Explorar (com Estilos integrados no filtro), Criadores, Aprender, Radar
      desktopNavHtml = isIndex
        ? `
          <button type="button" onclick="showCatalogView()" id="tab-grid" class="${inactiveCls}" data-menu-v2="explorar">
            ${ICONS.compass}<span>Explorar</span>
            <span id="showcase-nav-count" class="mf-nav-count">126</span>
          </button>
          <button type="button" onclick="showCreatorsView()" id="tab-creators" class="${inactiveCls}" data-menu-v2="criadores">
            ${ICONS.creators}<span>Criadores</span>
            <span class="mf-nav-count">50</span>
          </button>
          <a href="${withMenuParam(p + 'skills.html', true)}" id="tab-skills" class="${skillsCls}" data-menu-v2="aprender">
            ${ICONS.tools}<span>Aprender</span>
          </a>
          <a href="${withMenuParam(p + 'insights.html', true)}" id="tab-insights" class="${radarCls}" data-menu-v2="radar">
            ${ICONS.radar}<span>IA News</span>
            <span class="mf-nav-count">${window.MOTIONFLIX_CONFIG.radarCadence}</span>
          </a>
        `
        : `
          <a href="${withMenuParam(p + 'index.html?view=grid', true)}" id="tab-grid" class="${inactiveCls}" data-menu-v2="explorar">
            ${ICONS.compass}<span>Explorar</span>
          </a>
          <a href="${withMenuParam(p + 'index.html?view=creators', true)}" id="tab-creators" class="${inactiveCls}" data-menu-v2="criadores">
            ${ICONS.creators}<span>Criadores</span>
          </a>
          <a href="${withMenuParam(p + 'skills.html', true)}" id="tab-skills" class="${skillsCls}" data-menu-v2="aprender">
            ${ICONS.tools}<span>Aprender</span>
          </a>
          <a href="${withMenuParam(p + 'insights.html', true)}" id="tab-insights" class="${radarCls}" data-menu-v2="radar">
            ${ICONS.radar}<span>IA News</span>
          </a>
        `;

      mobileNavHtml = isIndex
        ? `
          <button type="button" onclick="showCatalogView(); MotionflixChrome.closeMobileDrawer();" id="mobile-nav-grid" class="mf-drawer-link text-left">
            ${ICONS.compass}<span>Explorar (126)</span>
          </button>
          <button type="button" onclick="showCreatorsView(); MotionflixChrome.closeMobileDrawer();" id="mobile-nav-creators" class="mf-drawer-link text-left">
            ${ICONS.creators}<span>Criadores (50)</span>
          </button>
          <a href="${withMenuParam(p + 'skills.html', true)}" class="mf-drawer-link">
            ${ICONS.tools}<span>Aprender</span>
          </a>
          <a href="${withMenuParam(p + 'insights.html', true)}" class="mf-drawer-link">
            ${ICONS.radar}<span>IA News</span>
          </a>
          <a href="${withMenuParam(p + 'minha-lista.html', true)}" class="mf-drawer-link">
            ${ICONS.bookmark}<span>Minha Lista</span>
          </a>
          <a href="${withMenuParam(p + 'sobre.html', true)}" class="mf-drawer-link">
            ${ICONS.info}<span>Sobre &amp; Contato</span>
          </a>
        `
        : `
          <a href="${withMenuParam(p + 'index.html?view=grid', true)}" class="mf-drawer-link">
            ${ICONS.compass}<span>Explorar (126)</span>
          </a>
          <a href="${withMenuParam(p + 'index.html?view=creators', true)}" class="mf-drawer-link">
            ${ICONS.creators}<span>Criadores (50)</span>
          </a>
          <a href="${withMenuParam(p + 'skills.html', true)}" class="mf-drawer-link${isSkills ? ' is-active' : ''}">
            ${ICONS.tools}<span>Aprender</span>
          </a>
          <a href="${withMenuParam(p + 'insights.html', true)}" class="mf-drawer-link${isRadar ? ' is-active' : ''}">
            ${ICONS.radar}<span>IA News</span>
          </a>
          <a href="${withMenuParam(p + 'minha-lista.html', true)}" class="mf-drawer-link${opts.page === 'mylist' ? ' is-active' : ''}">
            ${ICONS.bookmark}<span>Minha Lista</span>
          </a>
          <a href="${withMenuParam(p + 'sobre.html', true)}" class="mf-drawer-link">
            ${ICONS.info}<span>Sobre &amp; Contato</span>
          </a>
        `;
    } else {
      // ==================== MENU PADRÃO EM 6 ITENS (PROTEGIDO) ====================
      // Ordem editorial (Motion 5.0): Início → IA News → Ferramentas → Estilos → Criadores → Catálogo.
      // Mesmos ids, mesmas rotas e mesmos handlers de sempre; só a ordem mudou.
      var desktopHome = isIndex
        ? `
          <button type="button" onclick="setView('home')" id="tab-home" class="${activeBrandCls}">
            ${ICONS.home}<span>Início</span>
          </button>
        `
        : `
          <a href="${p}index.html?view=home" id="tab-home" class="${inactiveCls}">
            ${ICONS.home}<span>Início</span>
          </a>
        `;

      var desktopEditorial = `
        <a href="${p}insights.html" id="tab-insights" class="${radarCls}">
          ${ICONS.radar}<span>IA News</span>
          <span class="mf-nav-count">${window.MOTIONFLIX_CONFIG.radarCadence}</span>
        </a>
        <a href="${p}skills.html" id="tab-skills" class="${skillsCls}">
          ${ICONS.tools}<span>Ferramentas</span>
        </a>
      `;

      var desktopCatalog = isIndex
        ? `
          <button type="button" onclick="showStylesView()" id="tab-styles" class="${inactiveCls}">
            ${ICONS.styles}<span>Estilos</span>
            <span class="mf-nav-count">17</span>
          </button>
          <button type="button" onclick="showCreatorsView()" id="tab-creators" class="${inactiveCls}">
            ${ICONS.creators}<span>Criadores</span>
            <span class="mf-nav-count">50</span>
          </button>
          <button type="button" onclick="showCatalogView()" id="tab-grid" class="${inactiveCls}">
            ${ICONS.grid}<span>Catálogo</span>
            <span id="showcase-nav-count" class="mf-nav-count">126</span>
          </button>
        `
        : `
          <a href="${p}index.html?view=styles" id="tab-styles" class="${inactiveCls}">
            ${ICONS.styles}<span>Estilos</span>
            <span class="mf-nav-count">17</span>
          </a>
          <a href="${p}index.html?view=creators" id="tab-creators" class="${inactiveCls}">
            ${ICONS.creators}<span>Criadores</span>
            <span class="mf-nav-count">50</span>
          </a>
          <a href="${p}index.html?view=grid" id="tab-grid" class="${inactiveCls}">
            ${ICONS.grid}<span>Catálogo</span>
            <span id="showcase-nav-count" class="mf-nav-count">126</span>
          </a>
        `;

      desktopNavHtml = desktopHome + desktopEditorial + desktopCatalog;

      var mobileHome = isIndex
        ? `
          <button type="button" onclick="setView('home'); MotionflixChrome.closeMobileDrawer();" id="mobile-nav-home" class="mf-drawer-link text-left">
            ${ICONS.home}<span>Início</span>
          </button>
        `
        : `
          <a href="${p}index.html?view=home" class="mf-drawer-link">
            ${ICONS.home}<span>Início</span>
          </a>
        `;

      var mobileEditorial = `
        <a href="${p}insights.html" class="mf-drawer-link${isRadar ? ' is-active' : ''}">
          ${ICONS.radar}<span>IA News</span>
        </a>
        <a href="${p}skills.html" class="mf-drawer-link${isSkills ? ' is-active' : ''}">
          ${ICONS.tools}<span>Ferramentas</span>
        </a>
      `;

      var mobileCatalog = isIndex
        ? `
          <button type="button" onclick="showStylesView(); MotionflixChrome.closeMobileDrawer();" id="mobile-nav-styles" class="mf-drawer-link text-left">
            ${ICONS.styles}<span>Estilos (17)</span>
          </button>
          <button type="button" onclick="showCreatorsView(); MotionflixChrome.closeMobileDrawer();" id="mobile-nav-creators" class="mf-drawer-link text-left">
            ${ICONS.creators}<span>Criadores (50)</span>
          </button>
          <button type="button" onclick="showCatalogView(); MotionflixChrome.closeMobileDrawer();" id="mobile-nav-grid" class="mf-drawer-link text-left">
            ${ICONS.grid}<span>Catálogo (126)</span>
          </button>
        `
        : `
          <a href="${p}index.html?view=styles" class="mf-drawer-link">
            ${ICONS.styles}<span>Estilos (17)</span>
          </a>
          <a href="${p}index.html?view=creators" class="mf-drawer-link">
            ${ICONS.creators}<span>Criadores (50)</span>
          </a>
          <a href="${p}index.html?view=grid" class="mf-drawer-link">
            ${ICONS.grid}<span>Catálogo (126)</span>
          </a>
        `;

      mobileNavHtml = mobileHome + mobileEditorial + mobileCatalog + `
        <a href="${p}minha-lista.html" class="mf-drawer-link${opts.page === 'mylist' ? ' is-active' : ''}">
          ${ICONS.bookmark}<span>Minha Lista</span>
        </a>
        <a href="${p}sobre.html" class="mf-drawer-link sm:col-span-2">
          ${ICONS.info}<span>Sobre, Curadoria &amp; Contato</span>
        </a>
      `;
    }

    var newMenuBannerHtml = newMenu
      ? `
        <div id="mf-new-menu-banner" class="bg-[#15151B] border-b border-white/15 px-3 sm:px-6 py-1.5 text-[13px] text-slate-200">
          <div class="max-w-[1720px] mx-auto flex flex-wrap items-center justify-between gap-2">
            <span><strong>Modo Teste (?menu=novo):</strong> navegação enxuta em 4 itens (Explorar, Criadores, Aprender, IA News).</span>
            <a href="${getExitNewMenuUrl()}" class="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-[13px]">Voltar ao menu padrão</a>
          </div>
        </div>
      `
      : '';

    var protocolBannerHtml = opts.showProtocolBanner
      ? `
        <div id="file-protocol-banner" class="hidden bg-gradient-to-r from-[#1F1F26] to-[#0E0E12] border-b border-white/15 px-3 sm:px-6 py-2 text-[13px] text-slate-200">
          <div class="max-w-[1720px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <i class="ph ph-warning text-[18px] shrink-0" aria-hidden="true"></i>
              <span><strong>Como evitar o "Erro 153" do YouTube:</strong> O YouTube bloqueia vídeos em arquivos locais (<code class="bg-black/40 px-1 py-0.5 rounded text-slate-200">file:///</code>). Para assistir sem esse erro, abra o arquivo <strong>INICIAR_MOTIONFLIX.bat</strong> na pasta.</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button type="button" onclick="dismissProtocolBanner()" class="text-slate-200 hover:text-white px-3 py-1.5 rounded bg-white/10 text-[13px] font-semibold whitespace-nowrap">Dispensar</button>
            </div>
          </div>
        </div>
      `
      : '';

    var focusBorder = 'focus:border-white/40';

    var searchHtml = opts.showSearch
      ? `
        <div class="mf-header-search relative flex items-center">
          <span class="absolute left-2.5 sm:left-3 pointer-events-none">${ICONS.search}</span>
          <input
            type="search"
            id="${opts.searchId}"
            aria-label="${opts.searchAriaLabel}"
            placeholder="${opts.searchPlaceholder}"
            oninput="${opts.searchHandler}"
            class="bg-brand-card/90 text-[13px] sm:text-sm text-white placeholder-slate-300 pl-8 sm:pl-9 ${opts.showClearBtn ? 'pr-7 sm:pr-9' : 'pr-2.5 sm:pr-3.5'} min-h-[40px] rounded-full w-[104px] xs:w-36 sm:w-52 md:w-56 xl:w-44 2xl:w-56 border border-brand-border ${focusBorder} focus:outline-none transition-all duration-300"
          >
          ${opts.showClearBtn ? `
            <button type="button" id="clear-search-btn" onclick="clearSearch()" aria-label="Limpar busca" class="hidden absolute right-2 p-1 text-slate-300 hover:text-white">
              ${ICONS.close}
            </button>
          ` : ''}
        </div>
      `
      : '';

    var globalSearchBtnHtml = `
      <button type="button" id="mf-global-search-btn" onclick="MotionflixChrome.openGlobalSearch()" aria-label="Abrir busca global em todo o Motionflix (Ctrl+K)" title="Busca global em todo o site (Ctrl+K)" class="inline-flex items-center justify-center gap-1.5 w-10 sm:w-auto sm:px-3 min-h-[40px] rounded-full bg-white/5 hover:bg-white/15 text-slate-100 border border-white/15 text-[13px] font-semibold transition-colors whitespace-nowrap">
        ${ICONS.globeSearch}
        <span class="hidden sm:inline">${opts.showSearch ? 'Global' : 'Buscar no site'}</span>
        <kbd class="hidden 2xl:inline-block px-1.5 py-0.5 rounded bg-black/50 border border-white/15 text-[13px] font-mono text-slate-200">⌘K</kbd>
      </button>
    `;

    var shareBtnHtml = opts.showShareButton
      ? `
        <button type="button" onclick="shareArticle()" class="inline-flex items-center gap-2 px-3 sm:px-3.5 min-h-[40px] rounded-full bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/15 text-[13px] font-semibold transition-colors" aria-label="Compartilhar esta matéria">
          ${ICONS.share}
          <span class="hidden sm:inline">Compartilhar</span>
        </button>
      `
      : '';

    // CTA principal de alto contraste (direita). Na Home abre o Catálogo na
    // própria SPA; nas outras páginas leva à rota limpa /explorar/.
    var ctaHtml = isIndex
      ? `<button type="button" onclick="showCatalogView()" class="mf-cta mf-cta--sm hidden lg:inline-flex" aria-label="Explorar o catálogo de referências"><span>Explorar catálogo</span><i class="ph ph-arrow-right text-[15px]" aria-hidden="true"></i></button>`
      : `<a href="${withMenuParam(p + 'explorar/', newMenu)}" class="mf-cta mf-cta--sm hidden lg:inline-flex" aria-label="Explorar o catálogo de referências"><span>Explorar catálogo</span><i class="ph ph-arrow-right text-[15px]" aria-hidden="true"></i></a>`;

    mount.innerHTML = `
      <a href="${opts.skipTarget}" class="mf-skip-link">Pular para o conteúdo principal</a>
      <header id="main-header" class="mf-glass fixed ${opts.topClass} left-0 right-0 z-40">
        ${newMenuBannerHtml}
        ${protocolBannerHtml}
        <div class="max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div class="flex items-center gap-2 sm:gap-3 lg:gap-6 min-w-0">
            <a href="${logoHref}"${logoOnClick} class="flex items-center gap-1.5 sm:gap-2.5 min-h-[44px] group shrink-0" aria-label="Motionflix · Página inicial">
              <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-tr from-brand-red to-[#C20812] flex items-center justify-center shadow-lg shadow-brand-red/30 group-hover:scale-105 transition-transform">
                <svg class="w-4 h-4 text-white fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h4l4 7-4 7H4l4-7-4-7zm12 0h4l-4 7 4 7h-4l-4-7 4-7z"/></svg>
              </div>
              <div class="mf-wordmark flex items-center gap-1.5">
                <span class="font-display font-black text-[15px] sm:text-xl tracking-wider text-white">
                  MOTION<span class="text-brand-red">FLIX</span>
                </span>
                ${getBadgeHtml(opts.page)}
              </div>
            </a>

            <nav aria-label="Navegação principal" class="mf-nav hidden xl:flex items-center gap-0.5 text-[13px] font-semibold text-slate-200">
              ${desktopNavHtml}
            </nav>
          </div>

          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            ${searchHtml}
            ${globalSearchBtnHtml}
            ${shareBtnHtml}
            ${ctaHtml}
            <button type="button" id="mf-mobile-menu-btn" onclick="MotionflixChrome.toggleMobileDrawer()" aria-expanded="false" aria-controls="mf-mobile-drawer" aria-label="Abrir menu de navegação" class="xl:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/5 hover:bg-white/10 text-slate-100 border border-white/15 transition-colors">
              ${ICONS.menu}
            </button>
          </div>
        </div>

        <nav id="mf-mobile-drawer" aria-label="Menu de navegação móvel" class="mf-drawer hidden xl:hidden px-4 py-3.5">
          <div class="max-w-[1720px] mx-auto grid grid-cols-2 sm:grid-cols-3 gap-2">
            ${mobileNavHtml}
          </div>
        </nav>
      </header>
      ${opts.addSpacer ? `<div class="${newMenu ? 'h-24' : 'h-16'}" aria-hidden="true"></div>` : ''}
    `;

    // Celular estreito: o campo tem ~100px, então o placeholder longo aparecia cortado ("Busc").
    // A descrição completa continua no aria-label.
    var headerSearch = opts.showSearch ? document.getElementById(opts.searchId) : null;
    if (headerSearch && window.matchMedia && window.matchMedia('(max-width: 639px)').matches) {
      headerSearch.placeholder = 'Buscar';
    }

    // Glass mais denso depois da dobra (classe, nunca estilo inline).
    var headerEl = document.getElementById('main-header');
    if (headerEl && !headerEl.hasAttribute('data-mf-scrollwatch')) {
      headerEl.setAttribute('data-mf-scrollwatch', '');
      var onScroll = function () {
        headerEl.classList.toggle('is-scrolled', (window.scrollY || window.pageYOffset || 0) > 24);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      // Contadores do menu (50, 17, 126…) só quando cabem sem encostar na busca.
      var navEl = headerEl.querySelector('.mf-nav');
      var fitCounts = function () {
        if (!navEl) return;
        headerEl.classList.add('has-room');
        if (navEl.scrollWidth > navEl.clientWidth + 1) headerEl.classList.remove('has-room');
      };
      window.addEventListener('resize', fitCounts, { passive: true });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitCounts);
      window.addEventListener('load', fitCounts);
      setTimeout(fitCounts, 600); // Tailwind CDN injeta o CSS depois do primeiro layout
      fitCounts();
    }
  }

  function renderFooter(options) {
    var opts = Object.assign(
      {
        mountId: 'site-footer-mount',
        basePath: ''
      },
      options || {}
    );

    var mount = document.getElementById(opts.mountId);
    if (!mount) return;
    var p = opts.basePath;

    mount.innerHTML = `
      <footer class="mt-16 border-t border-brand-border/80 bg-brand-card/50 text-slate-300">
        <div class="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div class="md:col-span-5 space-y-3">
              <a href="${p}index.html" class="inline-flex items-center gap-2.5 group">
                <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-red to-[#C20812] flex items-center justify-center shadow-md shadow-brand-red/25">
                  <svg class="w-4 h-4 text-white fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h4l4 7-4 7H4l4-7-4-7zm12 0h4l-4 7 4 7h-4l-4-7 4-7z"/></svg>
                </div>
                <span class="font-display font-black text-lg tracking-wider text-white">
                  MOTION<span class="text-brand-red">FLIX</span>
                </span>
              </a>
              <p class="text-[14px] text-slate-300 leading-relaxed max-w-md">
                Palácio Mental do Motion Design: IA News semanal, tutoriais práticos de ferramentas e IA, dicas de edição e motion, enciclopédia de estilos, perfis de criadores e referências técnicas.
              </p>
              <p class="text-[13px] text-slate-300">
                Curadoria independente por <a href="https://www.instagram.com/7danielsouza/" target="_blank" rel="noopener noreferrer" class="text-white hover:text-white font-semibold underline underline-offset-2">Daniel Souza (@7danielsouza)</a>.
              </p>
            </div>

            <div class="md:col-span-3 space-y-2.5">
              <h2 class="text-[13px] font-bold uppercase tracking-wider text-white">Explorar</h2>
              <ul class="space-y-2 text-[14px]">
                <li><a href="${p}index.html?view=home" class="text-slate-300 hover:text-white transition-colors">Início</a></li>
                <li><a href="${p}explorar/" class="text-slate-300 hover:text-white transition-colors">Explorar Catálogo (126)</a></li>
                <li><a href="${p}minha-lista.html" class="text-slate-200 hover:text-white transition-colors">Minha Lista (Salvos &amp; Estudados)</a></li>
                <li><a href="${p}criadores/" class="text-slate-300 hover:text-white transition-colors">Perfis de Criadores (50)</a></li>
                <li><a href="${p}estilos/" class="text-slate-300 hover:text-white transition-colors">Enciclopédia de Estilos (17)</a></li>
                <li><a href="${p}insights.html" class="hover:text-white transition-colors">IA News (${window.MOTIONFLIX_CONFIG.radarCadence})</a></li>
                <li><a href="${p}skills.html" class="text-slate-200 hover:text-white transition-colors">Aprender · Ferramentas &amp; Repos</a></li>
              </ul>
            </div>

            <div class="md:col-span-4 space-y-2.5">
              <h2 class="text-[13px] font-bold uppercase tracking-wider text-white">Transparência &amp; Direitos</h2>
              <ul class="space-y-2 text-[14px]">
                <li><a href="${p}sobre.html#sobre" class="text-slate-300 hover:text-white transition-colors">Sobre o Motionflix</a></li>
                <li><a href="${p}sobre.html#curadoria" class="text-slate-300 hover:text-white transition-colors">Como curamos o conteúdo</a></li>
                <li><a href="${p}sobre.html#contato" class="text-slate-300 hover:text-white transition-colors">Contato &amp; sugestões</a></li>
                <li><a href="${p}sobre.html#remocao" class="text-slate-200 hover:text-white transition-colors">Pedido de remoção de conteúdo</a></li>
                <li><a href="${p}feed.xml" target="_blank" rel="noopener noreferrer" class="text-slate-200 hover:text-white transition-colors">Assinar IA News via RSS (feed.xml)</a></li>
              </ul>
              <p class="pt-2 text-[13px] text-slate-300 leading-relaxed">
                Todos os vídeos, reels e templates pertencem aos seus criadores originais e apontam diretamente para as fontes oficiais.
              </p>
            </div>
          </div>

          <div class="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-slate-300">
            <span>© 2026 Motionflix · Curadoria de Motion Design &amp; IA</span>
            <span>${window.MOTIONFLIX_CONFIG.ga4Id ? '<button type="button" data-mf-cookie-prefs class="text-slate-200 hover:text-white underline underline-offset-2">Preferências de cookies</button>' : 'Sem cookies de rastreamento invasivos'} · <a href="${p}index.html?menu=novo" class="text-slate-200 hover:text-white underline underline-offset-2">Testar menu em 4 itens</a> · <a href="https://github.com/MjDanielSouza/motionflix" target="_blank" rel="noopener noreferrer" class="text-white hover:text-white underline underline-offset-2">GitHub</a></span>
          </div>
        </div>
      </footer>
    `;
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMobileDrawer();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnalytics);
  } else {
    initAnalytics();
  }

  /* -----------------------------------------------------------------
   * Motion 3.0 · View Transitions (aprendizados do Codrops)
   * O CSS (site-theme.css) liga a transição entre páginas; aqui só ficam
   * as duas coisas que o CSS não consegue decidir sozinho:
   *  1) qual card "vira" a capa da matéria (grid → detalhe e a volta);
   *  2) o filtro estilo Flip (MotionflixChrome.flip).
   * Sem suporte à API, nada disso roda e o site se comporta como antes.
   * ----------------------------------------------------------------- */
  var COVER_NAME = 'mf-cover';
  var HERO_SELECTOR = 'figure img[fetchpriority="high"]';
  var namedCover = null;
  var mutedHero = null;
  var flipToken = 0;

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function pageKey(url) {
    try {
      var u = new URL(url, location.href);
      return u.origin + u.pathname.replace(/index\.html$/, '');
    } catch (e) {
      return '';
    }
  }

  // Primeira imagem grande dentro de um link que aponta para `url`.
  function findCoverFor(url) {
    var key = pageKey(url);
    if (!key) return null;
    var imgs = document.querySelectorAll('a[href] img');
    for (var i = 0; i < imgs.length; i++) {
      var link = imgs[i].closest('a[href]');
      if (!link || pageKey(link.href) !== key) continue;
      if (imgs[i].getBoundingClientRect().width < 120) continue;
      return imgs[i];
    }
    return null;
  }

  function clearCover() {
    if (namedCover) namedCover.style.viewTransitionName = '';
    if (mutedHero) mutedHero.style.viewTransitionName = '';
    namedCover = null;
    mutedHero = null;
  }

  function nameCover(img, hero) {
    // Um único mf-cover por documento: nome duplicado cancela a transição.
    if (hero) {
      hero.style.viewTransitionName = 'none';
      mutedHero = hero;
    }
    img.style.viewTransitionName = COVER_NAME;
    namedCover = img;
  }

  // Saindo desta página: se o destino é a matéria de um card visível, a capa dele viaja junto.
  window.addEventListener('pageswap', function (e) {
    if (!e.viewTransition || !e.activation || !e.activation.entry) return;
    clearCover();
    var hero = document.querySelector(HERO_SELECTOR);
    var img = findCoverFor(e.activation.entry.url);
    if (img && img !== hero) nameCover(img, hero);
  });

  // Chegando (inclusive pelo botão Voltar): a capa da matéria volta para o card de origem.
  window.addEventListener('pagereveal', function (e) {
    clearCover();
    if (!e.viewTransition) return;
    var activation = window.navigation && window.navigation.activation;
    if (!activation || !activation.from) return;
    // Página de matéria já tem a própria capa nomeada via CSS.
    if (document.querySelector(HERO_SELECTOR)) return;
    var img = findCoverFor(activation.from.url);
    if (!img) return;
    nameCover(img, null);
    e.viewTransition.finished.then(clearCover, clearCover);
  });

  /**
   * Filtro estilo Flip: roda `update` (que re-renderiza a lista) dentro de uma
   * view transition. Elementos com data-vt="nome-unico" que existem antes e
   * depois deslizam para a nova posição; os demais fazem fade.
   */
  function flip(update, scope) {
    if (typeof document.startViewTransition !== 'function' || prefersReducedMotion()) {
      update();
      return;
    }
    var root = document.documentElement;
    var token = ++flipToken;

    function tag() {
      var seen = {};
      (scope || document).querySelectorAll('[data-vt]').forEach(function (el) {
        var name = el.getAttribute('data-vt');
        if (!name || seen[name]) return;
        seen[name] = true;
        el.style.viewTransitionName = name;
        el.style.setProperty('view-transition-class', 'mf-flip-item');
      });
    }

    function untag() {
      if (token !== flipToken) return; // um filtro mais novo já assumiu
      (scope || document).querySelectorAll('[data-vt]').forEach(function (el) {
        el.style.viewTransitionName = '';
        el.style.removeProperty('view-transition-class');
      });
      root.removeAttribute('data-mf-flip');
    }

    tag();
    root.setAttribute('data-mf-flip', '');
    var transition;
    try {
      transition = document.startViewTransition(function () {
        update();
        tag();
      });
    } catch (err) {
      update();
      untag();
      return;
    }
    // Um segundo clique rápido cancela a transição anterior: isso é esperado, não é erro.
    if (transition.ready && transition.ready.catch) transition.ready.catch(function () {});
    transition.finished.then(untag, untag);
  }

  var WORD_STAGGER = 42;

  function isSmallScreen() {
    return !!(window.matchMedia && window.matchMedia('(max-width: 767px)').matches);
  }
  var WORD_DURATION = 950;

  // Título palavra por palavra. Depois da animação o texto volta a ser texto
  // puro (quebra de linha natural, leitor de tela sem aria-label sobrando).
  function watchTitle(el) {
    var restoreTimer = 0;
    var observer = null;

    function play() {
      var text = (el.textContent || '').replace(/\s+/g, ' ').trim();
      var foreignMarkup = el.children.length && !el.querySelector('.mf-word');
      if (!text || foreignMarkup) {
        el.setAttribute('data-mf-ready', '');
        return;
      }
      clearTimeout(restoreTimer);
      var introRunning = document.documentElement.getAttribute('data-mf-intro') === 'full';
      var baseDelay = introRunning ? (isSmallScreen() ? 340 : 580) : 0;
      var words = text.split(' ');
      el.setAttribute('aria-label', text);
      el.textContent = '';
      words.forEach(function (word, i) {
        var mask = document.createElement('span');
        mask.className = 'mf-word';
        mask.setAttribute('aria-hidden', 'true');
        var inner = document.createElement('span');
        inner.textContent = word;
        inner.style.animationDelay = baseDelay + i * WORD_STAGGER + 'ms';
        mask.appendChild(inner);
        el.appendChild(mask);
        if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      });
      el.setAttribute('data-mf-ready', '');
      if (observer) observer.takeRecords();
      restoreTimer = setTimeout(function () {
        el.textContent = text;
        el.removeAttribute('aria-label');
        if (observer) observer.takeRecords();
      }, baseDelay + words.length * WORD_STAGGER + WORD_DURATION + 80);
    }

    if ('MutationObserver' in window) {
      // O destaque da Home troca o título via JS ("Outro destaque"): anima de novo.
      observer = new MutationObserver(play);
      observer.observe(el, { childList: true, characterData: true, subtree: true });
    }
    // Espera os outros scripts da página definirem o título final.
    setTimeout(function () {
      if (!el.querySelector('.mf-word')) play();
    }, 0);
  }

  // Seções: cabeçalho sobe por trás de uma máscara e os cards entram em cascata.
  function initSections() {
    var sections = document.querySelectorAll('[data-mf-sec]');
    if (!sections.length) return;
    if (!('IntersectionObserver' in window)) {
      sections.forEach(function (el) { el.setAttribute('data-mf-in', ''); el.setAttribute('data-mf-done', ''); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        // Se a abertura ainda está rodando, a seção espera a vez dela.
        var wait = Math.max(0, Math.round(introEndsAt - performance.now()));
        el.style.setProperty('--mf-sec-delay', wait + 'ms');
        el.setAttribute('data-mf-in', '');
        // data-mf-done desliga as regras: cards re-renderizados depois não reanimam.
        setTimeout(function () { el.setAttribute('data-mf-done', ''); }, wait + 1800);
      });
    }, isSmallScreen()
      // No celular a rolagem é rápida: a seção começa a entrar assim que aponta na tela.
      ? { threshold: 0.02, rootMargin: '0px 0px 6% 0px' }
      : { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    sections.forEach(function (el) { io.observe(el); });
  }

  function initEntrance() {
    if (!motionOK) return;
    try {
      introEndsAt = performance.now() + (introMode === 'full' ? (isSmallScreen() ? 800 : 1150) : 150);
      document.querySelectorAll('#hero-title, [data-mf-title]').forEach(watchTitle);
      initSections();
    } catch (err) {
      // Qualquer falha: desarma tudo e mostra o conteúdo como sempre foi.
      document.documentElement.classList.remove('mf-motion');
    }
    setTimeout(function () {
      document.documentElement.removeAttribute('data-mf-intro');
    }, introMode === 'full' ? 3200 : 1500);
  }

  // Rede de segurança do Tailwind (Play CDN): os cards são criados via JS e as
  // classes deles são geradas em tempo de execução. Se o navegador perder esse
  // lote (visto no Safari do iPhone), pede uma geração completa de novo.
  function healTailwind() {
    try {
      if (!window.tailwind || !document.body || !document.querySelector('.flex-none')) return;
      var probe = document.createElement('div');
      probe.className = 'flex-none';
      probe.style.cssText = 'position:absolute;width:0;height:0;visibility:hidden;pointer-events:none';
      document.body.appendChild(probe);
      // Dá um quadro para o Tailwind processar antes de medir.
      setTimeout(function () {
        var lost = getComputedStyle(probe).flexShrink !== '0';
        probe.remove();
        if (lost) window.tailwind.config = window.tailwind.config;
      }, 250);
    } catch (err) { /* nunca quebra a página */ }
  }
  window.addEventListener('load', function () {
    setTimeout(healTailwind, 700);
    setTimeout(healTailwind, 3500);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEntrance);
  } else {
    initEntrance();
  }

  window.MotionflixChrome = {
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    toggleMobileDrawer: toggleMobileDrawer,
    closeMobileDrawer: closeMobileDrawer,
    openGlobalSearch: openGlobalSearch,
    flip: flip,
    isNewMenuActive: isNewMenuActive,
    getBasePath: function () { return currentBasePath; }
  };
})();
