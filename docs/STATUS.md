# STATUS · Motionflix — Rodada "Impeccable + Phosphor + Motion + Tipografia"

> Última atualização: 2026-12-04 · Branch de trabalho: `claude/fervent-cannon-084j5s`

## Onde cada coisa está

| Commit | O que faz | `main` / `gh-pages` (site) |
| --- | --- | --- |
| `e78e86c` | Emojis restantes da UI → Phosphor Icons; eyebrows sem pill; estado salvo/estudado = peso do ícone (regular → fill) | ✅ publicado (deploy run 47145787552, sucesso) |
| `bcd3198` | Mola real via `linear()` (`--mf-ease-spring`); barra de leitura e reveal de cards com `animation-timeline` em CSS; alvos de toque ≥ 44px; `dvh` nos modais | ✅ publicado |
| `602e8a1` | Fontes unificadas nas 39 páginas: Archivo (títulos) + Geist (UI) + Newsreader (corpo das matérias) + Geist Mono (código); tokens `--mf-font-*` | ✅ publicado |
| `7538f6c` | Títulos de card em Archivo com largura animada (88% → 100%) no hover do card | ⏳ **só na branch** — aguardando aprovação do Daniel para publicar |

Site no ar: https://mjdanielsouza.github.io/motionflix/ (reflete `602e8a1`).

## Como publicar o que falta

```bash
git fetch origin claude/fervent-cannon-084j5s
git push origin claude/fervent-cannon-084j5s:main
git push origin claude/fervent-cannon-084j5s:gh-pages
```

O workflow `.github/workflows/deploy.yml` roda no push para `main`. Se o deploy falhar com
"Fetching artifact metadata failed" (instabilidade do GitHub), **não** re-execute a mesma rodada
(gera dois artefatos `github-pages` e falha de novo); dispare uma rodada nova:
`gh api -X POST repos/MjDanielSouza/motionflix/actions/workflows/deploy.yml/dispatches -f ref=main`.

## Regras que agora valem (ver `DESIGN.md`)

- **Ícones:** só Phosphor (`ph ph-*`), inclusive em texto gerado por JS; `<option>` fica sem ícone; `STYLE_SPECIFICATIONS` guarda o *nome* Phosphor. Setas `↗ → ←` e emojis dentro do corpo das matérias são permitidos.
- **Movimento:** ease-out exponencial para mudanças de estado; `--mf-ease-spring` só em `transform` de coisas que o usuário toca; scroll-driven só em CSS, dentro de `@supports` + `prefers-reduced-motion`; GSAP não é carregado (política: só para timeline que CSS não expressa).
- **Tipografia:** uma URL do Google Fonts igual em todas as páginas e em `_tools/build_style_pages.mjs`; Newsreader apenas em `p/li/blockquote` de `.article-body` e `#modal-html-content`.

## Pendências / ideias não feitas

- [ ] Publicar `7538f6c` em `main` e `gh-pages` (aguardando OK).
- [ ] Conferir visualmente no navegador: Tailwind, Google Fonts e CDN do Phosphor são bloqueados no ambiente de sessão, então os testes só verificaram CSS computado e ausência de erros JS.
- [ ] Opcional: página de comparação tipográfica foi oferecida e não foi necessária após a escolha.
- [ ] Opcional: ler as páginas originais (`robsonbarbosa.dev/IA/impeccable`, `phosphoricons.com`, GSAP, scroll-driven-animations.style, web.dev/learn/design, joshwcomeau.com) quando a rede permitir, para checar se ficou alguma regra de fora.

## Como testar localmente

- `INICIAR_MOTIONFLIX.bat` (porta 3000) ou qualquer servidor estático.
- Verificar: ícones Phosphor em todas as pílulas/badges; hover de botão com leve "assentar"; barra de leitura das matérias crescendo com a rolagem; cards surgindo ao entrar na tela; título de card abrindo a largura no hover; Newsreader só no texto corrido das matérias.
