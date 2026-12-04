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

- **Kinetic card titles:** `.card--v2__title` and any `h3.font-display` inside `.card--v2` are Archivo at `font-stretch: 88%` and open to `100%` on card hover/focus-within (spring easing, `font-stretch` only — no layout hacks). Hover-only, skipped under `prefers-reduced-motion`. Don't add a second motion effect to the same card.
- **Tracking:** `-0.025em` on `h1` (condensed `h1`: `-0.012em`), `-0.015em` on `h2`; `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
- **Reading measure:** `65–72ch` via `.mf-prose`, `line-height: 1.65` (serif article text: `1.7`).
- **Numbers & Counters:** `font-variant-numeric: tabular-nums` on all counters, metrics, and tables.
- **Minimum Interface Size:** `13px` (`0.8125rem`) floor.
- **Heading Hierarchy:** Strict `h1 -> h2 -> h3` without skipped levels.
- **Changing a font later:** edit the Google Fonts URL (same string in every page + `_tools/build_style_pages.mjs`), the Tailwind `fontFamily` block, and the `--mf-font-*` tokens.

## 4. Motion Craft & Restrained Overdrive

> Referências: [GSAP](https://gsap.com/), [scroll-driven-animations.style](https://scroll-driven-animations.style/), [web.dev/learn/design](https://web.dev/learn/design), [Josh W. Comeau](https://www.joshwcomeau.com/).

- **Curve:** Exponential ease-out `--mf-ease-out: cubic-bezier(0.22, 1, 0.36, 1)` (`160ms–220ms`) for state changes, fades and UI that the user did not touch directly — zero bounce.
- **Spring for direct manipulation (Josh W. Comeau):** `--mf-ease-spring` is a real damped spring (k=380, c=30, m=1) sampled into `linear()` — ~400ms, ~2% overshoot, imperceptible as "bounce" but felt as weight. Only on `transform` of things the user presses/hovers (`.mf-btn-tactile`, `.card--v2`). Fallback = `--mf-ease-out`.
- **Asymmetric timing:** press is instant (`80ms` ease-out on `:active`), release settles with the spring.
- **GPU-only transitions:** Animate only `transform`, `opacity`, `border-color`, and `background-color` — never `width`, `height`, or `top`.
- **One deliberate overdrive moment:** Subtle mouse-reactive cinema spotlight (`.mf-hero-spotlight`) strictly inside the Home `#hero-section`, disabled on touch and under `prefers-reduced-motion: reduce`.
- **Scroll-driven, CSS-first (scroll-driven-animations.style):** reading progress (`#top-progress`, `#sidebar-progress`) uses `animation-timeline: scroll(root)` on `transform: scaleX()`; JS only publishes `--mf-progress` as fallback. Card reveal uses `animation-timeline: view()` + `animation-range: entry 0% cover 22%`, staggered per column via `nth-child` (the GSAP `stagger` idea, without the library). Always inside `@supports (animation-timeline: …)` **and** `prefers-reduced-motion: no-preference` — content must never depend on the animation to be visible.
- **GSAP policy:** the site doesn't load GSAP — everything above is native CSS. Add GSAP/ScrollTrigger only for a *timeline* that CSS can't express (pinning + scrub of several sequenced elements), loaded only on that page.
- **Responsive (web.dev/learn/design):** touch targets `≥ 44px` under `pointer: coarse`; hover effects only under `hover: hover`; mobile modals use `dvh` instead of `vh`.

## 5. Forbidden Patterns (Anti-Slop Guardrails)

1. No gradient text fills (`bg-clip-text text-transparent`) on headlines.
2. No biscuit pills above `h1` — use plain `.mf-eyebrow` typography.
3. No colored side-tab borders (`border-l-2` / `border-l-4`) on callouts — use a subtle Phosphor icon + clean typography. (Pull quotes editoriais em `<blockquote>` são a exceção.)
4. No pulsing status dots (`animate-ping`, `animate-pulse`, `animate-bounce`) on static elements.
5. No nested cards (`card inside card`) or conflicting border + wide colored glow shadows.
6. No hardcoded search counts — always derive counts dynamically from the loaded index.
