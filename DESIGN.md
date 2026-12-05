# DESIGN.md · Motionflix Visual System

> Guided by [Impeccable](https://impeccable.style/), [robsonbarbosa.dev/IA/impeccable](https://www.robsonbarbosa.dev/IA/impeccable), and [Phosphor Icons](https://phosphoricons.com/).

## 1. Color Palette & OKLCH Tinted Neutrals

Never use pure `#000` or pure `#fff`. Neutrals are subtly tinted in **OKLCH** with Motionflix's cool cinema-slate hue (`260deg`), keeping contrast `>= 4.5:1` (WCAG AA) across every surface:

| Token | OKLCH Value | Fallback | Role |
| --- | --- | --- | --- |
| `--mf-bg` | `oklch(0.145 0.012 260)` | `#0B0C10` | Primary canvas (tinted obsidian) |
| `--mf-surface` | `oklch(0.195 0.016 262)` | `#14161F` | Elevated cards & panels |
| `--mf-surface-hover` | `oklch(0.232 0.018 262)` | `#1B1E2B` | Subtle interactive hover surface |
| `--mf-hairline` | `oklch(0.96 0.006 250 / 0.09)` | `rgba(255,255,255,0.09)` | Quiet 1px structural divider |
| `--mf-hairline-strong` | `oklch(0.96 0.006 250 / 0.16)` | `rgba(255,255,255,0.16)` | Interactive control border |
| `--mf-text-primary` | `oklch(0.972 0.006 250)` | `#F8FAFC` | Headings & primary reading copy |
| `--mf-text-secondary` | `oklch(0.865 0.014 252)` | `#CBD5E1` | Supporting descriptions |
| `--mf-text-muted` | `oklch(0.715 0.022 254)` | `#94A3B8` | Metadata, eyebrows, timestamps |

### Section Accents (1 Accent per Context)
- **Catálogo / Marca:** `oklch(0.577 0.235 27)` (`#E50914`, hover `#C20812`)
- **Radar IA:** `oklch(0.68 0.16 276)` (`#818CF8`)
- **Ferramentas & Repos:** `oklch(0.76 0.15 162)` (`#34D399`)
- **Focus Ring (WCAG AA):** `oklch(0.77 0.14 230)` (`#38BDF8`)

## 2. Single Icon System — Phosphor Icons

- **1 icon family everywhere:** [`@phosphor-icons/web@2.1.2`](https://phosphoricons.com/) (`regular` for UI controls/navigation/badges, `fill` for active saved/completed states), injected once via `assets/site-chrome.js`.
- **No emoji soup in chrome:** Never mix random emojis (`🎓`, `🎬`, `📌`, `🔎`, `⚡`, `📦`) with UI controls or card badges. Use crisp `ph ph-*` glyphs optically aligned via `.ph { vertical-align: -0.125em; }`.
- **Também vale para texto dinâmico:** `<option>`, toasts, botões de copiar e badges gerados por JS não levam emoji — `<option>` fica só com texto; badges/títulos usam `<i class="ph ph-*">`. Ícones de estilo em `STYLE_SPECIFICATIONS` guardam o *nome* Phosphor (ex.: `"film-slate"`), não o glifo.
- **Estado = peso:** salvar usa `ph-bookmark-simple` (regular → `ph-fill` quando salvo); estudado usa `ph-check-circle` (regular → `ph-fill` verde quando concluído).
- **Exceções tipográficas permitidas:** setas `↗ → ←`, `▸` e `•` são tipografia, não ícones, e podem ficar no texto. Emojis *dentro do corpo* das matérias (`insights_data.js`) são decisão editorial e ficam a critério do autor.

## 3. Typography

One family per role, loaded once (same Google Fonts URL on every page) and exposed as CSS tokens in `assets/site-theme.css`. Inter, Space Grotesk, Plus Jakarta Sans and Outfit are retired — they read as default AI/template choices.

| Role | Family | Token | Where |
| --- | --- | --- | --- |
| Display / Headings | **Archivo** (variable `wdth 62–125`, `wght 500–900`) | `--mf-font-display` · Tailwind `font-display` | All `h1–h3` with `.font-display`. Page `h1` uses the **condensed cut** (`font-stretch: 78%`, `line-height: 1.08`) — film-credit / poster feel. Use `.mf-display-condensed` for other hero titles. |
| UI & body | **Geist** (`300–800`) | `--mf-font-sans` · Tailwind `font-sans` (default) | Navigation, cards, buttons, filters, metadata, tutorials (`skills.html`). |
| Long-form reading | **Newsreader** (optical size `6–72`) | `--mf-font-serif` · Tailwind `font-serif` | Only the running text (`p`, `li`, `blockquote`) of Radar IA articles: `.article-body` (static pages) and `#modal-html-content` (reader modal). Callouts, cards, tables, `details` and links keep Geist. `font-size-adjust: 0.5` matches its x-height to Geist. |
| Code & prompts | **Geist Mono** (`400–600`) | `--mf-font-mono` · Tailwind `font-mono` | `pre`, `code`, `kbd`, copy-ready prompts; ligatures off so commands copy exactly as seen. |

- **Tracking:** `-0.025em` on `h1` (condensed `h1`: `-0.012em`), `-0.015em` on `h2`; `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
- **Reading measure:** `65–72ch` via `.mf-prose`, `line-height: 1.65` (serif article text: `1.7`).
- **Numbers & Counters:** `font-variant-numeric: tabular-nums` on all counters, metrics, and tables.
- **Minimum Interface Size:** `13px` (`0.8125rem`) floor.
- **Heading Hierarchy:** Strict `h1 -> h2 -> h3` without skipped levels.
- **Changing a font later:** edit the Google Fonts URL (same string in every page + `_tools/build_style_pages.mjs`), the Tailwind `fontFamily` block, and the `--mf-font-*` tokens.

## 4. Motion Craft & Restrained Overdrive

> Referências: [GSAP](https://gsap.com/), [scroll-driven-animations.style](https://scroll-driven-animations.style/), [web.dev/learn/design](https://web.dev/learn/design), [Josh W. Comeau](https://www.joshwcomeau.com/), [Codrops](https://tympanus.net/codrops/).

- **Curve:** Exponential ease-out `--mf-ease-out: cubic-bezier(0.22, 1, 0.36, 1)` (`160ms–220ms`) for state changes, fades and UI that the user did not touch directly — zero bounce.
- **Spring for direct manipulation (Josh W. Comeau):** `--mf-ease-spring` is a real damped spring (k=380, c=30, m=1) sampled into `linear()` — ~400ms, ~2% overshoot, imperceptible as "bounce" but felt as weight. Only on `transform` of things the user presses/hovers (`.mf-btn-tactile`, `.card--v2`). Fallback = `--mf-ease-out`.
- **Asymmetric timing:** press is instant (`80ms` ease-out on `:active`), release settles with the spring.
- **GPU-only transitions:** Animate only `transform`, `opacity`, `border-color`, and `background-color` — never `width`, `height`, or `top`.
- **Two signature moments, both on the Home hero:** (1) the opening sequence below and (2) the subtle mouse-reactive cinema spotlight (`.mf-hero-spotlight`), strictly inside `#hero-section`, disabled on touch. Everything else stays quiet.
- **Opening sequence ("Motion 4.0", `site-theme.css` + `site-chrome.js`):** a film title sequence — a red playhead line crosses the hero, two bars open from it like a clapper, the backdrop settles from `scale(1.24)`, the header drops in, the `h1` rises word by word (`42ms` stagger, `950ms`, slight `6deg` rotation) and the hero blocks follow (`data-mf-rise="1..8"`, `75ms` stagger). ~1.7s, never blocks interaction.
  - *Full vs short:* the full sequence runs only when the visitor arrives from outside the site or reloads (`data-mf-intro="full"`); arriving from another Motionflix page gets `"short"` (no bars, no line) so the page transition isn't doubled.
  - *Section entrance:* any block with `data-mf-sec` reveals once when it enters the viewport — heading rises behind a mask, the first 8 `.carousel-row` cards cascade from the right (`65ms` stagger). After it plays, `data-mf-done` switches the rules off, so re-rendered cards never re-animate.
  - *Titles elsewhere:* add `data-mf-title` to a plain-text `h1` to get the word-by-word rise.
  - *Safety:* every rule hangs on `html.mf-motion`, which the script sets only with JS running and no `prefers-reduced-motion`. Initial states come from keyframe backwards-fill or have a CSS failsafe, so a script error can't leave content invisible.
- **Scroll-driven, CSS-first (scroll-driven-animations.style):** reading progress (`#top-progress`, `#sidebar-progress`) uses `animation-timeline: scroll(root)` on `transform: scaleX()`; JS only publishes `--mf-progress` as fallback. Card reveal uses `animation-timeline: view()` + `animation-range: entry 0% cover 22%`, staggered per column via `nth-child` (the GSAP `stagger` idea, without the library). Always inside `@supports (animation-timeline: …)` **and** `prefers-reduced-motion: no-preference` — content must never depend on the animation to be visible.
- **Page transitions, native (Codrops):** the three patterns Codrops teaches most — page transition, grid → detail, Flip filter — are done with the View Transitions API, no Barba.js/GSAP. All of it lives in `assets/site-theme.css` ("Motion 3.0") + `assets/site-chrome.js`.
  - *Between pages:* `@view-transition { navigation: auto; }` inside `prefers-reduced-motion: no-preference`. Old page fades out in `140ms`, new one rises `10px` in `300ms`. `#main-header` has its own `view-transition-name` so the chrome stays still.
  - *Grid → detail:* the article hero (`figure img[fetchpriority="high"]`) is named `mf-cover` in CSS; `site-chrome.js` gives the same name to the clicked card image on `pageswap` and to the origin card on `pagereveal` (Back). **One `mf-cover` per document** — a duplicated name cancels the whole transition. List pages that render cards with JS need `<link rel="expect" href="#mf-list-ready" blocking="render">` + the marker at the end of `<body>`, otherwise the card doesn't exist yet when the browser captures the new page.
  - *Flip filter:* `MotionflixChrome.flip(renderFn, scope)` wraps a re-render in `document.startViewTransition`. Items carry `data-vt="unique-css-ident"`; names are applied only while the transition runs (cheap, and they never leak into page transitions). Use it for discrete filter clicks, not for per-keystroke search.
  - *Budget:* `380–420ms` ease-out for travelling elements, never bounce. Keep named elements to a few dozen per transition.
- **GSAP policy:** the site doesn't load GSAP — everything above is native CSS. Add GSAP/ScrollTrigger only for a *timeline* that CSS can't express (pinning + scrub of several sequenced elements), loaded only on that page.
- **Phones (< 640px):** the header search shows the short placeholder `Buscar` and, on focus or with text, takes over the wordmark and global-search button (`:has()`), so the query is readable. Meta rows never end on an orphan `·`: mark the separator `.mf-sep-sm-hide` and the lead item `.mf-break-sm`. Card style tags sit in `.mf-chip-row`, which only shows whole chips. The opening sequence and section cascade run on a shorter clock below `768px` (bars open at `180ms`, cards travel `36px`) because the hero fills the whole screen there.
- **Responsive (web.dev/learn/design):** touch targets `≥ 44px` under `pointer: coarse`; hover effects only under `hover: hover`; mobile modals use `dvh` instead of `vh`.

## 5. Forbidden Patterns (Anti-Slop Guardrails)

1. No gradient text fills (`bg-clip-text text-transparent`) on headlines.
2. No biscuit pills above `h1` — use plain `.mf-eyebrow` typography.
3. No colored side-tab borders (`border-l-2` / `border-l-4`) on callouts — use a subtle Phosphor icon + clean typography. (Pull quotes editoriais em `<blockquote>` são a exceção.)
4. No pulsing status dots (`animate-ping`, `animate-pulse`, `animate-bounce`) on static elements.
5. No nested cards (`card inside card`) or conflicting border + wide colored glow shadows.
6. No hardcoded search counts — always derive counts dynamically from the loaded index.

## Page layout standard
- **One container everywhere:** `max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8` — the same box as the header, so content starts on the logo's left edge on every page. Only long-form reading (`sobre.html`, opened articles) uses a narrower measure.
- **One page header:** `.mf-eyebrow` (no icon) + `h1` (`font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1]`, plain white) + description (`mf-prose text-sm sm:text-base text-slate-300`, `max-w-2xl`). No panel, border box or gradient around it; it closes with a hairline (`.mf-page-head`). Views inside `index.html` use `.mf-view-top` to sit at the same distance from the fixed header.
- **Header nav never shifts:** `.mf-wordmark` reserves the width of the longest page badge from `1536px` up.
- **One filter button:** `.mf-filter` (pill, `40px`, `13px`; `44px` on touch) with `.is-active` = brand red. Used by every filter row (Home, Criadores, Estilos, Radar, Ferramentas, Minha Lista). No per-page accent colours on filters.
- **One active nav item:** the current page is always the solid brand-red pill, on desktop and in the mobile drawer (Radar and Ferramentas keep their tint only when inactive).
