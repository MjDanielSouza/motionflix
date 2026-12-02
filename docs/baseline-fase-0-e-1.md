# Linha de Base & Checklist de Qualidade · Fases 0 e 1

> **Data:** 2026-12-02  
> **Tag de backup (estado anterior intacto):** `pre-melhorias-2026-12`  
> **Branch de trabalho:** `feat/fase-0-1-melhorias-aditivas`  
> **Páginas auditadas:** Home (`index.html`), Catálogo/Showcase (`index.html?view=grid`), Radar IA (`insights.html`), Matéria Estática (`insights/da-ilha-de-fita-a-era-da-ia-revolucao-edicao-mercado.html`), Ferramentas (`skills.html`) e Sobre (`sobre.html`) em **1440×900** e **390×844**.

---

## 1. Comparativo Antes vs. Depois (Auditoria Automatizada)

| Página | Métrica | Antes (`pre-melhorias-2026-12`) | Depois (Fase 1) |
| --- | --- | --- | --- |
| **Home (`index.html`)** | `<title>` atualizado (nova promessa) | ❌ "Apenas Tutoriais & Exemplos..." | ✅ "Palácio Mental do Motion Design, Referências & Radar IA" |
| | `<meta name="description">` + `canonical` + `favicon` | ❌ Ausentes | ✅ Todos presentes + OG/Twitter |
| | Zoom bloqueado (`user-scalable=no`) | ❌ Sim (penaliza WCAG/Lighthouse) | ✅ Corrigido (`width=device-width, initial-scale=1.0`) |
| | Menu em idioma único (PT-BR) | ❌ Inglês (`Home`, `Creators`, `By Style`, `Showcase`) | ✅ 100% PT-BR + Header compartilhado |
| | Imagens sem `width`/`height` (risco de CLS) | ❌ 262 | ✅ 0 |
| | Botões de ícone sem `aria-label` (setas de carrossel) | ❌ 16 | ✅ 0 |
| | Elementos visíveis com fonte `< 13px` | ❌ 2.385 (desktop) / 2.644 (mobile) | ✅ 0 |
| | Rodapé institucional (Sobre, Curadoria, Contato, Remoção) | ❌ Ausente | ✅ Presente (`sobre.html`) |
| **Showcase (`?view=grid`)** | Imagens sem `width`/`height` | ❌ 126 | ✅ 0 |
| | Elementos visíveis com fonte `< 13px` | ❌ 1.137 (desktop) / 1.264 (mobile) | ✅ 0 |
| | Contagem total / filtro Tutorial / Exportar JSON | ✅ 126 / 44 / OK | ✅ 126 / 44 / OK (intactos) |
| **Radar IA (`insights.html`)** | `<link rel="canonical">` + Rodapé institucional | ❌ Ausentes | ✅ Presentes |
| | Ritmo editorial realista | ❌ "Diário" | ✅ "Semanal" |
| | Imagens sem `width`/`height` | ❌ 28 | ✅ 0 |
| | Elementos visíveis com fonte `< 13px` | ❌ 140 | ✅ 0 |
| **Matéria Estática (`insights/*.html`)** | Favicon unificado + Header/Rodapé compartilhados (17/17) | ❌ Ausentes | ✅ Aplicados nas 17 matérias |
| | Imagens sem `width`/`height` | ❌ 3 | ✅ 0 |
| | Elementos visíveis com fonte `< 13px` | ❌ 14 | ✅ 0 |
| **Ferramentas (`skills.html`)** | Menu em PT-BR + Logo/Header compartilhados | ❌ Inglês + logo divergente | ✅ 100% PT-BR + unificado |
| | `<link rel="canonical">` + Rodapé institucional | ❌ Ausentes | ✅ Presentes |
| | Elementos visíveis com fonte `< 13px` | ❌ 130 (desktop) / 143 (mobile) | ✅ 0 |

---

## 2. Teste de Fumaça Automatizado (100% Aprovado)

- [x] Todos os itens do menu abrem corretamente (`Início`, `Criadores`, `Estilos`, `Catálogo`, `Radar IA`, `Ferramentas`, `Sobre`)
- [x] Showcase mantém exatamente **126 itens**, filtro `Tutorial` retorna **44**, busca `"Apple"` retorna **24** e `exportToJSON()` preservado
- [x] Salvar e marcar como estudado continuam gravando nas mesmas chaves do navegador (`motion_saved_items` e `motion_completed_items`)
- [x] Setas dos carrosséis rolam horizontalmente e possuem `aria-label` descritivo
- [x] URL legada `insights.html#/da-ilha-de-fita-a-era-da-ia-revolucao-edicao-mercado` continua resolvendo para a matéria estática SEO
- [x] Todas as **17 matérias** carregam em `insights.html` e possuem página estática em `insights/*.html`
- [x] Todos os **8 tutoriais** e **37 ferramentas** carregam em `skills.html`
- [x] Zero erros de console, zero exceções JS e zero overflow horizontal em `1440px` e `390px`
- [x] `sitemap.xml` (21 URLs válidas), `robots.txt` e `favicon.svg` presentes na raiz

---

## 3. Como Ativar a Medição Sem Cookies (GoatCounter ou Plausible)

O suporte já está pronto e desativado por padrão em `assets/site-chrome.js`. Assim que criar sua conta gratuita no [GoatCounter](https://www.goatcounter.com/), edite apenas uma linha em `assets/site-chrome.js`:

```js
window.MOTIONFLIX_CONFIG = Object.assign(
  {
    goatcounterCode: 'SEU-SUBDOMINIO-AQUI', // ex.: 'motionflix'
    plausibleDomain: '',
    ...
  }
);
```

Nenhum cookie de rastreamento é criado e todas as páginas passam a reportar automaticamente.

---

## 4. Rollback Rápido

Se precisar voltar exatamente ao estado anterior em menos de 1 minuto:

```bash
git checkout main
git reset --hard pre-melhorias-2026-12
git push --force-with-lease origin main
```
