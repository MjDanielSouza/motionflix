#!/usr/bin/env node
/**
 * Gera feed.xml (RSS 2.0 + Atom self link) a partir de insights_data.js (Fase 3).
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://mjdanielsouza.github.io/motionflix';

const code = fs.readFileSync(path.join(ROOT, 'insights_data.js'), 'utf8');
const ctx = { window: {} };
vm.runInNewContext(`${code}\n;__INSIGHTS__ = DEFAULT_INSIGHTS;`, ctx);
const articles = ctx.__INSIGHTS__ || [];

const MONTHS_PT = {
  janeiro: 0, fevereiro: 1, marco: 2, março: 2, abril: 3, maio: 4, junho: 5,
  julho: 6, agosto: 7, setembro: 8, outubro: 9, novembro: 10, dezembro: 11
};

function parsePtDate(str) {
  if (!str) return new Date('2026-12-02T12:00:00Z');
  const m = String(str).toLowerCase().match(/(\d{1,2})\s+de\s+([a-zç]+)\s+de\s+(\d{4})/i);
  if (m) {
    const day = parseInt(m[1], 10);
    const mon = MONTHS_PT[m[2]] ?? 11;
    const year = parseInt(m[3], 10);
    return new Date(Date.UTC(year, mon, day, 12, 0, 0));
  }
  const d = new Date(str);
  return isNaN(d.getTime()) ? new Date('2026-12-02T12:00:00Z') : d;
}

function escXml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const buildDate = new Date().toUTCString();
const itemsXml = articles.map((a) => {
  const slug = a.slug || a.id;
  const link = `${SITE}/insights/${slug}.html`;
  const pubDate = parsePtDate(a.date).toUTCString();
  const author = a.author || 'Redação Motionflix';
  const cat = a.category || 'Radar IA';
  return `    <item>
      <title>${escXml(a.title)}</title>
      <link>${escXml(link)}</link>
      <guid isPermaLink="true">${escXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escXml(cat)}</category>
      <dc:creator>${escXml(author)}</dc:creator>
      <description>${escXml(a.summary || '')}</description>
    </item>`;
}).join('\n');

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>MOTIONFLIX INSIGHTS · Radar Editorial de Motion Design &amp; IA</title>
    <link>${SITE}/insights.html</link>
    <description>Análises técnicas, tendências de mercado, repositórios open-source e workflows práticos sobre Motion Design e Inteligência Artificial.</description>
    <language>pt-BR</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

fs.writeFileSync(path.join(ROOT, 'feed.xml'), rss, 'utf8');
console.log(`Generated feed.xml with ${articles.length} articles.`);
