# Inventário Oficial de URLs Públicas · Motionflix (Fase 0)

> **Regra de ouro dos redirecionamentos:** Nenhuma URL listada abaixo pode deixar de abrir ou retornar 404 nas próximas fases. Qualquer rota nova na Fase 2 deve rodar em paralelo ou redirecionar a partir destas URLs.
>
> **Base pública (GitHub Pages):** `https://mjdanielsouza.github.io/motionflix/`  
> **Tag de backup pré-melhorias:** `pre-melhorias-2026-12`  
> **Data do inventário:** 2026-12-02

---

## 1. Páginas Principais & Views (SPA `index.html`)

| URL Pública | Destino / Função | Regra de Proteção |
| --- | --- | --- |
| `/` e `/index.html` | Home principal (Hero + Carrosséis) | Manter acessível |
| `/index.html?view=home` | Home explícita | Manter acessível |
| `/index.html?view=creators` | Diretório de Criadores (50 perfis) | Manter acessível / redirecionar na Fase 2 |
| `/index.html?view=styles` | Enciclopédia de Estilos (17 estilos) | Manter acessível / redirecionar na Fase 2 |
| `/index.html?view=grid` | Catálogo Geral / Showcase (126 itens) | Manter acessível / redirecionar na Fase 2 |
| `/index.html?view=saved` | Minha Lista (salvos em `localStorage`) | Manter acessível + ler `motion_saved_items` |
| `/index.html?creator=<nome>` | Abre perfil do criador | Manter compatível |
| `/index.html?style=<estilo>` | Filtra/seleciona estilo específico | Manter compatível |
| `/index.html#/ref/<id>` | Deep-link de referência (1 a 126) | Manter compatível |
| `/index.html#/creator/<nome>` | Deep-link de criador | Manter compatível |
| `/index.html#/style/<estilo>` | Deep-link de estilo | Manter compatível |

---

## 2. Radar IA (`insights.html` + 17 Páginas Estáticas SEO)

| URL Legada (Hash) | URL Estática SEO (Canônica) | Status |
| --- | --- | --- |
| `/insights.html` | `/insights.html` | Ativa |
| `/insights.html#/da-ilha-de-fita-a-era-da-ia-revolucao-edicao-mercado` | `/insights/da-ilha-de-fita-a-era-da-ia-revolucao-edicao-mercado.html` | Redireciona para estática |
| `/insights.html#/guia-ui-motion-profissional-remotion-claude-code-codex-antigravity` | `/insights/guia-ui-motion-profissional-remotion-claude-code-codex-antigravity.html` | Redireciona para estática |
| `/insights.html#/remotion-vs-hyperframes-duelo-motores-video-codigo-benchmarks-tokens-comunidade-comandos` | `/insights/remotion-vs-hyperframes-duelo-motores-video-codigo-benchmarks-tokens-comunidade-comandos.html` | Redireciona para estática |
| `/insights.html#/por-onde-comecar-ia-video-motion-google-ai-pro-antigravity-flow-mcp` | `/insights/por-onde-comecar-ia-video-motion-google-ai-pro-antigravity-flow-mcp.html` | Redireciona para estática |
| `/insights.html#/claude-apps-transformar-artifacts-em-apps-nativos-mac-windows` | `/insights/claude-apps-transformar-artifacts-em-apps-nativos-mac-windows.html` | Redireciona para estática |
| `/insights.html#/claude-duet-chega-ao-brasil-agente-proativo-anthropic` | `/insights/claude-duet-chega-ao-brasil-agente-proativo-anthropic.html` | Redireciona para estática |
| `/insights.html#/futuro-editor-de-video-motion-designer-era-dos-agentes` | `/insights/futuro-editor-de-video-motion-designer-era-dos-agentes.html` | Redireciona para estática |
| `/insights.html#/magi-2-sand-ai-vs-seedance-2-5-benchmark-preco` | `/insights/magi-2-sand-ai-vs-seedance-2-5-benchmark-preco.html` | Redireciona para estática |
| `/insights.html#/openai-openworks-paga-8-mil-por-mes-implementadores-ia` | `/insights/openai-openworks-paga-8-mil-por-mes-implementadores-ia.html` | Redireciona para estática |
| `/insights.html#/reviravolta-nvidia-jensen-huang-volta-ceo-11-dias` | `/insights/reviravolta-nvidia-jensen-huang-volta-ceo-11-dias.html` | Redireciona para estática |
| `/insights.html#/adobe-max-2026-mcp-creative-cloud-after-effects` | `/insights/adobe-max-2026-mcp-creative-cloud-after-effects.html` | Redireciona para estática |
| `/insights.html#/kling-vs-runway-gen3-motion-design` | `/insights/kling-vs-runway-gen3-motion-design.html` | Redireciona para estática |
| `/insights.html#/remotion-video-em-codigo-react` | `/insights/remotion-video-em-codigo-react.html` | Redireciona para estática |
| `/insights.html#/spline-3d-shaders-motion-moderno` | `/insights/spline-3d-shaders-motion-moderno.html` | Redireciona para estática |
| `/insights.html#/tipografia-suica-kinetic-type-2026` | `/insights/tipografia-suica-kinetic-type-2026.html` | Redireciona para estática |
| `/insights.html#/theatre-js-timeline-motion-no-navegador` | `/insights/theatre-js-timeline-motion-no-navegador.html` | Redireciona para estática |
| `/insights.html#/comfyui-para-motion-designers` | `/insights/comfyui-para-motion-designers.html` | Redireciona para estática |

---

## 3. Ferramentas & Repositórios (`skills.html`)

| URL Pública | Destino |
| --- | --- |
| `/skills.html` | Índice de Tutoriais & Caixa de Ferramentas (8 tutoriais, 37 ferramentas) |
| `/skills.html#/remotion-estilo-vox-motion-editorial-sem-ia-video` | Tutorial Remotion estilo Vox |
| `/skills.html#/skill-watch-claude-assistir-qualquer-video` | Tutorial Skill Watch Claude |
| `/skills.html#/claude-code-mais-codex-openai-40-dolares` | Tutorial Claude Code + Codex |
| `/skills.html#/tutor-idiomas-claude-projects-e-react-artifact` | Tutorial Tutor de Idiomas |
| `/skills.html#/motion-graphics-3d-claude-code-threejs` | Tutorial Motion 3D + Three.js |
| `/skills.html#/estilo-curiosidades-claude-code-documentario-colagem` | Tutorial Documentário Colagem |
| `/skills.html#/stack-video-ia-14-repositorios-claude-code-ffmpeg-motion` | Tutorial Stack Vídeo IA (14 repos) |
| `/skills.html#/hyperframes-claude-code-17-efeitos` | Tutorial HyperFrames 17 Efeitos |

---

## 4. Páginas Institucionais, Rotas Limpas (Fase 2) & SEO Técnico

| URL Pública | Destino / Função |
| --- | --- |
| `/explorar/` | Rota limpa -> Catálogo Geral / Showcase (`index.html?view=grid`) |
| `/criadores/` | Rota limpa -> Diretório de Criadores (`index.html?view=creators`) |
| `/estilos/` | Rota limpa -> Enciclopédia de Estilos (`index.html?view=styles`) |
| `/radar/` | Rota limpa -> Radar IA (`insights.html`) |
| `/aprender/` e `/ferramentas/` | Rotas limpas -> Skills & Repos (`skills.html`) |
| `/sobre/` e `/sobre.html` (`#sobre`, `#curadoria`, `#contato`, `#remocao`) | Transparência editorial, contato e política de remoção |
| `/minha-lista/` e `/minha-lista.html` | Página dedicada "Minha Lista" (lê `motion_saved_items` e `motion_completed_items`, progresso e exportação JSON) |
| `/feed.xml` | Feed RSS 2.0 oficial do Radar IA (17 artigos, ritmo semanal) |
| `/404.html` | Tradutor de rotas limpas (`/insights/<slug>/`, `/radar/<slug>`, `/estilos/<slug>`, `/minha-lista`) + fallback visual |
| `/sitemap.xml` | Mapa de URLs para Google Search Console (42 URLs: principais, 17 estilos e 17 matérias) |
| `/robots.txt` | Diretivas de indexação apontando para `sitemap.xml` |
| `/favicon.svg` | Ícone oficial unificado da marca |

---

## 4.1. Landing Pages Estáticas de Estilos (Fase 3 · SEO)

- `/estilos/interface-de-produto.html` · `/estilos/minimalista.html` · `/estilos/tipografia-cinetica.html` · `/estilos/anuncio.html`
- `/estilos/apple-claro.html` · `/estilos/escuro-com-neon.html` · `/estilos/saas.html` · `/estilos/3d.html`
- `/estilos/narrado.html` · `/estilos/edit-musical.html` · `/estilos/cinematografico.html` · `/estilos/sound-design.html`
- `/estilos/colagem.html` · `/estilos/colagem-estilo-vox.html` · `/estilos/documental.html` · `/estilos/ugc.html` · `/estilos/lousa.html`

---

## 5. Chaves de `localStorage` e Parâmetros Protegidos

- `motion_saved_items` — IDs de referências salvas pelo usuário (intocável)
- `motion_completed_items` — IDs de aulas marcadas como estudadas (intocável)
- `?menu=novo` / `?menu=atual` — Feature flag do menu experimental de 4 itens (Fase 2)
