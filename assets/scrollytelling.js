/**
 * MOTIONFLIX · Motion 5.0 — Scrollytelling cinematográfico da Home
 *
 * Motor: Lenis (smooth scroll) + GSAP ScrollTrigger, vendorizados em
 * assets/vendor/ (npm run vendor). Só a Home carrega este arquivo.
 *
 * Regras:
 *  - Progressive enhancement: sem GSAP/Lenis, sem JS ou com
 *    prefers-reduced-motion, todo o conteúdo fica visível e a rolagem é nativa.
 *  - Só transform/opacity são animados.
 *  - Celular/tablet (< 1024px ou ponteiro grosso): rolagem nativa (Lenis off),
 *    scrollytelling vira pilha vertical, prévias de vídeo só sob demanda.
 *  - Contagens sempre derivadas de window.MOTION_DATA (nunca hardcoded).
 */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var qs = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var qsa = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };

  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  var hoverable = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  var isDesktop = function () { return window.innerWidth >= 1024; };
  var hasGSAP = !!(window.gsap && window.ScrollTrigger);
  if (hasGSAP) {
    try { window.gsap.registerPlugin(window.ScrollTrigger); } catch (e) { hasGSAP = false; }
  }

  var lenis = null;
  var api = {
    lenis: null,
    refresh: refresh,
    scrollTo: scrollTo
  };
  window.MotionflixScroll = api;

  /* ------------------------------------------------------------------
   * 1) Lenis — smooth scroll global (desktop com mouse). O site inteiro já
   *    usa window.scrollTo({behavior:'smooth'}): com Lenis ativo o browser
   *    anula o smooth nativo (scroll-behavior:auto), então redirecionamos a
   *    chamada para o Lenis e mantemos a mesma sensação em toda a Home.
   * ------------------------------------------------------------------ */
  function initLenis() {
    if (reduceMotion || !window.Lenis) return;
    if (coarse && !isDesktop()) return; // celular: rolagem nativa, leve
    try {
      lenis = new window.Lenis({
        lerp: 0.09,
        wheelMultiplier: 1,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: false
      });
    } catch (e) {
      lenis = null;
      return;
    }
    api.lenis = lenis;

    if (hasGSAP) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      var raf = function (time) { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }

    // Só a forma {top, behavior:'smooth'} é redirecionada. A forma numérica
    // scrollTo(x, y) fica nativa: é ela que o próprio Lenis usa por dentro a
    // cada frame (redirecioná-la criaria recursão e travaria a rolagem).
    // Garante que nenhum estilo inline reative o smooth nativo por baixo do Lenis.
    document.documentElement.style.scrollBehavior = 'auto';

    var nativeScrollTo = window.scrollTo;
    window.scrollTo = function (a) {
      if (lenis && a && typeof a === 'object' && 'top' in a && a.behavior === 'smooth') {
        try {
          lenis.scrollTo(Number(a.top) || 0, { duration: 1.1 });
          return;
        } catch (e) { /* cai no nativo */ }
      }
      // Repassa os argumentos exatamente como vieram: scrollTo(opts) e
      // scrollTo(x, y) são sobrecargas distintas — chamar scrollTo(opts, undefined)
      // cai na forma (x, y) e vira scrollTo(0, 0).
      return nativeScrollTo.apply(window, arguments);
    };

    // Links âncora (#id) rolam suave com offset do cabeçalho fixo.
    doc.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (!/^#[A-Za-z][\w-]*$/.test(href)) return; // ignora #/ref/… e "#"
      var target = doc.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      scrollTo(target);
      if (history.replaceState) history.replaceState(null, '', href);
    });
  }

  function scrollTo(target, opts) {
    var offset = -72;
    if (lenis) {
      lenis.scrollTo(target, Object.assign({ offset: offset, duration: 1.2 }, opts || {}));
      return;
    }
    var el = typeof target === 'string' ? qs(target) : target;
    if (!el || typeof el.getBoundingClientRect !== 'function') return;
    var top = el.getBoundingClientRect().top + (window.scrollY || 0) + offset;
    window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function refresh() {
    if (lenis) { try { lenis.resize(); } catch (e) {} }
    if (hasGSAP) { try { window.ScrollTrigger.refresh(); } catch (e) {} }
  }

  /* ------------------------------------------------------------------
   * 2) Hero: vídeo em loop (com fallback) + entrada escalonada + parallax
   * ------------------------------------------------------------------ */
  function initHero() {
    var hero = qs('#hero-section');
    if (!hero) return;

    var video = qs('.mf-hero__video', hero);
    if (video) {
      var fail = function () { hero.classList.add('mf-hero--no-video'); };
      video.addEventListener('error', fail);
      qsa('source', video).forEach(function (s) { s.addEventListener('error', fail); });
      if (reduceMotion) {
        fail();
      } else {
        // Autoplay pode ser bloqueado (economia de bateria): tenta e, se não
        // tocar, deixa o poster + backdrop visíveis.
        var tryPlay = function () {
          var p = video.play && video.play();
          if (p && p.catch) p.catch(function () { /* poster segue */ });
        };
        if (video.readyState >= 2) tryPlay(); else video.addEventListener('loadeddata', tryPlay, { once: true });
        // Pausa fora da tela: zero decodificação quando o hero não aparece.
        if ('IntersectionObserver' in window) {
          new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting) tryPlay(); else if (!video.paused) video.pause();
            });
          }, { threshold: 0.05 }).observe(hero);
        }
      }
    }

    var items = qsa('[data-hero-stagger]', hero);
    if (!hasGSAP || reduceMotion || !items.length) return;

    var intro = root.getAttribute('data-mf-intro');
    var small = window.innerWidth < 768;
    var delay = intro === 'full' ? (small ? 0.55 : 0.95) : 0.12;

    window.gsap.set(items, { opacity: 0, y: 28 });
    var heroIn = window.gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 1.15,
      ease: 'expo.out',
      stagger: 0.09,
      delay: delay,
      clearProps: 'transform'
    });
    // Rede de segurança: se o ticker ficar congelado (aba em segundo plano,
    // extensão bloqueando rAF), o texto do hero nunca pode ficar invisível.
    setTimeout(function () { if (heroIn.progress() < 1) heroIn.progress(1); }, 6000);
    if (video) {
      window.gsap.fromTo(video, { scale: 1.08 }, { scale: 1, duration: 2.6, ease: 'expo.out', delay: Math.max(0, delay - 0.3), clearProps: 'transform' });
    }

    // Parallax leve do conteúdo ao sair do hero (scrub).
    var content = qs('.mf-hero__content', hero);
    if (content) {
      window.gsap.to(content, {
        yPercent: -14,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
      });
    }
    var glow = qs('.mf-hero__glow', hero);
    if (glow) {
      window.gsap.to(glow, {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
      });
    }
  }

  /* ------------------------------------------------------------------
   * 3) Text reveals ao entrar na viewport (uma vez)
   * ------------------------------------------------------------------ */
  function initReveals() {
    if (!hasGSAP || reduceMotion) return;
    qsa('[data-reveal]').forEach(function (el) {
      var mode = el.getAttribute('data-reveal');
      var targets = mode === 'stagger' ? Array.prototype.slice.call(el.children) : [el];
      if (!targets.length) return;
      window.gsap.set(targets, { opacity: 0, y: 26 });
      window.gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 1.05,
        ease: 'expo.out',
        stagger: mode === 'stagger' ? 0.08 : 0,
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });
  }

  /* ------------------------------------------------------------------
   * 4) Scrollytelling: mídia sticky sincronizada com os capítulos
   * ------------------------------------------------------------------ */
  function initStory() {
    var story = qs('#mf-story');
    if (!story) return;
    var steps = qsa('.mf-story__step', story);
    var panels = qsa('.mf-story__media .mf-story__panel', story);
    if (!steps.length) return;

    function activate(i) {
      steps.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
      panels.forEach(function (p, k) { p.classList.toggle('is-active', k === i); });
      story.style.setProperty('--story-progress', String((i + 1) / steps.length));
    }
    activate(0);

    if (hasGSAP && !reduceMotion) {
      var mm = window.gsap.matchMedia();
      mm.add('(min-width: 1024px)', function () {
        steps.forEach(function (s, i) {
          window.ScrollTrigger.create({
            trigger: s,
            start: 'top 58%',
            end: 'bottom 58%',
            onEnter: function () { activate(i); },
            onEnterBack: function () { activate(i); }
          });
        });
        var bar = qs('.mf-story__bar', story);
        var stepsWrap = qs('.mf-story__steps', story);
        if (bar && stepsWrap) {
          window.gsap.fromTo(bar, { scaleY: 0 }, {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: stepsWrap, start: 'top 60%', end: 'bottom 60%', scrub: 0.4 }
          });
        }
        return function () { activate(0); };
      });
      return;
    }

    // Fallback sem GSAP: IntersectionObserver no meio da tela.
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) activate(steps.indexOf(en.target));
        });
      }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 });
      steps.forEach(function (s) { io.observe(s); });
    }
  }

  /* ------------------------------------------------------------------
   * 5) Conteúdo derivado dos dados reais (MOTION_DATA)
   * ------------------------------------------------------------------ */
  function data() { return Array.isArray(window.MOTION_DATA) ? window.MOTION_DATA : []; }

  function thumbOf(item, big) {
    if (item.thumbnail) return item.thumbnail;
    if (item.youtube_id) return 'https://img.youtube.com/vi/' + item.youtube_id + (big ? '/hqdefault.jpg' : '/mqdefault.jpg');
    return '';
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function parseBR(d) {
    if (typeof window.parseDate === 'function') { try { return window.parseDate(d); } catch (e) {} }
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(d || '');
    return m ? new Date(+m[3], +m[2] - 1, +m[1]) : new Date(0);
  }

  function fillCounts() {
    var all = data();
    if (!all.length) return;
    var creators = {};
    var styles = {};
    var platforms = {};
    var aspects = {};
    var tutorials = 0;
    all.forEach(function (it) {
      if (it.type === 'Tutorial') tutorials++;
      if (it.creator) creators[it.creator] = true;
      (it.styles || []).forEach(function (s) { styles[s] = true; });
      var p = it.platform || 'Web';
      platforms[p] = (platforms[p] || 0) + 1;
      var a = it.aspect || '16:9';
      aspects[a] = (aspects[a] || 0) + 1;
    });
    var counts = {
      refs: all.length,
      tutorials: tutorials,
      examples: all.length - tutorials,
      creators: Object.keys(creators).length,
      styles: Object.keys(styles).length
    };
    qsa('[data-count]').forEach(function (el) {
      var key = el.getAttribute('data-count');
      if (counts[key] == null) return;
      el.setAttribute('data-count-target', counts[key]);
      el.textContent = String(counts[key]);
    });

    var platBox = qs('[data-platforms]');
    if (platBox) {
      var labels = { YouTube: 'YouTube', Instagram: 'Instagram Reels', Template: 'Templates AE', Pinterest: 'Pinterest', TikTok: 'TikTok' };
      platBox.innerHTML = Object.keys(platforms)
        .sort(function (a, b) { return platforms[b] - platforms[a]; })
        .map(function (k) { return '<span><b>' + platforms[k] + '</b> ' + escapeHtml(labels[k] || k) + '</span>'; })
        .join('');
    }
    var aspBox = qs('[data-aspects]');
    if (aspBox) {
      aspBox.innerHTML = Object.keys(aspects)
        .sort(function (a, b) { return aspects[b] - aspects[a]; })
        .map(function (k) { return '<span><b>' + aspects[k] + '</b> ' + escapeHtml(k) + '</span>'; })
        .join('');
    }

    // Contagem animada (tabular-nums) ao entrar na tela.
    if (hasGSAP && !reduceMotion) {
      qsa('[data-count-target]').forEach(function (el) {
        var target = parseInt(el.getAttribute('data-count-target'), 10);
        if (isNaN(target)) return;
        var state = { v: 0 };
        window.gsap.to(state, {
          v: target,
          duration: 1.4,
          ease: 'expo.out',
          onUpdate: function () { el.textContent = String(Math.round(state.v)); },
          scrollTrigger: { trigger: el, start: 'top 90%', once: true }
        });
      });
    }
  }

  function fillStoryMedia() {
    var all = data();
    // Mosaico de thumbnails (capítulo Catálogo): mistura tutoriais e exemplos
    // com imagem, dos mais recentes aos mais antigos.
    var withThumb = all.filter(function (it) { return !!thumbOf(it); })
      .sort(function (a, b) { return parseBR(b.date) - parseBR(a.date); });
    var picks = [];
    var seenCreators = {};
    withThumb.forEach(function (it) {
      if (picks.length >= 10) return;
      if (seenCreators[it.creator] && picks.length < 7) return;
      seenCreators[it.creator] = true;
      picks.push(it);
    });
    qsa('[data-story-mosaic]').forEach(function (box) {
      box.innerHTML = picks.slice(0, 7).map(function (it, i) {
        return '<img src="' + escapeHtml(thumbOf(it, i === 0)) + '" alt="" width="320" height="180" loading="lazy" decoding="async">';
      }).join('');
    });

    // Avatares (capítulo Criadores)
    var creators = [];
    var seen = {};
    all.forEach(function (it) {
      if (!it.creator || seen[it.creator]) return;
      seen[it.creator] = true;
      creators.push(it.creator);
    });
    var avatarFor = function (name) {
      if (typeof window.getCreatorAvatarUrl === 'function') {
        try { return window.getCreatorAvatarUrl(name, 'E50914'); } catch (e) {}
      }
      return 'https://ui-avatars.com/api/?name=' + encodeURIComponent(name) + '&background=E50914&color=fff&size=160&bold=true';
    };
    qsa('[data-story-creators]').forEach(function (box) {
      box.innerHTML = creators.slice(0, 8).map(function (n) {
        return '<img src="' + escapeHtml(avatarFor(n)) + '" alt="" width="112" height="112" loading="lazy" decoding="async" title="' + escapeHtml(n) + '">';
      }).join('');
    });

    // Lista tipográfica de estilos (capítulo Estilos)
    var styleNames = [];
    var seenStyle = {};
    all.forEach(function (it) {
      (it.styles || []).forEach(function (s) { if (!seenStyle[s]) { seenStyle[s] = true; styleNames.push(s); } });
    });
    qsa('[data-story-styles]').forEach(function (box) {
      box.innerHTML = styleNames.map(function (s) { return '<span>' + escapeHtml(s) + '</span>'; }).join('');
    });
  }

  /* ------------------------------------------------------------------
   * 6) Em cartaz: grid de referências com prévia em vídeo mudo no hover
   *    (YouTube embed mudo / mp4) e player completo ao clicar (openModal).
   * ------------------------------------------------------------------ */
  function initPortfolio() {
    var grid = qs('#mf-portfolio-grid');
    if (!grid) return;
    var all = data();
    if (!all.length) return;

    // Mistura: 1 destaque grande + 6 cards, só itens com vídeo tocável
    // (YouTube ou mp4), um por criador, mais recentes primeiro.
    var playable = all.filter(function (it) {
      return it.youtube_id || (it.url && /\.mp4(\?|$)/.test(it.url));
    }).sort(function (a, b) { return parseBR(b.date) - parseBR(a.date); });
    var picks = [];
    var seen = {};
    var wantTutorial = true;
    playable.forEach(function (it) {
      if (picks.length >= 7 || seen[it.creator]) return;
      // alterna tutorial/exemplo para o grid ficar variado
      if (picks.length && ((it.type === 'Tutorial') !== wantTutorial) && picks.length < 6) return;
      seen[it.creator] = true;
      picks.push(it);
      wantTutorial = !wantTutorial;
    });
    if (picks.length < 7) {
      playable.forEach(function (it) { if (picks.length < 7 && picks.indexOf(it) < 0) picks.push(it); });
    }

    grid.innerHTML = picks.map(function (it, i) {
      var thumb = thumbOf(it, true);
      var kind = it.type === 'Tutorial' ? 'Tutorial' : 'Exemplo';
      return '' +
        '<article class="mf-port__item' + (i === 0 ? ' mf-port__item--lg' : '') + '" tabindex="0" role="button" ' +
        'data-id="' + it.id + '" data-yt="' + escapeHtml(it.youtube_id || '') + '" data-mp4="' + escapeHtml(!it.youtube_id && it.url ? it.url : '') + '" ' +
        'aria-label="Abrir ' + escapeHtml(it.title) + ' por ' + escapeHtml(it.creator) + '">' +
          (thumb ? '<img class="mf-port__thumb" src="' + escapeHtml(thumb) + '" alt="" width="640" height="360" loading="lazy" decoding="async">' : '<div class="mf-port__thumb mf-editorial-cover"></div>') +
          '<div class="mf-port__preview" aria-hidden="true"></div>' +
          '<div class="mf-port__shade"></div>' +
          '<span class="mf-port__badge">' + kind + ' · #' + it.id + '</span>' +
          '<button type="button" class="mf-port__preview-btn" aria-label="Ver prévia muda"><i class="ph ph-play text-[14px]" aria-hidden="true"></i><span>Prévia</span></button>' +
          '<div class="mf-port__meta">' +
            '<div class="mf-port__kicker"><b>' + escapeHtml(it.creator) + '</b><span aria-hidden="true">·</span><span>' + escapeHtml(it.duration || it.platform || '') + '</span></div>' +
            '<h3 class="mf-port__title">' + escapeHtml(it.title) + '</h3>' +
          '</div>' +
        '</article>';
    }).join('');

    var timers = new WeakMap();

    function startPreview(card) {
      if (card.classList.contains('is-previewing')) return;
      var box = qs('.mf-port__preview', card);
      if (!box) return;
      var yt = card.getAttribute('data-yt');
      var mp4 = card.getAttribute('data-mp4');
      if (yt) {
        if (location.protocol === 'file:') return; // YouTube bloqueia file:// (erro 153)
        var src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(yt) +
          '?autoplay=1&mute=1&controls=0&loop=1&playlist=' + encodeURIComponent(yt) +
          '&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&start=4';
        box.innerHTML = '<iframe src="' + src + '" title="" tabindex="-1" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" loading="lazy"></iframe>';
      } else if (mp4) {
        box.innerHTML = '<video muted loop playsinline preload="none" src="' + escapeHtml(mp4) + '"></video>';
        var v = qs('video', box);
        var p = v && v.play && v.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        return;
      }
      card.classList.add('is-previewing');
    }

    function stopPreview(card) {
      clearTimeout(timers.get(card));
      var box = qs('.mf-port__preview', card);
      card.classList.remove('is-previewing');
      if (box) box.innerHTML = '';
    }

    grid.addEventListener('click', function (e) {
      var card = e.target.closest('.mf-port__item');
      if (!card) return;
      if (e.target.closest('.mf-port__preview-btn')) {
        e.preventDefault();
        if (card.classList.contains('is-previewing')) stopPreview(card); else startPreview(card);
        return;
      }
      var id = parseInt(card.getAttribute('data-id'), 10);
      if (!isNaN(id) && typeof window.openModal === 'function') window.openModal(id);
    });
    grid.addEventListener('keydown', function (e) {
      var card = e.target.closest('.mf-port__item');
      if (!card || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      var id = parseInt(card.getAttribute('data-id'), 10);
      if (!isNaN(id) && typeof window.openModal === 'function') window.openModal(id);
    });

    if (hoverable && !reduceMotion) {
      grid.addEventListener('pointerenter', function (e) {
        var card = e.target.closest && e.target.closest('.mf-port__item');
        if (!card || e.pointerType !== 'mouse') return;
        clearTimeout(timers.get(card));
        timers.set(card, setTimeout(function () { startPreview(card); }, 420));
      }, true);
      grid.addEventListener('pointerleave', function (e) {
        var card = e.target.closest && e.target.closest('.mf-port__item');
        if (!card) return;
        stopPreview(card);
      }, true);
    }

    // Saiu da Home (view troca) ou aba escondida: encerra prévias.
    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden) qsa('.mf-port__item.is-previewing', grid).forEach(stopPreview);
    });
    window.addEventListener('mf:viewchange', function () {
      qsa('.mf-port__item.is-previewing', grid).forEach(stopPreview);
    });
  }

  /* ------------------------------------------------------------------
   * 7) Bento: brilho de borda segue o ponteiro (--bx/--by)
   * ------------------------------------------------------------------ */
  function initBento() {
    if (!hoverable) return;
    var bento = qs('#mf-bento');
    if (!bento) return;
    bento.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest('.mf-bento__card');
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--bx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      card.style.setProperty('--by', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    }, { passive: true });
  }

  /* ------------------------------------------------------------------
   * 8) Troca de view (home/creators/styles/grid) muda a altura da página:
   *    ScrollTrigger e Lenis precisam medir de novo.
   * ------------------------------------------------------------------ */
  function initViewSync() {
    window.addEventListener('mf:viewchange', function () {
      setTimeout(refresh, 60);
      setTimeout(refresh, 420);
    });
    var home = qs('#home-view');
    if (home && 'MutationObserver' in window) {
      new MutationObserver(function () { setTimeout(refresh, 50); }).observe(home, { attributes: true, attributeFilter: ['class'] });
    }
    window.addEventListener('load', function () { setTimeout(refresh, 300); });
  }

  function boot() {
    try {
      initLenis();
      fillCounts();
      fillStoryMedia();
      initPortfolio();
      initBento();
      initHero();
      initReveals();
      initStory();
      initViewSync();
    } catch (err) {
      // Nunca deixa a Home quebrada: qualquer erro desliga as animações e
      // o conteúdo aparece como HTML puro.
      if (window.console && console.warn) console.warn('[Motionflix] scrollytelling desativado:', err);
      try { if (lenis) { lenis.destroy(); lenis = null; api.lenis = null; } } catch (e) {}
      try { if (hasGSAP) { window.ScrollTrigger.getAll().forEach(function (t) { t.kill(); }); window.gsap.set('[data-hero-stagger], [data-reveal], [data-reveal] > *', { clearProps: 'all' }); } } catch (e) {}
    }
  }

  // Este arquivo é carregado depois do app da Home (init() roda no
  // DOMContentLoaded registrado antes), então aqui já existem os dados e as
  // funções globais (openModal, getCreatorAvatarUrl, parseDate).
  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
