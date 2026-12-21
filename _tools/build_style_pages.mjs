#!/usr/bin/env node
/**
 * Gera 17 landing pages estáticas SEO-ready em estilos/<slug>.html (Fase 3).
 * Extrai STYLE_LABELS_EN e STYLE_SPECIFICATIONS de index.html + MOTION_DATA de motion_data.js.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://motionflix.pro';

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// 1. Load MOTION_DATA
const mCtx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'motion_data.js'), 'utf8'), mCtx);
const motionData = mCtx.window.MOTION_DATA || [];

// 2. Extract STYLE_LABELS_EN and STYLE_SPECIFICATIONS from index.html
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const labelsMatch = indexHtml.match(/const STYLE_LABELS_EN\s*=\s*(\{[\s\S]*?\});/);
const specsMatch = indexHtml.match(/const STYLE_SPECIFICATIONS\s*=\s*(\{[\s\S]*?\n    \});/);
if (!labelsMatch || !specsMatch) {
  throw new Error('Could not extract STYLE_LABELS_EN / STYLE_SPECIFICATIONS from index.html');
}
const sCtx = {};
vm.runInNewContext(`labels = ${labelsMatch[1]}; specs = ${specsMatch[1]};`, sCtx);
const STYLE_LABELS_EN = sCtx.labels;
const STYLE_SPECIFICATIONS = sCtx.specs;

const stylesList = Object.keys(STYLE_SPECIFICATIONS).map((name) => {
  const slug = slugify(name);
  const items = motionData.filter((it) => (it.styles || []).includes(name));
  const tutorialsCount = items.filter((it) => it.type === 'Tutorial').length;
  const examplesCount = items.length - tutorialsCount;
  const creatorCounts = new Map();
  items.forEach((it) => {
    if (it.creator) creatorCounts.set(it.creator, (creatorCounts.get(it.creator) || 0) + 1);
  });
  const topCreators = [...creatorCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return {
    name,
    en: STYLE_LABELS_EN[name] || name,
    slug,
    spec: STYLE_SPECIFICATIONS[name],
    items,
    tutorialsCount,
    examplesCount,
    topCreators
  };
});

function renderRefCard(item) {
  const thumbUrl = item.thumbnail
    ? (item.thumbnail.startsWith('http') ? item.thumbnail : '../' + item.thumbnail)
    : (item.youtube_id ? `https://img.youtube.com/vi/${item.youtube_id}/mqdefault.jpg` : '');
  const typeBadgeCls = item.type === 'Tutorial' ? 'bg-black/70 border border-white/15 text-white' : 'bg-black/70 border border-white/15 text-white';
  const typeLabel = item.type === 'Tutorial'
    ? '<i class="ph ph-graduation-cap text-[14px]" aria-hidden="true"></i><span>Tutorial</span>'
    : '<i class="ph ph-play-circle text-[14px]" aria-hidden="true"></i><span>Exemplo</span>';
  const safeAlt = escHtml(`Capa da referência: ${item.title} por ${item.creator}`);
  const styleTags = (item.styles || []).slice(0, 2)
    .map((s) => `<span class="px-2 py-0.5 rounded bg-white/10 text-[13px] text-slate-200 font-medium whitespace-nowrap">${escHtml(s)}</span>`)
    .join('');

  return `
    <article class="card--v2 group relative rounded-2xl overflow-hidden flex flex-col">
      <a href="../index.html#/ref/${item.id}" class="card--v2__thumb block w-full shrink-0" aria-label="Abrir ficha técnica de ${escHtml(item.title)}">
        ${thumbUrl
          ? `<img src="${escHtml(thumbUrl)}" alt="${safeAlt}" width="320" height="180" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">`
          : `<div class="w-full h-full bg-gradient-to-br from-[#15151B] via-[#0E0E12] to-[#15151B] flex items-center justify-center p-4 text-center"><span class="text-[13px] font-bold text-slate-200">${escHtml(item.creator)}</span></div>`
        }
        <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"></div>
        <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md ${typeBadgeCls} text-[13px] font-bold backdrop-blur-sm shadow inline-flex items-center gap-1">${typeLabel}</span>
        <span class="absolute bottom-2 left-2.5 px-2 py-0.5 rounded bg-black/80 text-[13px] font-bold text-slate-100 border border-white/15">${escHtml(item.platform || 'Web')}</span>
      </a>
      <div class="p-4 flex flex-col justify-between flex-1 gap-3">
        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <a href="../index.html#/creator/${encodeURIComponent(item.creator || '')}" class="text-[13px] font-bold text-slate-300 hover:text-white line-clamp-1 transition-colors">${escHtml(item.creator)}</a>
            ${item.url ? `<a href="${escHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="shrink-0 text-[13px] font-semibold text-slate-300 hover:text-white underline underline-offset-2">Fonte ↗</a>` : ''}
          </div>
          <h3 class="card--v2__title text-[15px] font-bold text-white leading-snug">
            <a href="../index.html#/ref/${item.id}" class="hover:text-white transition-colors">${escHtml(item.title)}</a>
          </h3>
          <p class="card--v2__desc text-[13px] text-slate-300 leading-relaxed">${escHtml(item.description || item.techniques || '')}</p>
        </div>
        <div class="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
          <div class="flex items-center gap-1.5 overflow-hidden">${styleTags}</div>
          <a href="../index.html#/ref/${item.id}" class="shrink-0 text-[13px] font-bold text-slate-300 hover:text-white">Ver ficha →</a>
        </div>
      </div>
    </article>`;
}

const outDir = path.join(ROOT, 'estilos');
fs.mkdirSync(outDir, { recursive: true });

for (const st of stylesList) {
  const canonical = `${SITE}/estilos/${st.slug}.html`;
  const pageTitle = `${st.name} (${st.en}) · Guia de Estilo & Graph Editor · MOTIONFLIX`;
  const pageDesc = `${st.spec.aesthetic} Curvas no Graph Editor, direção de arte, onde aplicar e ${st.items.length} referências dissecadas de ${st.name}.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${st.name} (${st.en}) — Guia de Motion Design`,
    description: pageDesc,
    url: canonical,
    inLanguage: 'pt-BR',
    isPartOf: { '@type': 'WebSite', name: 'Motionflix', url: SITE + '/' },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: st.items.length,
      itemListElement: st.items.slice(0, 12).map((it, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: it.title,
        url: `${SITE}/index.html#/ref/${it.id}`
      }))
    }
  };

  const otherStylesHtml = stylesList
    .filter((o) => o.slug !== st.slug)
    .map((o) => `<a href="${o.slug}.html" class="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-[13px] font-semibold text-slate-200 hover:text-white transition-colors inline-flex items-center gap-1.5"><span aria-hidden="true">${o.spec.icon}</span><span>${escHtml(o.name)}</span><span class="text-slate-300">(${o.items.length})</span></a>`)
    .join('\n          ');

  const topCreatorsHtml = st.topCreators
    .map(([name, cnt]) => `<a href="../index.html#/creator/${encodeURIComponent(name)}" class="px-3 py-1.5 rounded-full bg-white/5 hover:bg-brand-red/25 border border-white/15 text-[13px] font-semibold text-slate-100 hover:text-white transition-colors">${escHtml(name)} (${cnt})</a>`)
    .join('\n            ');

  const html = `<!DOCTYPE html>
<html lang="pt-BR" class="dark scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escHtml(pageTitle)}</title>
  <meta name="description" content="${escHtml(pageDesc)}">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta name="referrer" content="strict-origin-when-cross-origin">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="Motionflix">
  <meta property="og:title" content="${escHtml(st.name)} (${escHtml(st.en)}) · Guia de Estilo de Motion Design">
  <meta property="og:description" content="${escHtml(pageDesc)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${SITE}/assets/og-motionflix.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">

  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&family=Geist:wght@300..800&family=Geist+Mono:wght@400..600&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            brand: {
              red: '#E50914',
              hoverRed: '#B20710',
              dark: '#050507',
              card: '#0E0E12',
              cardHover: '#15151B',
              border: '#1F1F26',
              accent: '#6366F1',
              neon: '#00F2FE'
            }
          },
          fontFamily: {
            sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            display: ['Archivo', 'Geist', 'ui-sans-serif', 'sans-serif'],
            serif: ['Newsreader', 'Georgia', 'serif'],
            mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
          }
        }
      }
    };
  </script>
  <link rel="stylesheet" href="../assets/site-theme.css">
  <script src="../assets/site-chrome.js"></script>
</head>
<body class="bg-brand-dark text-slate-100 font-sans min-h-screen antialiased selection:bg-brand-red selection:text-white overflow-x-hidden">

  <div id="site-header-mount"></div>
  <script>
    MotionflixChrome.renderHeader({
      page: 'styles',
      basePath: '../',
      showSearch: false,
      skipTarget: '#main-style'
    });
  </script>

  <main id="main-style" class="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
    <!-- Breadcrumb -->
    <nav aria-label="Caminho de navegação" class="flex flex-wrap items-center gap-2 text-[13px] text-slate-300">
      <a href="../index.html" class="hover:text-white transition-colors">Início</a>
      <span aria-hidden="true">/</span>
      <a href="../index.html?view=styles" class="hover:text-white transition-colors">Enciclopédia de Estilos</a>
      <span aria-hidden="true">/</span>
      <span class="text-white font-semibold">${escHtml(st.name)}</span>
    </nav>

    <!-- Style Hero (Editorial Limpo, sem card aninhado nem pill acima do H1) -->
    <section class="border-b border-white/10 pb-8">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="space-y-2.5 max-w-2xl">
          <p class="mf-eyebrow text-slate-300">
            Ficha Técnica de Estilo · ${escHtml(st.en)}
          </p>
          <h1 class="font-display font-bold text-3xl sm:text-5xl text-white leading-[1.08]">
            ${escHtml(st.name)}
          </h1>
          <p class="mf-prose text-base sm:text-lg text-slate-300">
            ${escHtml(st.spec.aesthetic)}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-5 shrink-0 pt-2 lg:pt-0">
          <div class="flex items-center divide-x divide-white/10">
            <div class="pr-5">
              <span class="block text-2xl font-bold text-white font-display mf-tabular">${st.items.length}</span>
              <span class="text-[13px] text-slate-300">referências</span>
            </div>
            <div class="pl-5">
              <span class="block text-2xl font-bold text-white font-display mf-tabular">${st.tutorialsCount}</span>
              <span class="text-[13px] text-slate-300">tutoriais</span>
            </div>
          </div>
          <a href="../index.html?view=grid&style=${encodeURIComponent(st.name)}" class="mf-btn-tactile px-5 py-2.5 min-h-[44px] rounded-xl bg-brand-red hover:bg-brand-hoverRed text-white font-bold text-[14px] inline-flex items-center gap-2">
            <span>Abrir no Catálogo</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Ficha Técnica: Direção de Arte, Graph Editor e Onde Aplicar -->
    <section aria-label="Especificação técnica do estilo" class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <div class="rounded-2xl bg-brand-card border border-white/10 p-6 space-y-2.5">
        <h2 class="mf-eyebrow text-slate-300">Direção de Arte &amp; Estética</h2>
        <p class="text-sm sm:text-[15px] text-slate-200 leading-relaxed">${escHtml(st.spec.aesthetic)}</p>
      </div>
      <div class="rounded-2xl bg-brand-card border border-white/10 p-6 space-y-2.5">
        <h2 class="mf-eyebrow text-slate-300">Curvas no Graph Editor &amp; Física</h2>
        <p class="text-sm sm:text-[15px] text-slate-200 leading-relaxed">${escHtml(st.spec.physics)}</p>
      </div>
      <div class="rounded-2xl bg-brand-card border border-white/10 p-6 space-y-2.5">
        <h2 class="mf-eyebrow text-slate-300">Onde Aplicar</h2>
        <p class="text-sm sm:text-[15px] text-slate-200 leading-relaxed">${escHtml(st.spec.useCase)}</p>
      </div>
    </section>

    ${st.topCreators.length ? `
    <section aria-label="Criadores em destaque neste estilo" class="rounded-2xl bg-brand-card/70 border border-brand-border p-5 sm:p-6 space-y-3">
      <h2 class="text-[13px] font-bold uppercase tracking-wider text-slate-200">Criadores de destaque em ${escHtml(st.name)}</h2>
      <div class="flex flex-wrap gap-2">
        ${topCreatorsHtml}
      </div>
    </section>` : ''}

    <!-- Referências deste Estilo -->
    <section aria-label="Referências curadas" class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="font-display font-bold text-2xl sm:text-3xl text-white">
          Referências dissecadas de ${escHtml(st.name)} <span class="text-slate-300 text-lg font-sans">(${st.items.length})</span>
        </h2>
        <a href="../minha-lista.html" class="text-[13px] font-semibold text-slate-300 hover:text-white underline underline-offset-2">Ver Minha Lista →</a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        ${st.items.map(renderRefCard).join('\n')}
      </div>
    </section>

    <!-- Navegação entre todos os 17 Estilos -->
    <section aria-label="Outros estilos de Motion Design" class="rounded-2xl bg-brand-card/60 border border-brand-border p-6 space-y-4">
      <h2 class="font-display font-bold text-xl text-white">Explorar os outros 16 estilos</h2>
      <div class="flex flex-wrap gap-2">
        ${otherStylesHtml}
      </div>
    </section>
  </main>

  <div id="site-footer-mount"></div>
  <script>
    MotionflixChrome.renderFooter({ basePath: '../' });
  </script>
</body>
</html>
`;

  fs.writeFileSync(path.join(outDir, `${st.slug}.html`), html, 'utf8');
}

console.log(`Generated ${stylesList.length} static style landing pages in estilos/:`);
console.log(stylesList.map((s) => `${s.name} -> estilos/${s.slug}.html (${s.items.length})`).join('\n'));
