/**
 * MOTIONFLIX · Busca Global (Fase 2)
 * Opera em paralelo às buscas locais existentes. Carrega assets/search-index.json sob demanda
 * e pesquisa em tempo real nos 126 itens do catálogo, 50 criadores, 17 estilos,
 * 17 matérias do Radar IA e tutoriais/ferramentas de Skills.
 */
(function () {
  'use strict';

  var cachedIndex = null;
  var loadingPromise = null;
  var activeFilter = 'todos';
  var selectedIdx = 0;
  var currentResults = [];
  var basePath = '';

  var KIND_META = {
    referencia: { label: 'Referência', cls: 'bg-brand-red/20 text-rose-200 border-brand-red/40' },
    estilo: { label: 'Estilo', cls: 'bg-amber-500/20 text-amber-200 border-amber-400/40' },
    criador: { label: 'Criador', cls: 'bg-sky-500/20 text-sky-200 border-sky-400/40' },
    radar: { label: 'Radar IA', cls: 'bg-indigo-500/25 text-indigo-100 border-indigo-400/45' },
    aprender: { label: 'Tutorial', cls: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40' },
    ferramenta: { label: 'Ferramenta', cls: 'bg-teal-500/20 text-teal-200 border-teal-400/40' }
  };

  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadIndex() {
    if (cachedIndex) return Promise.resolve(cachedIndex);
    if (loadingPromise) return loadingPromise;
    loadingPromise = fetch(basePath + 'assets/search-index.json')
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        cachedIndex = (data.items || []).map(function (item) {
          return Object.assign({}, item, {
            _titleN: normalize(item.title),
            _hayN: normalize([item.title, item.subtitle, item.snippet, (item.tags || []).join(' ')].join(' '))
          });
        });
        return cachedIndex;
      })
      .catch(function () {
        cachedIndex = [];
        return cachedIndex;
      });
    return loadingPromise;
  }

  function ensureModal() {
    if (document.getElementById('mf-global-search-modal')) return;
    var wrap = document.createElement('div');
    wrap.id = 'mf-global-search-modal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'mf-gs-title');
    wrap.className = 'hidden fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-start justify-center p-3 sm:p-6 pt-12 sm:pt-20';
    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) close();
    });

    wrap.innerHTML = [
      '<div class="w-full max-w-2xl rounded-2xl bg-[#0E0E12] border border-[#1F1F26] shadow-2xl overflow-hidden flex flex-col max-h-[82vh]">',
      '  <div class="p-4 border-b border-white/10 space-y-3">',
      '    <div class="flex items-center justify-between gap-2">',
      '      <h2 id="mf-gs-title" class="text-[13px] font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">',
      '        <i class="ph ph-magnifying-glass text-[16px] text-indigo-300" aria-hidden="true"></i>',
      '        <span>Busca Global · Motionflix</span>',
      '        <span id="mf-gs-total-badge" class="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-200 border border-indigo-400/35 text-[13px] font-semibold mf-tabular">…</span>',
      '      </h2>',
      '      <button type="button" id="mf-gs-close" aria-label="Fechar busca global" class="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 hover:text-white text-[13px] font-semibold inline-flex items-center gap-1"><span>Esc</span><i class="ph ph-x text-[14px]" aria-hidden="true"></i></button>',
      '    </div>',
      '    <div class="relative flex items-center">',
      '      <i class="ph ph-magnifying-glass text-[16px] text-slate-300 absolute left-3.5 pointer-events-none" aria-hidden="true"></i>',
      '      <input type="search" id="mf-gs-input" autocomplete="off" placeholder="Busque referências, estilos, criadores, Radar IA ou ferramentas..." aria-label="Termo de busca global" class="w-full pl-10 pr-4 py-3 rounded-xl bg-[#050507] border border-[#1F1F26] focus:border-sky-400 text-sm text-white placeholder-slate-300 focus:outline-none">',
      '    </div>',
      '    <div id="mf-gs-tabs" class="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-[13px]">',
      '      <button type="button" data-gs-kind="todos" class="mf-gs-tab px-3 py-1 rounded-full bg-brand-red text-white font-bold whitespace-nowrap">Todos</button>',
      '      <button type="button" data-gs-kind="referencia" class="mf-gs-tab px-3 py-1 rounded-full bg-white/5 text-slate-200 hover:bg-white/10 font-semibold whitespace-nowrap">Referências</button>',
      '      <button type="button" data-gs-kind="estilo" class="mf-gs-tab px-3 py-1 rounded-full bg-white/5 text-slate-200 hover:bg-white/10 font-semibold whitespace-nowrap">Estilos</button>',
      '      <button type="button" data-gs-kind="criador" class="mf-gs-tab px-3 py-1 rounded-full bg-white/5 text-slate-200 hover:bg-white/10 font-semibold whitespace-nowrap">Criadores</button>',
      '      <button type="button" data-gs-kind="radar" class="mf-gs-tab px-3 py-1 rounded-full bg-white/5 text-slate-200 hover:bg-white/10 font-semibold whitespace-nowrap">Radar IA</button>',
      '      <button type="button" data-gs-kind="aprender" class="mf-gs-tab px-3 py-1 rounded-full bg-white/5 text-slate-200 hover:bg-white/10 font-semibold whitespace-nowrap">Aprender &amp; Tools</button>',
      '    </div>',
      '  </div>',
      '  <div id="mf-gs-results" class="overflow-y-auto p-3 space-y-1.5 flex-1" role="listbox" aria-label="Resultados da busca global"></div>',
      '  <div class="px-4 py-2.5 border-t border-white/10 bg-[#050507]/80 flex flex-wrap items-center justify-between gap-2 text-[13px] text-slate-300">',
      '    <span id="mf-gs-status">Digite para buscar em todo o site</span>',
      '    <span class="hidden sm:inline">↑↓ navegar · Enter abrir · Esc fechar</span>',
      '  </div>',
      '</div>'
    ].join('\n');

    document.body.appendChild(wrap);

    document.getElementById('mf-gs-close').addEventListener('click', close);
    var input = document.getElementById('mf-gs-input');
    input.addEventListener('input', function () {
      selectedIdx = 0;
      render(input.value);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentResults.length) {
          selectedIdx = (selectedIdx + 1) % currentResults.length;
          highlightSelected();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentResults.length) {
          selectedIdx = (selectedIdx - 1 + currentResults.length) % currentResults.length;
          highlightSelected();
        }
      } else if (e.key === 'Enter' && currentResults[selectedIdx]) {
        e.preventDefault();
        navigateToItem(currentResults[selectedIdx]);
      }
    });

    wrap.querySelectorAll('.mf-gs-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.getAttribute('data-gs-kind');
        wrap.querySelectorAll('.mf-gs-tab').forEach(function (b) {
          var isAct = b.getAttribute('data-gs-kind') === activeFilter;
          b.className = isAct
            ? 'mf-gs-tab px-3 py-1 rounded-full bg-brand-red text-white font-bold whitespace-nowrap'
            : 'mf-gs-tab px-3 py-1 rounded-full bg-white/5 text-slate-200 hover:bg-white/10 font-semibold whitespace-nowrap';
        });
        selectedIdx = 0;
        render(input.value);
      });
    });
  }

  function resolveUrl(relUrl) {
    var menuSuffix = window.MotionflixChrome && window.MotionflixChrome.isNewMenuActive && window.MotionflixChrome.isNewMenuActive() ? 'menu=novo' : '';
    var full = basePath + relUrl;
    if (!menuSuffix) return full;
    var hashIdx = full.indexOf('#');
    var beforeHash = hashIdx >= 0 ? full.slice(0, hashIdx) : full;
    var hashPart = hashIdx >= 0 ? full.slice(hashIdx) : '';
    if (beforeHash.indexOf('menu=') >= 0) return full;
    return beforeHash + (beforeHash.indexOf('?') >= 0 ? '&' : '?') + menuSuffix + hashPart;
  }

  function navigateToItem(item) {
    close();
    window.location.href = resolveUrl(item.url);
  }

  function highlightSelected() {
    var container = document.getElementById('mf-gs-results');
    if (!container) return;
    var els = container.querySelectorAll('[data-gs-idx]');
    els.forEach(function (el) {
      var idx = parseInt(el.getAttribute('data-gs-idx'), 10);
      var on = idx === selectedIdx;
      el.classList.toggle('bg-white/10', on);
      el.classList.toggle('border-sky-400/60', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) el.scrollIntoView({ block: 'nearest' });
    });
  }

  function searchItems(query) {
    if (!cachedIndex) return [];
    var q = normalize(query).trim();
    var terms = q ? q.split(/\s+/).filter(Boolean) : [];

    var pool = cachedIndex.filter(function (item) {
      if (activeFilter === 'todos') return true;
      if (activeFilter === 'aprender') return item.kind === 'aprender' || item.kind === 'ferramenta';
      return item.kind === activeFilter;
    });

    if (!terms.length) {
      // Sugestões iniciais variadas (2 de cada universo principal)
      var picks = [];
      ['radar', 'aprender', 'estilo', 'referencia'].forEach(function (k) {
        pool.filter(function (x) { return x.kind === k; }).slice(0, 2).forEach(function (x) { picks.push(x); });
      });
      return picks;
    }

    var scored = [];
    for (var i = 0; i < pool.length; i++) {
      var item = pool[i];
      var ok = true;
      for (var t = 0; t < terms.length; t++) {
        if (item._hayN.indexOf(terms[t]) === -1) {
          ok = false;
          break;
        }
      }
      if (!ok) continue;
      var score = 10;
      if (item._titleN.indexOf(q) === 0) score += 40;
      else if (item._titleN.indexOf(q) !== -1) score += 25;
      if (item.kind === 'radar' || item.kind === 'estilo') score += 4;
      scored.push({ item: item, score: score });
    }
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, 24).map(function (s) { return s.item; });
  }

  function render(query) {
    var box = document.getElementById('mf-gs-results');
    var status = document.getElementById('mf-gs-status');
    if (!box || !status) return;

    if (!cachedIndex) {
      box.innerHTML = '<div class="py-10 text-center text-sm text-slate-300">Carregando índice global...</div>';
      loadIndex().then(function () { render(query); });
      return;
    }

    var totalBadge = document.getElementById('mf-gs-total-badge');
    if (totalBadge) {
      totalBadge.textContent = cachedIndex.length + ' itens';
    }

    currentResults = searchItems(query);
    var q = (query || '').trim();

    if (!currentResults.length) {
      status.textContent = '0 resultados para "' + q + '"';
      box.innerHTML = '<div class="py-10 text-center space-y-2"><p class="text-base font-bold text-white">Nenhum resultado encontrado</p><p class="text-[13px] text-slate-300">Tente termos como Apple, Remotion, ComfyUI, SaaS, Claude ou Sound Design.</p></div>';
      return;
    }

    status.textContent = q
      ? (currentResults.length + (currentResults.length === 1 ? ' resultado encontrado' : ' resultados exibidos') + ' para "' + q + '"')
      : ('Sugestões em destaque · Digite para buscar em ' + cachedIndex.length + ' itens');

    box.innerHTML = currentResults.map(function (item, idx) {
      var meta = KIND_META[item.kind] || { label: item.kind, cls: 'bg-white/10 text-slate-200 border-white/20' };
      var href = resolveUrl(item.url);
      return (
        '<a href="' + escHtml(href) + '" data-gs-idx="' + idx + '" role="option" aria-selected="' + (idx === selectedIdx ? 'true' : 'false') + '" class="block p-3 rounded-xl border border-white/5 hover:bg-white/10 hover:border-white/20 transition-colors ' + (idx === selectedIdx ? 'bg-white/10 border-sky-400/60' : 'bg-[#050507]/60') + '">' +
        '  <div class="flex items-start justify-between gap-2">' +
        '    <div class="min-w-0">' +
        '      <div class="text-sm font-bold text-white line-clamp-1">' + escHtml(item.title) + '</div>' +
        '      <div class="text-[13px] text-slate-300 line-clamp-1 mt-0.5">' + escHtml(item.subtitle) + '</div>' +
        (item.snippet ? '      <p class="text-[13px] text-slate-300/90 line-clamp-1 mt-1">' + escHtml(item.snippet) + '</p>' : '') +
        '    </div>' +
        '    <span class="shrink-0 px-2 py-0.5 rounded-md border text-[13px] font-bold ' + meta.cls + '">' + meta.label + '</span>' +
        '  </div>' +
        '</a>'
      );
    }).join('');
  }

  function open(opts) {
    basePath = (opts && opts.basePath) || basePath || '';
    ensureModal();
    var modal = document.getElementById('mf-global-search-modal');
    var input = document.getElementById('mf-gs-input');
    modal.classList.remove('hidden');
    selectedIdx = 0;
    if (opts && typeof opts.initialQuery === 'string') {
      input.value = opts.initialQuery;
    }
    loadIndex().then(function () {
      render(input.value);
    });
    setTimeout(function () { input.focus(); input.select(); }, 30);
  }

  function close() {
    var modal = document.getElementById('mf-global-search-modal');
    if (modal) modal.classList.add('hidden');
  }

  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      var modal = document.getElementById('mf-global-search-modal');
      if (modal && !modal.classList.contains('hidden')) close();
      else open({ basePath: window.MotionflixChrome ? window.MotionflixChrome.getBasePath() : '' });
    } else if (e.key === 'Escape') {
      close();
    }
  });

  window.MotionflixGlobalSearch = {
    open: open,
    close: close,
    searchItems: function (q) { return loadIndex().then(function () { return searchItems(q); }); }
  };
})();
