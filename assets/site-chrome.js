/**
 * MOTIONFLIX · Shared Header, Mobile Drawer, Footer & Cookie-Free Analytics (Fase 1)
 * Mantém a mesma marca, navegação 100% em PT-BR e rodapé institucional em todas as páginas,
 * preservando 100% dos IDs, links antigos e comportamentos SPA do index.html.
 */
(function () {
  'use strict';

  /**
   * Configuração global de medição sem cookies (Fase 0).
   * Para ativar o GoatCounter, basta preencher `goatcounterCode` com o subdomínio
   * da sua conta (ex.: 'motionflix' -> https://motionflix.goatcounter.com/count).
   * Enquanto permanecer vazio (''), nenhum script externo é carregado.
   */
  window.MOTIONFLIX_CONFIG = Object.assign(
    {
      goatcounterCode: '',
      plausibleDomain: '',
      siteUrl: 'https://mjdanielsouza.github.io/motionflix/',
      radarCadence: 'Semanal'
    },
    window.MOTIONFLIX_CONFIG || {}
  );

  function initAnalytics() {
    const cfg = window.MOTIONFLIX_CONFIG;
    if (cfg.goatcounterCode && !document.querySelector('script[data-goatcounter]')) {
      const s = document.createElement('script');
      s.async = true;
      s.src = '//gc.zgo.at/count.js';
      s.setAttribute('data-goatcounter', 'https://' + cfg.goatcounterCode + '.goatcounter.com/count');
      document.head.appendChild(s);
    } else if (cfg.plausibleDomain && !document.querySelector('script[data-domain]')) {
      const s = document.createElement('script');
      s.defer = true;
      s.src = 'https://plausible.io/js/script.js';
      s.setAttribute('data-domain', cfg.plausibleDomain);
      document.head.appendChild(s);
    }
  }

  const ICONS = {
    home: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    creators: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    styles: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    grid: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></svg>',
    radar: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    tools: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    search: '<svg class="w-4 h-4 text-slate-300 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    menu: '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    share: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>',
    info: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    close: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>'
  };

  function getBadgeHtml(page) {
    if (page === 'insights' || page === 'article') {
      return '<span class="hidden 2xl:inline-block text-[13px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-200 border border-indigo-400/40">RADAR</span>';
    }
    if (page === 'skills') {
      return '<span class="hidden 2xl:inline-block text-[13px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">FERRAMENTAS</span>';
    }
    if (page === 'sobre') {
      return '<span class="hidden 2xl:inline-block text-[13px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/10 text-slate-200 border border-white/20">SOBRE</span>';
    }
    return '<span class="hidden 2xl:inline-block text-[13px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-brand-red/20 text-rose-200 border border-brand-red/40">PRO</span>';
  }

  function toggleMobileDrawer() {
    const drawer = document.getElementById('mf-mobile-drawer');
    const btn = document.getElementById('mf-mobile-menu-btn');
    if (!drawer || !btn) return;
    const isHidden = drawer.classList.toggle('hidden');
    btn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
  }

  function closeMobileDrawer() {
    const drawer = document.getElementById('mf-mobile-drawer');
    const btn = document.getElementById('mf-mobile-menu-btn');
    if (drawer && !drawer.classList.contains('hidden')) {
      drawer.classList.add('hidden');
    }
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function renderHeader(options) {
    const opts = Object.assign(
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

    const mount = document.getElementById(opts.mountId);
    if (!mount) return;

    const p = opts.basePath;
    const isIndex = opts.page === 'index';
    const isRadar = opts.page === 'insights' || opts.page === 'article';
    const isSkills = opts.page === 'skills';

    const baseNavCls = 'px-3 2xl:px-3.5 py-2 min-h-[40px] rounded-full text-[13px] font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap';
    const inactiveCls = baseNavCls + ' bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/10';
    const activeBrandCls = baseNavCls + ' bg-brand-red text-white border border-brand-red shadow-lg shadow-brand-red/25 font-bold';
    const radarCls = isRadar
      ? baseNavCls + ' bg-indigo-600/35 text-white border border-indigo-400/60 shadow-md shadow-indigo-600/20 font-bold'
      : baseNavCls + ' bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-200 hover:text-white border border-indigo-400/35';
    const skillsCls = isSkills
      ? baseNavCls + ' bg-emerald-600/35 text-white border border-emerald-400/60 shadow-md shadow-emerald-600/20 font-bold'
      : baseNavCls + ' bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 hover:text-white border border-emerald-400/35';

    const logoHref = isIndex ? '#' : (p + 'index.html');
    const logoOnClick = isIndex ? ' onclick="setView(\'home\'); return false;"' : '';

    const desktopItems = isIndex
      ? `
        <button type="button" onclick="setView('home')" id="tab-home" class="${activeBrandCls}">
          ${ICONS.home}<span>Início</span>
        </button>
        <button type="button" onclick="showCreatorsView()" id="tab-creators" class="${inactiveCls}">
          ${ICONS.creators}<span>Criadores</span>
          <span class="hidden 2xl:inline-block text-[13px] px-1.5 py-0.5 rounded-full bg-white/10 text-slate-200 font-bold">50</span>
        </button>
        <button type="button" onclick="showStylesView()" id="tab-styles" class="${inactiveCls}">
          ${ICONS.styles}<span>Estilos</span>
          <span class="hidden 2xl:inline-block text-[13px] px-1.5 py-0.5 rounded-full bg-white/10 text-slate-200 font-bold">17</span>
        </button>
        <button type="button" onclick="showCatalogView()" id="tab-grid" class="${inactiveCls}">
          ${ICONS.grid}<span>Catálogo</span>
          <span id="showcase-nav-count" class="hidden 2xl:inline-block text-[13px] px-1.5 py-0.5 rounded-full bg-white/10 text-slate-200 font-bold">126</span>
        </button>
      `
      : `
        <a href="${p}index.html?view=home" id="tab-home" class="${inactiveCls}">
          ${ICONS.home}<span>Início</span>
        </a>
        <a href="${p}index.html?view=creators" id="tab-creators" class="${inactiveCls}">
          ${ICONS.creators}<span>Criadores</span>
          <span class="hidden 2xl:inline-block text-[13px] px-1.5 py-0.5 rounded-full bg-white/10 text-slate-200 font-bold">50</span>
        </a>
        <a href="${p}index.html?view=styles" id="tab-styles" class="${inactiveCls}">
          ${ICONS.styles}<span>Estilos</span>
          <span class="hidden 2xl:inline-block text-[13px] px-1.5 py-0.5 rounded-full bg-white/10 text-slate-200 font-bold">17</span>
        </a>
        <a href="${p}index.html?view=grid" id="tab-grid" class="${inactiveCls}">
          ${ICONS.grid}<span>Catálogo</span>
          <span id="showcase-nav-count" class="hidden 2xl:inline-block text-[13px] px-1.5 py-0.5 rounded-full bg-white/10 text-slate-200 font-bold">126</span>
        </a>
      `;

    const mobileItems = isIndex
      ? `
        <button type="button" onclick="setView('home'); MotionflixChrome.closeMobileDrawer();" id="mobile-nav-home" class="flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl bg-brand-red text-white font-bold text-[13px] text-left">
          ${ICONS.home}<span>Início</span>
        </button>
        <button type="button" onclick="showCreatorsView(); MotionflixChrome.closeMobileDrawer();" id="mobile-nav-creators" class="flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl bg-white/5 text-slate-200 hover:bg-white/10 font-semibold text-[13px] text-left">
          ${ICONS.creators}<span>Criadores (50)</span>
        </button>
        <button type="button" onclick="showStylesView(); MotionflixChrome.closeMobileDrawer();" id="mobile-nav-styles" class="flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl bg-white/5 text-slate-200 hover:bg-white/10 font-semibold text-[13px] text-left">
          ${ICONS.styles}<span>Estilos (17)</span>
        </button>
        <button type="button" onclick="showCatalogView(); MotionflixChrome.closeMobileDrawer();" id="mobile-nav-grid" class="flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl bg-white/5 text-slate-200 hover:bg-white/10 font-semibold text-[13px] text-left">
          ${ICONS.grid}<span>Catálogo (126)</span>
        </button>
      `
      : `
        <a href="${p}index.html?view=home" class="flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl bg-white/5 text-slate-200 hover:bg-white/10 font-semibold text-[13px]">
          ${ICONS.home}<span>Início</span>
        </a>
        <a href="${p}index.html?view=creators" class="flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl bg-white/5 text-slate-200 hover:bg-white/10 font-semibold text-[13px]">
          ${ICONS.creators}<span>Criadores (50)</span>
        </a>
        <a href="${p}index.html?view=styles" class="flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl bg-white/5 text-slate-200 hover:bg-white/10 font-semibold text-[13px]">
          ${ICONS.styles}<span>Estilos (17)</span>
        </a>
        <a href="${p}index.html?view=grid" class="flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl bg-white/5 text-slate-200 hover:bg-white/10 font-semibold text-[13px]">
          ${ICONS.grid}<span>Catálogo (126)</span>
        </a>
      `;

    const protocolBannerHtml = opts.showProtocolBanner
      ? `
        <div id="file-protocol-banner" class="hidden bg-gradient-to-r from-amber-950 via-rose-950 to-amber-950 border-b border-amber-600/40 px-3 sm:px-6 py-2 text-[13px] text-amber-100">
          <div class="max-w-[1720px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="text-base shrink-0" aria-hidden="true">⚠️</span>
              <span><strong>Como evitar o "Erro 153" do YouTube:</strong> O YouTube bloqueia vídeos em arquivos locais (<code class="bg-black/40 px-1 py-0.5 rounded text-amber-200">file:///</code>). Para assistir sem esse erro, abra o arquivo <strong>INICIAR_MOTIONFLIX.bat</strong> na pasta.</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button type="button" onclick="dismissProtocolBanner()" class="text-amber-200 hover:text-white px-3 py-1.5 rounded bg-white/10 text-[13px] font-semibold whitespace-nowrap">Dispensar</button>
            </div>
          </div>
        </div>
      `
      : '';

    const focusBorder = isRadar
      ? 'focus:border-indigo-400'
      : isSkills
        ? 'focus:border-emerald-400'
        : 'focus:border-brand-red';

    const searchHtml = opts.showSearch
      ? `
        <div class="relative flex items-center">
          <span class="absolute left-3 pointer-events-none">${ICONS.search}</span>
          <input
            type="search"
            id="${opts.searchId}"
            aria-label="${opts.searchAriaLabel}"
            placeholder="${opts.searchPlaceholder}"
            oninput="${opts.searchHandler}"
            class="bg-brand-card/90 text-[13px] sm:text-sm text-white placeholder-slate-300 pl-9 ${opts.showClearBtn ? 'pr-9' : 'pr-3.5'} min-h-[40px] rounded-full w-36 xs:w-44 sm:w-56 md:w-64 xl:w-56 2xl:w-72 border border-brand-border ${focusBorder} focus:outline-none transition-all duration-300"
          >
          ${opts.showClearBtn ? `
            <button type="button" id="clear-search-btn" onclick="clearSearch()" aria-label="Limpar busca" class="hidden absolute right-2.5 p-1 text-slate-300 hover:text-white">
              ${ICONS.close}
            </button>
          ` : ''}
        </div>
      `
      : '';

    const shareBtnHtml = opts.showShareButton
      ? `
        <button type="button" onclick="shareArticle()" class="inline-flex items-center gap-2 px-3.5 min-h-[42px] rounded-full bg-indigo-600/20 hover:bg-indigo-600 text-indigo-100 hover:text-white border border-indigo-400/40 text-[13px] font-semibold transition-colors" aria-label="Compartilhar esta matéria">
          ${ICONS.share}
          <span class="hidden sm:inline">Compartilhar</span>
        </button>
      `
      : '';

    mount.innerHTML = `
      <a href="${opts.skipTarget}" class="mf-skip-link">Pular para o conteúdo principal</a>
      <header id="main-header" class="fixed ${opts.topClass} left-0 right-0 z-40 transition-all duration-300 bg-brand-dark/95 backdrop-blur-md border-b border-brand-border/70">
        ${protocolBannerHtml}
        <div class="max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 lg:gap-5 min-w-0">
            <a href="${logoHref}"${logoOnClick} class="flex items-center gap-2.5 min-h-[44px] group shrink-0" aria-label="Motionflix · Página inicial">
              <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-tr from-brand-red to-rose-600 flex items-center justify-center shadow-lg shadow-brand-red/30 group-hover:scale-105 transition-transform">
                <svg class="w-4 h-4 text-white fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h4l4 7-4 7H4l4-7-4-7zm12 0h4l-4 7 4 7h-4l-4-7 4-7z"/></svg>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="font-display font-black text-lg sm:text-xl tracking-wider text-white">
                  MOTION<span class="text-brand-red">FLIX</span>
                </span>
                ${getBadgeHtml(opts.page)}
              </div>
            </a>

            <nav aria-label="Navegação principal" class="hidden xl:flex items-center gap-1.5 text-[13px] font-semibold text-slate-200">
              ${desktopItems}
              <a href="${p}insights.html" id="tab-insights" class="${radarCls}">
                ${ICONS.radar}<span>Radar IA</span>
                <span class="hidden 2xl:inline-block text-[13px] px-1.5 py-0.5 rounded-full bg-indigo-500/35 text-indigo-100 border border-indigo-400/45 font-bold">${window.MOTIONFLIX_CONFIG.radarCadence}</span>
              </a>
              <a href="${p}skills.html" id="tab-skills" class="${skillsCls}">
                ${ICONS.tools}<span>Ferramentas</span>
              </a>
            </nav>
          </div>

          <div class="flex items-center gap-2 sm:gap-3 shrink-0">
            ${searchHtml}
            ${shareBtnHtml}
            <button type="button" id="mf-mobile-menu-btn" onclick="MotionflixChrome.toggleMobileDrawer()" aria-expanded="false" aria-controls="mf-mobile-drawer" aria-label="Abrir menu de navegação" class="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 text-slate-100 border border-white/15 transition-colors">
              ${ICONS.menu}
            </button>
          </div>
        </div>

        <nav id="mf-mobile-drawer" aria-label="Menu de navegação móvel" class="hidden xl:hidden border-t border-white/10 bg-brand-dark/98 backdrop-blur-xl px-4 py-3.5 shadow-2xl">
          <div class="max-w-[1720px] mx-auto grid grid-cols-2 sm:grid-cols-3 gap-2">
            ${mobileItems}
            <a href="${p}insights.html" class="flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl ${isRadar ? 'bg-indigo-600/35 text-white border border-indigo-400/60 font-bold' : 'bg-indigo-500/15 text-indigo-100 hover:bg-indigo-500/25 font-semibold'} text-[13px]">
              ${ICONS.radar}<span>Radar IA</span>
            </a>
            <a href="${p}skills.html" class="flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl ${isSkills ? 'bg-emerald-600/35 text-white border border-emerald-400/60 font-bold' : 'bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/25 font-semibold'} text-[13px]">
              ${ICONS.tools}<span>Ferramentas</span>
            </a>
            <a href="${p}sobre.html" class="flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl bg-white/5 text-slate-200 hover:bg-white/10 font-semibold text-[13px] col-span-2 sm:col-span-3">
              ${ICONS.info}<span>Sobre, Curadoria &amp; Contato</span>
            </a>
          </div>
        </nav>
      </header>
      ${opts.addSpacer ? '<div class="h-16" aria-hidden="true"></div>' : ''}
    `;
  }

  function renderFooter(options) {
    const opts = Object.assign(
      {
        mountId: 'site-footer-mount',
        basePath: ''
      },
      options || {}
    );

    const mount = document.getElementById(opts.mountId);
    if (!mount) return;
    const p = opts.basePath;

    mount.innerHTML = `
      <footer class="mt-16 border-t border-brand-border/80 bg-brand-card/50 text-slate-300">
        <div class="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div class="md:col-span-5 space-y-3">
              <a href="${p}index.html" class="inline-flex items-center gap-2.5 group">
                <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-red to-rose-600 flex items-center justify-center shadow-md shadow-brand-red/25">
                  <svg class="w-4 h-4 text-white fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h4l4 7-4 7H4l4-7-4-7zm12 0h4l-4 7 4 7h-4l-4-7 4-7z"/></svg>
                </div>
                <span class="font-display font-black text-lg tracking-wider text-white">
                  MOTION<span class="text-brand-red">FLIX</span>
                </span>
              </a>
              <p class="text-[14px] text-slate-300 leading-relaxed max-w-md">
                Palácio Mental do Motion Design: referências técnicas dissecadas, perfis de criadores, guia de estilos, radar editorial de IA e tutoriais práticos de ferramentas.
              </p>
              <p class="text-[13px] text-slate-300">
                Curadoria independente por <a href="https://www.instagram.com/7danielsouza/" target="_blank" rel="noopener noreferrer" class="text-white hover:text-rose-300 font-semibold underline underline-offset-2">Daniel Souza (@7danielsouza)</a>.
              </p>
            </div>

            <div class="md:col-span-3 space-y-2.5">
              <h2 class="text-[13px] font-bold uppercase tracking-wider text-white">Explorar</h2>
              <ul class="space-y-2 text-[14px]">
                <li><a href="${p}index.html?view=home" class="text-slate-300 hover:text-white transition-colors">Início</a></li>
                <li><a href="${p}index.html?view=grid" class="text-slate-300 hover:text-white transition-colors">Catálogo de Referências (126)</a></li>
                <li><a href="${p}index.html?view=creators" class="text-slate-300 hover:text-white transition-colors">Perfis de Criadores (50)</a></li>
                <li><a href="${p}index.html?view=styles" class="text-slate-300 hover:text-white transition-colors">Enciclopédia de Estilos (17)</a></li>
                <li><a href="${p}insights.html" class="text-indigo-200 hover:text-white transition-colors">Radar IA (${window.MOTIONFLIX_CONFIG.radarCadence})</a></li>
                <li><a href="${p}skills.html" class="text-emerald-200 hover:text-white transition-colors">Ferramentas &amp; Repositórios</a></li>
              </ul>
            </div>

            <div class="md:col-span-4 space-y-2.5">
              <h2 class="text-[13px] font-bold uppercase tracking-wider text-white">Transparência &amp; Direitos</h2>
              <ul class="space-y-2 text-[14px]">
                <li><a href="${p}sobre.html#sobre" class="text-slate-300 hover:text-white transition-colors">Sobre o Motionflix</a></li>
                <li><a href="${p}sobre.html#curadoria" class="text-slate-300 hover:text-white transition-colors">Como curamos o conteúdo</a></li>
                <li><a href="${p}sobre.html#contato" class="text-slate-300 hover:text-white transition-colors">Contato &amp; sugestões</a></li>
                <li><a href="${p}sobre.html#remocao" class="text-rose-200 hover:text-white transition-colors">Pedido de remoção de conteúdo</a></li>
              </ul>
              <p class="pt-2 text-[13px] text-slate-300 leading-relaxed">
                Todos os vídeos, reels e templates pertencem aos seus criadores originais e apontam diretamente para as fontes oficiais.
              </p>
            </div>
          </div>

          <div class="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-slate-300">
            <span>© 2026 Motionflix · Curadoria de Motion Design &amp; IA</span>
            <span>Sem cookies de rastreamento invasivos · Código aberto no <a href="https://github.com/MjDanielSouza/motionflix" target="_blank" rel="noopener noreferrer" class="text-white hover:text-rose-300 underline underline-offset-2">GitHub</a></span>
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

  window.MotionflixChrome = {
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    toggleMobileDrawer: toggleMobileDrawer,
    closeMobileDrawer: closeMobileDrawer
  };
})();
