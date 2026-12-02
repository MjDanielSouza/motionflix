#!/usr/bin/env node
/**
 * Gera assets/search-index.json unificado para a Busca Global do Motionflix (Fase 2).
 * Indexa: 126 referências, 50 criadores, 17 estilos, 17 matérias do Radar IA e tutoriais/ferramentas de Skills.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function evalJs(filePath, exportExpr) {
  const code = fs.readFileSync(filePath, 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(`${code}\n;__RESULT__ = (${exportExpr});`, ctx);
  return ctx.__RESULT__;
}

const motionData = evalJs(path.join(ROOT, 'motion_data.js'), 'window.MOTION_DATA || []');
const insightsData = evalJs(path.join(ROOT, 'insights_data.js'), 'typeof DEFAULT_INSIGHTS !== "undefined" ? DEFAULT_INSIGHTS : []');
const skillsData = evalJs(path.join(ROOT, 'skills_data.js'), 'typeof DEFAULT_SKILL_TUTORIALS !== "undefined" ? DEFAULT_SKILL_TUTORIALS : []');

// 1. Referências (126)
const references = motionData.map((item) => ({
  kind: 'referencia',
  id: item.id,
  title: item.title || '',
  subtitle: `${item.creator || 'Criador'} · ${item.type || 'Referência'} · ${item.platform || ''}`,
  snippet: item.description || item.techniques || '',
  tags: [...(item.styles || []), item.type || '', item.platform || '', item.creator || ''].filter(Boolean),
  url: `index.html#/ref/${item.id}`
}));

// 2. Criadores (agregados)
const creatorMap = new Map();
for (const item of motionData) {
  const name = (item.creator || '').trim();
  if (!name) continue;
  if (!creatorMap.has(name)) {
    creatorMap.set(name, { name, count: 0, styles: new Set(), platforms: new Set() });
  }
  const c = creatorMap.get(name);
  c.count += 1;
  (item.styles || []).forEach((s) => c.styles.add(s));
  if (item.platform) c.platforms.add(item.platform);
}
const creators = [...creatorMap.values()]
  .sort((a, b) => b.count - a.count)
  .map((c) => ({
    kind: 'criador',
    title: c.name,
    subtitle: `${c.count} ${c.count === 1 ? 'obra' : 'obras'} · ${[...c.platforms].slice(0, 2).join(', ')}`,
    snippet: `Estilos: ${[...c.styles].slice(0, 4).join(', ')}`,
    tags: [...c.styles, ...c.platforms],
    url: `index.html#/creator/${encodeURIComponent(c.name)}`
  }));

// 3. Estilos (agregados -> landing pages dedicadas estilos/<slug>.html)
function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const styleMap = new Map();
for (const item of motionData) {
  for (const s of item.styles || []) {
    if (!styleMap.has(s)) styleMap.set(s, { name: s, count: 0, sampleTech: new Set() });
    const entry = styleMap.get(s);
    entry.count += 1;
    if (item.techniques && entry.sampleTech.size < 2) entry.sampleTech.add(item.techniques);
  }
}
const styles = [...styleMap.values()]
  .sort((a, b) => b.count - a.count)
  .map((s) => ({
    kind: 'estilo',
    title: s.name,
    subtitle: `${s.count} referências catalogadas · Ficha técnica e Graph Editor`,
    snippet: [...s.sampleTech].join(' · ').slice(0, 140),
    tags: [s.name, 'estilo', 'graph editor'],
    url: `estilos/${slugify(s.name)}.html`
  }));

// 4. Radar IA (matérias estáticas)
const insights = insightsData.map((art) => ({
  kind: 'radar',
  title: art.title || '',
  subtitle: `${art.category || 'Radar IA'} · ${art.readTime || ''} · ${art.author || 'Redação Motionflix'}`,
  snippet: art.summary || '',
  tags: [...(art.tags || []), art.category || ''].filter(Boolean),
  url: `insights/${art.slug || art.id}.html`
}));

// 5. Ferramentas & Tutoriais (skills)
const tutorials = skillsData.map((tut) => ({
  kind: 'aprender',
  title: tut.title || '',
  subtitle: `${tut.category || 'Tutorial'} · ${tut.difficulty || ''} · ${tut.duration || ''}`,
  snippet: tut.summary || '',
  tags: [...(tut.tags || []), ...(tut.tools || []).map((t) => t.name), tut.category || ''].filter(Boolean),
  url: `skills.html#/${tut.slug || tut.id}`
}));

// Ferramentas únicas citadas
const toolMap = new Map();
for (const tut of skillsData) {
  for (const tool of tut.tools || []) {
    const key = (tool.name || '').toLowerCase();
    if (!key || toolMap.has(key)) continue;
    toolMap.set(key, {
      kind: 'ferramenta',
      title: tool.name,
      subtitle: `${tool.type || 'Ferramenta'}${tool.price ? ' · ' + tool.price : ''} · Citado em ${tut.title.slice(0, 42)}`,
      snippet: tool.description || '',
      tags: [tool.type || '', tool.name, tut.category || ''].filter(Boolean),
      url: `skills.html#/${tut.slug || tut.id}`,
      externalUrl: tool.url || ''
    });
  }
}
const tools = [...toolMap.values()];

const indexPayload = {
  generatedAt: new Date().toISOString().slice(0, 10),
  counts: {
    referencias: references.length,
    criadores: creators.length,
    estilos: styles.length,
    radar: insights.length,
    aprender: tutorials.length,
    ferramentas: tools.length
  },
  items: [...references, ...creators, ...styles, ...insights, ...tutorials, ...tools]
};

const outPath = path.join(ROOT, 'assets', 'search-index.json');
fs.writeFileSync(outPath, JSON.stringify(indexPayload), 'utf8');
console.log('Generated assets/search-index.json:', indexPayload.counts, 'Total:', indexPayload.items.length);
