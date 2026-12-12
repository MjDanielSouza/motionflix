# DESIGN.md · Motionflix Visual System

> Guided by [Impeccable](https://impeccable.style/), [robsonbarbosa.dev/IA/impeccable](https://www.robsonbarbosa.dev/IA/impeccable), and [Phosphor Icons](https://phosphoricons.com/).

## 1. Color Palette · Dark Mode Cinematográfico (Motion 5.0)

High-contrast cinematic dark mode, inspired by product-film landing pages (Insta360 X6). Deep black canvas, dark graphite surfaces, **thin translucent borders instead of solid ones**, and a single subtle glow allowed only behind the main media. Contrast stays `>= 4.5:1` (WCAG AA) on every surface. Accents keep their OKLCH definitions.

| Token | Value | Role |
| --- | --- | --- |
| `--mf-bg` | `#050507` | Primary canvas (deep black) |
| `--mf-surface` | `#0E0E12` | Cards, panels, bento tiles (dark graphite) |
| `--mf-surface-hover` | `#15151B` | Interactive hover surface |
| `--mf-border` | `#1F1F26` | Tailwind `brand.border` (form controls) |
| `--mf-hairline` | `rgba(255,255,255,0.08)` | **The** card/section border: `1px solid` translucent |
| `--mf-hairline-strong` | `rgba(255,255,255,0.14)` | Interactive control border / hover |
| `--mf-text-primary` | `#FFFFFF` | Headings & primary copy (pure white) |
| `--mf-text-secondary` | `#D4D4D8` | Supporting descriptions |
| `--mf-text-muted` / `--mf-text-metal` | `#A1A1AA` | Metadata, eyebrows, and the end of the display gradient |

- **Glow:** only `.mf-hero__glow` (behind the hero video) and `.mf-media-glow` (behind the featured poster / sticky story frame). Never behind text, cards or buttons.
- **Glass:** `#main-header.mf-glass` = `rgba(5,5,7,0.75)` + `backdrop-filter: blur(12px)`; denser (`0.86`) after 24px of scroll (`.is-scrolled`).
- **Tailwind:** every page's `tailwind.config` carries the same hex values (`brand.dark #050507`, `brand.card #0E0E12`, `brand.cardHover #15151B`, `brand.border #1F1F26`), kept in step with the tokens and with `_tools/build_style_pages.mjs`.

### One Accent, Everything Else Neutral
- **Marca (único acento):** `oklch(0.577 0.235 27)` (`#E50914`, hover `#C20812`). Only on the logo, the primary action of a view (play / abrir / ver ficha), the scroll-story timeline and active filter chips.
- **Tudo o mais é neutro:** white `#FFFFFF`, `slate-200/300/400`, hairlines `white/10–15`, surfaces `white/5` and `#15151B`. Eyebrows are `text-slate-300`; selected pills and primary buttons inside IA News / Ferramentas are **white with dark text** (`bg-white text-[#050507]`), never a section colour.
- **Sem acento por seção:** IA News, Ferramentas, Estilos, Criadores and Catálogo share the same chrome. The former índigo / verde section accents were removed (tokens `--mf-accent-radar` / `--mf-accent-tools` no longer exist).
- **Cor com significado, só aqui:** emerald for the "estudado / concluído" state (check icon, progress bar in Minha Lista) and the focus ring `oklch(0.77 0.14 230)` (`#38BDF8`). Nothing else may carry colour.
- **Conteúdo autoral:** inside `contentHtml` use `.mf-callout` for highlight boxes, `<strong>` (white) for emphasis, `.mf-chip` for categories / levels / tool types, and `text-slate-200` for code. A scoped CSS safety net in `site-theme.css` neutralises any coloured utility that still reaches `.mf-prose`, `#main-article` or `#main-style`. Category gradients (`badgeColor`, `accent`) are kept as fields for compatibility and all resolve to graphite `from-[#1F1F26] to-[#0E0E12]`.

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

- **Tracking:** `-0.03em` on `h1` and on every display title (`.mf-display-xl` / `.mf-display-lg`, Archivo 700–800, `line-height 0.98–1.02`); condensed `h1`: `-0.012em`; `-0.015em` on plain `h2`; `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
- **Display gradient (Home only):** the key phrase of a display title may sit in `<span class="mf-text-gradient">` (white `#FFFFFF` → metallic grey `#A1A1AA`, vertical). Never the whole headline, never on body copy, never on `#hero-title` (the word-by-word mask would break the gradient).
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
- **GSAP + Lenis policy (Motion 5.0):** only `index.html` loads `assets/vendor/gsap.min.js`, `ScrollTrigger.min.js` and `lenis.min.js` (vendored from npm via `npm run vendor`; never from a CDN) plus `assets/scrollytelling.js`. They drive exactly four things on the Home: hero stagger + parallax, `[data-reveal]` text reveals, the sticky scrollytelling (`#mf-story`, chapter sync + progress rail scrub) and the bento count-up. Every other page stays CSS-only (View Transitions, scroll-driven CSS, the opening sequence). Lenis runs only with a fine pointer at `>= 1024px`; phones keep native scroll. `prefers-reduced-motion` turns all of it off and hides the hero video.
- **Home architecture (scrollytelling):** `#hero-section` (100svh video loop, centered headline, 2 CTAs) → `#mf-featured` (the dynamic featured reference: all `hero-*` ids live here) → `#mf-story` (sticky media left, 5 chapters right in the editorial order **IA News → Ferramentas → Estilos → Criadores → Catálogo**; on `< 1024px` each chapter carries its own inline media) → `#mf-bento` (asymmetric 6-column grid in the same order, big tabular numbers, pointer-tracked border glow; all counts derived from `MOTION_DATA`) → `#mf-portfolio` (7 playable references, muted hover preview, click opens the existing detail view) → Coleções (the six curated carousels + filter pills). `creators / styles / grid` views are untouched.
- **Media rules:** `<video>` always has `preload="metadata"`, `poster`, `muted loop playsinline`; it pauses when off-screen and is replaced by the featured backdrop if the file fails (`.mf-hero--no-video`). Hover previews are created on demand (YouTube muted embed / mp4) and destroyed on leave; on touch they only start from the "Prévia" button.
- **Phones (< 640px):** the header search shows the short placeholder `Buscar` and, on focus or with text, takes over the wordmark and global-search button (`:has()`), so the query is readable. Meta rows never end on an orphan `·`: mark the separator `.mf-sep-sm-hide` and the lead item `.mf-break-sm`. Card style tags sit in `.mf-chip-row`, which only shows whole chips. The opening sequence and section cascade run on a shorter clock below `768px` (bars open at `180ms`, cards travel `36px`) because the hero fills the whole screen there.
- **Responsive (web.dev/learn/design):** touch targets `≥ 44px` under `pointer: coarse`; hover effects only under `hover: hover`; mobile modals use `dvh` instead of `vh`.

## 5. Forbidden Patterns (Anti-Slop Guardrails)

1. No gradient text fills on a whole headline or on body copy — only the single key phrase of a display title via `.mf-text-gradient` (see §3), nothing else.
2. No biscuit pills above `h1` — use plain `.mf-eyebrow` typography.
3. No colored side-tab borders (`border-l-2` / `border-l-4`) on callouts — use a subtle Phosphor icon + clean typography. (Pull quotes editoriais em `<blockquote>` são a exceção.)
4. No pulsing status dots (`animate-ping`, `animate-pulse`, `animate-bounce`) on static elements.
5. No nested cards (`card inside card`) or conflicting border + wide colored glow shadows.
6. No hardcoded search counts — always derive counts dynamically from the loaded index.

## Page layout standard
- **One container everywhere:** `max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8` — the same box as the header, so content starts on the logo's left edge on every page. Only long-form reading (`sobre.html`, opened articles) uses a narrower measure.
- **One page header:** `.mf-eyebrow` (no icon) + `h1` (`font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1]`, plain white) + description (`mf-prose text-sm sm:text-base text-slate-300`, `max-w-2xl`). No panel, border box or gradient around it; it closes with a hairline (`.mf-page-head`). Views inside `index.html` use `.mf-view-top` to sit at the same distance from the fixed header.
- **Header nav never shifts:** `.mf-wordmark` reserves the width of the longest page badge from `1536px` up.

